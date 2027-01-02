import test from 'node:test';
import assert from 'node:assert/strict';
import type { ReviewStateRecord, StudyCard } from '../types/medchamp';
import { FIXTURE_CARDS } from './testFixtures';
import { scheduleNextFsrsReview } from './fsrs';
import {
  docToReviewState,
  reviewStateToFirestoreDoc,
} from '../lib/firestoreStore';
import {
  ACTIVE_SESSION_KEY_PREFIX,
  REVIEW_STATES_LOCAL_KEY,
  buildActiveSessionStorageKey,
  buildDeckScopeKey,
  buildSmartStudyQueue,
  clearActiveSessionCursor,
  clearActiveSessionCursorsByPrefix,
  findFirstUnansweredAtOrAfter,
  findNextUnansweredIndex,
  getResumableSessionBadge,
  isCardAnswered,
  loadActiveSessionCursor,
  loadReviewStatesFromLocalStorage,
  mergeReviewStatesSafe,
  resolveStudySessionLaunch,
  saveActiveSessionCursor,
  saveReviewStatesToLocalStorage,
} from './studyProgress';

function makeMockLocalStorage() {
  const store = new Map<string, string>();
  const mock = {
    get length() {
      return store.size;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    getItem(k: string) {
      return store.has(k) ? store.get(k)! : null;
    },
    setItem(k: string, v: string) {
      store.set(k, String(v));
    },
    removeItem(k: string) {
      store.delete(k);
    },
    clear() {
      store.clear();
    },
  };
  return mock;
}

function makeDeck(count: number): StudyCard[] {
  const template = FIXTURE_CARDS[0];
  return Array.from({ length: count }, (_, i) => ({
    ...template,
    id: `deck_q_${i + 1}`,
    title: `Question ${i + 1}`,
    due: true,
    weak: false,
    highYield: i % 4 === 0,
  }));
}

function withMockWindow(fn: () => void): void {
  const prevWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    localStorage: makeMockLocalStorage(),
  };
  try {
    fn();
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
  }
}

test('mergeReviewStatesSafe never lets older cloud snapshot overwrite newer local answer', () => {
  const card = FIXTURE_CARDS[0];
  const localNewer = scheduleNextFsrsReview({
    card,
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.95,
    ownerId: 'u1',
    now: 2_000_000,
  });
  const cloudOlder = scheduleNextFsrsReview({
    card,
    confidence: 'Blanked',
    errorTags: ['Memory Gap'],
    scoreRatio: 0.2,
    ownerId: 'u1',
    now: 1_000_000,
  });

  const mergedStale = mergeReviewStatesSafe(
    { [card.id]: localNewer },
    { [card.id]: cloudOlder }
  );
  assert.equal(mergedStale[card.id].lastReviewedAt, 2_000_000);
  assert.equal(mergedStale[card.id].confidence, 'Solid');
  assert.equal(mergedStale[card.id].answered, true);

  // Newer cloud answer DOES update local
  const cloudNewer = scheduleNextFsrsReview({
    card,
    existing: localNewer,
    confidence: 'Shaky',
    errorTags: [],
    scoreRatio: 0.65,
    ownerId: 'u1',
    now: 3_000_000,
  });
  const mergedNewer = mergeReviewStatesSafe(
    { [card.id]: localNewer },
    { [card.id]: cloudNewer }
  );
  assert.equal(mergedNewer[card.id].lastReviewedAt, 3_000_000);
  assert.equal(mergedNewer[card.id].confidence, 'Shaky');
  assert.equal(mergedNewer[card.id].attempts, 2);

  // Equal timestamp breaks tie by higher attempts
  const equalTsMoreAttempts: ReviewStateRecord = {
    ...cloudOlder,
    lastReviewedAt: 2_000_000,
    attempts: 4,
  };
  const mergedTie = mergeReviewStatesSafe(
    { [card.id]: localNewer },
    { [card.id]: equalTsMoreAttempts }
  );
  assert.equal(mergedTie[card.id].attempts, 4);
});

test('saveReviewStatesToLocalStorage and loadReviewStatesFromLocalStorage round-trip answered state', () => {
  withMockWindow(() => {
    const card = FIXTURE_CARDS[0];
    const rs = scheduleNextFsrsReview({
      card,
      confidence: 'Solid',
      errorTags: [],
      scoreRatio: 1,
      ownerId: 'local',
      now: 1_700_000_000_000,
    });
    saveReviewStatesToLocalStorage({ [card.id]: rs });
    assert.ok(window.localStorage.getItem(REVIEW_STATES_LOCAL_KEY));

    const loaded = loadReviewStatesFromLocalStorage();
    assert.equal(isCardAnswered(loaded[card.id]), true);
    assert.equal(loaded[card.id].answered, true);
    assert.equal(loaded[card.id].attempts, 1);
    assert.equal(loaded[card.id].lastReviewedAt, 1_700_000_000_000);
    assert.equal(loaded[card.id].fsrsState, 'review');
  });
});

test('buildSmartStudyQueue prioritizes unanswered first across all queue modes', () => {
  const deck = makeDeck(5);
  const now = Date.UTC(2027, 0, 2, 12, 0, 0);

  // q1: answered & NOT due (long interval)
  const st1 = scheduleNextFsrsReview({
    card: deck[0],
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 1,
    now: now - 1000,
  });
  // q2: answered & DUE (lapsed)
  const st2 = scheduleNextFsrsReview({
    card: deck[1],
    confidence: 'Blanked',
    errorTags: ['Memory Gap'],
    scoreRatio: 0.2,
    now: now - 2 * 86_400_000,
  });

  const states: Record<string, ReviewStateRecord> = {
    [deck[0].id]: st1,
    [deck[1].id]: st2,
  };

  const unansweredOnly = buildSmartStudyQueue(deck, states, 'unanswered', { now });
  assert.deepEqual(
    unansweredOnly.map((c) => c.id),
    ['deck_q_3', 'deck_q_4', 'deck_q_5']
  );

  const dueQueue = buildSmartStudyQueue(deck, states, 'due', { now });
  assert.deepEqual(
    dueQueue.map((c) => c.id),
    ['deck_q_3', 'deck_q_4', 'deck_q_5', 'deck_q_2']
  );

  const allQueue = buildSmartStudyQueue(deck, states, 'all', { now });
  assert.deepEqual(
    allQueue.map((c) => c.id),
    ['deck_q_3', 'deck_q_4', 'deck_q_5', 'deck_q_2', 'deck_q_1']
  );
});

test('exact resume flow: answer Q1 & Q2 -> exit -> re-enter resumes at Q3, jump to Q10 works, reset starts at Q1', () => {
  withMockWindow(() => {
    const deck = makeDeck(15);
    const scopeKey = buildDeckScopeKey('practice', 'MTF:ALL:MSK:ALL:ALL:due');
    const now = Date.UTC(2027, 0, 2, 12, 0, 0);

    // 1. Initial launch starts at Q1 (index 0)
    const firstLaunch = resolveStudySessionLaunch({
      scopeKey,
      allScopeCards: deck,
      reviewStates: {},
      queueMode: 'due',
      now,
    });
    assert.equal(firstLaunch.initialIndex, 0);
    assert.equal(firstLaunch.resumed, false);

    // 2. Answer Q1 and Q2 immediately (even exiting right after revealing Q2)
    const rs1 = scheduleNextFsrsReview({
      card: deck[0],
      confidence: 'Solid',
      errorTags: [],
      scoreRatio: 0.9,
      now,
    });
    const rs2 = scheduleNextFsrsReview({
      card: deck[1],
      confidence: 'Solid',
      errorTags: [],
      scoreRatio: 0.85,
      now: now + 5000,
    });
    const states = { [deck[0].id]: rs1, [deck[1].id]: rs2 };
    saveReviewStatesToLocalStorage(states);

    // Persist cursor pointing at Q3 (index 2)
    saveActiveSessionCursor(scopeKey, {
      queueIds: firstLaunch.cards.map((c) => c.id),
      currentIndex: 2,
      answeredIds: [deck[0].id, deck[1].id],
      updatedAt: now + 5000,
    });

    const storageKey = buildActiveSessionStorageKey(scopeKey);
    assert.ok(storageKey.startsWith(ACTIVE_SESSION_KEY_PREFIX));
    assert.ok(loadActiveSessionCursor(scopeKey));

    // Badge shows Resume Q3
    const badge = getResumableSessionBadge(scopeKey, deck, states);
    assert.deepEqual(badge, {
      nextQuestionNumber: 3,
      totalQuestions: 15,
      answeredCount: 2,
    });

    // 3. Exit to Home & re-enter same deck -> resumes at Q3 (index 2), NOT Q1!
    const resumedLaunch = resolveStudySessionLaunch({
      scopeKey,
      allScopeCards: deck,
      reviewStates: loadReviewStatesFromLocalStorage(),
      queueMode: 'due',
      now: now + 10_000,
    });
    assert.equal(resumedLaunch.resumed, true);
    assert.equal(resumedLaunch.initialIndex, 2);
    assert.equal(resumedLaunch.cards[resumedLaunch.initialIndex].id, 'deck_q_3');
    assert.deepEqual(resumedLaunch.initialAnsweredIds, ['deck_q_1', 'deck_q_2']);

    // 4. Jump to Q10 (index 9) via Question Picker & verify next unanswered skips answered
    saveActiveSessionCursor(scopeKey, {
      queueIds: resumedLaunch.cards.map((c) => c.id),
      currentIndex: 9,
      answeredIds: resumedLaunch.initialAnsweredIds,
      updatedAt: now + 12_000,
    });
    const jumpLaunch = resolveStudySessionLaunch({
      scopeKey,
      allScopeCards: deck,
      reviewStates: loadReviewStatesFromLocalStorage(),
      queueMode: 'due',
      now: now + 15_000,
    });
    assert.equal(jumpLaunch.initialIndex, 9);
    assert.equal(jumpLaunch.cards[9].id, 'deck_q_10');

    const answeredSet = new Set(jumpLaunch.initialAnsweredIds);
    assert.equal(findNextUnansweredIndex(deck, answeredSet, 9), 10);
    assert.equal(findNextUnansweredIndex(deck, answeredSet, 14), 2); // wraps past Q1 & Q2 to Q3
    assert.equal(findFirstUnansweredAtOrAfter(deck, answeredSet, 0), 2);

    // 5. Explicit reset starts cleanly at Q1 with empty initialAnsweredIds
    const resetLaunch = resolveStudySessionLaunch({
      scopeKey,
      allScopeCards: deck,
      reviewStates: loadReviewStatesFromLocalStorage(),
      queueMode: 'due',
      reset: true,
      now: now + 20_000,
    });
    assert.equal(resetLaunch.resumed, false);
    assert.equal(resetLaunch.initialIndex, 0);
    assert.deepEqual(resetLaunch.initialAnsweredIds, []);
    assert.equal(loadActiveSessionCursor(scopeKey), null);

    // Prefix clear removes only matching cursors
    saveActiveSessionCursor('practice:MTF', {
      queueIds: ['a'],
      currentIndex: 0,
      answeredIds: [],
      updatedAt: now,
    });
    saveActiveSessionCursor('library:MSK', {
      queueIds: ['b'],
      currentIndex: 0,
      answeredIds: [],
      updatedAt: now,
    });
    clearActiveSessionCursorsByPrefix('practice');
    assert.equal(loadActiveSessionCursor('practice:MTF'), null);
    assert.ok(loadActiveSessionCursor('library:MSK'));
    clearActiveSessionCursor('library:MSK');
  });
});

test('reviewStateToFirestoreDoc omits local-only answered field for firestore.rules compliance', () => {
  const card = FIXTURE_CARDS[0];
  const rs = scheduleNextFsrsReview({
    card,
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.9,
    ownerId: 'u1',
    now: Date.UTC(2027, 0, 2, 12, 0, 0),
  });
  assert.equal(rs.answered, true);

  const firestoreDoc = reviewStateToFirestoreDoc(rs, 'u1');
  assert.equal('answered' in firestoreDoc, false);

  const roundTripped = docToReviewState(`u1_${card.id}`, firestoreDoc);
  assert.equal(roundTripped.answered, true);
  assert.equal(roundTripped.attempts, 1);
});
