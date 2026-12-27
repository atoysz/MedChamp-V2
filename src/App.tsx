/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, startTransition, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { User } from 'firebase/auth';
import {
  BarChart3,
  BookOpen,
  Box,
  Check,
  Cloud,
  CloudOff,
  Compass,
  Download,
  ExternalLink,
  Home,
  LogIn,
  LogOut,
  Moon,
  Pill,
  PlusCircle,
  RotateCcw,
  Settings,
  Share2,
  Sun,
} from 'lucide-react';
import { ANATOLAB_URL } from './config/constants';
import {
  SEED_COHORT_PACKS,
  SEED_LECTURES,
  buildLecturesForCards,
} from './data/seedData';
import {
  SEED_MODULE_COUNTS,
  loadAllSeeds,
  loadModuleSeeds,
} from './data/seeds';
import { MODULES, MODULE_MAP, makeLectureId } from './data/taxonomy';
import {
  completeRedirectSignIn,
  isFirebaseConfigured,
  signInWithGoogle,
  signOutUser,
  subscribeAuthState,
} from './lib/firebase';
import {
  deleteSharedItem,
  deleteSharedPack,
  deleteStudyItem,
  fetchCohortPackById,
  fetchSharedPacksForModule,
  isDeckAdminUser,
  publishCohortPack as publishCohortPackRemote,
  recordDailyActivity as recordDailyActivityRemote,
  saveCardAnnotation as saveCardAnnotationRemote,
  saveSharedItem,
  saveSharedPack,
  saveStudyItem as saveStudyItemRemote,
  subscribeCardAnnotations,
  subscribeCohortPacks,
  subscribeDailyActivity,
  subscribePublicCohortPacks,
  subscribeReviewStates,
  subscribeSharedItems,
  subscribeStudyItems,
  syncReviewStateDoc,
  updateSharedItem as updateSharedItemRemote,
  updateSharedItemMeta as updateSharedItemMetaRemote,
  updateStudyItem as updateStudyItemRemote,
  updateStudyItemMeta as updateStudyItemMetaRemote,
} from './lib/firestoreStore';
import {
  EMPTY_HEAVY_WORKSPACE,
  getAllCachedSharedPacks,
  loadAndMigrateWorkspaceFromIndexedDb,
  loadPrefsFromLocalStorage,
  savePrefsToLocalStorage,
  saveWorkspaceToIndexedDb,
  type SharedPackRecord,
} from './utils/localDb';
import type { PreparedSharedPack } from './utils/packUploader';
import type {
  ActiveSession,
  AppSettings,
  CardAttempt,
  CohortPack,
  ConfidenceLevel,
  DailyActivityRecord,
  DayStreakEntry,
  DisciplineId,
  ErrorTag,
  FilterConfig,
  Lecture,
  MockPaperConfig,
  ModuleId,
  OspeSimConfig,
  ReviewStateRecord,
  StudyCard,
  StudyFormat,
  TabId,
  VerificationStatus,
} from './types/medchamp';
import { resolvePackFromSearch } from './utils/cohortPacks';
import {
  buildDailyActivityAndStreak,
  formatUtcDateKey,
  hydrateReviewStatesFromAttempts,
  isReviewDue,
  isReviewWeak,
  rankDueCardsByFsrsUrgency,
  scheduleNextFsrsReview,
} from './utils/fsrs';
import {
  computeDaysUntilExam,
  computeWeakLectures,
  filterStudyCards,
  mergeUserAndBankCards,
  resolveFirstPopulatedModule,
} from './utils/studyLogic';
import {
  detectInstallPlatform,
  isInAppWebView,
  isStandalonePwa,
  resolveInitialShortcutRoute,
  shareMedChampApp,
  type BeforeInstallPromptEvent,
} from './utils/pwaShare';
import OnboardingModal from './components/OnboardingModal';
import InstallAppModal from './components/InstallAppModal';
import HomeTab from './components/HomeTab';
import RxVaultErrorBoundary from './components/RxVaultErrorBoundary';

const loadPracticeTab = () => import('./components/PracticeTab');
const loadLibraryTab = () => import('./components/LibraryTab');
const loadCreateTab = () => import('./components/CreateTab');
const loadAnalyticsTab = () => import('./components/AnalyticsTab');
const loadRxVaultTab = () =>
  import('./features/rxvault/RxShell').catch(async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    return import('./features/rxvault/RxShell');
  });
const loadStudyRunner = () => import('./components/StudyRunner');
const loadExamSimulatorRunner = () => import('./components/ExamSimulatorRunner');

const PracticeTab = lazy(loadPracticeTab);
const LibraryTab = lazy(loadLibraryTab);
const CreateTab = lazy(loadCreateTab);
const AnalyticsTab = lazy(loadAnalyticsTab);
const RxVaultTab = lazy(loadRxVaultTab);
const StudyRunner = lazy(loadStudyRunner);
const ExamSimulatorRunner = lazy(loadExamSimulatorRunner);

function preloadTabChunk(tab: TabId): void {
  if (tab === 'practice') void loadPracticeTab();
  else if (tab === 'library') void loadLibraryTab();
  else if (tab === 'create') void loadCreateTab();
  else if (tab === 'analytics') void loadAnalyticsTab();
  else if (tab === 'rxvault') void loadRxVaultTab();
}

const STORAGE_KEY = 'medchamp_v2_state_v4';
const PREV_STORAGE_KEY = 'medchamp_v2_state_v3';
const LEGACY_STORAGE_KEY = 'medchamp_v2_state_v2';
const LEGACY_SEED_ATTEMPT_IDS = new Set([
  'att-1',
  'att-2',
  'att-3',
  'att-4',
  'att-5',
  'att-6',
  'att-7',
  'att-8',
  'att-9',
]);

interface PersistedState {
  settings: AppSettings;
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

const FIRST_POPULATED_SEED_MODULE: ModuleId = resolveFirstPopulatedModule(
  'MSK',
  SEED_MODULE_COUNTS,
  MODULES.map((m) => m.id)
);

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  hasCompletedOnboarding: false,
  activeModule: FIRST_POPULATED_SEED_MODULE,
  scopeAllModules: true,
  examName: `${FIRST_POPULATED_SEED_MODULE} End-of-Block`,
  examDate: '',
};

function loadInitialSettings(): AppSettings {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';
  const prefs = loadPrefsFromLocalStorage(DEFAULT_SETTINGS);
  return {
    ...prefs,
    hasCompletedOnboarding: autostart ? true : Boolean(prefs.hasCompletedOnboarding),
  };
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'practice', label: 'Practice', icon: Compass },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'create', label: 'Create', icon: PlusCircle },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'rxvault', label: 'RxVault', icon: Pill },
];

export default function App() {
  const initialSettings = useMemo(() => loadInitialSettings(), []);

  const [settings, setSettings] = useState<AppSettings>(initialSettings);
  const [idbHydrated, setIdbHydrated] = useState(false);
  const [loadedSeedModules, setLoadedSeedModules] = useState<
    Partial<Record<ModuleId, StudyCard[]>>
  >({});
  const [loadedSharedPacks, setLoadedSharedPacks] = useState<
    Partial<Record<ModuleId, SharedPackRecord[]>>
  >({});
  const [customCards, setCustomCards] = useState<StudyCard[]>(
    EMPTY_HEAVY_WORKSPACE.customCards
  );
  const [editedCards, setEditedCards] = useState<Record<string, StudyCard>>(
    EMPTY_HEAVY_WORKSPACE.editedCards
  );
  const [deletedCardIds, setDeletedCardIds] = useState<string[]>(
    EMPTY_HEAVY_WORKSPACE.deletedCardIds
  );
  const [cardStatusOverrides, setCardStatusOverrides] = useState<
    Record<string, { due: boolean; weak: boolean }>
  >(EMPTY_HEAVY_WORKSPACE.cardStatusOverrides);
  const [attempts, setAttempts] = useState<CardAttempt[]>(
    EMPTY_HEAVY_WORKSPACE.attempts
  );
  const [reviewStates, setReviewStates] = useState<
    Record<string, ReviewStateRecord>
  >(EMPTY_HEAVY_WORKSPACE.reviewStates);
  const [dailyActivity, setDailyActivity] = useState<
    Record<string, DailyActivityRecord>
  >(EMPTY_HEAVY_WORKSPACE.dailyActivity);
  const [streak, setStreak] = useState<DayStreakEntry[]>(
    EMPTY_HEAVY_WORKSPACE.streak
  );
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [remoteStudyItems, setRemoteStudyItems] = useState<StudyCard[]>([]);
  const [remoteSharedItems, setRemoteSharedItems] = useState<StudyCard[]>([]);
  const [remotePublicPacks, setRemotePublicPacks] = useState<CohortPack[]>([]);
  const [clonedPackIds, setClonedPackIds] = useState<string[]>(
    EMPTY_HEAVY_WORKSPACE.clonedPackIds
  );
  const [customCohortPacks, setCustomCohortPacks] = useState<CohortPack[]>(
    EMPTY_HEAVY_WORKSPACE.customCohortPacks
  );
  const [incomingSharedPack, setIncomingSharedPack] = useState<CohortPack | null>(
    () => {
      if (typeof window === 'undefined') return null;
      return resolvePackFromSearch(window.location.search, [...SEED_COHORT_PACKS]);
    }
  );
  const [flaggedCardIds, setFlaggedCardIds] = useState<string[]>(
    EMPTY_HEAVY_WORKSPACE.flaggedCardIds
  );
  const [savedMnemonics, setSavedMnemonics] = useState<Record<string, string>>(
    EMPTY_HEAVY_WORKSPACE.savedMnemonics
  );

  // Silent one-time migration from legacy localStorage + hydrate heavy data from IndexedDB
  useEffect(() => {
    let active = true;
    void (async () => {
      const [{ data }, cachedPacks] = await Promise.all([
        loadAndMigrateWorkspaceFromIndexedDb(),
        getAllCachedSharedPacks(),
      ]);
      if (!active) return;
      const cleanAttempts = data.attempts.filter(
        (a) => !LEGACY_SEED_ATTEMPT_IDS.has(a.id)
      );
      setCustomCards(data.customCards);
      setEditedCards(data.editedCards);
      setDeletedCardIds(data.deletedCardIds);
      setCardStatusOverrides(data.cardStatusOverrides);
      setAttempts(cleanAttempts);
      setReviewStates((prev) => ({
        ...(Object.keys(data.reviewStates).length > 0
          ? data.reviewStates
          : hydrateReviewStatesFromAttempts(cleanAttempts, [])),
        ...prev,
      }));
      setDailyActivity((prev) => ({ ...data.dailyActivity, ...prev }));
      setStreak(data.streak);
      setClonedPackIds(data.clonedPackIds);
      setCustomCohortPacks((prev) => {
        const map = new Map(data.customCohortPacks.map((p) => [p.id, p]));
        for (const p of prev) map.set(p.id, p);
        return Array.from(map.values());
      });
      setFlaggedCardIds((prev) =>
        Array.from(new Set([...data.flaggedCardIds, ...prev]))
      );
      setSavedMnemonics((prev) => ({ ...data.savedMnemonics, ...prev }));

      if (cachedPacks.length > 0) {
        const grouped: Partial<Record<ModuleId, SharedPackRecord[]>> = {};
        for (const p of cachedPacks) {
          grouped[p.module] = grouped[p.module] ?? [];
          grouped[p.module]!.push(p);
        }
        setLoadedSharedPacks((prev) => ({ ...grouped, ...prev }));
      }
      setIdbHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const initialShortcut = useMemo(
    () =>
      typeof window !== 'undefined'
        ? resolveInitialShortcutRoute(
            window.location.search,
            window.location.pathname
          )
        : { tab: null, studio: null },
    []
  );

  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (incomingSharedPack) return 'library';
    return initialShortcut.tab ?? 'home';
  });
  const [createInitialStudio, setCreateInitialStudio] = useState<
    'pdf' | 'pyq' | 'manual' | 'topic' | null
  >(() => (initialShortcut.tab === 'create' ? initialShortcut.studio : null));
  const [libraryBrowseIntent, setLibraryBrowseIntent] = useState<{
    quickFilter?: 'ALL' | 'MY_CARDS';
    searchQuery?: string;
    token: number;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!initialShortcut.tab && !initialShortcut.studio) return;
    const url = new URL(window.location.href);
    let mutated = false;
    if (url.searchParams.has('tab')) {
      url.searchParams.delete('tab');
      mutated = true;
    }
    if (url.searchParams.has('studio')) {
      url.searchParams.delete('studio');
      mutated = true;
    }
    if (
      initialShortcut.tab === 'rxvault' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/rxvault'
    ) {
      url.pathname = '/rxvault';
      mutated = true;
    }
    if (mutated) {
      window.history.replaceState({ tab: initialShortcut.tab }, '', url.toString());
    }
  }, [initialShortcut]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = (event: PopStateEvent) => {
      const normalizedPath = window.location.pathname
        .replace(/\/+$/, '')
        .toLowerCase();
      const stateTab = (event.state as { tab?: TabId } | null)?.tab;
      const nextTab: TabId =
        normalizedPath === '/rxvault'
          ? 'rxvault'
          : stateTab && NAV_ITEMS.some((item) => item.id === stateTab)
            ? stateTab
            : 'home';
      preloadTabChunk(nextTab);
      startTransition(() => {
        setActiveTab(nextTab);
        if (nextTab !== 'create') setCreateInitialStudio(null);
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(
    !initialSettings.hasCompletedOnboarding
  );
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalledPwa, setIsInstalledPwa] = useState<boolean>(() =>
    isStandalonePwa()
  );
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [sidebarSettingsOpen, setSidebarSettingsOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<'copied' | 'shared' | null>(
    null
  );
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [rxVaultRetryKey, setRxVaultRetryKey] = useState(0);

  const navigateToTab = useCallback(
    (nextTab: TabId) => {
      preloadTabChunk(nextTab);
      if (typeof window !== 'undefined') {
        const normalizedPath = window.location.pathname
          .replace(/\/+$/, '')
          .toLowerCase();
        if (nextTab === 'rxvault' && normalizedPath !== '/rxvault') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'rxvault' }, '', '/rxvault');
        } else if (nextTab !== 'rxvault' && normalizedPath === '/rxvault') {
          window.history.pushState({ tab: nextTab }, '', '/');
        }
      }
      startTransition(() => {
        setActiveTab(nextTab);
        if (nextTab !== 'create') setCreateInitialStudio(null);
      });
    },
    [activeTab]
  );

  const openSession = useCallback((nextSession: ActiveSession) => {
    if (
      nextSession.mode === 'ospe-sim' ||
      nextSession.mode === 'mock-paper'
    ) {
      void loadExamSimulatorRunner();
    } else {
      void loadStudyRunner();
    }
    startTransition(() => {
      setActiveSession(nextSession);
    });
  }, []);

  // Warm lightweight tab & runner chunks in the background right after mount so
  // switching tabs or launching study sessions feels instant with zero overlays.
  // Heavy Create Studio and RxVault chunks stay strictly on-demand (preloaded on hover/focus/click).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const warm = () => {
      void Promise.all([
        loadPracticeTab(),
        loadLibraryTab(),
        loadAnalyticsTab(),
        loadStudyRunner(),
        loadExamSimulatorRunner(),
      ]);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const idleId = w.requestIdleCallback(warm, { timeout: 600 });
      return () => w.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(warm, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const [practiceFilters, setPracticeFilters] = useState<FilterConfig>({
    semester: 'ALL',
    module: initialSettings.scopeAllModules ? 'ALL' : initialSettings.activeModule,
    discipline: 'ALL',
    lectureId: 'ALL',
    highYieldOnly: false,
    dueOnly: false,
    weakOnly: false,
    mtfNegativeMarking: false,
  });

  const ensureModuleLoaded = useCallback(async (mod: ModuleId): Promise<StudyCard[]> => {
    const [loadedSeeds, sharedPacks] = await Promise.all([
      loadModuleSeeds(mod),
      fetchSharedPacksForModule(mod),
    ]);
    setLoadedSeedModules((prev) => (prev[mod] ? prev : { ...prev, [mod]: loadedSeeds }));
    setLoadedSharedPacks((prev) => ({ ...prev, [mod]: sharedPacks }));
    const packCards = sharedPacks.flatMap((p) => p.cards);
    return [...packCards, ...loadedSeeds];
  }, []);

  const ensureAllModulesLoaded = useCallback(async (): Promise<StudyCard[]> => {
    const allModules = Object.keys(SEED_MODULE_COUNTS) as ModuleId[];
    const [allSeeds, ...packResults] = await Promise.all([
      loadAllSeeds(),
      ...allModules.map((m) => fetchSharedPacksForModule(m)),
    ]);
    const grouped: Partial<Record<ModuleId, StudyCard[]>> = {};
    for (const card of allSeeds) {
      grouped[card.module] = grouped[card.module] ?? [];
      grouped[card.module]!.push(card);
    }
    setLoadedSeedModules((prev) => {
      let changed = false;
      const next: Partial<Record<ModuleId, StudyCard[]>> = { ...prev };
      for (const mod of allModules) {
        if (!prev[mod]) {
          next[mod] = grouped[mod] ?? [];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    const nextPacks: Partial<Record<ModuleId, SharedPackRecord[]>> = {};
    const allPackCards: StudyCard[] = [];
    allModules.forEach((mod, idx) => {
      nextPacks[mod] = packResults[idx] ?? [];
      for (const p of nextPacks[mod]!) {
        allPackCards.push(...p.cards);
      }
    });
    setLoadedSharedPacks((prev) => ({ ...prev, ...nextPacks }));
    return [...allPackCards, ...allSeeds];
  }, []);

  const handleRequestAllModulesLoad = useCallback(() => {
    void ensureAllModulesLoaded();
  }, [ensureAllModulesLoaded]);

  const handleRequestModuleLoad = useCallback(
    (mod: ModuleId) => {
      void ensureModuleLoaded(mod);
    },
    [ensureModuleLoaded]
  );

  // Capture PWA beforeinstallprompt (Chrome/Android/Desktop) & installation state
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalledPwa(true);
      setDeferredInstallPrompt(null);
      setShowInstallModal(false);
    };
    const standaloneMedia =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(display-mode: standalone)')
        : null;
    const onDisplayModeChange = () => {
      if (isStandalonePwa()) {
        setIsInstalledPwa(true);
      }
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    standaloneMedia?.addEventListener?.('change', onDisplayModeChange);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      standaloneMedia?.removeEventListener?.('change', onDisplayModeChange);
    };
  }, []);

  // Lazy-load only the active module on mount or sign-in (or all if scopeAllModules is active)
  useEffect(() => {
    if (settings.scopeAllModules) {
      void ensureAllModulesLoaded();
    } else {
      void ensureModuleLoaded(settings.activeModule);
    }
  }, [
    settings.activeModule,
    settings.scopeAllModules,
    authUser,
    ensureModuleLoaded,
    ensureAllModulesLoaded,
  ]);

  // Firebase Auth & 6-Collection Cloud Sync (with mobile redirect completion)
  useEffect(() => {
    const unsub = subscribeAuthState((user) => {
      setAuthUser(user);
      if (user) {
        setAuthMessage(null);
        setAuthBusy(false);
      } else {
        setRemoteStudyItems([]);
        setRemoteSharedItems([]);
        setRemotePublicPacks([]);
      }
    });
    void completeRedirectSignIn().then((res) => {
      if (res.errorMessage) {
        setAuthMessage(res.errorMessage);
      }
      setAuthBusy(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authUser) return;
    const unsubs: Array<() => void> = [];

    unsubs.push(
      subscribeStudyItems(authUser.uid, (items) => {
        setRemoteStudyItems(items);
      })
    );
    unsubs.push(
      subscribeSharedItems((items) => {
        setRemoteSharedItems(items);
      })
    );
    unsubs.push(
      subscribeReviewStates(authUser.uid, (remoteStates) => {
        setReviewStates((prev) => ({ ...prev, ...remoteStates }));
      })
    );
    unsubs.push(
      subscribeCohortPacks(authUser.uid, (packs) => {
        setCustomCohortPacks((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          for (const p of packs) map.set(p.id, p);
          return Array.from(map.values());
        });
      })
    );
    unsubs.push(
      subscribePublicCohortPacks((packs) => {
        setRemotePublicPacks(packs);
      })
    );
    unsubs.push(
      subscribeCardAnnotations(authUser.uid, (annots) => {
        const flagged: string[] = [];
        const mnemonics: Record<string, string> = {};
        for (const a of Object.values(annots)) {
          if (a.isFlagged) flagged.push(a.itemId);
          if (a.mnemonic) mnemonics[a.itemId] = a.mnemonic;
        }
        setFlaggedCardIds((prev) => Array.from(new Set([...prev, ...flagged])));
        setSavedMnemonics((prev) => ({ ...prev, ...mnemonics }));
      })
    );
    unsubs.push(
      subscribeDailyActivity(authUser.uid, (remoteDaily) => {
        setDailyActivity((prev) => ({ ...prev, ...remoteDaily }));
      })
    );

    if (typeof window !== 'undefined') {
      const packParam = new URLSearchParams(window.location.search).get('pack')?.trim();
      if (packParam && packParam.startsWith('pack_')) {
        void fetchCohortPackById(packParam).then((pack) => {
          if (pack) setIncomingSharedPack(pack);
        });
      }
    }

    return () => {
      for (const u of unsubs) u();
    };
  }, [authUser]);

  // Merge loaded seed chunks + pack-based sharedPacks + legacy sharedItems + custom/remote items + FSRS due/weak state
  const cards = useMemo<StudyCard[]>(() => {
    const deletedSet = new Set(deletedCardIds);
    const seedList = Object.values(loadedSeedModules).flat().filter(Boolean) as StudyCard[];
    const sharedPackCards = (
      Object.values(loadedSharedPacks).flat().filter(Boolean) as SharedPackRecord[]
    ).flatMap((p) => p.cards);

    const sharedById = new Map<string, StudyCard>();
    for (const c of sharedPackCards) sharedById.set(c.id, c);
    for (const s of remoteSharedItems) sharedById.set(s.id, s);

    const overriddenSeeds = seedList.map((s) => sharedById.get(s.id) ?? s);
    const seedIdSet = new Set(seedList.map((s) => s.id));
    const extraShared = Array.from(sharedById.values()).filter(
      (s) => !seedIdSet.has(s.id) && !s.id.startsWith('seed_')
    );

    const customById = new Map<string, StudyCard>();
    for (const c of customCards) customById.set(c.id, c);
    for (const r of remoteStudyItems) customById.set(r.id, r);

    const merged = [
      ...Array.from(customById.values()),
      ...extraShared,
      ...overriddenSeeds,
    ].filter((c) => !deletedSet.has(c.id));

    return merged.map((c) => {
      const base = editedCards[c.id] ?? c;
      const fsrsState = reviewStates[base.id];
      const status = cardStatusOverrides[base.id];
      const due = fsrsState
        ? isReviewDue(fsrsState, base.due)
        : (status?.due ?? base.due);
      const weak = fsrsState
        ? isReviewWeak(fsrsState, base.weak)
        : (status?.weak ?? base.weak);
      return { ...base, due, weak };
    });
  }, [
    loadedSeedModules,
    loadedSharedPacks,
    remoteSharedItems,
    remoteStudyItems,
    customCards,
    editedCards,
    deletedCardIds,
    cardStatusOverrides,
    reviewStates,
  ]);

  const publishedSharedPacks = useMemo(
    () =>
      (
        Object.values(loadedSharedPacks)
          .flat()
          .filter(Boolean) as SharedPackRecord[]
      ).sort((a, b) => b.updatedAt - a.updatedAt),
    [loadedSharedPacks]
  );

  const handlePublishSharedPacks = useCallback(
    async (packs: PreparedSharedPack[]) => {
      const saved: SharedPackRecord[] = [];
      for (const pack of packs) {
        const rec = await saveSharedPack(pack);
        saved.push(rec);
      }
      setLoadedSharedPacks((prev) => {
        const next: Partial<Record<ModuleId, SharedPackRecord[]>> = { ...prev };
        for (const rec of saved) {
          const cur = next[rec.module] ?? [];
          const filtered = cur.filter((p) => p.packId !== rec.packId);
          next[rec.module] = [rec, ...filtered];
        }
        return next;
      });
    },
    []
  );

  const handleDeleteSharedPack = useCallback(
    async (packId: string, moduleId: ModuleId) => {
      await deleteSharedPack(packId, moduleId);
      setLoadedSharedPacks((prev) => ({
        ...prev,
        [moduleId]: (prev[moduleId] ?? []).filter((p) => p.packId !== packId),
      }));
    },
    []
  );

  const handleRefreshSharedPacks = useCallback(async () => {
    const allModules = Object.keys(SEED_MODULE_COUNTS) as ModuleId[];
    const results = await Promise.all(
      allModules.map((m) => fetchSharedPacksForModule(m, { force: true }))
    );
    const next: Partial<Record<ModuleId, SharedPackRecord[]>> = {};
    allModules.forEach((m, idx) => {
      next[m] = results[idx];
    });
    setLoadedSharedPacks(next);
  }, []);

  const lectures = useMemo(
    () => buildLecturesForCards(cards, SEED_LECTURES),
    [cards]
  );

  // Per-module card counts combining loaded cards + known built-in seed counts
  const effectiveModuleCounts = useMemo<Record<ModuleId, number>>(() => {
    const loadedByMod: Partial<Record<ModuleId, number>> = {};
    for (const c of cards) {
      loadedByMod[c.module] = (loadedByMod[c.module] ?? 0) + 1;
    }
    const result = {} as Record<ModuleId, number>;
    for (const mod of MODULES) {
      const loaded = loadedByMod[mod.id] ?? 0;
      const seedCount = loadedSeedModules[mod.id] ? 0 : SEED_MODULE_COUNTS[mod.id];
      result[mod.id] = Math.max(loaded, seedCount);
    }
    return result;
  }, [cards, loadedSeedModules]);

  const totalAvailableCardCount = useMemo(
    () => Object.values(effectiveModuleCounts).reduce((sum, n) => sum + n, 0),
    [effectiveModuleCounts]
  );

  // Sync dark OLED class on <html> and browser/PWA status-bar theme-color
  useEffect(() => {
    const root = document.documentElement;
    const isDark = settings.theme === 'dark';
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#0E1B30' : '#4F86E8');
    }
  }, [settings.theme]);

  // Persist to localStorage
  // Persist tiny preferences in localStorage (stays < 500 bytes)
  useEffect(() => {
    savePrefsToLocalStorage(settings);
  }, [settings]);

  // Persist heavy card bank, FSRS review states & annotations in IndexedDB (supports 4,000+ cards)
  useEffect(() => {
    if (!idbHydrated) return;
    void saveWorkspaceToIndexedDb({
      customCards,
      editedCards,
      deletedCardIds,
      cardStatusOverrides,
      attempts,
      reviewStates,
      dailyActivity,
      streak,
      clonedPackIds,
      customCohortPacks,
      flaggedCardIds,
      savedMnemonics,
    });
  }, [
    idbHydrated,
    customCards,
    editedCards,
    deletedCardIds,
    cardStatusOverrides,
    attempts,
    reviewStates,
    dailyActivity,
    streak,
    clonedPackIds,
    customCohortPacks,
    flaggedCardIds,
    savedMnemonics,
  ]);

  const toggleTheme = () => {
    setSettings((s) => ({
      ...s,
      theme: s.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  // Scoped metrics for Home
  const homeScopeModule = settings.scopeAllModules ? 'ALL' : settings.activeModule;

  const dueCardsInScope = useMemo(() => {
    return cards.filter(
      (c) => c.due && (homeScopeModule === 'ALL' || c.module === homeScopeModule)
    );
  }, [cards, homeScopeModule]);

  const homeDueCount = useMemo(() => {
    if (!settings.scopeAllModules) {
      if (!loadedSeedModules[settings.activeModule]) {
        return SEED_MODULE_COUNTS[settings.activeModule];
      }
      return dueCardsInScope.length;
    }
    let unloadedCount = 0;
    for (const mod of Object.keys(SEED_MODULE_COUNTS) as ModuleId[]) {
      if (!loadedSeedModules[mod]) {
        unloadedCount += SEED_MODULE_COUNTS[mod];
      }
    }
    return dueCardsInScope.length + unloadedCount;
  }, [
    settings.scopeAllModules,
    settings.activeModule,
    loadedSeedModules,
    dueCardsInScope.length,
  ]);

  const weakLectures = useMemo(
    () => computeWeakLectures(lectures, cards, attempts, homeScopeModule, 2),
    [lectures, cards, attempts, homeScopeModule]
  );

  const daysUntilExam = useMemo(
    () => computeDaysUntilExam(settings.examDate),
    [settings.examDate]
  );

  const { streakHistory: liveStreak, consecutiveDays: streakCount, todayReviewed } =
    useMemo(
      () => buildDailyActivityAndStreak(dailyActivity, streak),
      [dailyActivity, streak]
    );
  const todayEntry = { cardsReviewed: todayReviewed };
  const isDeckAdmin = useMemo(() => isDeckAdminUser(authUser), [authUser]);

  const buildSessionPool = useCallback(
    (bankCards: StudyCard[], moduleFilter: ModuleId | 'ALL' = 'ALL') =>
      mergeUserAndBankCards({
        customCards,
        remoteStudyItems,
        remoteSharedItems,
        bankCards,
        moduleFilter,
        deletedCardIds,
        editedCards,
        cardStatusOverrides,
        reviewStates,
      }),
    [
      customCards,
      remoteStudyItems,
      remoteSharedItems,
      deletedCardIds,
      editedCards,
      cardStatusOverrides,
      reviewStates,
    ]
  );

  // Onboarding handler
  const handleCompleteOnboarding = async (config: {
    module: ModuleId;
    examName: string;
    examDate: string;
    startWarmup: boolean;
  }) => {
    const selectedHasKnownCards = (effectiveModuleCounts[config.module] ?? 0) > 0;
    setSettings((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      activeModule: config.module,
      scopeAllModules: !selectedHasKnownCards,
      examName: config.examName,
      examDate: config.examDate,
    }));
    setPracticeFilters((prev) => ({
      ...prev,
      module: selectedHasKnownCards ? config.module : 'ALL',
      lectureId: 'ALL',
    }));
    setShowOnboarding(false);

    const modSeeds = await ensureModuleLoaded(config.module);
    const modCards = buildSessionPool(modSeeds, config.module);

    if (modCards.length > 0 && !selectedHasKnownCards) {
      setSettings((prev) => ({ ...prev, scopeAllModules: false }));
      setPracticeFilters((prev) => ({
        ...prev,
        module: config.module,
        lectureId: 'ALL',
      }));
    } else if (modCards.length === 0) {
      setSettings((prev) => ({ ...prev, scopeAllModules: true }));
      setPracticeFilters((prev) => ({
        ...prev,
        module: 'ALL',
        lectureId: 'ALL',
      }));
      void ensureAllModulesLoaded();
    }

    if (config.startWarmup) {
      let warmupCards = modCards.slice(0, 3);
      let warmupTitle = `${config.module} 3-Card Warm-Up`;

      if (warmupCards.length === 0) {
        const fallbackSeeds = await ensureModuleLoaded(FIRST_POPULATED_SEED_MODULE);
        const fallbackPool = buildSessionPool(fallbackSeeds, 'ALL');
        warmupCards = fallbackPool.slice(0, 3);
        if (warmupCards.length === 0) {
          const allFallback = buildSessionPool(
            await ensureAllModulesLoaded(),
            'ALL'
          );
          warmupCards = allFallback.slice(0, 3);
        }
        const fallbackMod = warmupCards[0]?.module;
        warmupTitle = fallbackMod
          ? `3-Card Warm-Up · ${fallbackMod} Built-In`
          : 'Curated 3-Card Warm-Up';
      }

      if (warmupCards.length > 0) {
        openSession({
          title: warmupTitle,
          mode: 'warmup',
          cards: warmupCards,
          mtfNegativeMarking: false,
        });
      } else {
        navigateToTab('create');
      }
    }
  };

  // Launch handlers
  const handleStartPrimaryStudy = async () => {
    if (settings.scopeAllModules) {
      const all = buildSessionPool(await ensureAllModulesLoaded(), 'ALL');
      const duePool = rankDueCardsByFsrsUrgency(
        all.filter((c) => c.due),
        reviewStates
      );
      const chosen = duePool.length > 0 ? duePool : all.slice(0, 5);
      if (chosen.length === 0) {
        navigateToTab('create');
        return;
      }
      openSession({
        title: duePool.length > 0 ? 'All Modules Due Queue' : '5-Min Quick Sprint',
        mode: 'drill',
        cards: chosen,
        mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
      });
      return;
    }

    const modSeeds = await ensureModuleLoaded(settings.activeModule);
    const modPool = buildSessionPool(modSeeds, settings.activeModule);
    const duePool = rankDueCardsByFsrsUrgency(
      modPool.filter((c) => c.due),
      reviewStates
    );
    const chosen = duePool.length > 0 ? duePool : modPool.slice(0, 5);
    if (chosen.length === 0) {
      navigateToTab('create');
      return;
    }
    openSession({
      title:
        duePool.length > 0
          ? `${settings.activeModule} Due Queue`
          : '5-Min Quick Sprint',
      mode: 'drill',
      cards: chosen,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleDrillWeakLecture = (lecture: Lecture) => {
    const lecCards = cards.filter((c) => c.lectureId === lecture.id);
    if (lecCards.length === 0) return;
    openSession({
      title: `Weak Lecture Drill · ${lecture.code}`,
      mode: 'drill',
      cards: lecCards,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchFormatDrill = async (format: StudyFormat) => {
    const pool =
      practiceFilters.module === 'ALL'
        ? buildSessionPool(await ensureAllModulesLoaded(), 'ALL')
        : buildSessionPool(
            await ensureModuleLoaded(practiceFilters.module),
            practiceFilters.module
          );

    let matched = filterStudyCards(pool, practiceFilters, format);
    if (matched.length === 0) {
      const all = buildSessionPool(await ensureAllModulesLoaded(), 'ALL');
      matched = all.filter((c) => c.format === format);
    }
    if (matched.length === 0) return;
    openSession({
      title: `${format} Quick Drill`,
      mode: 'drill',
      cards: matched,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchOspeSim = async (config: OspeSimConfig) => {
    const pool =
      config.module === 'ALL'
        ? buildSessionPool(await ensureAllModulesLoaded(), 'ALL')
        : buildSessionPool(
            await ensureModuleLoaded(config.module),
            config.module
          );

    const ospePool = pool.filter((c) => {
      if (c.format !== 'OSPE') return false;
      if (config.semester && config.semester !== 'ALL' && c.semester !== config.semester) {
        return false;
      }
      return true;
    });
    const fallbackPool =
      ospePool.length > 0
        ? ospePool
        : buildSessionPool(await ensureAllModulesLoaded(), 'ALL').filter(
            (c) => c.format === 'OSPE'
          );
    if (fallbackPool.length === 0) return;

    const circuitCards: StudyCard[] = [];
    for (let i = 0; i < Math.min(config.stationCount, fallbackPool.length); i++) {
      circuitCards.push(fallbackPool[i]);
    }
    openSession({
      title: `OSPE Bell Circuit (${circuitCards.length} Stations)`,
      mode: 'ospe-sim',
      cards: circuitCards,
      mtfNegativeMarking: false,
      minutesPerStation: config.minutesPerStation,
      passMarkPercent: config.passMarkPercent,
      audioBell: config.audioBell,
    });
  };

  const handleLaunchMockPaper = async (config: MockPaperConfig) => {
    const base =
      config.module === 'ALL'
        ? buildSessionPool(await ensureAllModulesLoaded(), 'ALL')
        : buildSessionPool(
            await ensureModuleLoaded(config.module),
            config.module
          );

    let pool = base.filter((c) => {
      if (config.semester && config.semester !== 'ALL' && c.semester !== config.semester) {
        return false;
      }
      if (config.module !== 'ALL' && c.module !== config.module) return false;
      if (config.format !== 'MIXED' && c.format !== config.format) return false;
      return true;
    });
    if (pool.length === 0) {
      pool = base.slice(0, Math.min(config.questionCount, base.length));
    } else {
      pool = pool.slice(0, config.questionCount);
    }
    if (pool.length === 0) return;
    openSession({
      title: `Mock Paper (${config.format})`,
      mode: 'mock-paper',
      cards: pool,
      mtfNegativeMarking: config.negativeMarking,
      totalMinutes: config.totalMinutes,
      passMarkPercent: config.passMarkPercent,
      audioBell: config.audioBell,
    });
  };

  const handleInstantDrillFromAnalytics = async (
    module: ModuleId,
    discipline: DisciplineId
  ) => {
    const modSeeds = await ensureModuleLoaded(module);
    const pool = buildSessionPool(modSeeds, module);
    const matched = pool.filter(
      (c) => c.module === module && c.discipline === discipline
    );
    if (matched.length === 0) return;
    openSession({
      title: `Instant Drill · ${module} ${discipline}`,
      mode: 'drill',
      cards: matched,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleRecordAttempt = (payload: {
    card: StudyCard;
    confidence: ConfidenceLevel;
    errorTags: ErrorTag[];
    scoreRatio: number;
    mtfNetScore?: number;
    missedSubItems?: string[];
  }) => {
    const newAttempt: CardAttempt = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      cardId: payload.card.id,
      module: payload.card.module,
      discipline: payload.card.discipline,
      lectureId: payload.card.lectureId,
      confidence: payload.confidence,
      errorTags: payload.errorTags,
      scoreRatio: payload.scoreRatio,
      mtfNetScore: payload.mtfNetScore,
      missedSubItems: payload.missedSubItems,
      timestamp: new Date().toISOString(),
    };

    setAttempts((prev) => [...prev, newAttempt]);

    const nextFsrs = scheduleNextFsrsReview({
      card: payload.card,
      existing: reviewStates[payload.card.id],
      confidence: payload.confidence,
      errorTags: payload.errorTags,
      scoreRatio: payload.scoreRatio,
      mtfNetScore: payload.mtfNetScore ?? 0,
      missedSubItems: payload.missedSubItems ?? [],
      ownerId: authUser?.uid || 'local',
    });

    setReviewStates((prev) => ({
      ...prev,
      [payload.card.id]: nextFsrs,
    }));

    setCardStatusOverrides((prev) => ({
      ...prev,
      [payload.card.id]: {
        due: nextFsrs.intervalDays <= 0.25,
        weak: isReviewWeak(nextFsrs, false),
      },
    }));

    const todayKey = formatUtcDateKey();
    const existingDaily = dailyActivity[todayKey];
    const scorePercent = Math.round(payload.scoreRatio * 100);
    const isMtf = payload.card.format === 'MTF';
    const mtfNet = payload.mtfNetScore ?? 0;

    setDailyActivity((prev) => {
      const cur = prev[todayKey];
      const nextRec: DailyActivityRecord = {
        id: `${authUser?.uid || 'local'}_${todayKey}`,
        ownerId: authUser?.uid || 'local',
        dateKey: todayKey,
        cardsReviewed: (cur?.cardsReviewed ?? 0) + 1,
        scoreSum: Number(((cur?.scoreSum ?? 0) + scorePercent).toFixed(2)),
        mtfAttempts: (cur?.mtfAttempts ?? 0) + (isMtf ? 1 : 0),
        mtfNetSum: Number(((cur?.mtfNetSum ?? 0) + (isMtf ? mtfNet : 0)).toFixed(2)),
        updatedAt: Date.now(),
      };
      return { ...prev, [todayKey]: nextRec };
    });

    // Increment today's reviewed count in 7-day streak
    setStreak((prev) =>
      prev.map((d, idx) =>
        idx === prev.length - 1
          ? { ...d, cardsReviewed: d.cardsReviewed + 1, active: true }
          : d
      )
    );

    if (authUser) {
      void syncReviewStateDoc(nextFsrs).catch(() => {});
      void recordDailyActivityRemote({
        dateKey: todayKey,
        scorePercent,
        isMtf,
        mtfNetScore: mtfNet,
        existing: existingDaily,
      }).catch(() => {});
    }
  };

  const handleToggleFlag = (cardId: string) => {
    const nextFlagged = !flaggedCardIds.includes(cardId);
    setFlaggedCardIds((prev) =>
      nextFlagged ? [...prev, cardId] : prev.filter((id) => id !== cardId)
    );
    if (authUser) {
      void saveCardAnnotationRemote(cardId, {
        isFlagged: nextFlagged,
        mnemonic: savedMnemonics[cardId] ?? '',
      }).catch(() => {});
    }
  };

  const handleSaveMnemonic = (cardId: string, note: string) => {
    setSavedMnemonics((prev) => ({ ...prev, [cardId]: note }));
    if (authUser) {
      void saveCardAnnotationRemote(cardId, {
        isFlagged: flaggedCardIds.includes(cardId),
        mnemonic: note,
      }).catch(() => {});
    }
  };

  const handleUpdateCard = (updated: StudyCard) => {
    setEditedCards((prev) => ({ ...prev, [updated.id]: updated }));
    setCustomCards((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    setActiveSession((prev) =>
      prev
        ? {
            ...prev,
            cards: prev.cards.map((c) => (c.id === updated.id ? updated : c)),
          }
        : null
    );
    if (authUser && updated.id.startsWith('custom_')) {
      void updateStudyItemRemote(updated).catch(() => {});
    } else if (
      isDeckAdmin &&
      (updated.isShared || updated.id.startsWith('shared_'))
    ) {
      void updateSharedItemRemote(updated).catch(() => {});
    }
  };

  const handleClonePack = (pack: CohortPack) => {
    if (clonedPackIds.includes(pack.id)) return;
    setClonedPackIds((prev) => [...prev, pack.id]);
    setCustomCards((prev) => {
      const existingIds = new Set(prev.map((c) => c.id));
      const additions = pack.sampleCards.filter((sc) => !existingIds.has(sc.id));
      return [...additions, ...prev];
    });
  };

  const handleAddCards = (newCards: StudyCard[]) => {
    const now = Date.now();
    const normalizedCards = newCards.map((c, idx) =>
      c.id && c.id.startsWith('custom_')
        ? c
        : {
            ...c,
            id: `custom_${now}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
          }
    );
    const incomingIds = new Set(normalizedCards.map((c) => c.id));
    setDeletedCardIds((prev) => prev.filter((id) => !incomingIds.has(id)));
    setCustomCards((prev) => {
      const existingIds = new Set(prev.map((c) => c.id));
      const fresh = normalizedCards.filter((c) => !existingIds.has(c.id));
      return fresh.length > 0 ? [...fresh, ...prev] : prev;
    });
    if (authUser) {
      for (const c of normalizedCards) {
        void saveStudyItemRemote(c).catch(() => {});
      }
    }
  };

  const handleBulkMoveCards = (
    cardIds: string[],
    target: { module: ModuleId; discipline: DisciplineId; lectureTitle: string }
  ) => {
    const idSet = new Set(cardIds);
    const semester = MODULE_MAP[target.module].semester;
    const lectureId = makeLectureId(target.module, target.lectureTitle);
    const patch = (card: StudyCard): StudyCard => ({
      ...card,
      module: target.module,
      discipline: target.discipline,
      semester,
      lectureId,
      lectureTitle: target.lectureTitle,
    });

    setCustomCards((prev) =>
      prev.map((c) => (idSet.has(c.id) ? patch(c) : c))
    );
    setEditedCards((prev) => {
      const next = { ...prev };
      for (const c of cards) {
        if (idSet.has(c.id)) {
          next[c.id] = patch(c);
        }
      }
      return next;
    });
    if (authUser) {
      const sharedIdSet = new Set(remoteSharedItems.map((s) => s.id));
      for (const id of cardIds) {
        if (id.startsWith('custom_')) {
          void updateStudyItemMetaRemote(id, {
            module: target.module,
            discipline: target.discipline,
            lecture: target.lectureTitle,
          }).catch(() => {});
        } else if (isDeckAdmin && sharedIdSet.has(id)) {
          void updateSharedItemMetaRemote(id, {
            module: target.module,
            discipline: target.discipline,
            lecture: target.lectureTitle,
          }).catch(() => {});
        }
      }
    }
  };

  const handleBulkDeleteCards = (cardIds: string[]) => {
    const idSet = new Set(cardIds);
    setCustomCards((prev) => prev.filter((c) => !idSet.has(c.id)));
    setDeletedCardIds((prev) => Array.from(new Set([...prev, ...cardIds])));
    if (authUser) {
      for (const id of cardIds) {
        if (id.startsWith('custom_')) {
          void deleteStudyItem(id).catch(() => {});
        }
      }
    }
  };

  const handleBulkVerifyCards = (
    cardIds: string[],
    status: VerificationStatus
  ) => {
    const idSet = new Set(cardIds);
    setCustomCards((prev) =>
      prev.map((c) => (idSet.has(c.id) ? { ...c, verification: status } : c))
    );
    setEditedCards((prev) => {
      const next = { ...prev };
      for (const c of cards) {
        if (idSet.has(c.id)) {
          next[c.id] = { ...c, verification: status };
        }
      }
      return next;
    });
    if (authUser) {
      const sharedIdSet = new Set(remoteSharedItems.map((s) => s.id));
      for (const id of cardIds) {
        if (id.startsWith('custom_')) {
          void updateStudyItemMetaRemote(id, {
            verificationStatus: status,
          }).catch(() => {});
        } else if (isDeckAdmin && sharedIdSet.has(id)) {
          void updateSharedItemMetaRemote(id, {
            verificationStatus: status,
          }).catch(() => {});
        }
      }
    }
  };

  const handleRestoreDeletedSeeds = () => {
    setDeletedCardIds([]);
  };

  const handleImportBackupCards = (importedCards: StudyCard[]) => {
    const existingIds = new Set(cards.map((c) => c.id));
    const fresh = importedCards.filter((c) => !existingIds.has(c.id));
    if (fresh.length > 0) {
      setCustomCards((prev) => [...fresh, ...prev]);
    }
  };

  const handlePublishCohortPack = (pack: CohortPack) => {
    setCustomCohortPacks((prev) => [
      pack,
      ...prev.filter((p) => p.id !== pack.id),
    ]);
    if (authUser && pack.sampleCards.length > 0) {
      void publishCohortPackRemote({
        title: pack.title,
        description: pack.description,
        module: pack.module,
        discipline: pack.sampleCards[0]?.discipline ?? 'MIXED',
        isPublic: true,
        items: pack.sampleCards,
      }).catch(() => {});
    }
  };

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthMessage(null);
    const res = await signInWithGoogle();
    if (res.redirecting) {
      setAuthMessage('Redirecting to Google Sign-In…');
      return;
    }
    if (res.errorMessage) setAuthMessage(res.errorMessage);
    setAuthBusy(false);
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    await signOutUser();
    setAuthMessage(null);
    setAuthBusy(false);
  };

  const handleInstallApp = async () => {
    if (deferredInstallPrompt) {
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setIsInstalledPwa(true);
        }
        setDeferredInstallPrompt(null);
        return;
      } catch {
        setDeferredInstallPrompt(null);
      }
    }
    setShowInstallModal(true);
  };

  const handleShareMedChamp = async () => {
    const result = await shareMedChampApp();
    if (result === 'copied' || result === 'shared') {
      setShareFeedback(result);
      window.setTimeout(() => {
        setShareFeedback((prev) => (prev === result ? null : prev));
      }, 2500);
    }
  };

  const handleDismissIncomingPack = () => {
    setIncomingSharedPack(null);
    if (typeof window !== 'undefined' && window.location.search.includes('pack=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('pack');
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleChangeActiveModule = (mod: ModuleId) => {
    setSettings((prev) => ({
      ...prev,
      activeModule: mod,
      scopeAllModules: false,
      examName: prev.examName.endsWith('End-of-Block')
        ? `${mod} End-of-Block`
        : prev.examName,
    }));
    setPracticeFilters((prev) => ({ ...prev, module: mod, lectureId: 'ALL' }));
    void ensureModuleLoaded(mod);
  };

  return (
    <div className="min-h-screen mc-page-bg text-[#13294B] dark:text-[#EDF4FF] flex flex-col md:flex-row">
      {/* Desktop / Tablet Left Sidebar Rail */}
      <aside
        aria-label="Primary navigation"
        className="hidden md:flex md:flex-col md:w-60 lg:w-64 shrink-0 mc-nav-surface border-r sticky top-0 h-screen overflow-y-auto justify-between p-4"
      >
        <div className="space-y-6">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <img
              src="/icon-192.png"
              alt="MedChamp logo"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-cover shadow-xs border border-[#C7DDF6] dark:border-[#32548A]/75 dark:bg-[#172A46] dark:brightness-90 dark:contrast-105 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div className="text-lg font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF] whitespace-nowrap">
                MedChamp
              </div>
              <p className="text-xs font-medium text-[#4C688C] dark:text-[#96B2D6] whitespace-nowrap">
                Drill Smarter. Score Higher
              </p>
            </div>
          </div>

          {/* Top-Level Navigation Tabs */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => preloadTabChunk(item.id)}
                  onFocus={() => preloadTabChunk(item.id)}
                  onClick={() => navigateToTab(item.id)}
                  className={`relative w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'text-[#1D4ED8] border-transparent dark:text-[#82B8FF]'
                      : 'border-transparent text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE]/80 dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46]/65'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.8 }}
                      className="absolute inset-0 rounded-2xl bg-[#DCEBFF] border border-[#BED9F7] dark:bg-[#172A46] dark:border-[#32548A]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
            <a
              href={ANATOLAB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AnatoLab 3D (opens in a new tab)"
              className="group relative w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer whitespace-nowrap border border-transparent text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE]/80 dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46]/65"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">AnatoLab 3D</span>
              </span>
              <ExternalLink
                className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 text-[#4C688C] group-hover:text-[#4F86E8] dark:text-[#96B2D6] dark:group-hover:text-[#82B8FF] transition-all"
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>

        {/* Bottom Rail Controls: Cloud Sync + Utilities (tucked behind Settings gear once signed in) + Light/Midnight Toggle */}
        <div className="space-y-2 pt-4 border-t border-[#D2E4F8] dark:border-[#26416B]">
          <AnimatePresence initial={false}>
            {(!authUser || sidebarSettingsOpen) && (
              <motion.div
                id="sidebar-account-settings"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2"
              >
                <div className="rounded-xl bg-[#F5FAFF] dark:bg-[#172A46]/80 border border-[#C7DDF6] dark:border-[#32548A] p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#13294B] dark:text-[#EDF4FF] truncate">
                      {authUser ? (
                        <Cloud className="w-3.5 h-3.5 text-[#266042] dark:text-[#8BE2B6] shrink-0" />
                      ) : isFirebaseConfigured ? (
                        <Cloud className="w-3.5 h-3.5 text-[#4F86E8] dark:text-[#82B8FF] shrink-0" />
                      ) : (
                        <CloudOff className="w-3.5 h-3.5 text-[#4F86E8] shrink-0" />
                      )}
                      <span className="truncate">
                        {authUser
                          ? authUser.displayName || authUser.email || 'Cloud Synced'
                          : isFirebaseConfigured
                            ? 'Cloud Sync'
                            : 'Offline Guest'}
                      </span>
                    </span>
                    {isDeckAdmin && (
                      <span className="px-1.5 py-0.5 rounded mc-pill-peach text-[10px] font-bold shrink-0">
                        Admin
                      </span>
                    )}
                  </div>
                  {authUser?.email && (
                    <p className="text-[11px] text-[#4C688C] dark:text-[#96B2D6] truncate">
                      {authUser.email}
                    </p>
                  )}
                  {authMessage && (
                    <p className="text-[11px] text-[#4C688C] dark:text-[#96B2D6] leading-snug">
                      {authMessage}
                    </p>
                  )}
                  {authUser ? (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => {
                        setSidebarSettingsOpen(false);
                        void handleSignOut();
                      }}
                      className="w-full min-h-[32px] px-2.5 rounded-lg bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[11px] font-semibold text-[#3C587A] dark:text-[#C2D6F2] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      <LogOut className="w-3 h-3" />
                      {authBusy ? 'Signing out…' : 'Sign out'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => void handleSignIn()}
                      className="w-full min-h-[34px] px-2.5 rounded-lg mc-pill-sky hover:brightness-[0.97] dark:hover:brightness-110 text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      <LogIn className="w-3 h-3" />
                      {authBusy ? 'Signing in…' : 'Sign in with Google'}
                    </button>
                  )}
                </div>

                {/* Utility Actions: Install App + Share MedChamp + Replay Onboarding */}
                <div className="space-y-1">
                  <button
                    type="button"
                    disabled={isInstalledPwa}
                    onClick={() => void handleInstallApp()}
                    className="w-full min-h-[38px] px-3 py-2 rounded-xl text-xs font-semibold text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] flex items-center gap-2.5 transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-default"
                  >
                    {isInstalledPwa ? (
                      <Check className="w-4 h-4 shrink-0 text-[#266042] dark:text-[#8BE2B6]" />
                    ) : (
                      <Download className="w-4 h-4 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
                    )}
                    <span>{isInstalledPwa ? 'App Installed' : 'Install App'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleShareMedChamp()}
                    className={`w-full min-h-[38px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                      shareFeedback
                        ? 'mc-pill-sage'
                        : 'text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46]'
                    }`}
                  >
                    {shareFeedback ? (
                      <Check className="w-4 h-4 shrink-0" />
                    ) : (
                      <Share2 className="w-4 h-4 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
                    )}
                    <span>
                      {shareFeedback === 'copied'
                        ? 'Link copied!'
                        : shareFeedback === 'shared'
                          ? 'Shared!'
                          : 'Share MedChamp'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSidebarSettingsOpen(false);
                      setShowOnboarding(true);
                    }}
                    className="w-full min-h-[38px] px-3 py-2 rounded-xl text-xs font-semibold text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>Replay Onboarding</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                settings.theme === 'dark'
                  ? 'Switch to Light theme'
                  : 'Switch to Midnight Dark theme'
              }
              className="flex-1 min-w-0 min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                {settings.theme === 'dark' ? (
                  <Sun className="w-4 h-4 shrink-0 text-[#F8C982]" />
                ) : (
                  <Moon className="w-4 h-4 shrink-0 text-[#4F86E8]" />
                )}
                <span className="truncate">
                  {settings.theme === 'dark' ? 'Midnight Dark' : 'Pastel Light'}
                </span>
              </span>
              {!authUser && (
                <span className="text-xs text-[#4C688C] dark:text-[#96B2D6] shrink-0">
                  Toggle
                </span>
              )}
            </button>

            {authUser && (
              <button
                type="button"
                aria-expanded={sidebarSettingsOpen}
                aria-controls="sidebar-account-settings"
                aria-label={
                  sidebarSettingsOpen
                    ? 'Hide account and app settings'
                    : 'Show account and app settings'
                }
                title="Account & Settings"
                onClick={() => setSidebarSettingsOpen((v) => !v)}
                className={`min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  sidebarSettingsOpen
                    ? 'bg-[#DCEBFF] border-[#BED9F7] text-[#1D4ED8] dark:bg-[#1E3557] dark:border-[#32548A] dark:text-[#82B8FF]'
                    : 'bg-[#F5FAFF] hover:bg-[#EAF3FE] border-[#C7DDF6] text-[#3C587A] hover:text-[#13294B] dark:bg-[#172A46] dark:hover:bg-[#1E3557] dark:border-[#32548A] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]'
                }`}
              >
                <Settings
                  className={`w-4 h-4 transition-transform duration-200 ${
                    sidebarSettingsOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Clean Top Bar (sticky + standalone safe-area top) */}
      <header className="md:hidden sticky top-0 z-30 mc-safe-top mc-nav-surface border-b">
        <div className="h-14 px-3 sm:px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/apple-touch-icon.png"
              alt="MedChamp logo"
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-lg object-cover border border-[#C7DDF6] dark:border-[#32548A]/75 dark:bg-[#172A46] dark:brightness-90 dark:contrast-105 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div className="text-sm font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF] whitespace-nowrap">
                MedChamp
              </div>
              <p className="hidden min-[440px]:block text-[11px] font-medium text-[#4C688C] dark:text-[#96B2D6] truncate">
                Drill Smarter. Score Higher
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className="min-h-[40px] px-2 min-[400px]:px-2.5 py-1 rounded-full mc-pill-sky text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              {settings.scopeAllModules ? 'All' : settings.activeModule}
            </button>

            {authUser ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void handleSignOut()}
                aria-label={`Signed in as ${authUser.displayName || authUser.email || 'user'} — tap to sign out`}
                title={
                  isDeckAdmin
                    ? `${authUser.email || 'Deck Admin'} (Admin) — tap to sign out`
                    : `${authUser.displayName || authUser.email || 'Cloud Synced'} — tap to sign out`
                }
                className={`min-h-[40px] px-2 min-[400px]:px-2.5 rounded-xl inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap cursor-pointer shrink-0 ${
                  isDeckAdmin ? 'mc-pill-peach' : 'mc-pill-sage'
                }`}
              >
                <Cloud className="w-3.5 h-3.5 shrink-0" />
                <span>{isDeckAdmin ? 'Admin' : 'Synced'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void handleSignIn()}
                aria-label="Sign in with Google"
                title="Sign in with Google"
                className="min-h-[40px] px-2 min-[400px]:px-2.5 rounded-xl mc-pill-sky inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap cursor-pointer shrink-0 disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>{authBusy ? '…' : 'Sign in'}</span>
              </button>
            )}

            {!isInstalledPwa && (
              <button
                type="button"
                onClick={() => void handleInstallApp()}
                aria-label="Add MedChamp to Home Screen"
                title="Add MedChamp to Home Screen"
                className="hidden min-[430px]:inline-flex min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-[#EEF6FF] hover:bg-[#DCEBFF] dark:bg-[#132847] dark:hover:bg-[#1E3557] border border-[#BED9F7] dark:border-[#2D558A] text-[#1D4ED8] dark:text-[#8CC2FF] items-center justify-center gap-1 text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden min-[470px]:inline">Install</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              aria-label="Replay Onboarding"
              className="min-h-[40px] min-w-[38px] min-[420px]:min-w-[40px] rounded-xl flex items-center justify-center text-[#3C587A] dark:text-[#C2D6F2] hover:bg-[#EAF3FE] dark:hover:bg-[#172A46] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                settings.theme === 'dark'
                  ? 'Switch to Light theme'
                  : 'Switch to Midnight Dark theme'
              }
              className="min-h-[40px] min-w-[38px] min-[420px]:min-w-[40px] rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] flex items-center justify-center text-[#4F86E8] dark:text-[#F8C982] cursor-pointer"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {authMessage && (
        <div
          role="status"
          className="md:hidden px-4 py-2 bg-[#EAF3FE] dark:bg-[#172A46] border-b border-[#C7DDF6] dark:border-[#32548A] flex items-center justify-between gap-2 text-xs text-[#13294B] dark:text-[#EDF4FF]"
        >
          <span className="leading-snug">{authMessage}</span>
          <button
            type="button"
            onClick={() => setAuthMessage(null)}
            className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#82B8FF] shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Content Canvas + Footer */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 md:pb-10">
          {activeTab === 'home' && (
            <HomeTab
              activeModule={settings.activeModule}
              scopeAllModules={settings.scopeAllModules}
              examName={settings.examName}
              daysUntilExam={daysUntilExam}
              dueCount={homeDueCount}
              totalAttempts={attempts.length}
              streakDays={streakCount}
              cardsReviewedToday={todayEntry?.cardsReviewed ?? 0}
              weakLectures={weakLectures}
              onStartPrimaryStudy={handleStartPrimaryStudy}
              onGoToUploadPdf={() => {
                void loadCreateTab();
                startTransition(() => {
                  setCreateInitialStudio('pdf');
                  setActiveTab('create');
                });
              }}
              onToggleScopeAll={(all) => {
                setSettings((prev) => ({ ...prev, scopeAllModules: all }));
                setPracticeFilters((prev) => ({
                  ...prev,
                  module: all ? 'ALL' : settings.activeModule,
                  lectureId: 'ALL',
                }));
                if (all) {
                  void ensureAllModulesLoaded();
                } else {
                  void ensureModuleLoaded(settings.activeModule);
                }
              }}
              onChangeActiveModule={handleChangeActiveModule}
              onDrillWeakLecture={handleDrillWeakLecture}
            />
          )}

          <Suspense fallback={null}>
            {activeTab === 'practice' && (
              <PracticeTab
                cards={cards}
                lectures={lectures}
                flaggedCardIds={flaggedCardIds}
                filters={practiceFilters}
                onChangeFilters={setPracticeFilters}
                onRequestModuleLoad={handleRequestModuleLoad}
                onRequestAllModulesLoad={handleRequestAllModulesLoad}
                onLaunchFormatDrill={(fmt) => void handleLaunchFormatDrill(fmt)}
                onDrillCards={(title, deck) =>
                  openSession({
                    title,
                    mode: 'drill',
                    cards: deck,
                    mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                  })
                }
                onLaunchOspeSim={(cfg) => void handleLaunchOspeSim(cfg)}
                onLaunchMockPaper={(cfg) => void handleLaunchMockPaper(cfg)}
              />
            )}

            {activeTab === 'library' && (
              <LibraryTab
                activeModule={settings.activeModule}
                initialBrowseIntent={libraryBrowseIntent}
                lectures={lectures}
                cards={cards}
                seedModuleCounts={SEED_MODULE_COUNTS}
                flaggedCardIds={flaggedCardIds}
                cohortPacks={[...customCohortPacks, ...remotePublicPacks, ...SEED_COHORT_PACKS]}
                clonedPackIds={clonedPackIds}
                deletedSeedCount={deletedCardIds.length}
                incomingSharedPack={incomingSharedPack}
                isDeckAdmin={isDeckAdmin}
                onSaveSharedCard={async (card) => {
                  const explicitId =
                    card.id.startsWith('seed_') ||
                    card.isShared ||
                    card.id.startsWith('shared_')
                      ? card.id
                      : undefined;
                  await saveSharedItem(card, explicitId);
                }}
                onDeleteSharedCard={async (cardId) => {
                  await deleteSharedItem(cardId);
                }}
                publishedSharedPacks={publishedSharedPacks}
                onPublishSharedPacks={handlePublishSharedPacks}
                onDeleteSharedPack={handleDeleteSharedPack}
                onRefreshSharedPacks={handleRefreshSharedPacks}
                onDismissIncomingPack={handleDismissIncomingPack}
                onPublishCohortPack={handlePublishCohortPack}
                onRequestModuleLoad={handleRequestModuleLoad}
                onRequestAllModulesLoad={handleRequestAllModulesLoad}
                onDrillCards={(title, deck) =>
                  openSession({
                    title,
                    mode: 'drill',
                    cards: deck,
                    mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                  })
                }
                onUpdateCard={handleUpdateCard}
                onBulkMoveCards={handleBulkMoveCards}
                onBulkDeleteCards={handleBulkDeleteCards}
                onBulkVerifyCards={handleBulkVerifyCards}
                onRestoreDeletedSeeds={handleRestoreDeletedSeeds}
                onImportBackupCards={handleImportBackupCards}
                onClonePack={handleClonePack}
              />
            )}

            {activeTab === 'create' && (
              <CreateTab
                activeModule={settings.activeModule}
                lectures={lectures}
                initialStudio={createInitialStudio}
                isSignedIn={Boolean(authUser)}
                onSignIn={() => void handleSignIn()}
                onAddCards={(newCards) => handleAddCards(newCards)}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsTab
                cards={cards}
                lectures={lectures}
                attempts={attempts}
                reviewStates={reviewStates}
                streakHistory={liveStreak}
                consecutiveStreakDays={streakCount}
                onRequestAllModulesLoad={handleRequestAllModulesLoad}
                onInstantDrill={(mod, disc) =>
                  void handleInstantDrillFromAnalytics(mod, disc)
                }
                onDrillCards={(title, deck) =>
                  openSession({
                    title,
                    mode: 'drill',
                    cards: deck,
                    mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                  })
                }
              />
            )}
          </Suspense>

          {activeTab === 'rxvault' && (
            <RxVaultErrorBoundary
              key={`rxvault-boundary-${rxVaultRetryKey}`}
              onRetry={() => setRxVaultRetryKey((k) => k + 1)}
              onGoHome={() => navigateToTab('home')}
            >
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-live="polite"
                    className="mc-card rounded-3xl p-8 flex flex-col items-center justify-center gap-3 text-center min-h-[260px]"
                  >
                    <div className="w-11 h-11 rounded-2xl mc-pill-sky flex items-center justify-center">
                      <Pill className="w-5 h-5 animate-pulse" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                        Loading RxVault…
                      </p>
                      <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                        Preparing Pharmacology Archive &amp; Pharmacy Counter
                      </p>
                    </div>
                  </div>
                }
              >
                <RxVaultTab
                  key={`rxvault-${rxVaultRetryKey}`}
                  theme={settings.theme}
                  existingMedChampCards={cards}
                  activeModule={settings.activeModule}
                  ownerUid={authUser?.uid ?? null}
                  onAddMedChampCards={handleAddCards}
                  onDrillMedChampCards={(title, deck) =>
                    openSession({
                      title,
                      mode: 'drill',
                      cards: deck,
                      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                    })
                  }
                  onOpenLibrary={() => {
                    setLibraryBrowseIntent({
                      quickFilter: 'MY_CARDS',
                      searchQuery: 'RxVault Weak Drugs',
                      token: Date.now(),
                    });
                    navigateToTab('library');
                  }}
                />
              </Suspense>
            </RxVaultErrorBoundary>
          )}
        </main>

        {/* Mobile Home-Screen Install & Share Quick Actions + Educational Disclaimer Footer */}
        <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pb-28 md:pb-8 pt-2">
          <div className="md:hidden mb-4 flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              disabled={isInstalledPwa}
              onClick={() => void handleInstallApp()}
              className="min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-default"
            >
              {isInstalledPwa ? (
                <Check className="w-3.5 h-3.5 shrink-0 text-[#266042] dark:text-[#8BE2B6]" />
              ) : (
                <Download className="w-3.5 h-3.5 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
              )}
              <span>
                {isInstalledPwa ? 'Installed on Home Screen' : 'Add to Home Screen'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => void handleShareMedChamp()}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                shareFeedback
                  ? 'mc-pill-sage'
                  : 'bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]'
              }`}
            >
              {shareFeedback ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
              )}
              <span>
                {shareFeedback === 'copied'
                  ? 'Link copied!'
                  : shareFeedback === 'shared'
                    ? 'Shared!'
                    : 'Share MedChamp'}
              </span>
            </button>
          </div>

          <div className="border-t border-[#D2E4F8] dark:border-[#26416B] pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-8 text-xs text-[#4C688C] dark:text-[#96B2D6] text-center sm:text-left">
            <p className="italic max-w-2xl">
              Every small move you made, you will never know how big the impact will be or whose life it touches next. - domino block -
            </p>
            <p className="font-medium shrink-0">made by atoy</p>
          </div>
        </footer>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (h-16 + standalone safe-area bottom) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 mc-safe-bottom mc-nav-surface border-t"
      >
        <div className="h-16 grid grid-cols-7 items-center px-0.5 sm:px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onTouchStart={() => preloadTabChunk(item.id)}
                onMouseEnter={() => preloadTabChunk(item.id)}
                onClick={() => navigateToTab(item.id)}
                className={`relative h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1D4ED8] dark:text-[#82B8FF]'
                    : 'text-[#4C688C] dark:text-[#96B2D6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.8 }}
                    className="absolute inset-x-0.5 sm:inset-x-1 inset-y-2 rounded-2xl bg-[#DCEBFF]/85 border border-[#BED9F7]/70 dark:bg-[#172A46] dark:border-[#32548A]"
                    aria-hidden="true"
                  />
                )}
                <Icon className={`relative z-10 w-[18px] h-[18px] sm:w-5 sm:h-5 ${active ? 'stroke-[2.3]' : ''}`} />
                <span className="relative z-10 text-[9.5px] min-[400px]:text-[10px] min-[460px]:text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
          <a
            href={ANATOLAB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AnatoLab 3D (opens in a new tab)"
            title="AnatoLab 3D"
            className="relative h-full flex flex-col items-center justify-center gap-0.5 text-[#4C688C] hover:text-[#1D4ED8] dark:text-[#96B2D6] dark:hover:text-[#82B8FF] transition-colors cursor-pointer"
          >
            <span className="relative inline-flex items-center justify-center">
              <Box className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
              <ExternalLink
                className="w-2.5 h-2.5 absolute -top-1 -right-2 opacity-75 text-[#4F86E8] dark:text-[#82B8FF]"
                aria-hidden="true"
              />
            </span>
            <span className="text-[9.5px] min-[400px]:text-[10px] min-[460px]:text-[11px] font-semibold tracking-tight whitespace-nowrap">
              <span className="min-[460px]:hidden">AnatoLab</span>
              <span className="hidden min-[460px]:inline">AnatoLab 3D</span>
            </span>
          </a>
        </div>
      </nav>

      {/* First-Launch / Replay 30-Second Guided Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal
          initialModule={settings.activeModule}
          initialExamName={settings.examName}
          initialExamDate={settings.examDate}
          hasCards={totalAvailableCardCount > 0}
          moduleCardCounts={effectiveModuleCounts}
          onComplete={(cfg) => void handleCompleteOnboarding(cfg)}
          onDismiss={
            settings.hasCompletedOnboarding
              ? () => setShowOnboarding(false)
              : undefined
          }
        />
      )}

      {/* PWA Install / Mobile Home-Screen Instructions Modal */}
      {showInstallModal && (
        <InstallAppModal
          platform={detectInstallPlatform()}
          inAppWebView={isInAppWebView()}
          canNativeInstall={Boolean(deferredInstallPrompt)}
          onTriggerNativeInstall={() => void handleInstallApp()}
          onClose={() => setShowInstallModal(false)}
        />
      )}

      {/* Interactive Study Runner or Timed Exam Simulator Overlay */}
      {activeSession && (
        <Suspense fallback={null}>
          {activeSession.mode === 'ospe-sim' ||
          activeSession.mode === 'mock-paper' ? (
            <ExamSimulatorRunner
              session={activeSession}
              flaggedCardIds={flaggedCardIds}
              onRecordAttempt={handleRecordAttempt}
              onToggleFlag={handleToggleFlag}
              onClose={() => setActiveSession(null)}
            />
          ) : (
            <StudyRunner
              session={activeSession}
              savedMnemonics={savedMnemonics}
              flaggedCardIds={flaggedCardIds}
              onRecordAttempt={handleRecordAttempt}
              onToggleFlag={handleToggleFlag}
              onSaveMnemonic={handleSaveMnemonic}
              onUpdateCard={handleUpdateCard}
              onClose={() => setActiveSession(null)}
            />
          )}
        </Suspense>
      )}
    </div>
  );
}
