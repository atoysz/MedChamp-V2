import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  where,
  type Query,
  type DocumentData,
} from 'firebase/firestore';
import { auth, db, ensureFirebaseInitialized } from '../lib/firebase';
import { isValidProfilePhotoDataUrl } from '../utils/imageCompress';

export type YearTag =
  | 'Year 1'
  | 'Year 2'
  | 'Year 3'
  | 'Clinical'
  | 'HO/MO'
  | 'Med Student';

export const SELECTABLE_YEAR_TAGS: readonly Exclude<YearTag, 'Med Student'>[] = [
  'Year 1',
  'Year 2',
  'Year 3',
  'Clinical',
  'HO/MO',
] as const;

export const VALID_YEAR_TAGS: ReadonlySet<YearTag> = new Set<YearTag>([
  'Year 1',
  'Year 2',
  'Year 3',
  'Clinical',
  'HO/MO',
  'Med Student',
]);

export type LeaderboardPeriod = 'daily' | 'monthly' | 'allTime';

export interface AvatarSwatch {
  id: string;
  label: string;
  hex: string;
}

export const AVATAR_COLOR_SWATCHES: readonly AvatarSwatch[] = [
  { id: 'cobalt', label: 'Cobalt', hex: '#4F86E8' },
  { id: 'emerald', label: 'Emerald', hex: '#10B981' },
  { id: 'violet', label: 'Violet', hex: '#8B5CF6' },
  { id: 'rose', label: 'Rose', hex: '#F43F5E' },
  { id: 'amber', label: 'Amber', hex: '#F59E0B' },
  { id: 'teal', label: 'Teal', hex: '#0D9488' },
] as const;

export const DEFAULT_AVATAR_COLOR = AVATAR_COLOR_SWATCHES[0].hex;
export const USERNAME_REGEX = /^[A-Za-z0-9_ ]{3,20}$/;
export const XP_AWARD_MIN_INTERVAL_MS = 1200;

export interface LeaderboardProfile {
  uid: string;
  username: string;
  yearTag: YearTag;
  avatarColor: string;
  photoDataUrl?: string;
  isAnonymous: boolean;
  anonCode: string;
  dayKey: string;
  dailyXp: number;
  dailyCards: number;
  monthKey: string;
  monthlyXp: number;
  monthlyCards: number;
  allTimeXp: number;
  allTimeCards: number;
  streakDays: number;
  updatedAt: number;
}

export interface SaveLeaderboardProfileInput {
  username: string;
  yearTag: YearTag;
  avatarColor: string;
  /** undefined preserves existing photo, null or "" removes it, valid data URL replaces it. */
  photoDataUrl?: string | null;
  isAnonymous: boolean;
  streakDays?: number;
}

const LEADERBOARD_COLLECTION = 'leaderboard';
const MYT_TIME_ZONE = 'Asia/Kuala_Lumpur';
const MYT_OFFSET_MS = 8 * 60 * 60 * 1000;

const lastXpAwardAtByUid = new Map<string, number>();

export function resetXpAwardCooldown(uid?: string): void {
  if (uid) {
    lastXpAwardAtByUid.delete(uid);
  } else {
    lastXpAwardAtByUid.clear();
  }
}

function getMytDateParts(date: Date = new Date()): {
  year: string;
  month: string;
  day: string;
  hour: number;
  minute: number;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: MYT_TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    const parts = formatter.formatToParts(date);
    const map: Record<string, string> = {};
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = p.value;
    }
    if (map.year && map.month && map.day) {
      return {
        year: map.year,
        month: map.month,
        day: map.day,
        hour: Number(map.hour ?? 0) % 24,
        minute: Number(map.minute ?? 0) % 60,
      };
    }
  } catch {
    // Fallback to fixed UTC+8 offset (Malaysia does not observe DST)
  }

  const shifted = new Date(date.getTime() + MYT_OFFSET_MS);
  return {
    year: String(shifted.getUTCFullYear()),
    month: String(shifted.getUTCMonth() + 1).padStart(2, '0'),
    day: String(shifted.getUTCDate()).padStart(2, '0'),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

/**
 * Returns today's date key in Malaysia Time (Asia/Kuala_Lumpur, UTC+8) as "YYYY-MM-DD".
 */
export function getMYTDayKey(date: Date = new Date()): string {
  const { year, month, day } = getMytDateParts(date);
  return `${year}-${month}-${day}`;
}

/**
 * Returns the current month key in Malaysia Time (Asia/Kuala_Lumpur, UTC+8) as "YYYY-MM".
 */
export function getMYTMonthKey(date: Date = new Date()): string {
  const { year, month } = getMytDateParts(date);
  return `${year}-${month}`;
}

/**
 * Returns remaining hours & minutes until the next Malaysia Time (00:00 MYT) reset.
 */
export function getMYTTimeUntilMidnight(date: Date = new Date()): {
  hours: number;
  minutes: number;
  formatted: string;
} {
  const { hour, minute } = getMytDateParts(date);
  const totalMinutesLeft = Math.max(1, 24 * 60 - (hour * 60 + minute));
  const hours = Math.floor(totalMinutesLeft / 60);
  const minutes = totalMinutesLeft % 60;
  const formatted = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  return { hours, minutes, formatted };
}

/**
 * Derives a stable, privacy-safe 4-digit anonymous tag ("1000"-"9999") from a UID.
 */
export function deriveAnonCode(uid: string): string {
  let hash = 2166136261;
  for (let i = 0; i < uid.length; i += 1) {
    hash ^= uid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + ((hash >>> 0) % 9000);
  return String(num);
}

/**
 * Validates and normalizes a MedChamp nickname (3-20 chars, letters/numbers/underscores/spaces, never an email).
 */
export function validateUsername(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = raw.trim().replace(/\s+/g, ' ');
  if (normalized.length < 3) {
    return {
      valid: false,
      normalized,
      error: 'Nickname must be at least 3 characters.',
    };
  }
  if (normalized.length > 20) {
    return {
      valid: false,
      normalized,
      error: 'Nickname must be 20 characters or fewer.',
    };
  }
  if (normalized.includes('@')) {
    return {
      valid: false,
      normalized,
      error: 'Please use a nickname, not an email address.',
    };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Use only letters, numbers, underscores, or spaces.',
    };
  }
  return { valid: true, normalized };
}

/**
 * Builds a clean suggested nickname from a Firebase displayName (never uses email).
 * Prefers the first valid 3+ char token (so titles like "Dr. Farhana" suggest "Farhana").
 */
export function suggestUsernameFromDisplayName(
  displayName: string | null | undefined
): string {
  const tokens = (displayName || '').trim().split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    if (token.includes('@')) continue;
    const cleaned = token.replace(/[^A-Za-z0-9_]/g, '').slice(0, 20);
    if (cleaned.length >= 3) return cleaned;
  }
  return '';
}

export function getPublicDisplayName(
  entry: Pick<LeaderboardProfile, 'username' | 'isAnonymous' | 'anonCode'>
): string {
  if (entry.isAnonymous) {
    return `MedChamp #${entry.anonCode}`;
  }
  return entry.username;
}

export function getAvatarInitials(
  entry: Pick<LeaderboardProfile, 'username' | 'isAnonymous' | 'anonCode'>
): string {
  if (entry.isAnonymous) {
    return `#${entry.anonCode.slice(-2)}`;
  }
  const parts = entry.username.trim().split(/[\s_]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return entry.username.trim().slice(0, 2).toUpperCase() || 'MC';
}

export function sanitizePhotoDataUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  return isValidProfilePhotoDataUrl(trimmed) ? trimmed : undefined;
}

/**
 * Returns the custom profile photo only when the user is not in Anonymous Mode.
 */
export function getVisibleAvatarPhoto(
  entry: Pick<LeaderboardProfile, 'photoDataUrl' | 'isAnonymous'> | null | undefined
): string | undefined {
  if (!entry || entry.isAnonymous) return undefined;
  return sanitizePhotoDataUrl(entry.photoDataUrl);
}

function sanitizeAvatarColor(raw: unknown): string {
  if (typeof raw === 'string' && /^#[0-9A-Fa-f]{6}$/.test(raw.trim())) {
    return raw.trim();
  }
  return DEFAULT_AVATAR_COLOR;
}

function sanitizeYearTag(raw: unknown): YearTag {
  if (typeof raw === 'string' && VALID_YEAR_TAGS.has(raw as YearTag)) {
    return raw as YearTag;
  }
  return 'Med Student';
}

function clampNonNegInt(val: unknown, max: number): number {
  const n = Math.floor(Number(val) || 0);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(max, n);
}

export function normalizeLeaderboardDoc(
  uid: string,
  raw: Record<string, unknown>
): LeaderboardProfile {
  const fallbackDay = getMYTDayKey();
  const fallbackMonth = getMYTMonthKey();
  const rawName = typeof raw.username === 'string' ? raw.username : '';
  const checked = validateUsername(rawName);
  const anonCode =
    typeof raw.anonCode === 'string' && /^[0-9]{4}$/.test(raw.anonCode)
      ? raw.anonCode
      : deriveAnonCode(uid);

  const dayKey =
    typeof raw.dayKey === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.dayKey)
      ? raw.dayKey
      : fallbackDay;
  const monthKey =
    typeof raw.monthKey === 'string' && /^[0-9]{4}-[0-9]{2}$/.test(raw.monthKey)
      ? raw.monthKey
      : fallbackMonth;

  const photoDataUrl = sanitizePhotoDataUrl(raw.photoDataUrl);

  return {
    uid,
    username: checked.valid ? checked.normalized : 'MedChamp',
    yearTag: sanitizeYearTag(raw.yearTag),
    avatarColor: sanitizeAvatarColor(raw.avatarColor),
    ...(photoDataUrl ? { photoDataUrl } : {}),
    isAnonymous: Boolean(raw.isAnonymous),
    anonCode,
    dayKey,
    dailyXp: clampNonNegInt(raw.dailyXp, 100_000),
    dailyCards: clampNonNegInt(raw.dailyCards, 10_000),
    monthKey,
    monthlyXp: clampNonNegInt(raw.monthlyXp, 1_000_000),
    monthlyCards: clampNonNegInt(raw.monthlyCards, 100_000),
    allTimeXp: clampNonNegInt(raw.allTimeXp, 100_000_000),
    allTimeCards: clampNonNegInt(raw.allTimeCards, 10_000_000),
    streakDays: clampNonNegInt(raw.streakDays, 36_500),
    updatedAt: clampNonNegInt(raw.updatedAt, Date.now() + 60_000) || Date.now(),
  };
}

/**
 * Pure MYT rollover calculation for daily/monthly/all-time XP and cards.
 */
export function computeNextXpStats(
  existing: Partial<LeaderboardProfile> | null | undefined,
  xpDelta: number,
  cardsDelta: number,
  now: Date = new Date()
): Pick<
  LeaderboardProfile,
  | 'dayKey'
  | 'dailyXp'
  | 'dailyCards'
  | 'monthKey'
  | 'monthlyXp'
  | 'monthlyCards'
  | 'allTimeXp'
  | 'allTimeCards'
  | 'updatedAt'
> {
  const safeXp = clampNonNegInt(xpDelta, 10_000);
  const safeCards = clampNonNegInt(cardsDelta, 500);
  const todayKey = getMYTDayKey(now);
  const monthKey = getMYTMonthKey(now);

  const sameDay = existing?.dayKey === todayKey;
  const sameMonth = existing?.monthKey === monthKey;

  const dailyXp = clampNonNegInt(
    (sameDay ? existing?.dailyXp ?? 0 : 0) + safeXp,
    100_000
  );
  const dailyCards = clampNonNegInt(
    (sameDay ? existing?.dailyCards ?? 0 : 0) + safeCards,
    10_000
  );

  const monthlyXp = clampNonNegInt(
    (sameMonth ? existing?.monthlyXp ?? 0 : 0) + safeXp,
    1_000_000
  );
  const monthlyCards = clampNonNegInt(
    (sameMonth ? existing?.monthlyCards ?? 0 : 0) + safeCards,
    100_000
  );

  const allTimeXp = clampNonNegInt(
    (existing?.allTimeXp ?? 0) + safeXp,
    100_000_000
  );
  const allTimeCards = clampNonNegInt(
    (existing?.allTimeCards ?? 0) + safeCards,
    10_000_000
  );

  return {
    dayKey: todayKey,
    dailyXp,
    dailyCards,
    monthKey,
    monthlyXp,
    monthlyCards,
    allTimeXp,
    allTimeCards,
    updatedAt: now.getTime(),
  };
}

export function getPeriodXp(
  entry: LeaderboardProfile,
  period: LeaderboardPeriod,
  now: Date = new Date()
): number {
  if (period === 'daily') {
    return entry.dayKey === getMYTDayKey(now) ? entry.dailyXp : 0;
  }
  if (period === 'monthly') {
    return entry.monthKey === getMYTMonthKey(now) ? entry.monthlyXp : 0;
  }
  return entry.allTimeXp;
}

export function getPeriodCards(
  entry: LeaderboardProfile,
  period: LeaderboardPeriod,
  now: Date = new Date()
): number {
  if (period === 'daily') {
    return entry.dayKey === getMYTDayKey(now) ? entry.dailyCards : 0;
  }
  if (period === 'monthly') {
    return entry.monthKey === getMYTMonthKey(now) ? entry.monthlyCards : 0;
  }
  return entry.allTimeCards;
}

export function sortLeaderboardEntries(
  entries: LeaderboardProfile[],
  period: LeaderboardPeriod,
  maxResults = 50,
  now: Date = new Date()
): LeaderboardProfile[] {
  const todayKey = getMYTDayKey(now);
  const monthKey = getMYTMonthKey(now);

  const scoped = entries.filter((e) => {
    if (period === 'daily') return e.dayKey === todayKey;
    if (period === 'monthly') return e.monthKey === monthKey;
    return true;
  });

  return [...scoped]
    .sort((a, b) => {
      const xpDiff = getPeriodXp(b, period, now) - getPeriodXp(a, period, now);
      if (xpDiff !== 0) return xpDiff;
      const cardDiff =
        getPeriodCards(b, period, now) - getPeriodCards(a, period, now);
      if (cardDiff !== 0) return cardDiff;
      return a.updatedAt - b.updatedAt;
    })
    .slice(0, maxResults);
}

/**
 * Fetches a user's public leaderboard profile document, or null if it does not exist yet.
 */
export async function getUserLeaderboardProfile(
  uid: string
): Promise<LeaderboardProfile | null> {
  if (!uid) return null;
  if (!db) {
    await ensureFirebaseInitialized();
  }
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, LEADERBOARD_COLLECTION, uid));
    if (!snap.exists()) return null;
    return normalizeLeaderboardDoc(uid, snap.data() as Record<string, unknown>);
  } catch (err) {
    console.warn('[MedChamp Leaderboard] Unable to fetch user profile:', err);
    return null;
  }
}

/**
 * Creates or updates the signed-in user's leaderboard profile safely with merge: true.
 * Never stores user email.
 */
export async function saveUserLeaderboardProfile(
  uid: string,
  input: SaveLeaderboardProfileInput
): Promise<LeaderboardProfile> {
  if (!uid) {
    throw new Error('Sign in to save your leaderboard profile.');
  }
  const checked = validateUsername(input.username);
  if (!checked.valid) {
    throw new Error(checked.error || 'Please enter a valid nickname.');
  }
  if (!db) {
    await ensureFirebaseInitialized();
  }
  if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) {
    throw new Error('Please sign in with Google to save your leaderboard profile.');
  }

  const ref = doc(db, LEADERBOARD_COLLECTION, uid);
  let existing: LeaderboardProfile | null = null;
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      existing = normalizeLeaderboardDoc(uid, snap.data() as Record<string, unknown>);
    }
  } catch {
    // Proceed with fresh defaults if read fails
  }

  const now = new Date();
  const todayKey = getMYTDayKey(now);
  const monthKey = getMYTMonthKey(now);
  const sameDay = existing?.dayKey === todayKey;
  const sameMonth = existing?.monthKey === monthKey;

  let nextPhoto: string | undefined;
  if (input.photoDataUrl === undefined) {
    nextPhoto = existing?.photoDataUrl;
  } else if (input.photoDataUrl === null || input.photoDataUrl === '') {
    nextPhoto = undefined;
  } else {
    const validatedPhoto = sanitizePhotoDataUrl(input.photoDataUrl);
    if (!validatedPhoto) {
      throw new Error('Invalid profile photo format or size. Please re-upload your photo.');
    }
    nextPhoto = validatedPhoto;
  }

  const payload: LeaderboardProfile = {
    uid,
    username: checked.normalized,
    yearTag: sanitizeYearTag(input.yearTag),
    avatarColor: sanitizeAvatarColor(input.avatarColor),
    ...(nextPhoto ? { photoDataUrl: nextPhoto } : {}),
    isAnonymous: Boolean(input.isAnonymous),
    anonCode: existing?.anonCode || deriveAnonCode(uid),
    dayKey: todayKey,
    dailyXp: sameDay ? existing?.dailyXp ?? 0 : 0,
    dailyCards: sameDay ? existing?.dailyCards ?? 0 : 0,
    monthKey,
    monthlyXp: sameMonth ? existing?.monthlyXp ?? 0 : 0,
    monthlyCards: sameMonth ? existing?.monthlyCards ?? 0 : 0,
    allTimeXp: existing?.allTimeXp ?? 0,
    allTimeCards: existing?.allTimeCards ?? 0,
    streakDays: clampNonNegInt(
      input.streakDays ?? existing?.streakDays ?? 0,
      36_500
    ),
    updatedAt: now.getTime(),
  };

  // Full document write so removing photoDataUrl deletes the field in Firestore.
  await setDoc(ref, payload);
  return payload;
}

/**
 * Resets all XP, card counts, and streakDays to 0 while keeping the user's profile intact.
 */
export async function resetLeaderboardProgress(
  uid: string
): Promise<LeaderboardProfile | null> {
  if (!uid) return null;
  if (!db) {
    await ensureFirebaseInitialized();
  }
  if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) {
    return null;
  }

  const ref = doc(db, LEADERBOARD_COLLECTION, uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;

  const existing = normalizeLeaderboardDoc(uid, snap.data() as Record<string, unknown>);
  const now = new Date();
  const resetDoc: LeaderboardProfile = {
    uid,
    username: existing.username,
    yearTag: existing.yearTag,
    avatarColor: existing.avatarColor,
    ...(existing.photoDataUrl ? { photoDataUrl: existing.photoDataUrl } : {}),
    isAnonymous: existing.isAnonymous,
    anonCode: existing.anonCode || deriveAnonCode(uid),
    dayKey: getMYTDayKey(now),
    dailyXp: 0,
    dailyCards: 0,
    monthKey: getMYTMonthKey(now),
    monthlyXp: 0,
    monthlyCards: 0,
    allTimeXp: 0,
    allTimeCards: 0,
    streakDays: 0,
    updatedAt: now.getTime(),
  };

  await setDoc(ref, resetDoc);
  return resetDoc;
}

/**
 * Permanently deletes the signed-in user's leaderboard profile document.
 */
export async function deleteLeaderboardProfile(uid: string): Promise<void> {
  if (!uid) return;
  if (!db) {
    await ensureFirebaseInitialized();
  }
  if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) {
    return;
  }
  try {
    await deleteDoc(doc(db, LEADERBOARD_COLLECTION, uid));
  } catch (err) {
    const code = String((err as { code?: string })?.code || '').toLowerCase();
    if (code === 'not-found') return;
    throw err;
  }
}

/**
 * Awards XP and reviewed cards to the signed-in user's leaderboard/{uid} document,
 * rolling over MYT daily/monthly counters automatically and enforcing a 1.2s spam guard.
 * Fails silently when signed out or offline.
 */
export async function awardStudyXp(
  uid: string | null | undefined,
  xpDelta: number,
  cardsDelta: number,
  options?: {
    streakDays?: number;
    bypassCooldown?: boolean;
    now?: Date;
  }
): Promise<LeaderboardProfile | null> {
  if (!uid) return null;
  const safeXp = clampNonNegInt(xpDelta, 10_000);
  const safeCards = clampNonNegInt(cardsDelta, 500);
  if (safeXp === 0 && safeCards === 0) return null;

  const now = options?.now ?? new Date();
  const nowMs = now.getTime();
  if (!options?.bypassCooldown) {
    const prevAward = lastXpAwardAtByUid.get(uid) ?? 0;
    if (nowMs - prevAward < XP_AWARD_MIN_INTERVAL_MS) {
      return null;
    }
  }
  lastXpAwardAtByUid.set(uid, nowMs);

  try {
    if (!db) {
      await ensureFirebaseInitialized();
    }
    if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) {
      return null;
    }

    const ref = doc(db, LEADERBOARD_COLLECTION, uid);
    const snap = await getDoc(ref);
    const existing = snap.exists()
      ? normalizeLeaderboardDoc(uid, snap.data() as Record<string, unknown>)
      : null;

    const stats = computeNextXpStats(existing, safeXp, safeCards, now);

    const nextDoc: LeaderboardProfile = {
      uid,
      username: existing?.username || 'MedChamp',
      yearTag: existing?.yearTag || 'Med Student',
      avatarColor: existing?.avatarColor || DEFAULT_AVATAR_COLOR,
      ...(existing?.photoDataUrl ? { photoDataUrl: existing.photoDataUrl } : {}),
      isAnonymous: existing ? existing.isAnonymous : true,
      anonCode: existing?.anonCode || deriveAnonCode(uid),
      streakDays: clampNonNegInt(
        options?.streakDays ?? existing?.streakDays ?? 0,
        36_500
      ),
      ...stats,
    };

    await setDoc(ref, nextDoc, { merge: true });
    return nextDoc;
  } catch {
    // Fail silently if user is offline or permissions are unavailable
    return null;
  }
}

function isMissingIndexError(err: unknown): boolean {
  const code = String((err as { code?: string })?.code || '').toLowerCase();
  const msg = String(err instanceof Error ? err.message : err || '').toLowerCase();
  return (
    code === 'failed-precondition' ||
    msg.includes('requires an index') ||
    msg.includes('create_composite')
  );
}

function extractIndexUrl(err: unknown): string | null {
  const msg = String(err instanceof Error ? err.message : err || '');
  const match = msg.match(/https:\/\/console\.firebase\.google\.com\/[^\s"']+/);
  return match ? match[0] : null;
}

/**
 * Fetches Top N leaderboard entries for Today (MYT), This Month (MYT), or All-Time.
 * Gracefully falls back to client-side sorting if a composite Firestore index is not yet created.
 */
export async function fetchLeaderboard(
  period: LeaderboardPeriod,
  maxResults = 50
): Promise<LeaderboardProfile[]> {
  if (!db) {
    await ensureFirebaseInitialized();
  }
  if (!db) return [];

  const colRef = collection(db, LEADERBOARD_COLLECTION);
  const now = new Date();
  const todayKey = getMYTDayKey(now);
  const monthKey = getMYTMonthKey(now);

  let primaryQuery: Query<DocumentData>;
  if (period === 'daily') {
    primaryQuery = query(
      colRef,
      where('dayKey', '==', todayKey),
      orderBy('dailyXp', 'desc'),
      limit(maxResults)
    );
  } else if (period === 'monthly') {
    primaryQuery = query(
      colRef,
      where('monthKey', '==', monthKey),
      orderBy('monthlyXp', 'desc'),
      limit(maxResults)
    );
  } else {
    primaryQuery = query(
      colRef,
      orderBy('allTimeXp', 'desc'),
      limit(maxResults)
    );
  }

  try {
    const snap = await getDocs(primaryQuery);
    const items = snap.docs.map((d) =>
      normalizeLeaderboardDoc(d.id, d.data() as Record<string, unknown>)
    );
    return sortLeaderboardEntries(items, period, maxResults, now);
  } catch (err) {
    if (isMissingIndexError(err)) {
      const indexUrl = extractIndexUrl(err);
      if (indexUrl) {
        console.warn(
          `[MedChamp Leaderboard] Missing Firestore composite index for "${period}" query. Create it here:\n${indexUrl}`
        );
      } else {
        console.warn(
          `[MedChamp Leaderboard] Missing Firestore composite index for "${period}" query — using client-side fallback sort.`,
          err
        );
      }

      try {
        const fallbackQuery =
          period === 'daily'
            ? query(colRef, where('dayKey', '==', todayKey))
            : period === 'monthly'
              ? query(colRef, where('monthKey', '==', monthKey))
              : colRef;
        const fallbackSnap = await getDocs(fallbackQuery);
        const items = fallbackSnap.docs.map((d) =>
          normalizeLeaderboardDoc(d.id, d.data() as Record<string, unknown>)
        );
        return sortLeaderboardEntries(items, period, maxResults, now);
      } catch (fallbackErr) {
        console.warn(
          '[MedChamp Leaderboard] Fallback leaderboard fetch failed:',
          fallbackErr
        );
        return [];
      }
    }

    console.warn('[MedChamp Leaderboard] Unable to load leaderboard:', err);
    return [];
  }
}
