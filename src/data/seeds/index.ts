import type { ModuleId, StudyCard } from '../../types/medchamp';

// Built-in seed bank:
// - MSK (Sem 1): 375 curated UiTM MBBS cards (15 docs: ANA, PAT, BMM, MMP, PHM, PHY)
// - URS (Sem 2): 300 curated UiTM MBBS cards (12 docs: PHY, MMP/PHM, ANA/Histo/Emb, PAT/ChemPat)
// - GIT (Sem 3): 675 curated UiTM MBBS cards (27 docs: ANA/Histo/Embryo, PHY, PHM, PH, MMP, BMM, PAT)
export const SEED_MODULE_COUNTS: Record<ModuleId, number> = {
  MSK: 375,
  GIT: 675,
  CVS: 0,
  URS: 300,
  CNS: 0,
  RESPI: 0,
  ICD: 0,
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
  if (moduleId !== 'MSK' && moduleId !== 'GIT' && moduleId !== 'URS') return [];
  return moduleSeedCache.get(moduleId) ?? null;
}

export async function loadModuleSeeds(moduleId: ModuleId): Promise<StudyCard[]> {
  if (moduleId !== 'MSK' && moduleId !== 'GIT' && moduleId !== 'URS') return [];

  const cached = moduleSeedCache.get(moduleId);
  if (cached) return cached;

  const existing = inFlightLoads.get(moduleId);
  if (existing) return existing;

  const promise = (async () => {
    let loaded: StudyCard[];
    if (moduleId === 'MSK') {
      const mod = await import('./msk');
      loaded = mod.default;
    } else if (moduleId === 'URS') {
      const mod = await import('./urs');
      loaded = mod.default;
    } else {
      const mod = await import('./git');
      loaded = mod.default;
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
