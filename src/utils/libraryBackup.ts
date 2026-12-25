import {
  MODULE_MAP,
  VALID_DISCIPLINES,
  VALID_MODULES,
  makeLectureId,
} from '../data/taxonomy';
import type {
  DisciplineId,
  ModuleId,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
import { validateCardFormat } from './studyLogic';

export interface LibraryBackupEnvelope {
  version: 2;
  app: 'MedChamp V2';
  exportedAt: string;
  cardCount: number;
  cards: StudyCard[];
}

export function exportLibraryBackupJson(cards: StudyCard[]): string {
  const payload: LibraryBackupEnvelope = {
    version: 2,
    app: 'MedChamp V2',
    exportedAt: new Date().toISOString(),
    cardCount: cards.length,
    cards,
  };
  return JSON.stringify(payload, null, 2);
}

const VALID_FORMATS = new Set<StudyFormat>([
  'MTF',
  'SBAQ',
  'SEQ',
  'OSPE',
  'CLASH',
  'FLASHCARD',
]);

export function parseLibraryBackupJson(rawJson: string): {
  cards: StudyCard[];
  skippedCount: number;
  errors: string[];
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return {
      cards: [],
      skippedCount: 0,
      errors: ['Invalid JSON file. Please select a valid MedChamp JSON backup.'],
    };
  }

  const rawList: unknown[] = Array.isArray(parsed)
    ? parsed
    : parsed &&
        typeof parsed === 'object' &&
        Array.isArray((parsed as { cards?: unknown[] }).cards)
      ? (parsed as { cards: unknown[] }).cards
      : [];

  if (rawList.length === 0) {
    return {
      cards: [],
      skippedCount: 0,
      errors: ['No cards found in backup file.'],
    };
  }

  const cards: StudyCard[] = [];
  const seenIds = new Set<string>();
  const errors: string[] = [];
  let skippedCount = 0;

  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') {
      skippedCount += 1;
      return;
    }
    const obj = item as Record<string, unknown>;
    const format = String(obj.format || '').toUpperCase() as StudyFormat;
    if (!VALID_FORMATS.has(format)) {
      skippedCount += 1;
      return;
    }

    const modRaw = String(obj.module || 'CNS').toUpperCase() as ModuleId;
    const mod: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : 'CNS';
    const discRaw = String(obj.discipline || 'ANA').toUpperCase() as DisciplineId;
    const disc: DisciplineId = VALID_DISCIPLINES.has(discRaw) ? discRaw : 'ANA';
    const semester = MODULE_MAP[mod].semester;
    const id = String(obj.id || `backup-${Date.now()}-${idx}`);
    if (seenIds.has(id)) {
      skippedCount += 1;
      return;
    }

    const normalized = {
      ...obj,
      id,
      format,
      module: mod,
      discipline: disc,
      semester,
      lectureId:
        typeof obj.lectureId === 'string' && obj.lectureId.trim()
          ? obj.lectureId
          : makeLectureId(mod, String(obj.lectureTitle || obj.title || 'Imported')),
      verification:
        obj.verification === 'Verified' ? 'Verified' : 'AI Draft',
      highYield: obj.highYield !== undefined ? Boolean(obj.highYield) : true,
      due: obj.due !== undefined ? Boolean(obj.due) : true,
      weak: Boolean(obj.weak),
    } as StudyCard;

    const validationErrors = validateCardFormat(normalized);
    if (validationErrors.length > 0) {
      skippedCount += 1;
      if (errors.length < 5) {
        errors.push(`Skipped "${normalized.title || id}": ${validationErrors[0]}`);
      }
      return;
    }

    seenIds.add(id);
    cards.push(normalized);
  });

  return { cards, skippedCount, errors };
}

export function downloadJsonFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
