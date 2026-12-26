import test from 'node:test';
import assert from 'node:assert/strict';
import { FIXTURE_ATTEMPTS, FIXTURE_CARDS } from './testFixtures';
import type { DailyActivityRecord, ReviewStateRecord } from '../types/medchamp';
import {
  buildDailyActivityAndStreak,
  computeNextIntervalDays,
  computeRetrievability,
  deriveFsrsGrade,
  getLiveRetrievability,
  hydrateReviewStatesFromAttempts,
  isReviewDue,
  isReviewWeak,
  rankDueCardsByFsrsUrgency,
  scheduleNextFsrsReview,
  summarizeFsrsMetrics,
} from './fsrs';

const DAY_MS = 86_400_000;

test('computeRetrievability equals 0.90 at elapsedDays === stability and decays monotonically', () => {
  const rAtS = computeRetrievability(5, 5);
  assert.ok(Math.abs(rAtS - 0.9) < 1e-6, `Expected ~0.90, got ${rAtS}`);

  const r0 = computeRetrievability(0, 5);
  const rHalf = computeRetrievability(2.5, 5);
  const rLate = computeRetrievability(15, 5);

  assert.equal(r0, 1);
  assert.ok(r0 > rHalf && rHalf > rAtS && rAtS > rLate);
});

test('computeNextIntervalDays inverts forgetting curve at target retention 0.90', () => {
  const interval = computeNextIntervalDays(10, 0.9);
  assert.ok(Math.abs(interval - 10) < 0.05, `Expected ~10 days, got ${interval}`);
});

test('deriveFsrsGrade detects overconfident misses (Solid + <70%) and maps grades cleanly', () => {
  const over = deriveFsrsGrade('Solid', 0.55);
  assert.equal(over.overconfidentMiss, true);
  assert.equal(over.grade, 2);

  const easy = deriveFsrsGrade('Solid', 0.95);
  assert.equal(easy.overconfidentMiss, false);
  assert.equal(easy.grade, 4);

  const blank = deriveFsrsGrade('Blanked', 0.2);
  assert.equal(blank.grade, 1);

  const shaky = deriveFsrsGrade('Shaky', 0.65);
  assert.equal(shaky.grade, 2);
});

test('scheduleNextFsrsReview expands stability across Solid reviews and resets on Blanked lapse', async () => {
  const card = FIXTURE_CARDS[0];
  const t0 = Date.UTC(2026, 11, 1, 10, 0, 0);

  const s1 = scheduleNextFsrsReview({
    card,
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.92,
    now: t0,
  });
  assert.equal(s1.fsrsState, 'review');
  assert.equal(s1.reps, 1);
  assert.equal(s1.lapses, 0);
  assert.ok(s1.stability >= 6);

  const t1 = t0 + s1.intervalDays * DAY_MS;
  const s2 = scheduleNextFsrsReview({
    card,
    existing: s1,
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.95,
    now: t1,
  });
  assert.ok(s2.stability > s1.stability, 'Stability must grow after second Solid review');
  assert.ok(s2.intervalDays > s1.intervalDays, 'Interval must expand');
  assert.equal(s2.reps, 2);

  // Lapse on Blanked
  const t2 = t1 + s2.intervalDays * DAY_MS;
  const s3 = scheduleNextFsrsReview({
    card,
    existing: s2,
    confidence: 'Blanked',
    errorTags: ['Memory Gap'],
    scoreRatio: 0.2,
    now: t2,
  });
  assert.equal(s3.fsrsState, 'relearning');
  assert.equal(s3.lapses, 1);
  assert.equal(s3.reps, 0);
  assert.equal(s3.intervalDays, 0.25);
  assert.ok(s3.difficulty > s2.difficulty, 'Difficulty should increase on lapse');
});

test('rankDueCardsByFsrsUrgency prioritizes overconfident misses and low retrievability', async () => {
  const [c1, c2, c3] = FIXTURE_CARDS;
  const now = Date.UTC(2026, 11, 20, 12, 0, 0);

  const st1 = scheduleNextFsrsReview({
    card: c1,
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.95,
    now: now - DAY_MS,
  });
  const st2 = scheduleNextFsrsReview({
    card: c2,
    confidence: 'Solid',
    errorTags: ['Trap Wording'],
    scoreRatio: 0.45, // overconfident miss!
    now: now - 3 * DAY_MS,
  });
  const st3 = scheduleNextFsrsReview({
    card: c3,
    confidence: 'Shaky',
    errorTags: [],
    scoreRatio: 0.65,
    now: now - 5 * DAY_MS,
  });

  const states: Record<string, ReviewStateRecord> = {
    [c1.id]: st1,
    [c2.id]: st2,
    [c3.id]: st3,
  };

  assert.equal(isReviewDue(st1, false, now), false);
  assert.equal(isReviewDue(st2, false, now), true);
  assert.equal(isReviewWeak(st2, false), true);
  assert.ok(getLiveRetrievability(st1, now) > getLiveRetrievability(st3, now));

  const ranked = rankDueCardsByFsrsUrgency([c1, c2, c3], states, now);
  assert.equal(ranked[0].id, c2.id);

  const summary = summarizeFsrsMetrics([c1, c2, c3], states, now);
  assert.equal(summary.trackedCount, 3);
  assert.equal(summary.overconfidentMissCount, 1);
  assert.ok(summary.weakestCards.length >= 2);
});

test('hydrateReviewStatesFromAttempts bootstraps FSRS states from attempts', async () => {
  const states = hydrateReviewStatesFromAttempts(FIXTURE_ATTEMPTS, FIXTURE_CARDS);
  assert.ok(Object.keys(states).length >= FIXTURE_ATTEMPTS.length);
  assert.ok(states[FIXTURE_ATTEMPTS[0].cardId]);
  assert.ok(states[FIXTURE_ATTEMPTS[0].cardId].stability > 0);
});

test('buildDailyActivityAndStreak computes 7-day history and consecutive active days', () => {
  const now = new Date('2026-12-26T10:00:00Z');
  const daily: Record<string, DailyActivityRecord> = {
    '2026-12-24': {
      id: 'u_2026-12-24',
      ownerId: 'u',
      dateKey: '2026-12-24',
      cardsReviewed: 8,
      scoreSum: 640,
      mtfAttempts: 2,
      mtfNetSum: 6,
      updatedAt: now.getTime(),
    },
    '2026-12-25': {
      id: 'u_2026-12-25',
      ownerId: 'u',
      dateKey: '2026-12-25',
      cardsReviewed: 12,
      scoreSum: 960,
      mtfAttempts: 4,
      mtfNetSum: 14,
      updatedAt: now.getTime(),
    },
    '2026-12-26': {
      id: 'u_2026-12-26',
      ownerId: 'u',
      dateKey: '2026-12-26',
      cardsReviewed: 5,
      scoreSum: 450,
      mtfAttempts: 1,
      mtfNetSum: 4,
      updatedAt: now.getTime(),
    },
  };

  const resPure = buildDailyActivityAndStreak(daily, [], now);
  assert.equal(resPure.streakHistory.length, 7);
  assert.equal(resPure.todayReviewed, 5);
  assert.equal(resPure.consecutiveDays, 3);

  const fallbackStreak = Array.from({ length: 7 }, (_, i) => ({
    dayLabel: `D${i + 1}`,
    dateIso: `2026-12-${20 + i}`,
    cardsReviewed: 4,
    active: true,
  }));
  const resMerged = buildDailyActivityAndStreak(daily, fallbackStreak, now);
  assert.equal(resMerged.consecutiveDays, 7);
});
