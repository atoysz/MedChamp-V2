import type {
  CardAttempt,
  ClashClue,
  DisciplineId,
  ErrorTag,
  FilterConfig,
  Lecture,
  ModuleId,
  ModuleInfo,
  MtfStatement,
  OspeSubQuestion,
  ReviewStateRecord,
  SemesterId,
  SeqRubricItem,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
import {
  isReviewDue,
  isReviewWeak,
} from './fsrs';
import {
  gradeSeqLocally,
  matchesKeywordFlexibly,
  normalizeMedicalText,
  stemMedicalWord,
} from './seqGrader';

export {
  gradeSeqLocally,
  matchesKeywordFlexibly,
  normalizeMedicalText,
  stemMedicalWord,
};

export type MtfChoice = 'true' | 'false' | 'abstain';

export interface MtfScoreResult {
  correct: number;
  wrong: number;
  abstained: number;
  maxScore: number;
  netScore: number;
  ratio: number;
}

export function calculateMtfScore(
  statements: MtfStatement[],
  answers: Record<string, MtfChoice>,
  negativeMarking: boolean
): MtfScoreResult {
  let correct = 0;
  let wrong = 0;
  let abstained = 0;

  for (const stmt of statements) {
    const choice = answers[stmt.id] ?? 'abstain';
    if (choice === 'abstain') {
      abstained += 1;
    } else if ((choice === 'true') === stmt.isTrue) {
      correct += 1;
    } else {
      wrong += 1;
    }
  }

  const maxScore = statements.length;
  const rawNet = negativeMarking ? correct - wrong * 0.5 : correct;
  // Preserve signed net score (can be negative with +1 / -0.5) matching MBBS V1 scoring
  const netScore = Math.round(rawNet * 10) / 10;
  const ratio = maxScore > 0 ? Math.max(0, Math.min(1, netScore / maxScore)) : 0;

  return { correct, wrong, abstained, maxScore, netScore, ratio };
}

export interface SeqRubricPointResult {
  id: string;
  label: string;
  marks: number;
  earned: number;
  matched: boolean;
  matchedKeyword: string | null;
  matchedKeywords: string[];
  missingKeywords: string[];
  expectedKeywords: string[];
  feedback: string;
}

export interface SeqEvaluationResult {
  earnedMarks: number;
  totalMarks: number;
  ratio: number;
  matchedIds: string[];
  missedIds: string[];
  points: SeqRubricPointResult[];
}

export function evaluateSeqRubric(
  answerText: string,
  rubric: SeqRubricItem[],
  manualOverrides: Record<string, boolean> = {},
  statedMaxMarks?: number
): SeqEvaluationResult {
  const local = gradeSeqLocally(answerText, rubric);
  const rubricSum = rubric.reduce((s, r) => s + r.marks, 0);
  // When the question states its paper total (e.g. "(2 M) + (4 M)"), keep the
  // score consistent with it: scale an under-specified rubric up, and cap an
  // "any N of M" over-specified rubric at the stated maximum.
  const scale =
    statedMaxMarks && statedMaxMarks > 0 && rubricSum > 0 && rubricSum < statedMaxMarks
      ? statedMaxMarks / rubricSum
      : 1;
  const toQuarter = (n: number) => Math.round(n * 4) / 4;
  const matchedIds: string[] = [];
  const missedIds: string[] = [];
  const points: SeqRubricPointResult[] = [];
  let earnedMarks = 0;
  let totalMarks = 0;

  rubric.forEach((item, idx) => {
    const itemMarks = scale === 1 ? item.marks : toQuarter(item.marks * scale);
    totalMarks = Math.round((totalMarks + itemMarks) * 100) / 100;
    const res = local.results[idx];
    const autoHit = res?.hit ?? false;
    const matched =
      item.id in manualOverrides ? Boolean(manualOverrides[item.id]) : autoHit;

    const earned = matched ? itemMarks : 0;
    if (matched) {
      matchedIds.push(item.id);
      earnedMarks = Math.round((earnedMarks + earned) * 100) / 100;
    } else {
      missedIds.push(item.id);
    }

    const matchedKeywords = res?.matchedKeywords ?? [];
    points.push({
      id: item.id,
      label: item.label,
      marks: itemMarks,
      earned,
      matched,
      matchedKeyword: matchedKeywords[0] ?? null,
      matchedKeywords,
      missingKeywords: res?.missingKeywords ?? item.keywords,
      expectedKeywords: item.keywords,
      feedback: res?.feedback ?? '',
    });
  });

  if (statedMaxMarks && statedMaxMarks > 0) {
    if (scale !== 1) {
      // Quarter-mark rounding can drift slightly; pin to the stated total.
      totalMarks = statedMaxMarks;
      earnedMarks = Math.min(earnedMarks, statedMaxMarks);
    } else if (totalMarks > statedMaxMarks) {
      totalMarks = statedMaxMarks;
      earnedMarks = Math.min(earnedMarks, statedMaxMarks);
    }
  }
  const ratio = totalMarks > 0 ? earnedMarks / totalMarks : 0;
  return { earnedMarks, totalMarks, ratio, matchedIds, missedIds, points };
}

export interface OspeSubQuestionResult {
  id: string;
  label: string;
  prompt: string;
  expectedAnswer: string;
  marks: number;
  earned: number;
  matched: boolean;
  status: 'earned' | 'partial' | 'missed';
  matchedKeyword: string | null;
  matchedKeywords: string[];
  missingKeywords: string[];
}

export interface OspeEvaluationResult {
  earnedMarks: number;
  totalMarks: number;
  ratio: number;
  matchedIds: string[];
  missedIds: string[];
  items: OspeSubQuestionResult[];
}

export function evaluateOspeSubQuestions(
  subQuestions: OspeSubQuestion[],
  answers: Record<string, string>,
  manualOverrides: Record<string, boolean> = {}
): OspeEvaluationResult {
  const matchedIds: string[] = [];
  const missedIds: string[] = [];
  const items: OspeSubQuestionResult[] = [];
  let earnedMarks = 0;
  let totalMarks = 0;

  for (const q of subQuestions) {
    totalMarks = Math.round((totalMarks + q.marks) * 100) / 100;
    const raw = (answers[q.id] ?? '').trim();
    const hasAnswer = raw.length > 0;
    const kws = q.keywords.map((k) => k.trim()).filter(Boolean);
    const matchedKeywords = hasAnswer
      ? kws.filter((kw) => matchesKeywordFlexibly(raw, kw))
      : [];
    const matchedSet = new Set(matchedKeywords);
    const missingKeywords = kws.filter((kw) => !matchedSet.has(kw));

    let earned = 0;
    if (q.id in manualOverrides) {
      earned = manualOverrides[q.id] ? q.marks : 0;
    } else if (hasAnswer && matchedKeywords.length > 0) {
      if (q.marks <= 1) {
        earned = q.marks;
      } else {
        const targetKws = Math.min(kws.length, q.marks);
        if (matchedKeywords.length >= targetKws) {
          earned = q.marks;
        } else {
          earned = Math.max(
            1,
            Math.min(q.marks, Math.round((matchedKeywords.length / kws.length) * q.marks))
          );
        }
      }
    }

    const matched = earned >= q.marks && q.marks > 0;
    const status: 'earned' | 'partial' | 'missed' =
      earned >= q.marks && q.marks > 0
        ? 'earned'
        : earned > 0
          ? 'partial'
          : 'missed';

    if (matched) {
      matchedIds.push(q.id);
    } else {
      missedIds.push(q.id);
    }
    earnedMarks = Math.round((earnedMarks + earned) * 100) / 100;

    items.push({
      id: q.id,
      label: q.label,
      prompt: q.prompt,
      expectedAnswer: q.expectedAnswer,
      marks: q.marks,
      earned,
      matched,
      status,
      matchedKeyword: matchedKeywords[0] ?? null,
      matchedKeywords,
      missingKeywords,
    });
  }

  const ratio = totalMarks > 0 ? earnedMarks / totalMarks : 0;
  return { earnedMarks, totalMarks, ratio, matchedIds, missedIds, items };
}

export interface ClashEvaluationResult {
  correct: number;
  total: number;
  ratio: number;
  items: {
    id: string;
    prompt: string;
    pickedEntity: string | null;
    correctEntity: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export function evaluateClashClues(
  clues: ClashClue[],
  answers: Record<string, string>
): ClashEvaluationResult {
  let correct = 0;
  const items = clues.map((c) => {
    const picked = answers[c.id] ?? null;
    const isCorrect = picked === c.correctEntity;
    if (isCorrect) correct += 1;
    return {
      id: c.id,
      prompt: c.prompt,
      pickedEntity: picked,
      correctEntity: c.correctEntity,
      isCorrect,
      explanation: c.explanation,
    };
  });
  const total = clues.length;
  const ratio = total > 0 ? correct / total : 1;
  return { correct, total, ratio, items };
}

export function validateCardFormat(card: StudyCard): string[] {
  const errors: string[] = [];
  if (!card.title.trim()) errors.push('Card title is required.');

  if (card.format === 'MTF') {
    if (card.statements.length !== 5) {
      errors.push(`MTF must have strictly 5 statements (A–E), found ${card.statements.length}.`);
    }
    if (card.statements.some((s) => !s.text.trim())) {
      errors.push('All 5 MTF statements must have non-empty text.');
    }
  } else if (card.format === 'SBAQ') {
    if (card.options.length !== 4) {
      errors.push(`SBAQ must have strictly 4 choices (A–D), found ${card.options.length}.`);
    }
    if (!['A', 'B', 'C', 'D'].includes(card.correctLetter)) {
      errors.push('SBAQ must specify a valid correctLetter (A–D).');
    }
    if (card.options.some((o) => !o.text.trim())) {
      errors.push('All 4 SBAQ options must have non-empty text.');
    }
  } else if (card.format === 'SEQ') {
    if (!card.prompt.trim()) errors.push('SEQ prompt is required.');
    if (card.rubric.length === 0) errors.push('SEQ must have at least 1 rubric point.');
  } else if (card.format === 'OSPE') {
    if (card.subQuestions.length === 0) {
      errors.push('OSPE must have at least 1 sub-question.');
    }
  } else if (card.format === 'CLASH') {
    if (card.rows.length < 2) errors.push('Clash Deck requires at least 2 entities.');
    if (card.clues.length === 0) errors.push('Clash Deck requires at least 1 clue.');
  } else if (card.format === 'FLASHCARD') {
    if (!card.frontPrompt.trim() && !card.clozeTemplate?.trim()) {
      errors.push('Flashcard prompt or cloze template is required.');
    }
  }

  return errors;
}

export function filterStudyCards(
  cards: StudyCard[],
  filters: FilterConfig,
  format?: StudyFormat | 'ALL'
): StudyCard[] {
  return cards.filter((card) => {
    if (format && format !== 'ALL' && card.format !== format) return false;
    if (filters.semester !== 'ALL' && card.semester !== filters.semester) return false;
    if (filters.module !== 'ALL' && card.module !== filters.module) return false;
    if (filters.discipline !== 'ALL' && card.discipline !== filters.discipline) return false;
    if (filters.lectureId !== 'ALL' && card.lectureId !== filters.lectureId) return false;
    if (filters.highYieldOnly && !card.highYield) return false;
    if (filters.dueOnly && !card.due) return false;
    if (filters.weakOnly && !card.weak) return false;
    return true;
  });
}

export function computeDaysUntilExam(
  examDateIso: string,
  referenceDate: Date = new Date()
): number | null {
  if (!examDateIso || !/^\d{4}-\d{2}-\d{2}$/.test(examDateIso)) {
    return null;
  }
  const target = new Date(`${examDateIso}T12:00:00Z`);
  if (Number.isNaN(target.getTime())) return null;
  const diffMs = target.getTime() - referenceDate.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function computeExamPacePerDay(
  dueCount: number,
  daysUntilExam: number | null
): number | null {
  if (daysUntilExam === null || dueCount <= 0) return null;
  return Math.max(1, Math.ceil(dueCount / Math.max(1, daysUntilExam)));
}

export interface LectureMasterySummary {
  lecture: Lecture;
  cardCount: number;
  attemptCount: number;
  dueCount: number;
  masteryPercent: number | null;
}

export function computeLectureMasteryList(
  lectures: Lecture[],
  cards: StudyCard[],
  attempts: CardAttempt[],
  reviewStates: Record<string, ReviewStateRecord>,
  semesterFilter: SemesterId | 'ALL' = 'ALL'
): LectureMasterySummary[] {
  const scoped =
    semesterFilter === 'ALL'
      ? lectures
      : lectures.filter((l) => l.semester === semesterFilter);

  const list: LectureMasterySummary[] = [];
  for (const lecture of scoped) {
    const lecCards = cards.filter((c) => c.lectureId === lecture.id);
    if (lecCards.length === 0) continue;
    const lecAttempts = attempts.filter((a) => a.lectureId === lecture.id);
    const lecStates = lecCards
      .map((c) => reviewStates[c.id])
      .filter((s): s is ReviewStateRecord => Boolean(s));

    let masteryPercent: number | null = null;
    if (lecAttempts.length > 0) {
      const avg =
        lecAttempts.reduce((sum, a) => sum + a.scoreRatio, 0) /
        lecAttempts.length;
      masteryPercent = Math.round(avg * 100);
    } else if (lecStates.length > 0) {
      const avg =
        lecStates.reduce((sum, s) => sum + s.lastScore, 0) / lecStates.length;
      masteryPercent = Math.round(avg);
    }

    const attemptCount =
      lecAttempts.length > 0
        ? lecAttempts.length
        : lecStates.reduce((sum, s) => sum + s.attempts, 0);

    list.push({
      lecture,
      cardCount: lecCards.length,
      attemptCount,
      dueCount: lecCards.filter((c) => c.due).length,
      masteryPercent,
    });
  }

  return list.sort((a, b) => {
    if (a.masteryPercent !== null && b.masteryPercent !== null) {
      if (a.masteryPercent !== b.masteryPercent) {
        return a.masteryPercent - b.masteryPercent;
      }
      return b.dueCount - a.dueCount;
    }
    if (a.masteryPercent !== null) return -1;
    if (b.masteryPercent !== null) return 1;
    return a.lecture.title.localeCompare(b.lecture.title);
  });
}

export interface RecurringMissedItem {
  id: string;
  card: StudyCard;
  subLabel: string;
  text: string;
  trapWord?: string;
  rationale?: string;
  missCount: number;
  overconfident: boolean;
}

export function computeRecurringMissedItems(
  cards: StudyCard[],
  reviewStates: Record<string, ReviewStateRecord>,
  attempts: CardAttempt[],
  limit = 12
): RecurringMissedItem[] {
  const cardById = new Map(cards.map((c) => [c.id, c]));
  const buckets = new Map<string, RecurringMissedItem>();

  const recordMiss = (
    card: StudyCard,
    subKey: string,
    overconfident: boolean
  ) => {
    const key = `${card.id}::${subKey}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.missCount += 1;
      existing.overconfident = existing.overconfident || overconfident;
      return;
    }

    let subLabel = subKey;
    let text = card.title;
    let trapWord: string | undefined;
    let rationale: string | undefined;

    if (card.format === 'MTF') {
      const stmt = card.statements.find(
        (s, idx) =>
          (s.label ?? String.fromCharCode(65 + idx)) === subKey ||
          s.id === subKey
      );
      if (stmt) {
        subLabel = `MTF ${stmt.label ?? subKey} (${stmt.isTrue ? 'True' : 'False'})`;
        text = stmt.text;
        trapWord = stmt.trapWord;
        rationale = stmt.rationale;
      } else {
        const firstTrap = card.statements.find((s) => !s.isTrue && s.trapWord);
        subLabel = 'MTF Miss';
        text = card.stem || card.title;
        trapWord = firstTrap?.trapWord;
        rationale = firstTrap?.rationale || card.statements[0]?.rationale;
      }
    } else if (card.format === 'SEQ') {
      const pt = card.rubric.find((r) => r.id === subKey);
      if (pt) {
        subLabel = `SEQ Rubric (${pt.marks}M)`;
        text = pt.label;
        rationale = card.modelAnswer;
      } else {
        subLabel = 'SEQ Miss';
        text = card.prompt || card.title;
        rationale = card.modelAnswer;
      }
    } else if (card.format === 'OSPE') {
      const sq = card.subQuestions.find((q) => q.id === subKey);
      if (sq) {
        subLabel = `OSPE ${sq.label} (${sq.marks}M)`;
        text = sq.prompt || sq.expectedAnswer;
        rationale = sq.expectedAnswer;
      } else {
        subLabel = 'OSPE Miss';
        text = card.stationPrompt || card.title;
        rationale = card.stationAnswer;
      }
    } else if (card.format === 'SBAQ') {
      subLabel = 'SBAQ Miss';
      text = card.question || card.title;
      rationale = card.clinicalPearl;
    } else if (card.format === 'CLASH') {
      subLabel = 'Clash Deck';
      text = card.clues[0]?.prompt || card.deckTitle || card.title;
      rationale = card.summaryTip || card.clues[0]?.explanation;
    } else if (card.format === 'FLASHCARD') {
      subLabel = 'Flashcard';
      text = card.frontPrompt || card.title;
      rationale = card.pearl || card.backExplanation;
    }

    buckets.set(key, {
      id: key,
      card,
      subLabel,
      text,
      trapWord,
      rationale,
      missCount: 1,
      overconfident,
    });
  };

  for (const att of attempts) {
    const card = cardById.get(att.cardId);
    if (!card) continue;
    const overconfident = att.confidence === 'Solid' && att.scoreRatio < 0.7;
    if (att.missedSubItems && att.missedSubItems.length > 0) {
      for (const sub of att.missedSubItems) {
        recordMiss(card, sub, overconfident);
      }
    } else if (att.scoreRatio < 0.7) {
      recordMiss(card, 'card', overconfident);
    }
  }

  for (const state of Object.values(reviewStates)) {
    const card = cardById.get(state.itemId);
    if (!card) continue;
    if (state.missedSubItems && state.missedSubItems.length > 0) {
      for (const sub of state.missedSubItems) {
        const key = `${card.id}::${sub}`;
        if (!buckets.has(key)) {
          recordMiss(card, sub, state.overconfidentMiss);
        } else if (state.overconfidentMiss) {
          buckets.get(key)!.overconfident = true;
        }
      }
    } else if (state.lastScore < 70 || state.overconfidentMiss) {
      const key = `${card.id}::card`;
      if (!buckets.has(key)) {
        recordMiss(card, 'card', state.overconfidentMiss);
      }
    }
  }

  return Array.from(buckets.values())
    .sort((a, b) => {
      if (a.overconfident !== b.overconfident) return a.overconfident ? -1 : 1;
      if (a.missCount !== b.missCount) return b.missCount - a.missCount;
      if (Boolean(a.trapWord) !== Boolean(b.trapWord)) {
        return a.trapWord ? -1 : 1;
      }
      return a.card.title.localeCompare(b.card.title);
    })
    .slice(0, limit);
}

export function findPossibleDuplicateCardIds(cards: StudyCard[]): Set<string> {
  const bySignature = new Map<string, string[]>();
  for (const card of cards) {
    const raw =
      card.format === 'MTF'
        ? `${card.format}:${card.stem || card.title}`
        : card.format === 'SBAQ'
          ? `${card.format}:${card.vignette || card.title}:${card.question || ''}`
          : `${card.format}:${card.title}`;
    const sig = raw
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
    if (sig.length < 12) continue;
    const list = bySignature.get(sig) ?? [];
    list.push(card.id);
    bySignature.set(sig, list);
  }
  const dupes = new Set<string>();
  for (const ids of bySignature.values()) {
    if (ids.length > 1) {
      for (const id of ids) dupes.add(id);
    }
  }
  return dupes;
}

export function computeNightBeforeHotspots(
  cards: StudyCard[],
  scope: { module?: ModuleId | 'ALL'; semester?: SemesterId | 'ALL' } = {},
  limit = 12
): StudyCard[] {
  return cards
    .filter((c) => {
      if (scope.semester && scope.semester !== 'ALL' && c.semester !== scope.semester) {
        return false;
      }
      if (scope.module && scope.module !== 'ALL' && c.module !== scope.module) {
        return false;
      }
      return c.highYield || (c.highYieldCount ?? 1) >= 2;
    })
    .sort((a, b) => {
      const countA = a.highYieldCount ?? (a.highYield ? 2 : 1);
      const countB = b.highYieldCount ?? (b.highYield ? 2 : 1);
      if (countA !== countB) return countB - countA;
      if (a.weak !== b.weak) return a.weak ? -1 : 1;
      if (a.due !== b.due) return a.due ? -1 : 1;
      return a.title.localeCompare(b.title);
    })
    .slice(0, limit);
}

export interface WeakLectureSummary {
  lecture: Lecture;
  masteryPercent: number;
  cardCount: number;
}

export function computeWeakLectures(
  lectures: Lecture[],
  cards: StudyCard[],
  attempts: CardAttempt[],
  activeModule: ModuleId | 'ALL',
  limit = 2
): WeakLectureSummary[] {
  const scopedLectures =
    activeModule === 'ALL'
      ? lectures
      : lectures.filter((l) => l.module === activeModule);

  const scored: WeakLectureSummary[] = scopedLectures
    .map((lecture) => {
      const lecCards = cards.filter((c) => c.lectureId === lecture.id);
      const lecAttempts = attempts.filter((a) => a.lectureId === lecture.id);
      if (lecCards.length === 0 || lecAttempts.length === 0) return null;
      const avg =
        lecAttempts.reduce((sum, a) => sum + a.scoreRatio, 0) / lecAttempts.length;
      const masteryPercent = Math.round(avg * 100);
      return { lecture, masteryPercent, cardCount: lecCards.length };
    })
    .filter((entry): entry is WeakLectureSummary => entry !== null)
    .sort((a, b) => a.masteryPercent - b.masteryPercent);

  return scored.slice(0, limit);
}

export interface HeatmapCell {
  module: ModuleId;
  discipline: DisciplineId;
  cardCount: number;
  masteryPercent: number | null;
}

export function computeMasteryGrid(
  modules: ModuleInfo[],
  disciplines: DisciplineId[],
  cards: StudyCard[],
  attempts: CardAttempt[],
  semesterFilter: SemesterId | 'ALL',
  hideEmpty: boolean
): {
  visibleModules: ModuleInfo[];
  visibleDisciplines: DisciplineId[];
  cells: Record<string, HeatmapCell>;
} {
  const semModules =
    semesterFilter === 'ALL'
      ? modules
      : modules.filter((m) => m.semester === semesterFilter);

  const cells: Record<string, HeatmapCell> = {};

  for (const mod of semModules) {
    for (const disc of disciplines) {
      const cellCards = cards.filter((c) => c.module === mod.id && c.discipline === disc);
      const cellAttempts = attempts.filter((a) => a.module === mod.id && a.discipline === disc);
      let masteryPercent: number | null = null;
      if (cellAttempts.length > 0) {
        const avg =
          cellAttempts.reduce((sum, a) => sum + a.scoreRatio, 0) / cellAttempts.length;
        masteryPercent = Math.round(avg * 100);
      }
      cells[`${mod.id}:${disc}`] = {
        module: mod.id,
        discipline: disc,
        cardCount: cellCards.length,
        masteryPercent,
      };
    }
  }

  const visibleModules = hideEmpty
    ? semModules.filter((mod) =>
        disciplines.some((disc) => (cells[`${mod.id}:${disc}`]?.cardCount ?? 0) > 0)
      )
    : semModules;

  const visibleDisciplines = hideEmpty
    ? disciplines.filter((disc) =>
        visibleModules.some((mod) => (cells[`${mod.id}:${disc}`]?.cardCount ?? 0) > 0)
      )
    : disciplines;

  return { visibleModules, visibleDisciplines, cells };
}

export function computeErrorTagBreakdown(
  attempts: CardAttempt[]
): { tag: ErrorTag; count: number; percent: number }[] {
  const tags: ErrorTag[] = [
    'Trap Wording',
    'Confused Two',
    'Memory Gap',
    'Misread Stem',
  ];
  const counts: Record<ErrorTag, number> = {
    'Trap Wording': 0,
    'Confused Two': 0,
    'Memory Gap': 0,
    'Misread Stem': 0,
  };

  let total = 0;
  for (const attempt of attempts) {
    for (const tag of attempt.errorTags) {
      counts[tag] += 1;
      total += 1;
    }
  }

  return tags
    .map((tag) => ({
      tag,
      count: counts[tag],
      percent: total > 0 ? Math.round((counts[tag] / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

export interface ClozeSegment {
  type: 'text' | 'cloze';
  content: string;
}

export function parseClozeSegments(template: string): ClozeSegment[] {
  const segments: ClozeSegment[] = [];
  const regex = /\{\{([^}]+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(template)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: template.slice(lastIndex, match.index),
      });
    }
    segments.push({
      type: 'cloze',
      content: match[1].trim(),
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < template.length) {
    segments.push({
      type: 'text',
      content: template.slice(lastIndex),
    });
  }

  return segments;
}

export interface ParsedPyqPreview {
  title: string;
  format: 'MTF' | 'FLASHCARD';
  summary: string;
  card: StudyCard;
}

export function parsePastYearBank(
  rawText: string,
  module: ModuleId,
  lectureId: string,
  semester: SemesterId = 3
): ParsedPyqPreview[] {
  const blocks = rawText
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const results: ParsedPyqPreview[] = [];

  blocks.forEach((block, idx) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) return;

    const tfLines = lines.filter((l) => /\((T|F|True|False)\)\s*$/i.test(l));
    if (tfLines.length >= 2) {
      const stemLine =
        lines.find((l) => !/\((T|F|True|False)\)\s*$/i.test(l)) ??
        `Past-Year MTF Stem #${idx + 1}`;
      const statements: MtfStatement[] = tfLines.slice(0, 5).map((line, sIdx) => {
        const match = line.match(/\((T|F|True|False)\)\s*$/i);
        const flag = match ? match[1].toLowerCase() : 't';
        const isTrue = flag === 't' || flag === 'true';
        const cleanText = line
          .replace(/^[a-e0-9]+[.)]\s*/i, '')
          .replace(/\s*\((T|F|True|False)\)\s*$/i, '')
          .trim();
        return {
          id: `pyq-s-${idx}-${sIdx}`,
          label: String.fromCharCode(65 + sIdx) as 'A' | 'B' | 'C' | 'D' | 'E',
          text: cleanText,
          isTrue,
          rationale: isTrue
            ? 'True — Verified against pasted past-year answer key.'
            : 'False — Check stem qualifier against lecture notes.',
        };
      });

      while (statements.length < 5) {
        const sIdx = statements.length;
        statements.push({
          id: `pyq-s-${idx}-${sIdx}`,
          label: String.fromCharCode(65 + sIdx) as 'A' | 'B' | 'C' | 'D' | 'E',
          text: 'Additional statement — edit to complete 5-statement MBBS MTF stem.',
          isTrue: false,
          rationale: 'Placeholder statement to maintain 5-statement MBBS format.',
        });
      }

      const card: StudyCard = {
        id: `pyq-mtf-${Date.now()}-${idx}`,
        format: 'MTF',
        module,
        discipline: 'PAT',
        semester,
        lectureId,
        title: stemLine.slice(0, 68),
        verification: 'AI Draft',
        highYield: true,
        due: true,
        weak: false,
        stem: stemLine,
        statements,
      };
      results.push({
        title: card.title,
        format: 'MTF',
        summary: `${statements.length} True/False statements parsed`,
        card,
      });
      return;
    }

    const qaMatch = block.match(/Q:\s*([\s\S]+?)\s*A:\s*([\s\S]+)/i);
    const front = qaMatch ? qaMatch[1].trim() : lines[0];
    const answer = qaMatch
      ? qaMatch[2].trim()
      : lines.slice(1).join(' ') || 'Review lecture summary';

    const card: StudyCard = {
      id: `pyq-fc-${Date.now()}-${idx}`,
      format: 'FLASHCARD',
      module,
      discipline: 'PAT',
      semester,
      lectureId,
      title: front.slice(0, 68),
      verification: 'AI Draft',
      highYield: true,
      due: true,
      weak: false,
      cardStyle: 'cloze',
      frontPrompt: front,
      clozeTemplate: `Key answer: {{${answer}}}`,
      backExplanation: 'Parsed from Past-Year Question Bank import.',
    };

    results.push({
      title: card.title,
      format: 'FLASHCARD',
      summary: 'Active-recall cloze card parsed',
      card,
    });
  });

  return results;
}

/**
 * Resolves the preferred module if it has cards; otherwise falls back to the
 * first populated module in `orderedModules` so users never land on an empty
 * default view when built-in or custom cards exist elsewhere.
 */
export function resolveFirstPopulatedModule(
  preferred: ModuleId,
  countsByModule: Partial<Record<ModuleId, number>>,
  orderedModules: ModuleId[]
): ModuleId {
  if ((countsByModule[preferred] ?? 0) > 0) {
    return preferred;
  }
  const firstPopulated = orderedModules.find(
    (mod) => (countsByModule[mod] ?? 0) > 0
  );
  return firstPopulated ?? preferred;
}

/**
 * Merges local custom cards, cloud-synced Firestore `studyItems`, shared overrides,
 * and loaded seed/pack bank cards into a deduplicated study pool with deletions,
 * inline edits, and live FSRS due/weak status applied consistently across all launchers.
 */
export function mergeUserAndBankCards(params: {
  customCards: readonly StudyCard[];
  remoteStudyItems: readonly StudyCard[];
  remoteSharedItems?: readonly StudyCard[];
  bankCards: readonly StudyCard[];
  moduleFilter?: ModuleId | 'ALL';
  deletedCardIds: readonly string[];
  editedCards: Readonly<Record<string, StudyCard>>;
  cardStatusOverrides: Readonly<Record<string, { due: boolean; weak: boolean }>>;
  reviewStates?: Readonly<Record<string, ReviewStateRecord>>;
}): StudyCard[] {
  const {
    customCards,
    remoteStudyItems,
    remoteSharedItems = [],
    bankCards,
    moduleFilter = 'ALL',
    deletedCardIds,
    editedCards,
    cardStatusOverrides,
    reviewStates = {},
  } = params;

  const matchesModule = (c: StudyCard) =>
    moduleFilter === 'ALL' || c.module === moduleFilter;

  const customById = new Map<string, StudyCard>();
  for (const c of customCards) {
    if (matchesModule(c)) customById.set(c.id, c);
  }
  for (const r of remoteStudyItems) {
    if (matchesModule(r)) customById.set(r.id, r);
  }

  const sharedById = new Map<string, StudyCard>();
  for (const s of remoteSharedItems) {
    if (matchesModule(s)) sharedById.set(s.id, s);
  }

  const bankIds = new Set<string>();
  const resolvedBank: StudyCard[] = [];
  for (const b of bankCards) {
    if (!matchesModule(b) || bankIds.has(b.id) || customById.has(b.id)) continue;
    bankIds.add(b.id);
    resolvedBank.push(sharedById.get(b.id) ?? b);
  }

  const extraShared: StudyCard[] = [];
  for (const s of sharedById.values()) {
    if (!bankIds.has(s.id) && !customById.has(s.id) && !s.id.startsWith('seed_')) {
      extraShared.push(s);
    }
  }

  const deletedSet = new Set(deletedCardIds);
  const combined = [...customById.values(), ...extraShared, ...resolvedBank];

  return combined
    .filter((c) => !deletedSet.has(c.id))
    .map((c) => {
      const base = editedCards[c.id] ?? c;
      const fsrsState = reviewStates[base.id];
      const status = cardStatusOverrides[base.id];
      const due = fsrsState
        ? isReviewDue(fsrsState, base.due)
        : (status?.due ?? base.due);
      const weak = fsrsState
        ? isReviewWeak(fsrsState, base.weak)
        : (status?.weak ?? base.weak);
      return { ...base, due, weak };
    });
}
