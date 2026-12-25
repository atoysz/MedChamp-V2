import type { ModuleId, StudyCard } from '../../types/medchamp';

export const SEED_MODULE_COUNTS: Record<ModuleId, number> = {
  CVS: 22,
  URS: 14,
  CNS: 11,
  MSK: 11,
  RESPI: 10,
  ICD: 2,
  GIT: 1,
  HNL: 1,
  REPRO: 1,
  ENDOCRINE: 1,
};

export const TOTAL_SEED_COUNT = Object.values(SEED_MODULE_COUNTS).reduce(
  (sum, n) => sum + n,
  0
);

const moduleSeedCache = new Map<ModuleId, StudyCard[]>();
const inFlightLoads = new Map<ModuleId, Promise<StudyCard[]>>();

export function getCachedModuleSeeds(moduleId: ModuleId): StudyCard[] | null {
  return moduleSeedCache.get(moduleId) ?? null;
}

export async function loadModuleSeeds(moduleId: ModuleId): Promise<StudyCard[]> {
  const cached = moduleSeedCache.get(moduleId);
  if (cached) return cached;

  const existing = inFlightLoads.get(moduleId);
  if (existing) return existing;

  const promise = (async () => {
    let loaded: StudyCard[];
    switch (moduleId) {
      case 'MSK': {
        const mod = await import('./msk');
        loaded = mod.default;
        break;
      }
      case 'CVS': {
        const mod = await import('./cvs');
        loaded = mod.default;
        break;
      }
      case 'RESPI': {
        const mod = await import('./respi');
        loaded = mod.default;
        break;
      }
      case 'URS': {
        const mod = await import('./urs');
        loaded = mod.default;
        break;
      }
      case 'CNS': {
        const mod = await import('./cns');
        loaded = mod.default;
        break;
      }
      case 'GIT': {
        const mod = await import('./git');
        loaded = mod.default;
        break;
      }
      case 'HNL': {
        const mod = await import('./hnl');
        loaded = mod.default;
        break;
      }
      case 'REPRO': {
        const mod = await import('./repro');
        loaded = mod.default;
        break;
      }
      case 'ENDOCRINE': {
        const mod = await import('./endocrine');
        loaded = mod.default;
        break;
      }
      case 'ICD': {
        const mod = await import('./icd');
        loaded = mod.default;
        break;
      }
    }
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
