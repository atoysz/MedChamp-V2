import type {
  CardAttempt,
  CheatSheetClashTable,
  CohortPack,
  DayStreakEntry,
  Lecture,
  LectureCheatSheet,
  StudyCard,
} from '../types/medchamp';
import {
  DISCIPLINES,
  DISCIPLINE_MAP,
  MODULES,
  MODULE_MAP,
  SEMESTERS,
} from './taxonomy';

export { DISCIPLINES, DISCIPLINE_MAP, MODULES, MODULE_MAP, SEMESTERS };

// Built-in seed lectures & sample cohort packs cleared for fresh user uploads.
export const SEED_LECTURES: Lecture[] = [];

function synthesizeCheatSheet(cards: StudyCard[]): LectureCheatSheet {
  const clinicalPearls: string[] = [];
  const trapWords: { term: string; warning: string }[] = [];
  const clashTables: CheatSheetClashTable[] = [];

  for (const c of cards) {
    if (c.format === 'SBAQ' && c.clinicalPearl && clinicalPearls.length < 5) {
      clinicalPearls.push(c.clinicalPearl);
    } else if (c.format === 'FLASHCARD' && c.pearl && clinicalPearls.length < 5) {
      clinicalPearls.push(c.pearl);
    }

    if (c.format === 'MTF') {
      for (const s of c.statements) {
        if (s.trapWord && trapWords.length < 6) {
          trapWords.push({ term: s.trapWord, warning: s.rationale });
        }
      }
    }

    if (c.format === 'CLASH' && c.rows.length >= 2 && clashTables.length < 2) {
      const leftRow = c.rows[0];
      const rightRow = c.rows[1];
      clashTables.push({
        title: c.deckTitle,
        leftHeader: leftRow.entity,
        rightHeader: rightRow.entity,
        rows: c.columns.map((col) => ({
          feature: col,
          left: leftRow.columns[col] ?? '—',
          right: rightRow.columns[col] ?? '—',
        })),
      });
    }
  }

  if (clinicalPearls.length === 0) {
    for (const c of cards.slice(0, 3)) {
      if (c.format === 'SEQ') {
        clinicalPearls.push(c.modelAnswer);
      } else if (c.format === 'OSPE') {
        clinicalPearls.push(c.stationAnswer);
      } else if (c.format === 'FLASHCARD') {
        clinicalPearls.push(c.backExplanation);
      }
    }
  }

  return { clinicalPearls, trapWords, clashTables };
}

export function buildLecturesForCards(
  cards: StudyCard[],
  baseLectures: Lecture[] = SEED_LECTURES
): Lecture[] {
  const baseById = new Map<string, Lecture>(baseLectures.map((l) => [l.id, l]));
  const grouped = new Map<string, StudyCard[]>();

  for (const card of cards) {
    const existing = grouped.get(card.lectureId);
    if (existing) {
      existing.push(card);
    } else {
      grouped.set(card.lectureId, [card]);
    }
  }

  const result: Lecture[] = [];
  const seen = new Set<string>();

  for (const [lectureId, lecCards] of grouped.entries()) {
    seen.add(lectureId);
    const first = lecCards[0];
    const base = baseById.get(lectureId);
    const synthesized = synthesizeCheatSheet(lecCards);

    if (base) {
      result.push({
        ...base,
        cheatSheet: {
          clinicalPearls:
            base.cheatSheet.clinicalPearls.length > 0
              ? base.cheatSheet.clinicalPearls
              : synthesized.clinicalPearls,
          trapWords:
            base.cheatSheet.trapWords.length > 0
              ? base.cheatSheet.trapWords
              : synthesized.trapWords,
          clashTables:
            base.cheatSheet.clashTables.length > 0
              ? base.cheatSheet.clashTables
              : synthesized.clashTables,
        },
      });
    } else {
      const title = first.lectureTitle || first.title;
      result.push({
        id: lectureId,
        module: first.module,
        discipline: first.discipline,
        semester: first.semester,
        code: `${first.module}-${first.discipline}`,
        title,
        cheatSheet: synthesized,
      });
    }
  }

  for (const base of baseLectures) {
    if (!seen.has(base.id)) {
      result.push(base);
    }
  }

  return result;
}

export const SEED_COHORT_PACKS: CohortPack[] = [];

export const SEED_ATTEMPTS: CardAttempt[] = [];

export const SEED_STREAK: DayStreakEntry[] = [];
