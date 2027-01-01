import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, ensureFirebaseInitialized } from '../lib/firebase';
import type { MedChampThemeId } from '../hooks/useTheme';
import type { StudyFormat } from '../types/medchamp';
import { getMYTDayKey } from './leaderboardService';

export const OWNER_EMAIL = 'adamummi12@gmail.com';
export const FOUNDER_EXPIRES_AT = '2099-12-31T23:59:59Z';
export const SUBSCRIPTIONS_COLLECTION = 'subscriptions';
export const WHATSAPP_NUMBER = '60143628397';
export const TRIAL_DURATION_DAYS = 30;
const MS_PER_DAY = 86_400_000;
const MYT_TIME_ZONE = 'Asia/Kuala_Lumpur';

export type SubscriptionPlan =
  | 'free'
  | 'jan_trial'
  | 'monthly'
  | 'semester'
  | 'yearly'
  | 'founder'
  | 'expired';

export type FreemiumPlanId =
  | 'free'
  | 'jan_trial'
  | 'monthly'
  | 'semester'
  | 'yearly'
  | 'founder';

export interface DerivedProAccessState {
  isPro: boolean;
  plan: FreemiumPlanId;
  daysRemaining: number;
  isTrial: boolean;
  isFounder: boolean;
}

export const PRO_STUDY_FORMATS: ReadonlySet<StudyFormat> = new Set<StudyFormat>([
  'OSPE',
  'CLASH',
  'FLASHCARD',
]);

export function isProStudyFormat(format: StudyFormat): boolean {
  return PRO_STUDY_FORMATS.has(format);
}

export function isProTheme(theme: MedChampThemeId): boolean {
  return theme === 'pink-matcha' || theme === 'liquid-chrome';
}

export function resolveFallbackFreeTheme(theme: MedChampThemeId): MedChampThemeId {
  if (theme === 'pink-matcha') return 'pastel-light';
  if (theme === 'liquid-chrome') return 'midnight-dark';
  return theme;
}

export function deriveProAccessState(
  sub: ResolvedSubscription | null,
  isOwner: boolean
): DerivedProAccessState {
  if (isOwner || sub?.isFounder) {
    return {
      isPro: true,
      plan: 'founder',
      daysRemaining: sub?.daysRemaining ?? 9999,
      isTrial: false,
      isFounder: true,
    };
  }
  if (sub?.isActive) {
    const mappedPlan: FreemiumPlanId =
      sub.plan === 'expired' ? 'free' : sub.plan;
    return {
      isPro: true,
      plan: mappedPlan,
      daysRemaining: sub.daysRemaining,
      isTrial: sub.isTrial,
      isFounder: false,
    };
  }
  return {
    isPro: false,
    plan: 'free',
    daysRemaining: 0,
    isTrial: false,
    isFounder: false,
  };
}

export type SubscriptionStatus = 'active' | 'expired';

export type AdminGrantAction = 'monthly' | 'semester' | 'yearly' | 'founder';

export interface SubscriptionDoc {
  uid: string;
  email: string;
  username?: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startedAt: string;
  expiresAt: string;
  updatedAt?: unknown;
}

export interface ResolvedSubscription {
  uid: string;
  email: string;
  username?: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startedAt: string;
  expiresAt: string;
  updatedAtIso: string;
  isActive: boolean;
  isFounder: boolean;
  isTrial: boolean;
  daysRemaining: number;
}

export interface PricingPlanOption {
  id: 'monthly' | 'semester' | 'yearly';
  name: string;
  priceLabel: string;
  periodLabel: string;
  description: string;
  days: number;
  featured?: boolean;
  highlightBadge?: string;
  badge?: string;
  perks: string[];
}

export const PRICING_PLANS: readonly PricingPlanOption[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    priceLabel: 'RM 3',
    periodLabel: '/ month',
    description: 'Flexible month-to-month access',
    days: 30,
    perks: [
      'Full FSRS adaptive spaced repetition queue',
      'All MBBS formats (MTF, SBAQ, SEQ, OSPE, Clash)',
      'RxVault pharmacology & Pharmacy Counter cases',
      'Cohort packs, analytics & cloud sync',
    ],
  },
  {
    id: 'semester',
    name: 'Semester Pass',
    priceLabel: 'RM 15',
    periodLabel: '/ 6 months',
    description: 'RM 2.50/mo',
    days: 180,
    featured: true,
    highlightBadge: 'Most Popular for Med Students',
    perks: [
      'Covers a full 6-month MBBS semester block',
      'Unlimited OSPE stations & mock exam simulator',
      'All future deck updates during your semester',
      'Priority WhatsApp activation & support',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly Pass',
    priceLabel: 'RM 25',
    periodLabel: '/ year',
    description: 'RM 2.08/mo · Save 30%',
    days: 365,
    badge: 'Save 30%',
    perks: [
      'Best value — 12 months uninterrupted revision',
      'Full access across every preclinical & clinical module',
      'RxVault, Leaderboard, Analytics & AnatoLab 3D hub',
      'Saves RM 11 compared to monthly billing',
    ],
  },
] as const;

const VALID_PLANS: ReadonlySet<SubscriptionPlan> = new Set<SubscriptionPlan>([
  'free',
  'jan_trial',
  'monthly',
  'semester',
  'yearly',
  'founder',
  'expired',
]);

export function isOwnerEmail(email: string | null | undefined): boolean {
  return Boolean(email && email.trim().toLowerCase() === OWNER_EMAIL);
}

/**
 * Checks whether the given date falls inside January 2027 in Malaysia Time
 * (Asia/Kuala_Lumpur, UTC+8): 2027-01-01 through 2027-01-31 inclusive.
 */
export function isWithinJanuary2027MYT(date: Date = new Date()): boolean {
  const dayKey = getMYTDayKey(date);
  return dayKey >= '2027-01-01' && dayKey <= '2027-01-31';
}

export function getPlanDisplayLabel(plan: SubscriptionPlan): string {
  switch (plan) {
    case 'free':
      return 'Free Plan';
    case 'jan_trial':
      return 'January Launch Free Trial';
    case 'monthly':
      return 'Monthly Pro';
    case 'semester':
      return 'Semester Pass';
    case 'yearly':
      return 'Yearly Pass';
    case 'founder':
      return 'Founder';
    case 'expired':
    default:
      return 'Expired';
  }
}

export function formatMytExpiryDate(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return '—';
  if (parsed.getUTCFullYear() >= 2099) return 'Lifetime';
  try {
    return new Intl.DateTimeFormat('en-MY', {
      timeZone: MYT_TIME_ZONE,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return isoString.slice(0, 10);
  }
}

export function computeExtendedExpiresAt(
  currentExpiresAt: string | null | undefined,
  daysToAdd: number,
  now: Date = new Date()
): string {
  const nowMs = now.getTime();
  const parsedCurrentMs = currentExpiresAt ? new Date(currentExpiresAt).getTime() : 0;
  const baseMs =
    Number.isFinite(parsedCurrentMs) && parsedCurrentMs > nowMs
      ? parsedCurrentMs
      : nowMs;
  return new Date(baseMs + daysToAdd * MS_PER_DAY).toISOString();
}

export function buildWhatsAppActivationUrl(
  planName: string,
  priceLabel: string,
  email: string | null | undefined
): string {
  const safeEmail = email?.trim() || 'your-email';
  const message = `Hi! I'd like to activate MedChamp ${planName} (${priceLabel}) for my account: ${safeEmail}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function normalizeTimestampToIso(value: unknown, fallbackIso: string): string {
  if (typeof value === 'string' && value.trim()) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  if (value && typeof value === 'object') {
    const maybeTs = value as { toDate?: () => Date; seconds?: number };
    if (typeof maybeTs.toDate === 'function') {
      try {
        const d = maybeTs.toDate();
        if (d instanceof Date && !Number.isNaN(d.getTime())) {
          return d.toISOString();
        }
      } catch {
        // Fall through
      }
    }
    if (typeof maybeTs.seconds === 'number' && Number.isFinite(maybeTs.seconds)) {
      return new Date(maybeTs.seconds * 1000).toISOString();
    }
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return new Date(value).toISOString();
  }
  return fallbackIso;
}

function normalizePlan(value: unknown): SubscriptionPlan {
  const s = String(value || '').trim().toLowerCase() as SubscriptionPlan;
  return VALID_PLANS.has(s) ? s : 'expired';
}

export function createFounderSubscription(
  uid: string,
  email: string,
  username?: string,
  now: Date = new Date()
): ResolvedSubscription {
  const nowIso = now.toISOString();
  const expiresMs = new Date(FOUNDER_EXPIRES_AT).getTime();
  const daysRemaining = Math.max(1, Math.ceil((expiresMs - now.getTime()) / MS_PER_DAY));
  return {
    uid,
    email,
    ...(username ? { username } : {}),
    plan: 'founder',
    status: 'active',
    startedAt: nowIso,
    expiresAt: FOUNDER_EXPIRES_AT,
    updatedAtIso: nowIso,
    isActive: true,
    isFounder: true,
    isTrial: false,
    daysRemaining,
  };
}

export function resolveSubscriptionState(
  raw: SubscriptionDoc,
  now: Date = new Date()
): ResolvedSubscription {
  const nowMs = now.getTime();
  const nowIso = now.toISOString();
  const startedAt = normalizeTimestampToIso(raw.startedAt, nowIso);
  const updatedAtIso = normalizeTimestampToIso(raw.updatedAt, startedAt);
  const normalizedPlan = normalizePlan(raw.plan);
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const username =
    typeof raw.username === 'string' && raw.username.trim()
      ? raw.username.trim()
      : undefined;

  if (isOwnerEmail(email) || normalizedPlan === 'founder') {
    const expiresAt = raw.expiresAt
      ? normalizeTimestampToIso(raw.expiresAt, FOUNDER_EXPIRES_AT)
      : FOUNDER_EXPIRES_AT;
    const expiresMs = new Date(expiresAt).getTime();
    const daysRemaining = Number.isFinite(expiresMs)
      ? Math.max(1, Math.ceil((expiresMs - nowMs) / MS_PER_DAY))
      : 9999;
    return {
      uid: raw.uid,
      email,
      ...(username ? { username } : {}),
      plan: 'founder',
      status: 'active',
      startedAt,
      expiresAt,
      updatedAtIso,
      isActive: true,
      isFounder: true,
      isTrial: false,
      daysRemaining,
    };
  }

  const expiresAt = normalizeTimestampToIso(raw.expiresAt, nowIso);
  const expiresMs = new Date(expiresAt).getTime();
  const isActive =
    normalizedPlan !== 'expired' &&
    raw.status !== 'expired' &&
    Number.isFinite(expiresMs) &&
    expiresMs > nowMs;

  const status: SubscriptionStatus = isActive ? 'active' : 'expired';
  const daysRemaining = isActive
    ? Math.max(1, Math.ceil((expiresMs - nowMs) / MS_PER_DAY))
    : 0;

  return {
    uid: raw.uid,
    email,
    ...(username ? { username } : {}),
    plan: normalizedPlan,
    status,
    startedAt,
    expiresAt,
    updatedAtIso,
    isActive,
    isFounder: false,
    isTrial: normalizedPlan === 'jan_trial',
    daysRemaining,
  };
}

function docDataToSubscriptionDoc(uid: string, data: Record<string, unknown>): SubscriptionDoc {
  const nowIso = new Date().toISOString();
  const plan = normalizePlan(data.plan);
  const status: SubscriptionStatus =
    data.status === 'active' || data.status === 'expired' ? data.status : 'expired';
  return {
    uid: typeof data.uid === 'string' && data.uid ? data.uid : uid,
    email: typeof data.email === 'string' ? data.email : '',
    username:
      typeof data.username === 'string' && data.username.trim()
        ? data.username.trim()
        : undefined,
    plan,
    status,
    startedAt: normalizeTimestampToIso(data.startedAt, nowIso),
    expiresAt: normalizeTimestampToIso(data.expiresAt, nowIso),
    updatedAt: data.updatedAt,
  };
}

export async function ensureUserSubscription(
  user: Pick<User, 'uid' | 'email' | 'displayName'>,
  options?: { username?: string; now?: Date }
): Promise<ResolvedSubscription> {
  const now = options?.now ?? new Date();
  const email = user.email?.trim() || '';
  const username =
    options?.username?.trim() ||
    (user.displayName?.trim() ? user.displayName.trim().slice(0, 80) : undefined);

  if (isOwnerEmail(email)) {
    return createFounderSubscription(user.uid, email, username, now);
  }

  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) {
    if (isWithinJanuary2027MYT(now)) {
      return resolveSubscriptionState(
        {
          uid: user.uid,
          email,
          ...(username ? { username } : {}),
          plan: 'jan_trial',
          status: 'active',
          startedAt: now.toISOString(),
          expiresAt: new Date(now.getTime() + TRIAL_DURATION_DAYS * MS_PER_DAY).toISOString(),
        },
        now
      );
    }
    return resolveSubscriptionState(
      {
        uid: user.uid,
        email,
        ...(username ? { username } : {}),
        plan: 'expired',
        status: 'expired',
        startedAt: now.toISOString(),
        expiresAt: now.toISOString(),
      },
      now
    );
  }

  const ref = doc(db, SUBSCRIPTIONS_COLLECTION, user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const parsed = docDataToSubscriptionDoc(
        user.uid,
        snap.data() as Record<string, unknown>
      );
      return resolveSubscriptionState(parsed, now);
    }
  } catch {
    // If read fails transiently, fall through to trial check gracefully
  }

  const startedAt = now.toISOString();
  if (isWithinJanuary2027MYT(now)) {
    const expiresAt = new Date(
      now.getTime() + TRIAL_DURATION_DAYS * MS_PER_DAY
    ).toISOString();
    const payload: Record<string, unknown> = {
      uid: user.uid,
      email,
      ...(username ? { username } : {}),
      plan: 'jan_trial',
      status: 'active',
      startedAt,
      expiresAt,
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(ref, payload);
    } catch {
      // Fail gracefully without crashing the app if rules/network reject write
    }
    return resolveSubscriptionState(
      {
        uid: user.uid,
        email,
        ...(username ? { username } : {}),
        plan: 'jan_trial',
        status: 'active',
        startedAt,
        expiresAt,
      },
      now
    );
  }

  // Signed up Feb 1, 2027 or later: best-effort register expired doc so admin can activate
  const expiredPayload: Record<string, unknown> = {
    uid: user.uid,
    email,
    ...(username ? { username } : {}),
    plan: 'expired',
    status: 'expired',
    startedAt,
    expiresAt: startedAt,
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(ref, expiredPayload);
  } catch {
    // Never block user from seeing the Pricing / Upgrade gate
  }
  return resolveSubscriptionState(
    {
      uid: user.uid,
      email,
      ...(username ? { username } : {}),
      plan: 'expired',
      status: 'expired',
      startedAt,
      expiresAt: startedAt,
    },
    now
  );
}

export function subscribeUserSubscription(
  uid: string,
  email: string | null | undefined,
  onUpdate: (sub: ResolvedSubscription) => void
): () => void {
  if (isOwnerEmail(email)) {
    onUpdate(createFounderSubscription(uid, email?.trim() || OWNER_EMAIL));
    return () => {};
  }
  if (!db) {
    return () => {};
  }
  const ref = doc(db, SUBSCRIPTIONS_COLLECTION, uid);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) return;
      const parsed = docDataToSubscriptionDoc(
        uid,
        snap.data() as Record<string, unknown>
      );
      onUpdate(resolveSubscriptionState(parsed));
    },
    () => {
      // Ignore transient listener errors
    }
  );
}

export async function fetchAllSubscriptions(): Promise<ResolvedSubscription[]> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) return [];
  if (!auth?.currentUser || !isOwnerEmail(auth.currentUser.email)) {
    throw new Error('Admin access is restricted to the MedChamp owner account.');
  }

  const snap = await getDocs(collection(db, SUBSCRIPTIONS_COLLECTION));
  const now = new Date();
  const rows: ResolvedSubscription[] = [];
  snap.forEach((d) => {
    const parsed = docDataToSubscriptionDoc(
      d.id,
      d.data() as Record<string, unknown>
    );
    rows.push(resolveSubscriptionState(parsed, now));
  });

  rows.sort((a, b) => {
    const bt = new Date(b.updatedAtIso || b.startedAt).getTime() || 0;
    const at = new Date(a.updatedAtIso || a.startedAt).getTime() || 0;
    return bt - at;
  });
  return rows;
}

export async function adminGrantSubscriptionPlan(
  target: {
    uid: string;
    email: string;
    username?: string;
    startedAt?: string;
    expiresAt?: string;
  },
  action: AdminGrantAction,
  now: Date = new Date()
): Promise<ResolvedSubscription> {
  const ready = await ensureFirebaseInitialized();
  if (!ready || !db) {
    throw new Error('Firebase is not connected. Please try again online.');
  }
  if (!auth?.currentUser || !isOwnerEmail(auth.currentUser.email)) {
    throw new Error('Admin access is restricted to the MedChamp owner account.');
  }

  let nextExpiresAt: string;
  if (action === 'founder') {
    nextExpiresAt = FOUNDER_EXPIRES_AT;
  } else {
    const days =
      action === 'monthly' ? 30 : action === 'semester' ? 180 : 365;
    nextExpiresAt = computeExtendedExpiresAt(target.expiresAt, days, now);
  }

  const startedAt = target.startedAt
    ? normalizeTimestampToIso(target.startedAt, now.toISOString())
    : now.toISOString();

  const ref = doc(db, SUBSCRIPTIONS_COLLECTION, target.uid);
  const payload: Record<string, unknown> = {
    uid: target.uid,
    email: target.email.trim(),
    ...(target.username?.trim() ? { username: target.username.trim().slice(0, 80) } : {}),
    plan: action,
    status: 'active',
    startedAt,
    expiresAt: nextExpiresAt,
    updatedAt: serverTimestamp(),
  };

  await setDoc(ref, payload, { merge: true });

  return resolveSubscriptionState(
    {
      uid: target.uid,
      email: target.email.trim(),
      ...(target.username?.trim() ? { username: target.username.trim().slice(0, 80) } : {}),
      plan: action,
      status: 'active',
      startedAt,
      expiresAt: nextExpiresAt,
      updatedAt: now.toISOString(),
    },
    now
  );
}
