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
  SemesterId,
  SeqRubricItem,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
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
  manualOverrides: Record<string, boolean> = {}
): SeqEvaluationResult {
  const local = gradeSeqLocally(answerText, rubric);
  const matchedIds: string[] = [];
  const missedIds: string[] = [];
  const points: SeqRubricPointResult[] = [];
  let earnedMarks = 0;
  let totalMarks = 0;

  rubric.forEach((item, idx) => {
    totalMarks = Math.round((totalMarks + item.marks) * 100) / 100;
    const res = local.results[idx];
    const autoHit = res?.hit ?? false;
    const matched =
      item.id in manualOverrides ? Boolean(manualOverrides[item.id]) : autoHit;

    const earned = matched ? item.marks : 0;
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
      marks: item.marks,
      earned,
      matched,
      matchedKeyword: matchedKeywords[0] ?? null,
      matchedKeywords,
      missingKeywords: res?.missingKeywords ?? item.keywords,
      expectedKeywords: item.keywords,
      feedback: res?.feedback ?? '',
    });
  });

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
  referenceDate: Date = new Date('2026-12-24T12:00:00Z')
): number | null {
  if (!examDateIso || !/^\d{4}-\d{2}-\d{2}$/.test(examDateIso)) {
    return null;
  }
  const target = new Date(`${examDateIso}T12:00:00Z`);
  if (Number.isNaN(target.getTime())) return null;
  const diffMs = target.getTime() - referenceDate.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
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
      let masteryPercent: number;
      if (lecAttempts.length > 0) {
        const avg =
          lecAttempts.reduce((sum, a) => sum + a.scoreRatio, 0) / lecAttempts.length;
        masteryPercent = Math.round(avg * 100);
      } else {
        const weakCount = lecCards.filter((c) => c.weak).length;
        masteryPercent = lecCards.length > 0 ? Math.max(42, 80 - weakCount * 15) : 70;
      }
      return { lecture, masteryPercent, cardCount: lecCards.length };
    })
    .filter((entry) => entry.cardCount > 0)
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
      } else if (cellCards.length > 0) {
        const weakFraction = cellCards.filter((c) => c.weak).length / cellCards.length;
        masteryPercent = Math.round(78 - weakFraction * 26);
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
