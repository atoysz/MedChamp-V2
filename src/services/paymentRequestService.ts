import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, ensureFirebaseInitialized } from '../lib/firebase';
import { estimateBase64DataUrlBytes } from '../utils/imageCompress';
import {
  SUBSCRIPTIONS_COLLECTION,
  computeExtendedExpiresAt,
  isOwnerEmail,
  normalizeTimestampToIso,
  resolveSubscriptionState,
  type ResolvedSubscription,
} from './subscriptionService';

export const PAYMENT_REQUESTS_COLLECTION = 'payment_requests';
export const RECEIPT_MAX_DIMENSION = 900;
export const RECEIPT_JPEG_QUALITY = 0.72;
export const RECEIPT_MAX_BYTES = 120 * 1024;
export const RECEIPT_MAX_CHARS = 240_000;
const RECEIPT_INPUT_MAX_BYTES = 15 * 1024 * 1024;
const MYT_TIME_ZONE = 'Asia/Kuala_Lumpur';

const RECEIPT_DATA_URL_REGEX =
  /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

export type PaidPlanId = 'monthly' | 'semester' | 'yearly';
export type PaidPlanAmountMYR = 3 | 15 | 25;
export type PaymentRequestStatus = 'pending' | 'approved' | 'rejected';

export interface PaymentRequestRecord {
  id: string;
  uid: string;
  email: string;
  username?: string;
  plan: PaidPlanId;
  amountMYR: PaidPlanAmountMYR;
  receiptDataUrl: string;
  referenceNote?: string;
  status: PaymentRequestStatus;
  rejectionReason?: string;
  createdAtIso: string;
  createdAtMs: number;
  reviewedAtIso: string | null;
}

export interface SubmitPaymentRequestInput {
  uid: string;
  email: string;
  username?: string;
  plan: PaidPlanId;
  amountMYR: PaidPlanAmountMYR;
  receiptDataUrl: string;
  referenceNote?: string;
}

export interface CompressedReceiptResult {
  dataUrl: string;
  sizeBytes: number;
  width: number;
  height: number;
}

export function getPlanAmountMYR(plan: PaidPlanId): PaidPlanAmountMYR {
  if (plan === 'monthly') return 3;
  if (plan === 'semester') return 15;
  return 25;
}

export function getPlanDurationDays(plan: PaidPlanId): number {
  if (plan === 'monthly') return 30;
  if (plan === 'semester') return 180;
  return 365;
}

export function computeReceiptTargetDimensions(
  width: number,
  height: number,
  maxDim = RECEIPT_MAX_DIMENSION
): { width: number; height: number } {
  const safeW = Math.max(1, Math.round(Number(width) || 1));
  const safeH = Math.max(1, Math.round(Number(height) || 1));
  const safeMax = Math.max(120, Math.round(Number(maxDim) || RECEIPT_MAX_DIMENSION));
  const longest = Math.max(safeW, safeH);
  if (longest <= safeMax) {
    return { width: safeW, height: safeH };
  }
  const scale = safeMax / longest;
  return {
    width: Math.max(1, Math.round(safeW * scale)),
    height: Math.max(1, Math.round(safeH * scale)),
  };
}

export function isValidReceiptDataUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  if (value.length < 30 || value.length > RECEIPT_MAX_CHARS) return false;
  return RECEIPT_DATA_URL_REGEX.test(value);
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(
        new Error(
          'Could not read the selected image. Please try a JPG, PNG, or WebP screenshot.'
        )
      );
    img.src = src;
  });
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read receipt image file.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Compresses a payment receipt screenshot client-side to a legible JPEG
 * (max dimension 900px, quality 0.72, stepping down gently if needed to stay under ~120 KB).
 */
export async function compressReceiptImage(
  file: File | Blob
): Promise<CompressedReceiptResult> {
  if (file.type && !file.type.startsWith('image/')) {
    throw new Error('Please upload a valid image screenshot (JPG, PNG, or WebP).');
  }
  if (file.size > RECEIPT_INPUT_MAX_BYTES) {
    throw new Error('Receipt image is too large. Please upload a file under 15 MB.');
  }
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    throw new Error('Receipt compression requires a browser environment.');
  }

  let objectUrl: string | null = null;
  let img: HTMLImageElement;
  try {
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      objectUrl = URL.createObjectURL(file);
      img = await loadHtmlImage(objectUrl);
    } else {
      const fallbackUrl = await readBlobAsDataUrl(file);
      img = await loadHtmlImage(fallbackUrl);
    }
  } finally {
    if (objectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(objectUrl);
    }
  }

  const target = computeReceiptTargetDimensions(
    img.naturalWidth || img.width,
    img.naturalHeight || img.height,
    RECEIPT_MAX_DIMENSION
  );

  const canvas = document.createElement('canvas');
  canvas.width = target.width;
  canvas.height = target.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas is unavailable in this browser to compress your receipt.');
  }

  // White background prevents transparent PNG screenshots from turning black in JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, target.width, target.height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, target.width, target.height);

  let dataUrl = canvas.toDataURL('image/jpeg', RECEIPT_JPEG_QUALITY);
  const qualitySteps = [0.64, 0.56, 0.48, 0.4];
  for (const q of qualitySteps) {
    if (
      estimateBase64DataUrlBytes(dataUrl) <= RECEIPT_MAX_BYTES &&
      dataUrl.length <= RECEIPT_MAX_CHARS
    ) {
      break;
    }
    dataUrl = canvas.toDataURL('image/jpeg', q);
  }

  if (!isValidReceiptDataUrl(dataUrl)) {
    throw new Error(
      'Compressed receipt exceeded the size limit. Please crop tightly to the transfer confirmation and try again.'
    );
  }

  return {
    dataUrl,
    sizeBytes: estimateBase64DataUrlBytes(dataUrl),
    width: target.width,
    height: target.height,
  };
}

export function normalizePaymentRequestDoc(
  id: string,
  data: Record<string, unknown>
): PaymentRequestRecord {
  const nowIso = new Date().toISOString();
  const rawPlan = String(data.plan || '').trim().toLowerCase();
  const plan: PaidPlanId =
    rawPlan === 'monthly' || rawPlan === 'semester' || rawPlan === 'yearly'
      ? rawPlan
      : 'semester';
  const expectedAmount = getPlanAmountMYR(plan);
  const rawAmount = Number(data.amountMYR);
  const amountMYR: PaidPlanAmountMYR =
    rawAmount === 3 || rawAmount === 15 || rawAmount === 25
      ? rawAmount
      : expectedAmount;
  const rawStatus = String(data.status || '').trim().toLowerCase();
  const status: PaymentRequestStatus =
    rawStatus === 'approved' || rawStatus === 'rejected' ? rawStatus : 'pending';
  const createdAtIso = normalizeTimestampToIso(data.createdAt, nowIso);
  const createdAtMs = new Date(createdAtIso).getTime() || 0;
  const reviewedAtIso =
    data.reviewedAt != null
      ? normalizeTimestampToIso(data.reviewedAt, createdAtIso)
      : null;

  return {
    id,
    uid: typeof data.uid === 'string' ? data.uid : '',
    email: typeof data.email === 'string' ? data.email.trim() : '',
    username:
      typeof data.username === 'string' && data.username.trim()
        ? data.username.trim()
        : undefined,
    plan,
    amountMYR,
    receiptDataUrl:
      typeof data.receiptDataUrl === 'string' ? data.receiptDataUrl : '',
    referenceNote:
      typeof data.referenceNote === 'string' && data.referenceNote.trim()
        ? data.referenceNote.trim()
        : undefined,
    status,
    rejectionReason:
      typeof data.rejectionReason === 'string' && data.rejectionReason.trim()
        ? data.rejectionReason.trim()
        : undefined,
    createdAtIso,
    createdAtMs,
    reviewedAtIso,
  };
}

export function sortPaymentRequestsNewestFirst(
  items: PaymentRequestRecord[]
): PaymentRequestRecord[] {
  return [...items].sort((a, b) => b.createdAtMs - a.createdAtMs);
}

export function formatMytDateTime(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return '—';
  try {
    return new Intl.DateTimeFormat('en-MY', {
      timeZone: MYT_TIME_ZONE,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(parsed);
  } catch {
    return isoString.slice(0, 16).replace('T', ' ');
  }
}

export async function submitPaymentRequest(
  input: SubmitPaymentRequestInput
): Promise<PaymentRequestRecord> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) {
    throw new Error('Firebase is not connected. Please try again online.');
  }
  if (!auth?.currentUser || auth.currentUser.uid !== input.uid) {
    throw new Error('Please sign in with Google before submitting your receipt.');
  }
  if (!isValidReceiptDataUrl(input.receiptDataUrl)) {
    throw new Error('Please upload a valid compressed receipt screenshot.');
  }
  const expectedAmount = getPlanAmountMYR(input.plan);
  if (input.amountMYR !== expectedAmount) {
    throw new Error('Selected plan amount mismatch. Please re-select your plan.');
  }

  const email = input.email.trim();
  const username = input.username?.trim()
    ? input.username.trim().slice(0, 80)
    : undefined;
  const referenceNote = input.referenceNote?.trim()
    ? input.referenceNote.trim().slice(0, 140)
    : undefined;

  const payload: Record<string, unknown> = {
    uid: input.uid,
    email,
    ...(username ? { username } : {}),
    plan: input.plan,
    amountMYR: expectedAmount,
    receiptDataUrl: input.receiptDataUrl,
    ...(referenceNote ? { referenceNote } : {}),
    status: 'pending',
    createdAt: serverTimestamp(),
    reviewedAt: null,
  };

  const docRef = await addDoc(
    collection(db, PAYMENT_REQUESTS_COLLECTION),
    payload
  );
  const now = new Date();
  return {
    id: docRef.id,
    uid: input.uid,
    email,
    username,
    plan: input.plan,
    amountMYR: expectedAmount,
    receiptDataUrl: input.receiptDataUrl,
    referenceNote,
    status: 'pending',
    createdAtIso: now.toISOString(),
    createdAtMs: now.getTime(),
    reviewedAtIso: null,
  };
}

export async function getUserPaymentRequests(
  uid: string
): Promise<PaymentRequestRecord[]> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db || !uid) return [];
  const q = query(
    collection(db, PAYMENT_REQUESTS_COLLECTION),
    where('uid', '==', uid)
  );
  const snap = await getDocs(q);
  const items: PaymentRequestRecord[] = [];
  snap.forEach((d) => {
    items.push(
      normalizePaymentRequestDoc(d.id, d.data() as Record<string, unknown>)
    );
  });
  return sortPaymentRequestsNewestFirst(items);
}

export function subscribeUserPaymentRequests(
  uid: string,
  onUpdate: (items: PaymentRequestRecord[]) => void
): () => void {
  if (!db || !uid) {
    onUpdate([]);
    return () => {};
  }
  const q = query(
    collection(db, PAYMENT_REQUESTS_COLLECTION),
    where('uid', '==', uid)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: PaymentRequestRecord[] = [];
      snap.forEach((d) => {
        items.push(
          normalizePaymentRequestDoc(d.id, d.data() as Record<string, unknown>)
        );
      });
      onUpdate(sortPaymentRequestsNewestFirst(items));
    },
    () => {
      // Ignore transient listener errors
    }
  );
}

export async function getAllPaymentRequests(): Promise<PaymentRequestRecord[]> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) return [];
  if (!auth?.currentUser || !isOwnerEmail(auth.currentUser.email)) {
    throw new Error('Admin access is restricted to the MedChamp owner account.');
  }
  const snap = await getDocs(collection(db, PAYMENT_REQUESTS_COLLECTION));
  const items: PaymentRequestRecord[] = [];
  snap.forEach((d) => {
    items.push(
      normalizePaymentRequestDoc(d.id, d.data() as Record<string, unknown>)
    );
  });
  return sortPaymentRequestsNewestFirst(items);
}

export async function approvePaymentRequest(
  request: PaymentRequestRecord,
  now: Date = new Date()
): Promise<{
  updatedSubscription: ResolvedSubscription;
  updatedRequest: PaymentRequestRecord;
}> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) {
    throw new Error('Firebase is not connected. Please try again online.');
  }
  if (!auth?.currentUser || !isOwnerEmail(auth.currentUser.email)) {
    throw new Error('Admin access is restricted to the MedChamp owner account.');
  }

  const subRef = doc(db, SUBSCRIPTIONS_COLLECTION, request.uid);
  const reqRef = doc(db, PAYMENT_REQUESTS_COLLECTION, request.id);

  let currentExpiresAt: string | undefined;
  let startedAt = now.toISOString();
  try {
    const subSnap = await getDoc(subRef);
    if (subSnap.exists()) {
      const data = subSnap.data() as Record<string, unknown>;
      currentExpiresAt = normalizeTimestampToIso(data.expiresAt, '');
      startedAt = normalizeTimestampToIso(data.startedAt, now.toISOString());
    }
  } catch {
    // Fall back to now if existing subscription cannot be read
  }

  const nextExpiresAt = computeExtendedExpiresAt(
    currentExpiresAt,
    getPlanDurationDays(request.plan),
    now
  );

  const subPayload: Record<string, unknown> = {
    uid: request.uid,
    email: request.email.trim(),
    ...(request.username?.trim()
      ? { username: request.username.trim().slice(0, 80) }
      : {}),
    plan: request.plan,
    status: 'active',
    startedAt,
    expiresAt: nextExpiresAt,
    updatedAt: serverTimestamp(),
  };

  const batch = writeBatch(db);
  batch.set(subRef, subPayload, { merge: true });
  batch.update(reqRef, {
    status: 'approved',
    reviewedAt: serverTimestamp(),
  });
  await batch.commit();

  const updatedSubscription = resolveSubscriptionState(
    {
      uid: request.uid,
      email: request.email.trim(),
      ...(request.username?.trim()
        ? { username: request.username.trim().slice(0, 80) }
        : {}),
      plan: request.plan,
      status: 'active',
      startedAt,
      expiresAt: nextExpiresAt,
      updatedAt: now.toISOString(),
    },
    now
  );

  const updatedRequest: PaymentRequestRecord = {
    ...request,
    status: 'approved',
    reviewedAtIso: now.toISOString(),
  };

  return { updatedSubscription, updatedRequest };
}

export async function rejectPaymentRequest(
  requestId: string,
  reason = ''
): Promise<{
  requestId: string;
  rejectionReason: string;
  reviewedAtIso: string;
}> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) {
    throw new Error('Firebase is not connected. Please try again online.');
  }
  if (!auth?.currentUser || !isOwnerEmail(auth.currentUser.email)) {
    throw new Error('Admin access is restricted to the MedChamp owner account.');
  }

  const trimmedReason = reason.trim().slice(0, 240);
  const reqRef = doc(db, PAYMENT_REQUESTS_COLLECTION, requestId);
  const payload: Record<string, unknown> = {
    status: 'rejected',
    reviewedAt: serverTimestamp(),
  };
  if (trimmedReason) {
    payload.rejectionReason = trimmedReason;
  }

  await updateDoc(reqRef, payload);

  return {
    requestId,
    rejectionReason: trimmedReason,
    reviewedAtIso: new Date().toISOString(),
  };
}
