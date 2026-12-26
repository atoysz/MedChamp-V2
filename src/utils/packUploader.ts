import { MODULE_MAP, VALID_DISCIPLINES, VALID_MODULES, makeLectureId } from '../data/taxonomy';
import type {
  DisciplineId,
  ModuleId,
  SbaqCard,
  SbaqOption,
  StudyCard,
} from '../types/medchamp';
import { convertAiItemsToStudyCards } from './lectureGenerator';
import { parseLibraryBackupJson } from './libraryBackup';
import { validateCardFormat } from './studyLogic';

export const MAX_CARDS_PER_SHARED_PACK = 50;

const SBAQ_LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

/**
 * Shuffles SBAQ choices A–D using Fisher-Yates while accurately updating
 * `correctLetter` (and `correctIndex` metadata if consumed) and keeping each
 * option's rationale paired with its choice text.
 */
export function shuffleSbaqOptions(
  card: SbaqCard,
  rng: () => number = Math.random
): SbaqCard {
  if (card.options.length !== 4) return card;

  const tagged = card.options.map((opt) => ({
    text: opt.text,
    rationale: opt.rationale,
    isCorrect: opt.letter === card.correctLetter,
  }));

  for (let i = tagged.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = tagged[i];
    tagged[i] = tagged[j];
    tagged[j] = tmp;
  }

  let newCorrectLetter: 'A' | 'B' | 'C' | 'D' = 'A';
  const newOptions: SbaqOption[] = tagged.map((entry, idx) => {
    const letter = SBAQ_LETTERS[idx];
    if (entry.isCorrect) newCorrectLetter = letter;
    return {
      letter,
      text: entry.text,
      rationale: entry.rationale,
    };
  });

  return {
    ...card,
    correctLetter: newCorrectLetter,
    options: newOptions,
  };
}

export interface PreparedSharedPack {
  packId: string;
  title: string;
  module: ModuleId;
  discipline: DisciplineId;
  lecture: string;
  cardCount: number;
  verified: boolean;
  cards: StudyCard[];
}

export interface BulkJsonPackParseResult {
  packs: PreparedSharedPack[];
  totalValidCards: number;
  skippedCount: number;
  warnings: string[];
  byModule: Record<string, number>;
}

function slugifyPackSegment(raw: string): string {
  return (
    raw
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 44) || 'general'
  );
}

/**
 * Parses one or multiple JSON files (supporting V2 StudyCard arrays, `{ cards: [...] }`,
 * or V1/AI `{ items: [...] }` format), validates every card against strict UiTM rules,
 * optionally auto-shuffles SBAQ A–D choices, and groups into compact packs of <=50 cards.
 */
export function parseAndPrepareJsonPacks(
  files: Array<{ name: string; content: string }>,
  options: {
    autoShuffleSbaq?: boolean;
    defaultModule?: ModuleId;
    defaultDiscipline?: DisciplineId;
    rng?: () => number;
  } = {}
): BulkJsonPackParseResult {
  const autoShuffleSbaq = options.autoShuffleSbaq ?? true;
  const defaultMod = options.defaultModule ?? 'MSK';
  const defaultDisc = options.defaultDiscipline ?? 'ANA';
  const rng = options.rng ?? Math.random;

  const validCards: StudyCard[] = [];
  const warnings: string[] = [];
  let skippedCount = 0;

  for (const file of files) {
    let parsedRaw: unknown;
    try {
      parsedRaw = JSON.parse(file.content);
    } catch {
      warnings.push(`${file.name}: Invalid JSON syntax.`);
      continue;
    }

    // Detect V2 StudyCard backup format vs V1/AI `{ items: [...] }` format
    const rawArray: unknown[] = Array.isArray(parsedRaw)
      ? parsedRaw
      : parsedRaw &&
          typeof parsedRaw === 'object' &&
          Array.isArray((parsedRaw as { cards?: unknown[] }).cards)
        ? (parsedRaw as { cards: unknown[] }).cards
        : parsedRaw &&
            typeof parsedRaw === 'object' &&
            Array.isArray((parsedRaw as { items?: unknown[] }).items)
          ? (parsedRaw as { items: unknown[] }).items
          : [];

    if (rawArray.length === 0) {
      warnings.push(`${file.name}: No cards or items array found.`);
      continue;
    }

    const first = rawArray[0] as Record<string, unknown> | undefined;
    const isV1OrAiShape = Boolean(first && typeof first.itemType === 'string' && first.payload);

    let extracted: StudyCard[] = [];
    if (isV1OrAiShape) {
      const lectureFallback = file.name.replace(/\.json$/i, '').trim() || 'Uploaded Pack';
      extracted = convertAiItemsToStudyCards(rawArray, {
        module: defaultMod,
        discipline: defaultDisc,
        lectureTitle: lectureFallback,
        sourceTag: `Pack: ${lectureFallback.slice(0, 48)}`,
      });
    } else {
      const res = parseLibraryBackupJson(file.content);
      extracted = res.cards;
      skippedCount += res.skippedCount;
      if (res.skippedCount > 0) {
        warnings.push(
          `${file.name}: Skipped ${res.skippedCount} card(s) that failed strict UiTM format checks.`
        );
      }
    }

    for (const rawCard of extracted) {
      const mod: ModuleId = VALID_MODULES.has(rawCard.module)
        ? rawCard.module
        : defaultMod;
      const disc: DisciplineId = VALID_DISCIPLINES.has(rawCard.discipline)
        ? rawCard.discipline
        : defaultDisc;
      const lectureTitle = (
        rawCard.lectureTitle ||
        file.name.replace(/\.json$/i, '').trim() ||
        'General'
      ).slice(0, 140);

      let card: StudyCard = {
        ...rawCard,
        module: mod,
        discipline: disc,
        semester: MODULE_MAP[mod].semester,
        lectureTitle,
        lectureId: makeLectureId(mod, lectureTitle),
        verification: 'Verified',
        isShared: true,
        isSeed: false,
      };

      if (card.format === 'SBAQ' && autoShuffleSbaq) {
        card = shuffleSbaqOptions(card, rng);
      }

      const errs = validateCardFormat(card);
      if (errs.length > 0) {
        skippedCount += 1;
        warnings.push(`${file.name} (${card.title || 'Untitled'}): ${errs[0]}`);
        continue;
      }

      validCards.push(card);
    }
  }

  // Group by (module, discipline, lectureTitle) and chunk into <=50-card packs
  const groupMap = new Map<string, StudyCard[]>();
  const byModule: Record<string, number> = {};

  for (const card of validCards) {
    byModule[card.module] = (byModule[card.module] ?? 0) + 1;
    const key = `${card.module}::${card.discipline}::${card.lectureTitle || 'General'}`;
    const list = groupMap.get(key) ?? [];
    list.push(card);
    groupMap.set(key, list);
  }

  const packs: PreparedSharedPack[] = [];
  for (const [, groupCards] of groupMap.entries()) {
    const first = groupCards[0];
    const baseLecture = (first.lectureTitle || 'General').slice(0, 140);
    const totalChunks = Math.ceil(groupCards.length / MAX_CARDS_PER_SHARED_PACK);

    for (let c = 0; c < totalChunks; c += 1) {
      const slice = groupCards.slice(
        c * MAX_CARDS_PER_SHARED_PACK,
        (c + 1) * MAX_CARDS_PER_SHARED_PACK
      );
      const partSuffix = totalChunks > 1 ? ` (Part ${c + 1}/${totalChunks})` : '';
      const slug = slugifyPackSegment(`${first.module}_${first.discipline}_${baseLecture}`);
      const packId = `sp_${slug}${totalChunks > 1 ? `_p${c + 1}` : ''}`.slice(0, 115);

      packs.push({
        packId,
        title: `${baseLecture}${partSuffix}`.slice(0, 175),
        module: first.module,
        discipline: first.discipline,
        lecture: baseLecture,
        cardCount: slice.length,
        verified: true,
        cards: slice,
      });
    }
  }

  return {
    packs,
    totalValidCards: validCards.length,
    skippedCount,
    warnings,
    byModule,
  };
}
