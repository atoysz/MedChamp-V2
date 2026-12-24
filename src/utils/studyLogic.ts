import type {
  CardAttempt,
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
  const netScore = Math.max(0, Math.round(rawNet * 10) / 10);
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
  expectedKeywords: string[];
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
  const normalized = answerText.trim().toLowerCase();
  const matchedIds: string[] = [];
  const missedIds: string[] = [];
  const points: SeqRubricPointResult[] = [];
  let earnedMarks = 0;
  let totalMarks = 0;

  for (const item of rubric) {
    totalMarks += item.marks;
    const foundKw =
      normalized.length > 0
        ? item.keywords.find((kw) => normalized.includes(kw.toLowerCase())) ?? null
        : null;
    const autoHit = foundKw !== null;
    const matched =
      item.id in manualOverrides ? Boolean(manualOverrides[item.id]) : autoHit;

    const earned = matched ? item.marks : 0;
    if (matched) {
      matchedIds.push(item.id);
      earnedMarks += earned;
    } else {
      missedIds.push(item.id);
    }

    points.push({
      id: item.id,
      label: item.label,
      marks: item.marks,
      earned,
      matched,
      matchedKeyword: foundKw,
      expectedKeywords: item.keywords,
    });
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
  matchedKeyword: string | null;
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
    totalMarks += q.marks;
    const text = (answers[q.id] ?? '').trim().toLowerCase();
    const foundKw =
      text.length > 0
        ? q.keywords.find((kw) => text.includes(kw.toLowerCase())) ?? null
        : null;
    const matched =
      q.id in manualOverrides ? Boolean(manualOverrides[q.id]) : foundKw !== null;
    const earned = matched ? q.marks : 0;

    if (matched) {
      matchedIds.push(q.id);
      earnedMarks += earned;
    } else {
      missedIds.push(q.id);
    }

    items.push({
      id: q.id,
      label: q.label,
      prompt: q.prompt,
      expectedAnswer: q.expectedAnswer,
      marks: q.marks,
      earned,
      matched,
      matchedKeyword: foundKw,
    });
  }

  const ratio = totalMarks > 0 ? earnedMarks / totalMarks : 0;
  return { earnedMarks, totalMarks, ratio, matchedIds, missedIds, items };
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
): { visibleModules: ModuleInfo[]; visibleDisciplines: DisciplineId[]; cells: Record<string, HeatmapCell> } {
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
      const stemLine = lines.find((l) => !/\((T|F|True|False)\)\s*$/i.test(l)) ?? `Past-Year MTF Stem #${idx + 1}`;
      const statements: MtfStatement[] = tfLines.map((line, sIdx) => {
        const match = line.match(/\((T|F|True|False)\)\s*$/i);
        const flag = match ? match[1].toLowerCase() : 't';
        const isTrue = flag === 't' || flag === 'true';
        const cleanText = line
          .replace(/^[a-e0-9]+[.)]\s*/i, '')
          .replace(/\s*\((T|F|True|False)\)\s*$/i, '')
          .trim();
        return {
          id: `pyq-s-${idx}-${sIdx}`,
          text: cleanText,
          isTrue,
          rationale: isTrue
            ? 'True — Verified against pasted past-year answer key.'
            : 'False — Check stem qualifier against lecture notes.',
        };
      });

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

    // Fallback Q&A / Cloze flashcard parsing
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
