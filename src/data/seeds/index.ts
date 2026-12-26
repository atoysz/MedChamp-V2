import type { ModuleId, StudyCard } from '../../types/medchamp';

// Built-in seed bank: 200 curated UiTM MBBS MSK questions imported from 8 Google Docs
// (ANA L1–L12: 125 cards, BMM L1–L3: 50 cards, MMP L4–L5: 25 cards).
export const SEED_MODULE_COUNTS: Record<ModuleId, number> = {
  MSK: 200,
  CVS: 0,
  URS: 0,
  CNS: 0,
  RESPI: 0,
  ICD: 0,
  GIT: 0,
  HNL: 0,
  REPRO: 0,
  ENDOCRINE: 0,
};

export const TOTAL_SEED_COUNT = Object.values(SEED_MODULE_COUNTS).reduce(
  (sum, n) => sum + n,
  0
);

const moduleSeedCache = new Map<ModuleId, StudyCard[]>();
const inFlightLoads = new Map<ModuleId, Promise<StudyCard[]>>();

export function getCachedModuleSeeds(moduleId: ModuleId): StudyCard[] | null {
  if (moduleId !== 'MSK') return [];
  return moduleSeedCache.get(moduleId) ?? null;
}

export async function loadModuleSeeds(moduleId: ModuleId): Promise<StudyCard[]> {
  if (moduleId !== 'MSK') return [];

  const cached = moduleSeedCache.get(moduleId);
  if (cached) return cached;

  const existing = inFlightLoads.get(moduleId);
  if (existing) return existing;

  const promise = (async () => {
    const mod = await import('./msk');
    const loaded = mod.default;
    moduleSeedCache.set(moduleId, loaded);
    inFlightLoads.delete(moduleId);
    return loaded;
  })();

  inFlightLoads.set(moduleId, promise);
  return promise;
}

export async function loadModulesSeeds(moduleIds: ModuleId[]): Promise<StudyCard[]> {
  const unique = Array.from(new Set(moduleIds));
  const chunks = await Promise.all(unique.map((m) => loadModuleSeeds(m)));
  return chunks.flat();
}

export async function loadAllSeeds(): Promise<StudyCard[]> {
  const allModules = Object.keys(SEED_MODULE_COUNTS) as ModuleId[];
  return loadModulesSeeds(allModules);
}
