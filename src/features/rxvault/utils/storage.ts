import type {
  CaseAttemptRecord,
  DrugEntry,
  GradeResult,
  RxProgress,
  RxTheme,
} from '../types';

export const RXVAULT_STORAGE_KEY = 'rxvault_state_v1';

export const DEFAULT_RX_PROGRESS: RxProgress = {
  version: 1,
  theme: 'dark',
  weakDrugIds: [],
  customDrugs: [],
  caseAttempts: {},
  totalDangerousErrors: 0,
};

function isValidTheme(value: unknown): value is RxTheme {
  return value === 'dark' || value === 'light';
}

function isValidVerdict(value: unknown): value is CaseAttemptRecord['lastVerdict'] {
  return (
    value === 'SAFE_OPTIMAL' ||
    value === 'SUBOPTIMAL' ||
    value === 'DANGEROUS_ERROR'
  );
}

function normalizeProgress(raw: unknown): RxProgress {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_RX_PROGRESS };
  }

  const parsed = raw as Record<string, unknown>;
  const theme: RxTheme = isValidTheme(parsed.theme) ? parsed.theme : 'dark';

  const weakDrugIds = Array.isArray(parsed.weakDrugIds)
    ? Array.from(
        new Set(
          parsed.weakDrugIds.filter((id): id is string => typeof id === 'string'),
        ),
      )
    : [];

  const caseAttempts: Record<string, CaseAttemptRecord> = {};
  if (parsed.caseAttempts && typeof parsed.caseAttempts === 'object') {
    for (const [caseId, entry] of Object.entries(
      parsed.caseAttempts as Record<string, unknown>,
    )) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      if (
        typeof rec.bestScore === 'number' &&
        Number.isFinite(rec.bestScore) &&
        isValidVerdict(rec.lastVerdict) &&
        typeof rec.attemptsCount === 'number' &&
        Number.isFinite(rec.attemptsCount)
      ) {
        caseAttempts[caseId] = {
          caseId,
          bestScore: Math.max(0, Math.min(100, Math.round(rec.bestScore))),
          lastVerdict: rec.lastVerdict,
          attemptsCount: Math.max(0, Math.floor(rec.attemptsCount)),
          lastAttemptAt:
            typeof rec.lastAttemptAt === 'string'
              ? rec.lastAttemptAt
              : new Date().toISOString(),
        };
      }
    }
  }

  const totalDangerousErrors =
    typeof parsed.totalDangerousErrors === 'number' &&
    Number.isFinite(parsed.totalDangerousErrors) &&
    parsed.totalDangerousErrors >= 0
      ? Math.floor(parsed.totalDangerousErrors)
      : 0;

  const customDrugs: DrugEntry[] = Array.isArray(parsed.customDrugs)
    ? parsed.customDrugs.filter(
        (item): item is DrugEntry =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as DrugEntry).id === 'string' &&
          typeof (item as DrugEntry).genericName === 'string' &&
          Array.isArray((item as DrugEntry).systems) &&
          typeof (item as DrugEntry).moaPD === 'string',
      )
    : [];

  return {
    version: 1,
    theme,
    weakDrugIds,
    customDrugs,
    caseAttempts,
    totalDangerousErrors,
    lastActiveAt:
      typeof parsed.lastActiveAt === 'string' ? parsed.lastActiveAt : undefined,
  };
}

/**
 * Load RxVault progress from localStorage with safe JSON fallback.
 * All storage access is isolated in this module so it can be swapped
 * for MedChamp's IndexedDB/Firestore adapter later.
 */
export function loadRxProgress(): RxProgress {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_RX_PROGRESS };
  }
  try {
    const raw = window.localStorage.getItem(RXVAULT_STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_RX_PROGRESS };
    }
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_RX_PROGRESS };
  }
}

export function saveRxProgress(progress: RxProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RXVAULT_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function setThemePreference(
  current: RxProgress,
  theme: RxTheme,
): RxProgress {
  const next: RxProgress = {
    ...current,
    theme,
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}

export function toggleWeakDrugId(
  current: RxProgress,
  drugId: string,
): RxProgress {
  const exists = current.weakDrugIds.includes(drugId);
  const weakDrugIds = exists
    ? current.weakDrugIds.filter((id) => id !== drugId)
    : [...current.weakDrugIds, drugId];
  const next: RxProgress = {
    ...current,
    weakDrugIds,
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}

export function addWeakDrugIds(
  current: RxProgress,
  drugIds: string[],
): { progress: RxProgress; addedIds: string[] } {
  const existing = new Set(current.weakDrugIds);
  const addedIds: string[] = [];
  for (const id of drugIds) {
    if (!existing.has(id)) {
      existing.add(id);
      addedIds.push(id);
    }
  }
  if (addedIds.length === 0) {
    return { progress: current, addedIds: [] };
  }
  const next: RxProgress = {
    ...current,
    weakDrugIds: Array.from(existing),
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return { progress: next, addedIds };
}

export function removeWeakDrugId(
  current: RxProgress,
  drugId: string,
): RxProgress {
  if (!current.weakDrugIds.includes(drugId)) return current;
  const next: RxProgress = {
    ...current,
    weakDrugIds: current.weakDrugIds.filter((id) => id !== drugId),
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}

export function recordCaseAttempt(
  current: RxProgress,
  result: GradeResult,
  autoWeakDrugIds: string[],
): { progress: RxProgress; autoAddedDrugIds: string[] } {
  const now = new Date().toISOString();
  const prevAttempt = current.caseAttempts[result.caseId];
  const updatedAttempt: CaseAttemptRecord = {
    caseId: result.caseId,
    bestScore: prevAttempt
      ? Math.max(prevAttempt.bestScore, result.score)
      : result.score,
    lastVerdict: result.verdict,
    attemptsCount: (prevAttempt?.attemptsCount ?? 0) + 1,
    lastAttemptAt: now,
  };

  const shouldAutoFlag =
    result.verdict === 'SUBOPTIMAL' || result.verdict === 'DANGEROUS_ERROR';

  const existingWeak = new Set(current.weakDrugIds);
  const autoAddedDrugIds: string[] = [];
  if (shouldAutoFlag) {
    for (const id of autoWeakDrugIds) {
      if (!existingWeak.has(id)) {
        existingWeak.add(id);
        autoAddedDrugIds.push(id);
      }
    }
  }

  const dangerousIncrement = result.verdict === 'DANGEROUS_ERROR' ? 1 : 0;

  const next: RxProgress = {
    ...current,
    weakDrugIds: Array.from(existingWeak),
    caseAttempts: {
      ...current.caseAttempts,
      [result.caseId]: updatedAttempt,
    },
    totalDangerousErrors: current.totalDangerousErrors + dangerousIncrement,
    lastActiveAt: now,
  };
  saveRxProgress(next);
  return { progress: next, autoAddedDrugIds };
}

export function mergeCustomDrugs(
  current: RxProgress,
  newDrugs: DrugEntry[],
): RxProgress {
  if (newDrugs.length === 0) return current;
  const existingIds = new Set(current.customDrugs.map((d) => d.id.toLowerCase()));
  const existingNames = new Set(
    current.customDrugs.map((d) => d.genericName.trim().toLowerCase()),
  );
  const toAppend = newDrugs.filter(
    (d) =>
      !existingIds.has(d.id.toLowerCase()) &&
      !existingNames.has(d.genericName.trim().toLowerCase()),
  );
  if (toAppend.length === 0) return current;

  const next: RxProgress = {
    ...current,
    customDrugs: [...current.customDrugs, ...toAppend],
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}

export function resetCustomDrugsToSeed(
  current: RxProgress,
  seedDrugIds: ReadonlySet<string>,
): RxProgress {
  const next: RxProgress = {
    ...current,
    customDrugs: [],
    weakDrugIds: current.weakDrugIds.filter((id) => seedDrugIds.has(id)),
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}

export function resetRxProgress(
  preserveTheme: RxTheme,
  preserveCustomDrugs: DrugEntry[] = [],
): RxProgress {
  const next: RxProgress = {
    ...DEFAULT_RX_PROGRESS,
    theme: preserveTheme,
    customDrugs: preserveCustomDrugs,
    lastActiveAt: new Date().toISOString(),
  };
  saveRxProgress(next);
  return next;
}
