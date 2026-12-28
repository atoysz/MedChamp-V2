import { MODULE_MAP, makeLectureId } from '../../../data/taxonomy';
import type {
  FlashcardCard,
  ModuleId,
  StudyCard,
} from '../../../types/medchamp';
import type { DrugEntry, DrugSystem } from '../types';

export const RXVAULT_WEAK_DRUGS_LECTURE = 'RxVault Weak Drugs';
export const RXVAULT_WEAK_DRUGS_SOURCE = 'RxVault Weak Drugs';

export type RxFlashcardCategory = 'moa' | 'red-flag-adr' | 'ddi' | 'ci';

export interface WeakDrugSyncSummary {
  cardsToAdd: FlashcardCard[];
  allDeckCards: StudyCard[];
  addedCardCount: number;
  addedDrugCount: number;
  skippedDuplicateCardCount: number;
  skippedDuplicateDrugCount: number;
  totalWeakDrugCount: number;
}

const SYSTEM_TO_MODULE: Record<Exclude<DrugSystem, 'Emergency'>, ModuleId> = {
  CVS: 'CVS',
  Respi: 'RESPI',
  CNS: 'CNS',
  GIT: 'GIT',
  URS: 'URS',
  MSK: 'MSK',
  HNL: 'HNL',
  Endocrine: 'ENDOCRINE',
  Antimicrobials: 'ICD',
};

const RXVAULT_CARD_ID_REGEX = /^custom_rxvault_[^_]+_(.+)_(moa|red-flag-adr|ddi|ci)$/;

function sanitizeSlug(value: string, maxLen = 48): string {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen);
  return cleaned || 'drug';
}

function sanitizeClozeAnswer(value: string): string {
  return value.replace(/\{\{|\}\}/g, '').trim();
}

function normalizeTitleKey(title: string): string {
  return title.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Maps RxVault organ systems to MedChamp V2's 10-module MBBS taxonomy.
 * Emergency drugs inherit their co-tagged organ system (e.g. Adrenaline -> CVS)
 * or fall back to the active module / CVS.
 */
export function mapDrugSystemsToModule(
  systems: readonly DrugSystem[],
  fallbackModule: ModuleId = 'CVS',
): ModuleId {
  for (const sys of systems) {
    if (sys !== 'Emergency' && SYSTEM_TO_MODULE[sys]) {
      return SYSTEM_TO_MODULE[sys];
    }
  }
  return MODULE_MAP[fallbackModule] ? fallbackModule : 'CVS';
}

/**
 * Builds a deterministic, Firestore-safe `custom_*` ID namespaced per user
 * (avoiding cross-user document collisions in Firestore `studyItems/{itemId}`).
 */
export function buildRxVaultCardId(
  drugIdOrName: string,
  category: RxFlashcardCategory,
  ownerUid?: string | null,
): string {
  const uidSegment = ownerUid
    ? ownerUid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12) || 'user'
    : 'local';
  const drugSlug = sanitizeSlug(drugIdOrName, 44);
  return `custom_rxvault_${uidSegment}_${drugSlug}_${category}`.slice(0, 120);
}

/**
 * Converts a single RxVault DrugEntry into high-yield MedChamp V2 cloze Flashcards
 * using MedChamp's native `{{...}}` cloze template format and strict MBBS metadata.
 */
export function convertDrugToMedChampFlashcards(
  drug: DrugEntry,
  options?: {
    ownerUid?: string | null;
    fallbackModule?: ModuleId;
  },
): FlashcardCard[] {
  const module = mapDrugSystemsToModule(
    drug.systems,
    options?.fallbackModule ?? 'CVS',
  );
  const semester = MODULE_MAP[module].semester;
  const lectureTitle = RXVAULT_WEAK_DRUGS_LECTURE;
  const lectureId = makeLectureId(module, lectureTitle);
  const ownerId = options?.ownerUid || undefined;
  const drugKey = drug.id || drug.genericName;

  const base = {
    format: 'FLASHCARD' as const,
    module,
    discipline: 'PHM' as const,
    semester,
    lectureId,
    lectureTitle,
    sourceTag: RXVAULT_WEAK_DRUGS_SOURCE,
    highYieldCount: 3,
    verification: 'Verified' as const,
    highYield: true,
    due: true,
    weak: true,
    ...(ownerId ? { ownerId } : {}),
  };

  const cards: FlashcardCard[] = [];

  // 1. Mechanism of Action (PD)
  const moaClean = sanitizeClozeAnswer(drug.moaPD);
  cards.push({
    ...base,
    id: buildRxVaultCardId(drugKey, 'moa', options?.ownerUid),
    title: `${drug.genericName} — Mechanism of Action`,
    cardStyle: 'cloze',
    frontPrompt: `What is the mechanism of action of ${drug.genericName} (${drug.class})?`,
    clozeTemplate: `${drug.genericName} (${drug.class}) — Mechanism of Action: {{${moaClean}}}`,
    backExplanation: `${drug.moaPD}\n\nHigh-yield summary: ${drug.summary}`,
    hint: `Class: ${drug.class} · System: ${drug.systems.join(', ')}`,
    pearl: drug.examPearl,
  });

  // 2. Red-Flag ADRs
  if (drug.adrs.redFlag.length > 0) {
    const redFlagsClean = sanitizeClozeAnswer(drug.adrs.redFlag.join('; '));
    const commonSummary =
      drug.adrs.common.length > 0
        ? `\n\nCommon ADRs: ${drug.adrs.common.join('; ')}.`
        : '';
    cards.push({
      ...base,
      id: buildRxVaultCardId(drugKey, 'red-flag-adr', options?.ownerUid),
      title: `${drug.genericName} — Red-Flag ADRs`,
      cardStyle: 'cloze',
      frontPrompt: `Name the red-flag adverse drug reactions of ${drug.genericName}.`,
      clozeTemplate: `Red-flag adverse effect(s) of ${drug.genericName}: {{${redFlagsClean}}}`,
      backExplanation: `Red-flag ADRs: ${drug.adrs.redFlag.join('; ')}.${commonSummary}`,
      hint: `Monitoring / Antidote: ${drug.antidoteOrMonitoring}`,
      pearl: drug.examPearl,
    });
  }

  // 3. Key Drug–Drug Interaction
  if (drug.ddis.length > 0) {
    const topDdi = drug.ddis[0];
    const partnerClean = sanitizeClozeAnswer(topDdi.interactingDrug);
    const mgmtClean = sanitizeClozeAnswer(topDdi.management);
    cards.push({
      ...base,
      id: buildRxVaultCardId(drugKey, 'ddi', options?.ownerUid),
      title: `${drug.genericName} — Key Drug Interaction`,
      cardStyle: 'cloze',
      frontPrompt: `What is the key drug–drug interaction of ${drug.genericName} and how should it be managed?`,
      clozeTemplate: `${topDdi.severity.toUpperCase()} interaction with ${drug.genericName}: {{${partnerClean}}} — ${topDdi.mechanism} (Action: {{${mgmtClean}}})`,
      backExplanation: `${topDdi.interactingDrug} (${topDdi.severity}): ${topDdi.mechanism} Management: ${topDdi.management}${
        drug.pk.cypNotes ? `\n\nCYP450 notes: ${drug.pk.cypNotes}` : ''
      }`,
      hint: drug.pk.cypNotes
        ? `CYP450: ${drug.pk.cypNotes}`
        : `Severity: ${topDdi.severity}`,
      pearl: drug.examPearl,
    });
  }

  // 4. Contraindications
  if (drug.contraindications.length > 0) {
    const ciClean = sanitizeClozeAnswer(drug.contraindications.join('; '));
    cards.push({
      ...base,
      id: buildRxVaultCardId(drugKey, 'ci', options?.ownerUid),
      title: `${drug.genericName} — Contraindications`,
      cardStyle: 'cloze',
      frontPrompt: `What are the key contraindications for ${drug.genericName}?`,
      clozeTemplate: `Key contraindication(s) for ${drug.genericName}: {{${ciClean}}}`,
      backExplanation: `Contraindications: ${drug.contraindications.join('; ')}.\n\nAntidote & Monitoring: ${drug.antidoteOrMonitoring}`,
      hint:
        drug.indications.length > 0
          ? `Key indication: ${drug.indications[0]}`
          : `Class: ${drug.class}`,
      pearl: drug.examPearl,
    });
  }

  return cards;
}

/**
 * Converts flagged RxVault weak drugs into MedChamp V2 flashcards and deduplicates
 * against existing deck cards by BOTH exact card ID and semantic drug+aspect keys
 * (so clicking twice or switching between guest and signed-in accounts never creates duplicates).
 */
export function prepareWeakDrugsForMedChampDeck(params: {
  weakDrugs: readonly DrugEntry[];
  existingCards: readonly StudyCard[];
  ownerUid?: string | null;
  fallbackModule?: ModuleId;
}): WeakDrugSyncSummary {
  const { weakDrugs, existingCards, ownerUid, fallbackModule } = params;

  const existingById = new Map<string, StudyCard>();
  const existingBySemanticIdKey = new Map<string, StudyCard>();
  const existingByRxTitle = new Map<string, StudyCard>();

  for (const card of existingCards) {
    existingById.set(card.id, card);

    const idMatch = card.id.match(RXVAULT_CARD_ID_REGEX);
    if (idMatch) {
      const semanticKey = `${idMatch[1].toLowerCase()}::${idMatch[2]}`;
      existingBySemanticIdKey.set(semanticKey, card);
    }

    if (
      card.format === 'FLASHCARD' &&
      (card.sourceTag === RXVAULT_WEAK_DRUGS_SOURCE ||
        card.lectureTitle === RXVAULT_WEAK_DRUGS_LECTURE ||
        card.id.includes('_rxvault_'))
    ) {
      existingByRxTitle.set(normalizeTitleKey(card.title), card);
    }
  }

  const cardsToAdd: FlashcardCard[] = [];
  const allDeckCards: StudyCard[] = [];
  const seenBatchIds = new Set<string>();
  const seenBatchTitles = new Set<string>();

  let addedDrugCount = 0;
  let skippedDuplicateCardCount = 0;
  let skippedDuplicateDrugCount = 0;

  for (const drug of weakDrugs) {
    const generated = convertDrugToMedChampFlashcards(drug, {
      ownerUid,
      fallbackModule,
    });
    const drugSlug = sanitizeSlug(drug.id || drug.genericName, 44);
    let addedForThisDrug = 0;

    for (const candidate of generated) {
      const idMatch = candidate.id.match(RXVAULT_CARD_ID_REGEX);
      const semanticKey = idMatch
        ? `${drugSlug}::${idMatch[2]}`
        : `${drugSlug}::${normalizeTitleKey(candidate.title)}`;
      const titleKey = normalizeTitleKey(candidate.title);

      const existingMatch =
        existingById.get(candidate.id) ??
        existingBySemanticIdKey.get(semanticKey) ??
        existingByRxTitle.get(titleKey);

      if (
        existingMatch ||
        seenBatchIds.has(candidate.id) ||
        seenBatchTitles.has(titleKey)
      ) {
        skippedDuplicateCardCount += 1;
        if (existingMatch) {
          allDeckCards.push(existingMatch);
        }
        continue;
      }

      seenBatchIds.add(candidate.id);
      seenBatchTitles.add(titleKey);
      cardsToAdd.push(candidate);
      allDeckCards.push(candidate);
      addedForThisDrug += 1;
    }

    if (addedForThisDrug > 0) {
      addedDrugCount += 1;
    } else if (generated.length > 0) {
      skippedDuplicateDrugCount += 1;
    }
  }

  return {
    cardsToAdd,
    allDeckCards,
    addedCardCount: cardsToAdd.length,
    addedDrugCount,
    skippedDuplicateCardCount,
    skippedDuplicateDrugCount,
    totalWeakDrugCount: weakDrugs.length,
  };
}
