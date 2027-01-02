import type {
  ActiveSessionCursor,
  FilterConfig,
  ReviewStateRecord,
  StudyCard,
  StudyFormat,
  StudyQueueFilter,
} from '../types/medchamp';
import { isReviewDue, rankDueCardsByFsrsUrgency } from './fsrs';

export const REVIEW_STATES_LOCAL_KEY = 'medchamp_review_states_v1';
export const ACTIVE_SESSION_KEY_PREFIX = 'medchamp_active_session_';

export function isCardAnswered(state?: ReviewStateRecord): boolean {
  return Boolean(
    state &&
      (state.answered ||
        (state.attempts ?? 0) > 0 ||
        (state.lastReviewedAt ?? 0) > 0)
  );
}

export function mergeSingleReviewState(
  current: ReviewStateRecord | undefined,
  incoming: ReviewStateRecord
): ReviewStateRecord {
  const normIncoming: ReviewStateRecord = {
    ...incoming,
    answered: isCardAnswered(incoming),
  };
  if (!current) return normIncoming;

  const normCurrent: ReviewStateRecord = {
    ...current,
    answered: isCardAnswered(current),
  };

  const curTs = Number(normCurrent.lastReviewedAt) || 0;
  const incTs = Number(normIncoming.lastReviewedAt) || 0;
  if (incTs > curTs) return normIncoming;
  if (curTs > incTs) return normCurrent;

  const curAttempts = Number(normCurrent.attempts) || 0;
  const incAttempts = Number(normIncoming.attempts) || 0;
  if (incAttempts > curAttempts) return normIncoming;
  return normCurrent;
}

/**
 * Safely merges review state maps so an older cloud/IDB snapshot can never
 * overwrite a newer local answer.
 */
export function mergeReviewStatesSafe(
  currentMap: Readonly<Record<string, ReviewStateRecord>>,
  incomingMap: Readonly<Record<string, ReviewStateRecord>>
): Record<string, ReviewStateRecord> {
  const merged: Record<string, ReviewStateRecord> = {};
  for (const [id, st] of Object.entries(currentMap)) {
    merged[id] = { ...st, answered: isCardAnswered(st) };
  }
  for (const [id, st] of Object.entries(incomingMap)) {
    merged[id] = mergeSingleReviewState(merged[id], st);
  }
  return merged;
}

export function loadReviewStatesFromLocalStorage(): Record<
  string,
  ReviewStateRecord
> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(REVIEW_STATES_LOCAL_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const result: Record<string, ReviewStateRecord> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (val && typeof val === 'object') {
        const rec = val as ReviewStateRecord;
        result[key] = { ...rec, answered: isCardAnswered(rec) };
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveReviewStatesToLocalStorage(
  states: Readonly<Record<string, ReviewStateRecord>>
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REVIEW_STATES_LOCAL_KEY, JSON.stringify(states));
  } catch {
    // Ignore quota or restricted storage errors
  }
}

export function clearReviewStatesFromLocalStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(REVIEW_STATES_LOCAL_KEY);
  } catch {
    // Ignore restricted storage errors
  }
}

export function sanitizeScopeKey(scopeKey: string): string {
  const cleaned = String(scopeKey || 'default')
    .trim()
    .replace(/[^a-zA-Z0-9:_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  return (cleaned || 'default').slice(0, 120);
}

export function buildActiveSessionStorageKey(scopeKey: string): string {
  return `${ACTIVE_SESSION_KEY_PREFIX}${sanitizeScopeKey(scopeKey)}`;
}

export function buildDeckScopeKey(prefix: string, identifier: string): string {
  return sanitizeScopeKey(`${prefix}:${identifier}`);
}

export function buildPracticeFormatScopeKey(
  format: StudyFormat,
  filters: FilterConfig
): string {
  const flags = [
    filters.highYieldOnly ? 'hy' : '',
    filters.weakOnly ? 'wk' : '',
    filters.queueFilter ?? 'due',
  ]
    .filter(Boolean)
    .join('-');
  return buildDeckScopeKey(
    'practice',
    `${format}:${filters.semester}:${filters.module}:${filters.discipline}:${filters.lectureId}:${flags}`
  );
}

export function loadActiveSessionCursor(
  scopeKey: string
): ActiveSessionCursor | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(buildActiveSessionStorageKey(scopeKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveSessionCursor>;
    if (!parsed || !Array.isArray(parsed.queueIds)) return null;
    const queueIds = parsed.queueIds.filter(
      (id): id is string => typeof id === 'string' && id.length > 0
    );
    const answeredIds = Array.isArray(parsed.answeredIds)
      ? parsed.answeredIds.filter(
          (id): id is string => typeof id === 'string' && id.length > 0
        )
      : [];
    const currentIndex =
      typeof parsed.currentIndex === 'number' && Number.isFinite(parsed.currentIndex)
        ? Math.max(0, Math.floor(parsed.currentIndex))
        : 0;
    const updatedAt =
      typeof parsed.updatedAt === 'number' && Number.isFinite(parsed.updatedAt)
        ? parsed.updatedAt
        : 0;
    return {
      scopeKey: sanitizeScopeKey(scopeKey),
      queueIds,
      currentIndex,
      answeredIds,
      updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveActiveSessionCursor(
  scopeKey: string,
  cursor: Omit<ActiveSessionCursor, 'scopeKey'> & { scopeKey?: string }
): void {
  if (typeof window === 'undefined') return;
  try {
    const normalized: ActiveSessionCursor = {
      scopeKey: sanitizeScopeKey(scopeKey),
      queueIds: Array.from(new Set(cursor.queueIds)),
      currentIndex: Math.max(0, Math.floor(cursor.currentIndex)),
      answeredIds: Array.from(new Set(cursor.answeredIds)),
      updatedAt: Number.isFinite(cursor.updatedAt) ? cursor.updatedAt : Date.now(),
    };
    window.localStorage.setItem(
      buildActiveSessionStorageKey(scopeKey),
      JSON.stringify(normalized)
    );
  } catch {
    // Ignore quota or restricted storage errors
  }
}

export function clearActiveSessionCursor(scopeKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(buildActiveSessionStorageKey(scopeKey));
  } catch {
    // Ignore restricted storage errors
  }
}

export function clearActiveSessionCursorsByPrefix(scopeKeyPrefix: string): void {
  if (typeof window === 'undefined') return;
  try {
    const fullPrefix = `${ACTIVE_SESSION_KEY_PREFIX}${sanitizeScopeKey(scopeKeyPrefix)}`;
    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(fullPrefix)) {
        toRemove.push(key);
      }
    }
    for (const key of toRemove) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted storage errors
  }
}

export function clearAllActiveSessionCursors(): void {
  if (typeof window === 'undefined') return;
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(ACTIVE_SESSION_KEY_PREFIX)) {
        toRemove.push(key);
      }
    }
    for (const key of toRemove) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted storage errors
  }
}

/**
 * Finds the first unanswered card index at or after `startIndex` (wrapping around).
 * Returns -1 when every card is answered.
 */
export function findFirstUnansweredAtOrAfter(
  cards: readonly StudyCard[],
  answeredIds: ReadonlySet<string>,
  startIndex = 0
): number {
  if (cards.length === 0) return -1;
  const start = Math.max(0, Math.min(startIndex, cards.length - 1));
  for (let i = start; i < cards.length; i += 1) {
    if (!answeredIds.has(cards[i].id)) return i;
  }
  for (let i = 0; i < start; i += 1) {
    if (!answeredIds.has(cards[i].id)) return i;
  }
  return -1;
}

/**
 * Finds the next unanswered card strictly after `currentIndex` (wrapping around),
 * falling back to `currentIndex` itself if it is the only unanswered card left.
 */
export function findNextUnansweredIndex(
  cards: readonly StudyCard[],
  answeredIds: ReadonlySet<string>,
  currentIndex: number
): number {
  if (cards.length === 0) return -1;
  const cur = Math.max(0, Math.min(currentIndex, cards.length - 1));
  for (let i = cur + 1; i < cards.length; i += 1) {
    if (!answeredIds.has(cards[i].id)) return i;
  }
  for (let i = 0; i < cur; i += 1) {
    if (!answeredIds.has(cards[i].id)) return i;
  }
  return !answeredIds.has(cards[cur].id) ? cur : -1;
}

/**
 * Smart Queue Ordering: always prioritizes unanswered questions first,
 * then FSRS-due answered questions, then already-answered non-due questions.
 */
export function buildSmartStudyQueue(
  cards: readonly StudyCard[],
  reviewStates: Readonly<Record<string, ReviewStateRecord>>,
  mode: StudyQueueFilter,
  options?: { now?: number; highYieldPriority?: boolean }
): StudyCard[] {
  const now = options?.now ?? Date.now();
  const unanswered: StudyCard[] = [];
  const dueAnswered: StudyCard[] = [];
  const completedNotDue: StudyCard[] = [];

  for (const card of cards) {
    const st = reviewStates[card.id];
    if (!isCardAnswered(st)) {
      unanswered.push(card);
    } else if (isReviewDue(st, card.due, now)) {
      dueAnswered.push(card);
    } else {
      completedNotDue.push(card);
    }
  }

  const orderedUnanswered = options?.highYieldPriority
    ? [...unanswered].sort((a, b) => {
        const scoreA = (a.highYield ? 2 : 0) + (a.weak ? 1 : 0);
        const scoreB = (b.highYield ? 2 : 0) + (b.weak ? 1 : 0);
        return scoreB - scoreA;
      })
    : unanswered;

  if (mode === 'unanswered') return orderedUnanswered;

  const orderedDueAnswered = rankDueCardsByFsrsUrgency(
    dueAnswered,
    reviewStates,
    now
  );

  if (mode === 'due') {
    return [...orderedUnanswered, ...orderedDueAnswered];
  }

  const orderedCompleted = [...completedNotDue].sort((a, b) => {
    const tsA = reviewStates[a.id]?.lastReviewedAt ?? 0;
    const tsB = reviewStates[b.id]?.lastReviewedAt ?? 0;
    return tsA - tsB;
  });

  return [...orderedUnanswered, ...orderedDueAnswered, ...orderedCompleted];
}

export function resolveStudySessionLaunch(params: {
  scopeKey: string;
  allScopeCards: readonly StudyCard[];
  reviewStates: Readonly<Record<string, ReviewStateRecord>>;
  queueMode: StudyQueueFilter;
  limit?: number;
  highYieldPriority?: boolean;
  reset?: boolean;
  now?: number;
}): {
  cards: StudyCard[];
  initialIndex: number;
  initialAnsweredIds: string[];
  resumed: boolean;
} {
  const {
    scopeKey,
    allScopeCards,
    reviewStates,
    queueMode,
    limit,
    highYieldPriority,
    reset = false,
    now = Date.now(),
  } = params;

  if (reset) {
    clearActiveSessionCursor(scopeKey);
    const ordered = buildSmartStudyQueue(allScopeCards, reviewStates, 'all', {
      now,
      highYieldPriority,
    });
    const base = ordered.length > 0 ? ordered : [...allScopeCards];
    const finalCards =
      typeof limit === 'number' && limit > 0 ? base.slice(0, limit) : base;
    return {
      cards: finalCards,
      initialIndex: 0,
      initialAnsweredIds: [],
      resumed: false,
    };
  }

  const saved = loadActiveSessionCursor(scopeKey);
  if (saved && saved.queueIds.length > 0) {
    const cardById = new Map(allScopeCards.map((c) => [c.id, c]));
    const restoredCards: StudyCard[] = [];
    for (const id of saved.queueIds) {
      const card = cardById.get(id);
      if (card) restoredCards.push(card);
    }

    if (restoredCards.length > 0) {
      const answeredSet = new Set<string>(saved.answeredIds);
      for (const card of restoredCards) {
        if (isCardAnswered(reviewStates[card.id])) {
          answeredSet.add(card.id);
        }
      }
      const validAnsweredIds = restoredCards
        .filter((c) => answeredSet.has(c.id))
        .map((c) => c.id);

      if (validAnsweredIds.length < restoredCards.length) {
        const clampedIdx = Math.max(
          0,
          Math.min(saved.currentIndex, restoredCards.length - 1)
        );
        const initialIndex = !answeredSet.has(restoredCards[clampedIdx].id)
          ? clampedIdx
          : Math.max(
              0,
              findFirstUnansweredAtOrAfter(restoredCards, answeredSet, clampedIdx)
            );
        return {
          cards: restoredCards,
          initialIndex,
          initialAnsweredIds: validAnsweredIds,
          resumed: true,
        };
      }
    }

    // Saved session is finished or its cards are gone — clear it and start fresh
    clearActiveSessionCursor(scopeKey);
  }

  const ordered = buildSmartStudyQueue(allScopeCards, reviewStates, queueMode, {
    now,
    highYieldPriority,
  });
  const finalCards =
    typeof limit === 'number' && limit > 0 ? ordered.slice(0, limit) : ordered;
  const initialAnsweredIds = finalCards
    .filter((c) => isCardAnswered(reviewStates[c.id]))
    .map((c) => c.id);
  const initialIndex = Math.max(
    0,
    findFirstUnansweredAtOrAfter(finalCards, new Set(initialAnsweredIds), 0)
  );

  return {
    cards: finalCards,
    initialIndex,
    initialAnsweredIds,
    resumed: false,
  };
}

/**
 * Read-only helper returning resume progress for a deck/format card without mutating storage.
 */
export function getResumableSessionBadge(
  scopeKey: string,
  allScopeCards: readonly StudyCard[],
  reviewStates: Readonly<Record<string, ReviewStateRecord>>
): {
  nextQuestionNumber: number;
  totalQuestions: number;
  answeredCount: number;
} | null {
  const saved = loadActiveSessionCursor(scopeKey);
  if (!saved || saved.queueIds.length === 0) return null;

  const cardById = new Map(allScopeCards.map((c) => [c.id, c]));
  const restoredCards: StudyCard[] = [];
  for (const id of saved.queueIds) {
    const card = cardById.get(id);
    if (card) restoredCards.push(card);
  }
  if (restoredCards.length === 0) return null;

  const answeredSet = new Set<string>(saved.answeredIds);
  for (const card of restoredCards) {
    if (isCardAnswered(reviewStates[card.id])) {
      answeredSet.add(card.id);
    }
  }

  const answeredCount = restoredCards.filter((c) => answeredSet.has(c.id)).length;
  if (answeredCount === 0 || answeredCount >= restoredCards.length) return null;

  const clampedIdx = Math.max(
    0,
    Math.min(saved.currentIndex, restoredCards.length - 1)
  );
  const nextIdx = !answeredSet.has(restoredCards[clampedIdx].id)
    ? clampedIdx
    : Math.max(
        0,
        findFirstUnansweredAtOrAfter(restoredCards, answeredSet, clampedIdx)
      );

  return {
    nextQuestionNumber: nextIdx + 1,
    totalQuestions: restoredCards.length,
    answeredCount,
  };
}
