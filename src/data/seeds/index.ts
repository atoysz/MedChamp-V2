import type { ModuleId, StudyCard } from '../../types/medchamp';

// Built-in seed bank intentionally cleared (0 cards) so the workspace starts empty
// for fresh user/admin uploads (JSON import, Lecture PDF, Past-Year Bank, or Topic Generator).
export const SEED_MODULE_COUNTS: Record<ModuleId, number> = {
  CVS: 0,
  URS: 0,
  CNS: 0,
  MSK: 0,
  RESPI: 0,
  ICD: 0,
  GIT: 0,
  HNL: 0,
  REPRO: 0,
  ENDOCRINE: 0,
};

export const TOTAL_SEED_COUNT = 0;

export function getCachedModuleSeeds(_moduleId: ModuleId): StudyCard[] | null {
  return [];
}

export async function loadModuleSeeds(_moduleId: ModuleId): Promise<StudyCard[]> {
  return [];
}

export async function loadModulesSeeds(_moduleIds: ModuleId[]): Promise<StudyCard[]> {
  return [];
}

export async function loadAllSeeds(): Promise<StudyCard[]> {
  return [];
}
