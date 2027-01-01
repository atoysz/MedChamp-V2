import type {
  AppSettings,
  CardAttempt,
  CohortPack,
  DailyActivityRecord,
  DayStreakEntry,
  DisciplineId,
  ModuleId,
  ReviewStateRecord,
  StudyCard,
} from '../types/medchamp';

const IDB_NAME = 'medchamp_v2_db';
const IDB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_SHARED_PACKS = 'sharedPacks';
const STORE_PACK_META = 'packMeta';

export const PREFS_STORAGE_KEY = 'medchamp_v2_prefs_v1';
export const CUSTOM_CARDS_FALLBACK_KEY = 'medchamp_v2_custom_cards_fallback_v1';
export const LEGACY_V4_KEY = 'medchamp_v2_state_v4';
export const LEGACY_V3_KEY = 'medchamp_v2_state_v3';
export const LEGACY_V2_KEY = 'medchamp_v2_state_v2';

export const PRESERVED_LOCAL_STORAGE_KEYS: ReadonlySet<string> = new Set([
  'medchamp_theme',
  'medchamp_sidebar_collapsed',
  'medchamp_nav_favorites',
  PREFS_STORAGE_KEY,
]);

export interface HeavyWorkspaceData {
  customCards: StudyCard[];
  editedCards: Record<string, StudyCard>;
  deletedCardIds: string[];
  cardStatusOverrides: Record<string, { due: boolean; weak: boolean }>;
  attempts: CardAttempt[];
  reviewStates: Record<string, ReviewStateRecord>;
  dailyActivity: Record<string, DailyActivityRecord>;
  streak: DayStreakEntry[];
  clonedPackIds: string[];
  customCohortPacks: CohortPack[];
  flaggedCardIds: string[];
  savedMnemonics: Record<string, string>;
}

export interface SharedPackRecord {
  packId: string;
  ownerId?: string;
  title: string;
  module: ModuleId;
  discipline: DisciplineId;
  lecture: string;
  cardCount: number;
  verified: boolean;
  createdAt: number;
  updatedAt: number;
  cards: StudyCard[];
}

export interface ModulePackSyncMeta {
  module: ModuleId;
  lastSyncedAt: number;
  packUpdatedAt: Record<string, number>;
}

export const EMPTY_HEAVY_WORKSPACE: HeavyWorkspaceData = {
  customCards: [],
  editedCards: {},
  deletedCardIds: [],
  cardStatusOverrides: {},
  attempts: [],
  reviewStates: {},
  dailyActivity: {},
  streak: [],
  clonedPackIds: [],
  customCohortPacks: [],
  flaggedCardIds: [],
  savedMnemonics: {},
};

// In-memory fallback for Node tests or restricted environments without IndexedDB
const memKv = new Map<string, unknown>();
const memSharedPacks = new Map<string, SharedPackRecord>();
const memPackMeta = new Map<ModuleId, ModulePackSyncMeta>();

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openMedChampDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
        if (!db.objectStoreNames.contains(STORE_SHARED_PACKS)) {
          const packStore = db.createObjectStore(STORE_SHARED_PACKS, {
            keyPath: 'packId',
          });
          packStore.createIndex('by_module', 'module', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_PACK_META)) {
          db.createObjectStore(STORE_PACK_META, { keyPath: 'module' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function idbGet<T>(storeName: string, key: IDBValidKey): Promise<T | null> {
  const db = await openMedChampDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(
  storeName: string,
  value: unknown,
  key?: IDBValidKey
): Promise<void> {
  const db = await openMedChampDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      if (key !== undefined) {
        store.put(value, key);
      } else {
        store.put(value);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbDelete(storeName: string, key: IDBValidKey): Promise<void> {
  const db = await openMedChampDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetAll<T>(storeName: string): Promise<T[]> {
  const db = await openMedChampDb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve((req.result as T[] | undefined) ?? []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

/**
 * Saves tiny user preferences (theme, active block, exam date, onboarding flag) to localStorage.
 */
export function savePrefsToLocalStorage(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore restricted storage environments
  }
}

/**
 * Loads tiny preferences from localStorage (falling back to legacy v4/v3/v2 keys if present).
 */
export function loadPrefsFromLocalStorage(
  defaults: AppSettings
): AppSettings {
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      return { ...defaults, ...parsed };
    }
    for (const legacyKey of [LEGACY_V4_KEY, LEGACY_V3_KEY, LEGACY_V2_KEY]) {
      const legacyRaw = window.localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const parsed = JSON.parse(legacyRaw) as { settings?: Partial<AppSettings> };
        if (parsed?.settings) {
          return { ...defaults, ...parsed.settings };
        }
      }
    }
  } catch {
    // Ignore malformed JSON
  }
  return defaults;
}

/**
 * Saves heavy card bank, FSRS review states, attempts, and annotations to IndexedDB,
 * falling back cleanly to localStorage for custom cards if IndexedDB is unavailable.
 */
export async function saveWorkspaceToIndexedDb(
  data: HeavyWorkspaceData
): Promise<void> {
  memKv.set('workspace', data);
  const db = await openMedChampDb();
  if (db) {
    await idbPut(STORE_KV, data, 'workspace');
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(CUSTOM_CARDS_FALLBACK_KEY);
      } catch {
        // Ignore restricted storage environments
      }
    }
    return;
  }

  // Safe localStorage fallback when IndexedDB is blocked/unavailable (e.g. restricted private mode)
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        CUSTOM_CARDS_FALLBACK_KEY,
        JSON.stringify({
          customCards: data.customCards,
          deletedCardIds: data.deletedCardIds,
        })
      );
    } catch {
      // Ignore quota or privacy-mode errors
    }
  }
}

/**
 * Loads heavy workspace data from IndexedDB, automatically performing a silent
 * one-time migration from legacy localStorage (v4/v3/v2) so zero user progress is lost.
 */
export async function loadAndMigrateWorkspaceFromIndexedDb(): Promise<{
  data: HeavyWorkspaceData;
  migrated: boolean;
}> {
  const existing =
    (await idbGet<HeavyWorkspaceData>(STORE_KV, 'workspace')) ??
    (memKv.get('workspace') as HeavyWorkspaceData | undefined) ??
    null;

  if (existing) {
    return {
      data: { ...EMPTY_HEAVY_WORKSPACE, ...existing },
      migrated: false,
    };
  }

  // Silent one-time migration from legacy localStorage keys
  if (typeof window !== 'undefined') {
    for (const legacyKey of [LEGACY_V4_KEY, LEGACY_V3_KEY, LEGACY_V2_KEY]) {
      try {
        const raw = window.localStorage.getItem(legacyKey);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as Partial<HeavyWorkspaceData> & {
          settings?: AppSettings;
        };
        const migratedData: HeavyWorkspaceData = {
          customCards: parsed.customCards ?? [],
          editedCards: parsed.editedCards ?? {},
          deletedCardIds: parsed.deletedCardIds ?? [],
          cardStatusOverrides: parsed.cardStatusOverrides ?? {},
          attempts: parsed.attempts ?? [],
          reviewStates: parsed.reviewStates ?? {},
          dailyActivity: parsed.dailyActivity ?? {},
          streak: parsed.streak ?? [],
          clonedPackIds: parsed.clonedPackIds ?? [],
          customCohortPacks: parsed.customCohortPacks ?? [],
          flaggedCardIds: parsed.flaggedCardIds ?? [],
          savedMnemonics: parsed.savedMnemonics ?? {},
        };

        await saveWorkspaceToIndexedDb(migratedData);
        if (parsed.settings) {
          savePrefsToLocalStorage(parsed.settings);
        }

        // Free up the 5 MB localStorage quota now that data lives safely in IndexedDB
        window.localStorage.removeItem(LEGACY_V4_KEY);
        window.localStorage.removeItem(LEGACY_V3_KEY);
        window.localStorage.removeItem(LEGACY_V2_KEY);

        return { data: migratedData, migrated: true };
      } catch {
        // Continue to next legacy key if malformed
      }
    }

    // Recover from localStorage custom-cards fallback if IndexedDB was unavailable earlier
    try {
      const fallbackRaw = window.localStorage.getItem(CUSTOM_CARDS_FALLBACK_KEY);
      if (fallbackRaw) {
        const parsed = JSON.parse(fallbackRaw) as {
          customCards?: StudyCard[];
          deletedCardIds?: string[];
        };
        if (Array.isArray(parsed.customCards)) {
          return {
            data: {
              ...EMPTY_HEAVY_WORKSPACE,
              customCards: parsed.customCards,
              deletedCardIds: Array.isArray(parsed.deletedCardIds)
                ? parsed.deletedCardIds
                : [],
            },
            migrated: false,
          };
        }
      }
    } catch {
      // Ignore malformed fallback payload
    }
  }

  return { data: { ...EMPTY_HEAVY_WORKSPACE }, migrated: false };
}

// ============================================================================
// IndexedDB Cache for Firestore Shared Packs (with updatedAt tracking)
// ============================================================================

export async function getCachedSharedPacksByModule(
  moduleId: ModuleId
): Promise<SharedPackRecord[]> {
  const db = await openMedChampDb();
  if (!db) {
    return Array.from(memSharedPacks.values()).filter(
      (p) => p.module === moduleId
    );
  }
  const all = await idbGetAll<SharedPackRecord>(STORE_SHARED_PACKS);
  const filtered = all.filter((p) => p.module === moduleId);
  for (const p of filtered) memSharedPacks.set(p.packId, p);
  return filtered;
}

export async function getAllCachedSharedPacks(): Promise<SharedPackRecord[]> {
  const db = await openMedChampDb();
  if (!db) {
    return Array.from(memSharedPacks.values());
  }
  const all = await idbGetAll<SharedPackRecord>(STORE_SHARED_PACKS);
  for (const p of all) memSharedPacks.set(p.packId, p);
  return all;
}

export async function putCachedSharedPack(
  pack: SharedPackRecord
): Promise<void> {
  memSharedPacks.set(pack.packId, pack);
  await idbPut(STORE_SHARED_PACKS, pack);
}

export async function deleteCachedSharedPack(packId: string): Promise<void> {
  memSharedPacks.delete(packId);
  await idbDelete(STORE_SHARED_PACKS, packId);
}

export async function getModulePackSyncMeta(
  moduleId: ModuleId
): Promise<ModulePackSyncMeta | null> {
  const fromDb = await idbGet<ModulePackSyncMeta>(STORE_PACK_META, moduleId);
  if (fromDb) {
    memPackMeta.set(moduleId, fromDb);
    return fromDb;
  }
  return memPackMeta.get(moduleId) ?? null;
}

export async function setModulePackSyncMeta(
  meta: ModulePackSyncMeta
): Promise<void> {
  memPackMeta.set(meta.module, meta);
  await idbPut(STORE_PACK_META, meta);
}

export function resetMemoryLocalDbForTests(): void {
  memKv.clear();
  memSharedPacks.clear();
  memPackMeta.clear();
}

function shouldClearLocalStorageKey(
  key: string,
  includeCustomCards: boolean
): boolean {
  if (PRESERVED_LOCAL_STORAGE_KEYS.has(key)) return false;
  if (key === CUSTOM_CARDS_FALLBACK_KEY) return includeCustomCards;
  if (
    key === 'rxvault_state_v1' ||
    key === LEGACY_V4_KEY ||
    key === LEGACY_V3_KEY ||
    key === LEGACY_V2_KEY ||
    key === 'medchamp_session_energy'
  ) {
    return true;
  }
  const lower = key.toLowerCase();
  return (
    lower.startsWith('medchamp_') ||
    lower.startsWith('rxvault_') ||
    lower.startsWith('micro')
  );
}

/**
 * Clears MedChamp/RxVault study progress from localStorage, sessionStorage, and IndexedDB
 * while strictly preserving theme, sidebar collapse, pinned favourites, and app preferences.
 */
export async function clearLocalStudyProgress(options?: {
  includeCustomCards?: boolean;
}): Promise<void> {
  const includeCustomCards = Boolean(options?.includeCustomCards);

  if (typeof window !== 'undefined') {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && shouldClearLocalStorageKey(key, includeCustomCards)) {
          keysToRemove.push(key);
        }
      }
      for (const key of keysToRemove) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore restricted storage environments
    }

    try {
      window.sessionStorage.removeItem('rxvault_session_v1');
      window.sessionStorage.removeItem('rxvault_counter_draft_v1');
      if (includeCustomCards) {
        const sessionKeys: string[] = [];
        for (let i = 0; i < window.sessionStorage.length; i += 1) {
          const key = window.sessionStorage.key(i);
          if (key && key.startsWith('medchamp_username_modal_dismissed_')) {
            sessionKeys.push(key);
          }
        }
        for (const key of sessionKeys) {
          window.sessionStorage.removeItem(key);
        }
      }
    } catch {
      // Ignore restricted sessionStorage environments
    }
  }

  if (includeCustomCards) {
    await saveWorkspaceToIndexedDb({ ...EMPTY_HEAVY_WORKSPACE });
    return;
  }

  const existing =
    (await idbGet<HeavyWorkspaceData>(STORE_KV, 'workspace')) ??
    (memKv.get('workspace') as HeavyWorkspaceData | undefined) ??
    EMPTY_HEAVY_WORKSPACE;

  await saveWorkspaceToIndexedDb({
    ...EMPTY_HEAVY_WORKSPACE,
    ...existing,
    attempts: [],
    reviewStates: {},
    dailyActivity: {},
    streak: [],
    cardStatusOverrides: {},
    flaggedCardIds: [],
    savedMnemonics: {},
  });
}
