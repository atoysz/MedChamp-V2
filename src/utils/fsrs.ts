import type {
  CardAttempt,
  ConfidenceLevel,
  DailyActivityRecord,
  DayStreakEntry,
  DisciplineId,
  ErrorTag,
  FsrsGrade,
  ModuleId,
  ReviewStateRecord,
  StudyCard,
  StudyFormat,
  V1ItemType,
} from '../types/medchamp';

export const DEFAULT_TARGET_RETENTION = 0.9;
const MS_PER_DAY = 86_400_000;

function clamp(min: number, max: number, value: number): number {
  return Math.min(max, Math.max(min, value));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function studyFormatToV1ItemType(format: StudyFormat): V1ItemType {
  switch (format) {
    case 'MTF':
      return 'mtf';
    case 'SBAQ':
      return 'sbaq';
    case 'SEQ':
      return 'seq';
    case 'OSPE':
      return 'ospe';
    case 'CLASH':
      return 'clash';
    case 'FLASHCARD':
    default:
      return 'flashcard';
  }
}

/**
 * FSRS-4.5 power-law forgetting curve:
 * R(t, S) = (1 + (19/81) * (t / S))^(-0.5)
 * Note: At t = S, R(S, S) = 0.90 exactly.
 */
export function computeRetrievability(
  elapsedDays: number,
  stability: number
): number {
  const safeT = Math.max(0, Number.isFinite(elapsedDays) ? elapsedDays : 0);
  const safeS = Math.max(0.1, Number.isFinite(stability) ? stability : 0.1);
  const r = Math.pow(1 + (19 / 81) * (safeT / safeS), -0.5);
  return clamp(0, 1, r);
}

/**
 * Inverse forgetting curve: I(S, R_req) = (81/19) * S * (R_req^(-2) - 1)
 */
export function computeNextIntervalDays(
  stability: number,
  targetRetention = DEFAULT_TARGET_RETENTION
): number {
  const safeS = Math.max(0.1, Number.isFinite(stability) ? stability : 0.25);
  const safeR = clamp(0.7, 0.97, targetRetention);
  const raw = (81 / 19) * safeS * (Math.pow(safeR, -2) - 1);
  return round2(clamp(0.25, 365, raw));
}

/**
 * Maps MBBS active-recall confidence + objective score ratio to FSRS grade 1..4
 * and flags overconfident misses (rated Solid while scoring < 70%).
 */
export function deriveFsrsGrade(
  confidence: ConfidenceLevel,
  scoreRatio: number
): { grade: FsrsGrade; overconfidentMiss: boolean } {
  const safeRatio = clamp(0, 1, Number.isFinite(scoreRatio) ? scoreRatio : 0);
  const scorePercent = Math.round(safeRatio * 100);
  const overconfidentMiss = confidence === 'Solid' && scorePercent < 70;

  if (confidence === 'Blanked' || safeRatio < 0.4) {
    return { grade: 1, overconfidentMiss };
  }
  if (overconfidentMiss) {
    return { grade: 2, overconfidentMiss: true };
  }
  if (confidence === 'Shaky') {
    return { grade: safeRatio < 0.5 ? 1 : 2, overconfidentMiss: false };
  }
  return { grade: safeRatio >= 0.9 ? 4 : 3, overconfidentMiss: false };
}

export interface ScheduleFsrsParams {
  card: StudyCard;
  existing?: ReviewStateRecord;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  scoreRatio: number;
  mtfNetScore?: number;
  missedSubItems?: string[];
  ownerId?: string;
  now?: number;
  targetRetention?: number;
}

export function scheduleNextFsrsReview(
  params: ScheduleFsrsParams
): ReviewStateRecord {
  const {
    card,
    existing,
    confidence,
    errorTags,
    scoreRatio,
    mtfNetScore = 0,
    missedSubItems = [],
    ownerId = 'local',
    now = Date.now(),
    targetRetention = DEFAULT_TARGET_RETENTION,
  } = params;

  const safeRatio = clamp(0, 1, Number.isFinite(scoreRatio) ? scoreRatio : 0);
  const safeScore = Math.round(safeRatio * 100);
  const safeNet = round2(clamp(-10, 10, Number(mtfNetScore) || 0));
  const isPass = safeScore >= 60;
  const { grade, overconfidentMiss } = deriveFsrsGrade(confidence, safeRatio);

  let stability: number;
  let difficulty: number;
  let intervalDays: number;
  let reps: number;
  let lapses: number;
  let fsrsState: ReviewStateRecord['fsrsState'];

  if (!existing || existing.attempts <= 0) {
    const initStabilityMap: Record<FsrsGrade, number> = {
      1: 0.25,
      2: 1.0,
      3: 3.0,
      4: 6.5,
    };
    const initDifficultyMap: Record<FsrsGrade, number> = {
      1: 7.8,
      2: 6.6,
      3: 5.2,
      4: 3.8,
    };
    stability = initStabilityMap[grade];
    difficulty = initDifficultyMap[grade];
    fsrsState = grade === 1 ? 'learning' : 'review';
    reps = grade === 1 ? 0 : 1;
    lapses = grade === 1 ? 1 : 0;
    intervalDays =
      grade === 1
        ? 0.25
        : computeNextIntervalDays(stability, targetRetention);
  } else {
    const elapsedDays = Math.max(0, (now - existing.lastReviewedAt) / MS_PER_DAY);
    const priorS = Math.max(0.25, existing.stability || existing.intervalDays || 1);
    const priorD = clamp(1, 10, existing.difficulty || 5.2);
    const rPrior = computeRetrievability(elapsedDays, priorS);

    const rawD = priorD - 0.9 * (grade - 3);
    difficulty = round2(clamp(1, 10, 0.15 * 5.2 + 0.85 * rawD));

    if (grade === 1) {
      lapses = (existing.lapses || 0) + 1;
      reps = 0;
      fsrsState = 'relearning';
      const lapsedS =
        0.3 *
        Math.pow(difficulty, -0.4) *
        Math.pow(priorS + 1, 0.5) *
        Math.exp(0.2 * (1 - rPrior));
      stability = round2(clamp(0.25, priorS, lapsedS));
      intervalDays = 0.25;
    } else {
      reps = (existing.reps || 0) + 1;
      lapses = existing.lapses || 0;
      fsrsState = 'review';
      const hardFactor = grade === 2 ? 0.65 : 1.0;
      const easyBonus = grade === 4 ? 1.35 : 1.0;
      const inc =
        1 +
        Math.exp(1.55) *
          (11 - difficulty) *
          Math.pow(priorS, -0.2) *
          (Math.exp(0.85 * (1 - rPrior)) - 1) *
          hardFactor *
          easyBonus;
      stability = round2(clamp(0.5, 365, priorS * Math.max(1.15, inc)));
      const targetInt = computeNextIntervalDays(stability, targetRetention);
      intervalDays =
        grade === 2
          ? round2(clamp(0.5, 365, Math.min(targetInt, Math.max(1, priorS * 1.35))))
          : targetInt;
    }
  }

  const safeItemId = card.id.slice(0, 140);
  const nextReviewAt = Math.round(now + intervalDays * MS_PER_DAY);
  const attempts = Math.min(10000, (existing?.attempts ?? 0) + 1);
  const correctCount = Math.min(
    10000,
    (existing?.correctCount ?? 0) + (isPass ? 1 : 0)
  );

  return {
    id: `${ownerId}_${safeItemId}`,
    ownerId,
    itemId: safeItemId,
    module: card.module,
    discipline: card.discipline,
    lecture: (card.lectureTitle || card.title || 'General').slice(0, 140),
    itemType: studyFormatToV1ItemType(card.format),
    confidence,
    errorTags: errorTags.slice(0, 4),
    overconfidentMiss,
    lastScore: safeScore,
    mtfNetScore: safeNet,
    attempts,
    correctCount,
    intervalDays,
    nextReviewAt,
    lastReviewedAt: now,
    missedSubItems: missedSubItems.slice(0, 12),
    answered: true,
    stability,
    difficulty,
    reps,
    lapses,
    fsrsState,
    retrievability: 1,
  };
}

export function getLiveRetrievability(
  state: ReviewStateRecord,
  now = Date.now()
): number {
  const elapsedDays = Math.max(0, (now - state.lastReviewedAt) / MS_PER_DAY);
  return round2(
    computeRetrievability(
      elapsedDays,
      Math.max(0.25, state.stability || state.intervalDays || 1)
    )
  );
}

export function isReviewDue(
  state: ReviewStateRecord | undefined,
  fallbackDue: boolean,
  now = Date.now()
): boolean {
  if (!state) return fallbackDue;
  return (
    now >= state.nextReviewAt ||
    getLiveRetrievability(state, now) < DEFAULT_TARGET_RETENTION
  );
}

export function isReviewWeak(
  state: ReviewStateRecord | undefined,
  fallbackWeak: boolean
): boolean {
  if (!state) return fallbackWeak;
  return (
    state.lastScore < 70 ||
    state.confidence !== 'Solid' ||
    state.overconfidentMiss ||
    state.difficulty >= 7.0
  );
}

export function rankDueCardsByFsrsUrgency(
  cards: StudyCard[],
  reviewStates: Record<string, ReviewStateRecord>,
  now = Date.now()
): StudyCard[] {
  return [...cards].sort((a, b) => {
    const sa = reviewStates[a.id];
    const sb = reviewStates[b.id];

    const scoreUrgency = (card: StudyCard, st?: ReviewStateRecord): number => {
      if (!st) return card.highYield ? 0.55 : 0.45;
      const r = getLiveRetrievability(st, now);
      let u = 1 - r;
      if (st.overconfidentMiss) u += 0.45;
      if (st.fsrsState === 'relearning' || st.fsrsState === 'learning') u += 0.25;
      u += (st.difficulty - 5) * 0.04;
      if (card.highYield) u += 0.1;
      return u;
    };

    return scoreUrgency(b, sb) - scoreUrgency(a, sa);
  });
}

export interface FsrsSummary {
  trackedCount: number;
  avgRetrievabilityPercent: number;
  meanStabilityDays: number;
  overconfidentMissCount: number;
  dueCount: number;
  learningCount: number;
  reviewCount: number;
  relearningCount: number;
  weakestCards: Array<{
    card: StudyCard;
    state: ReviewStateRecord;
    retrievabilityPercent: number;
  }>;
}

export function summarizeFsrsMetrics(
  cards: StudyCard[],
  reviewStates: Record<string, ReviewStateRecord>,
  now = Date.now()
): FsrsSummary {
  const cardById = new Map(cards.map((c) => [c.id, c]));
  const states = Object.values(reviewStates);

  if (states.length === 0) {
    return {
      trackedCount: 0,
      avgRetrievabilityPercent: 100,
      meanStabilityDays: 0,
      overconfidentMissCount: 0,
      dueCount: cards.filter((c) => c.due).length,
      learningCount: 0,
      reviewCount: 0,
      relearningCount: 0,
      weakestCards: [],
    };
  }

  let rSum = 0;
  let sSum = 0;
  let overconfidentMissCount = 0;
  let learningCount = 0;
  let reviewCount = 0;
  let relearningCount = 0;
  const weakList: FsrsSummary['weakestCards'] = [];

  for (const st of states) {
    const r = getLiveRetrievability(st, now);
    rSum += r;
    sSum += st.stability || st.intervalDays || 0;
    if (st.overconfidentMiss) overconfidentMissCount += 1;
    if (st.fsrsState === 'learning') learningCount += 1;
    else if (st.fsrsState === 'relearning') relearningCount += 1;
    else reviewCount += 1;

    const card = cardById.get(st.itemId);
    if (card && isReviewWeak(st, card.weak)) {
      weakList.push({
        card,
        state: st,
        retrievabilityPercent: Math.round(r * 100),
      });
    }
  }

  weakList.sort((a, b) => {
    if (a.state.overconfidentMiss !== b.state.overconfidentMiss) {
      return a.state.overconfidentMiss ? -1 : 1;
    }
    if (a.retrievabilityPercent !== b.retrievabilityPercent) {
      return a.retrievabilityPercent - b.retrievabilityPercent;
    }
    return b.state.difficulty - a.state.difficulty;
  });

  const dueCount = cards.filter((c) =>
    isReviewDue(reviewStates[c.id], c.due, now)
  ).length;

  return {
    trackedCount: states.length,
    avgRetrievabilityPercent: Math.round((rSum / states.length) * 100),
    meanStabilityDays: round2(sSum / states.length),
    overconfidentMissCount,
    dueCount,
    learningCount,
    reviewCount,
    relearningCount,
    weakestCards: weakList.slice(0, 6),
  };
}

/**
 * Replays chronological CardAttempts to bootstrap FSRS reviewStates for cards
 * not yet tracked in reviewStates.
 */
export function hydrateReviewStatesFromAttempts(
  attempts: CardAttempt[],
  cards: StudyCard[],
  existingStates: Record<string, ReviewStateRecord> = {}
): Record<string, ReviewStateRecord> {
  const result: Record<string, ReviewStateRecord> = { ...existingStates };
  const cardById = new Map(cards.map((c) => [c.id, c]));

  const sorted = [...attempts].sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp)
  );

  for (const att of sorted) {
    if (existingStates[att.cardId]) continue;
    let card = cardById.get(att.cardId);
    if (!card) {
      // Create minimal stub card for seed attempts before lazy chunk loads
      card = {
        id: att.cardId,
        format: 'MTF',
        module: att.module,
        discipline: att.discipline,
        semester: 3,
        lectureId: att.lectureId,
        lectureTitle: att.lectureId,
        title: att.cardId,
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        stem: '',
        statements: [],
      };
    }

    const parsedTs = Date.parse(att.timestamp);
    const now = Number.isFinite(parsedTs) ? parsedTs : Date.now();
    result[att.cardId] = scheduleNextFsrsReview({
      card,
      existing: result[att.cardId],
      confidence: att.confidence,
      errorTags: att.errorTags,
      scoreRatio: att.scoreRatio,
      mtfNetScore: att.mtfNetScore ?? 0,
      missedSubItems: att.missedSubItems ?? [],
      ownerId: 'local',
      now,
    });
  }

  return result;
}

export function formatUtcDateKey(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildDailyActivityAndStreak(
  dailyActivity: Record<string, DailyActivityRecord>,
  fallbackStreak: DayStreakEntry[],
  now: Date = new Date()
): {
  streakHistory: DayStreakEntry[];
  consecutiveDays: number;
  todayReviewed: number;
} {
  const fallbackByDate = new Map(fallbackStreak.map((d) => [d.dateIso, d]));
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const streakHistory: DayStreakEntry[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const dt = new Date(now.getTime() - offset * MS_PER_DAY);
    const dateIso = formatUtcDateKey(dt);
    const act = dailyActivity[dateIso];
    const fb = fallbackByDate.get(dateIso);
    const cardsReviewed = act
      ? act.cardsReviewed
      : fb
        ? fb.cardsReviewed
        : 0;
    streakHistory.push({
      dayLabel: dayNames[dt.getUTCDay()],
      dateIso,
      cardsReviewed,
      active: cardsReviewed > 0,
    });
  }

  // Count consecutive active days ending today (or yesterday if today is 0)
  let consecutiveDays = 0;
  let started = false;
  for (let i = streakHistory.length - 1; i >= 0; i -= 1) {
    if (streakHistory[i].active) {
      started = true;
      consecutiveDays += 1;
    } else if (i === streakHistory.length - 1 && !started) {
      // Today not yet reviewed; check streak up to yesterday
      continue;
    } else {
      break;
    }
  }

  if (consecutiveDays === 0 && Object.keys(dailyActivity).length === 0) {
    consecutiveDays = fallbackStreak.filter((d) => d.active).length;
  }

  const todayKey = formatUtcDateKey(now);
  const todayReviewed =
    dailyActivity[todayKey]?.cardsReviewed ??
    streakHistory[streakHistory.length - 1]?.cardsReviewed ??
    0;

  return { streakHistory, consecutiveDays, todayReviewed };
}

export function getWeakModulesDisciplinesFromFsrs(
  reviewStates: Record<string, ReviewStateRecord>,
  now = Date.now()
): Array<{
  module: ModuleId;
  discipline: DisciplineId;
  avgRetrievabilityPercent: number;
  count: number;
}> {
  const buckets = new Map<
    string,
    { module: ModuleId; discipline: DisciplineId; rSum: number; count: number }
  >();

  for (const st of Object.values(reviewStates)) {
    const key = `${st.module}:${st.discipline}`;
    const existing = buckets.get(key) ?? {
      module: st.module,
      discipline: st.discipline,
      rSum: 0,
      count: 0,
    };
    existing.rSum += getLiveRetrievability(st, now);
    existing.count += 1;
    buckets.set(key, existing);
  }

  return Array.from(buckets.values())
    .map((b) => ({
      module: b.module,
      discipline: b.discipline,
      avgRetrievabilityPercent: Math.round((b.rSum / b.count) * 100),
      count: b.count,
    }))
    .sort((a, b) => a.avgRetrievabilityPercent - b.avgRetrievabilityPercent);
}
