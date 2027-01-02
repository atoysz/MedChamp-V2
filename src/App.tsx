/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { User } from 'firebase/auth';
import {
  BarChart3,
  BookOpen,
  Box,
  Check,
  Compass,
  Download,
  Home,
  Minimize2,
  Pill,
  PlusCircle,
  Share2,
} from 'lucide-react';
import { useTheme } from './hooks/useTheme';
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
  deleteCurrentUserAccount,
  isFirebaseConfigured,
  signInWithGoogle,
  signOutUser,
  subscribeAuthState,
} from './lib/firebase';
import {
  deleteAllUserCloudData,
  deleteSharedItem,
  deleteSharedPack,
  deleteStudyItem,
  fetchCohortPackById,
  fetchSharedPacksForModule,
  isDeckAdminUser,
  publishCohortPack as publishCohortPackRemote,
  recordDailyActivity as recordDailyActivityRemote,
  resetUserCloudProgress,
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
  clearLocalStudyProgress,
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
  RecordAttemptPayload,
  ReviewStateRecord,
  StudyCard,
  StudyFormat,
  StudyQueueFilter,
  TabId,
  VerificationStatus,
} from './types/medchamp';
import { resolvePackFromSearch } from './utils/cohortPacks';
import {
  buildDailyActivityAndStreak,
  deriveFsrsGrade,
  formatUtcDateKey,
  hydrateReviewStatesFromAttempts,
  isReviewDue,
  isReviewWeak,
  scheduleNextFsrsReview,
} from './utils/fsrs';
import {
  buildDeckScopeKey,
  buildPracticeFormatScopeKey,
  clearActiveSessionCursorsByPrefix,
  clearAllActiveSessionCursors,
  clearReviewStatesFromLocalStorage,
  loadReviewStatesFromLocalStorage,
  mergeReviewStatesSafe,
  resolveStudySessionLaunch,
  saveReviewStatesToLocalStorage,
} from './utils/studyProgress';
import {
  awardStudyXp,
  getUserLeaderboardProfile,
  resetLeaderboardProgress,
  type LeaderboardProfile,
} from './services/leaderboardService';
import {
  deriveProAccessState,
  ensureUserSubscription,
  isOwnerEmail,
  isProStudyFormat,
  isProTheme,
  resolveFallbackFreeTheme,
  subscribeUserSubscription,
  type ResolvedSubscription,
} from './services/subscriptionService';
import {
  subscribeUserPaymentRequests,
  type PaymentRequestRecord,
} from './services/paymentRequestService';
import { ProAccessProvider } from './contexts/ProAccessContext';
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
import UsernameModal, {
  isUsernameModalDismissedForSession,
  markUsernameModalDismissedForSession,
} from './components/UsernameModal';
import HomeTab from './components/HomeTab';
import RxVaultErrorBoundary from './components/RxVaultErrorBoundary';
import AnatoLabErrorBoundary from './features/anatolab/AnatoLabErrorBoundary';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import CommandPalette from './components/CommandPalette';
import ProFeatureGate, {
  ProUpgradeModal,
  TrialExpiryNoticeBanner,
} from './components/ProFeatureGate';

const loadPracticeTab = () => import('./components/PracticeTab');
const loadLibraryTab = () => import('./components/LibraryTab');
const loadCreateTab = () => import('./components/CreateTab');
const loadAnalyticsTab = () => import('./components/AnalyticsTab');
const loadLeaderboardPage = () => import('./pages/LeaderboardPage');
const loadSettingsPage = () => import('./pages/SettingsPage');
const loadPricingPage = () => import('./pages/PricingPage');
const loadAdminPage = () => import('./pages/AdminPage');
const loadRxVaultTab = () =>
  import('./features/rxvault/RxShell').catch(async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    return import('./features/rxvault/RxShell');
  });
const loadAnatoLabPage = () =>
  import('./features/anatolab/AnatoLabPage').catch(async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    return import('./features/anatolab/AnatoLabPage');
  });
const loadStudyRunner = () => import('./components/StudyRunner');
const loadExamSimulatorRunner = () => import('./components/ExamSimulatorRunner');

const PracticeTab = lazy(loadPracticeTab);
const LibraryTab = lazy(loadLibraryTab);
const CreateTab = lazy(loadCreateTab);
const AnalyticsTab = lazy(loadAnalyticsTab);
const LeaderboardPage = lazy(loadLeaderboardPage);
const SettingsPage = lazy(loadSettingsPage);
const PricingPage = lazy(loadPricingPage);
const AdminPage = lazy(loadAdminPage);
const RxVaultTab = lazy(loadRxVaultTab);
const AnatoLabPage = lazy(loadAnatoLabPage);
const StudyRunner = lazy(loadStudyRunner);
const ExamSimulatorRunner = lazy(loadExamSimulatorRunner);

function preloadTabChunk(tab: TabId): void {
  if (tab === 'practice') void loadPracticeTab();
  else if (tab === 'library') void loadLibraryTab();
  else if (tab === 'create') void loadCreateTab();
  else if (tab === 'analytics') void loadAnalyticsTab();
  else if (tab === 'leaderboard') void loadLeaderboardPage();
  else if (tab === 'settings') void loadSettingsPage();
  else if (tab === 'pricing') void loadPricingPage();
  else if (tab === 'admin') void loadAdminPage();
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
  const { theme: activeTheme, isDark, setTheme } = useTheme(initialSettings.theme);

  const [settings, setSettings] = useState<AppSettings>(initialSettings);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [rxVaultDrugIntent, setRxVaultDrugIntent] = useState<{
    drugId?: string;
    query?: string;
    tab?: 'archive' | 'counter' | 'weak';
    token: number;
  } | null>(null);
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
  >(() => loadReviewStatesFromLocalStorage());
  const reviewStatesRef = useRef<Record<string, ReviewStateRecord>>(reviewStates);
  const sessionAttemptBaselineRef = useRef<
    Record<string, ReviewStateRecord | undefined>
  >({});
  useEffect(() => {
    reviewStatesRef.current = reviewStates;
  }, [reviewStates]);
  const [dailyActivity, setDailyActivity] = useState<
    Record<string, DailyActivityRecord>
  >(EMPTY_HEAVY_WORKSPACE.dailyActivity);
  const [streak, setStreak] = useState<DayStreakEntry[]>(
    EMPTY_HEAVY_WORKSPACE.streak
  );
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authResolved, setAuthResolved] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<ResolvedSubscription | null>(
    null
  );
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [userPaymentRequests, setUserPaymentRequests] = useState<
    PaymentRequestRecord[]
  >([]);
  const [expiryNoticeDismissed, setExpiryNoticeDismissed] = useState(false);
  const [upgradeModalState, setUpgradeModalState] = useState<{
    open: boolean;
    featureName: string | null;
  }>({ open: false, featureName: null });
  const [leaderboardProfile, setLeaderboardProfile] =
    useState<LeaderboardProfile | null>(null);
  const [leaderboardProfileLoadedUid, setLeaderboardProfileLoadedUid] =
    useState<string | null>(null);
  const [usernameModalState, setUsernameModalState] = useState<{
    open: boolean;
    mode: 'onboarding' | 'edit';
  }>({ open: false, mode: 'onboarding' });
  const [leaderboardRefreshToken, setLeaderboardRefreshToken] = useState(0);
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
      setReviewStates((prev) => {
        const idbStates =
          Object.keys(data.reviewStates).length > 0
            ? data.reviewStates
            : hydrateReviewStatesFromAttempts(cleanAttempts, []);
        const merged = mergeReviewStatesSafe(prev, idbStates);
        reviewStatesRef.current = merged;
        saveReviewStatesToLocalStorage(merged);
        return merged;
      });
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
    module?: ModuleId;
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
    } else if (
      initialShortcut.tab === 'anatolab' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/anatolab'
    ) {
      url.pathname = '/anatolab';
      mutated = true;
    } else if (
      initialShortcut.tab === 'leaderboard' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/leaderboard'
    ) {
      url.pathname = '/leaderboard';
      mutated = true;
    } else if (
      initialShortcut.tab === 'settings' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/settings'
    ) {
      url.pathname = '/settings';
      mutated = true;
    } else if (
      initialShortcut.tab === 'pricing' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/pricing'
    ) {
      url.pathname = '/pricing';
      mutated = true;
    } else if (
      initialShortcut.tab === 'admin' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() !== '/admin'
    ) {
      url.pathname = '/admin';
      mutated = true;
    }
    if (mutated) {
      window.history.replaceState({ tab: initialShortcut.tab }, '', url.toString());
    }
  }, [initialShortcut]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const validTabIds = new Set<TabId>([
      'home',
      'practice',
      'library',
      'create',
      'analytics',
      'leaderboard',
      'rxvault',
      'anatolab',
      'settings',
      'pricing',
      'admin',
    ]);
    const handlePopState = (event: PopStateEvent) => {
      const normalizedPath = window.location.pathname
        .replace(/\/+$/, '')
        .toLowerCase();
      const stateTab = (event.state as { tab?: TabId } | null)?.tab;
      const nextTab: TabId =
        normalizedPath === '/rxvault'
          ? 'rxvault'
          : normalizedPath === '/anatolab'
            ? 'anatolab'
            : normalizedPath === '/leaderboard'
              ? 'leaderboard'
              : normalizedPath === '/settings'
                ? 'settings'
                : normalizedPath === '/pricing'
                  ? 'pricing'
                  : normalizedPath === '/admin'
                    ? 'admin'
                    : stateTab && validTabIds.has(stateTab)
                      ? stateTab
                      : 'home';
      preloadTabChunk(nextTab);
      startTransition(() => {
        setActiveTab(nextTab);
        if (nextTab !== 'anatolab') setAnatolabWebGLLost(false);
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
  const [shareFeedback, setShareFeedback] = useState<'copied' | 'shared' | null>(
    null
  );
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [rxVaultRetryKey, setRxVaultRetryKey] = useState(0);
  const [anatolabRetryKey, setAnatolabRetryKey] = useState(0);
  const [anatolabWebGLLost, setAnatolabWebGLLost] = useState(false);
  const [anatolabMounted, setAnatolabMounted] = useState(false);
  const anatolabIdleTimerRef = useRef<number | null>(null);
  const [anatolabIntent, setAnatolabIntent] = useState<{
    mode?: 'explore' | 'ospe';
    token: number;
  } | null>(null);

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
        } else if (nextTab === 'anatolab' && normalizedPath !== '/anatolab') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'anatolab' }, '', '/anatolab');
        } else if (nextTab === 'leaderboard' && normalizedPath !== '/leaderboard') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'leaderboard' }, '', '/leaderboard');
        } else if (nextTab === 'settings' && normalizedPath !== '/settings') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'settings' }, '', '/settings');
        } else if (nextTab === 'pricing' && normalizedPath !== '/pricing') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'pricing' }, '', '/pricing');
        } else if (nextTab === 'admin' && normalizedPath !== '/admin') {
          window.history.replaceState({ tab: activeTab }, '', window.location.href);
          window.history.pushState({ tab: 'admin' }, '', '/admin');
        } else if (
          nextTab !== 'rxvault' &&
          nextTab !== 'anatolab' &&
          nextTab !== 'leaderboard' &&
          nextTab !== 'settings' &&
          nextTab !== 'pricing' &&
          nextTab !== 'admin' &&
          (normalizedPath === '/rxvault' ||
            normalizedPath === '/anatolab' ||
            normalizedPath === '/leaderboard' ||
            normalizedPath === '/settings' ||
            normalizedPath === '/pricing' ||
            normalizedPath === '/admin')
        ) {
          window.history.pushState({ tab: nextTab }, '', '/');
        }
      }
      startTransition(() => {
        setActiveTab(nextTab);
        if (nextTab !== 'anatolab') setAnatolabWebGLLost(false);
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
    dueOnly: true,
    weakOnly: false,
    mtfNegativeMarking: false,
    queueFilter: 'due',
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
      setAuthResolved(true);
      if (user) {
        setAuthMessage(null);
        setAuthBusy(false);
      } else {
        setRemoteStudyItems([]);
        setRemoteSharedItems([]);
        setRemotePublicPacks([]);
        setSubscription(null);
        setSubscriptionLoading(false);
        setUserPaymentRequests([]);
        setExpiryNoticeDismissed(false);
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
        setReviewStates((prev) => {
          const merged = mergeReviewStatesSafe(prev, remoteStates);
          reviewStatesRef.current = merged;
          saveReviewStatesToLocalStorage(merged);
          return merged;
        });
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

  // Load current user's leaderboard profile on sign-in & reset on sign-out
  useEffect(() => {
    if (!authUser) {
      setLeaderboardProfile(null);
      setLeaderboardProfileLoadedUid(null);
      setUsernameModalState((prev) => (prev.open ? { ...prev, open: false } : prev));
      return;
    }
    let active = true;
    void getUserLeaderboardProfile(authUser.uid).then((profile) => {
      if (!active) return;
      setLeaderboardProfile(profile);
      setLeaderboardProfileLoadedUid(authUser.uid);
    });
    return () => {
      active = false;
    };
  }, [authUser]);

  // Auto-prompt UsernameModal for signed-in users without a leaderboard profile
  useEffect(() => {
    if (!authUser) return;
    if (leaderboardProfileLoadedUid !== authUser.uid) return;
    if (leaderboardProfile) return;
    if (showOnboarding) return;
    if (isUsernameModalDismissedForSession(authUser.uid)) return;
    setUsernameModalState({ open: true, mode: 'onboarding' });
  }, [authUser, leaderboardProfileLoadedUid, leaderboardProfile, showOnboarding]);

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

  // Keep legacy settings.theme ('light' | 'dark') synced with the 4-theme Appearance provider
  useEffect(() => {
    const legacyMode = isDark ? 'dark' : 'light';
    setSettings((prev) =>
      prev.theme === legacyMode ? prev : { ...prev, theme: legacyMode }
    );
  }, [isDark]);

  // Global Cmd+K / Ctrl+K Command Palette & Esc Focus Mode exit
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
        return;
      }
      if (
        e.key === 'Escape' &&
        focusMode &&
        !commandPaletteOpen &&
        !activeSession &&
        !showOnboarding &&
        !showInstallModal &&
        !usernameModalState.open
      ) {
        setFocusMode(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [focusMode, commandPaletteOpen, activeSession, showOnboarding, showInstallModal, usernameModalState.open]);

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
  const isOwnerAdmin = useMemo(() => isOwnerEmail(authUser?.email), [authUser?.email]);

  const refreshSubscription = useCallback(async () => {
    if (!authUser) {
      setSubscription(null);
      setSubscriptionLoading(false);
      return;
    }
    setSubscriptionLoading(true);
    try {
      const resolved = await ensureUserSubscription(authUser, {
        username: leaderboardProfile?.username,
      });
      setSubscription(resolved);
    } finally {
      setSubscriptionLoading(false);
    }
  }, [authUser, leaderboardProfile?.username]);

  // Ensure & subscribe to the user's subscription doc (instant Founder bypass for owner)
  useEffect(() => {
    if (!authUser) return;
    let active = true;
    setSubscriptionLoading(true);
    setExpiryNoticeDismissed(false);
    void ensureUserSubscription(authUser, {
      username: leaderboardProfile?.username,
    })
      .then((resolved) => {
        if (active) setSubscription(resolved);
      })
      .finally(() => {
        if (active) setSubscriptionLoading(false);
      });

    const unsub = subscribeUserSubscription(
      authUser.uid,
      authUser.email,
      (updated) => {
        if (active) {
          setSubscription(updated);
          setSubscriptionLoading(false);
        }
      }
    );
    const unsubPayments = subscribeUserPaymentRequests(
      authUser.uid,
      (items) => {
        if (active) setUserPaymentRequests(items);
      }
    );
    return () => {
      active = false;
      unsub();
      unsubPayments();
    };
  }, [authUser?.uid, authUser?.email]);

  const proAccess = useMemo(
    () => deriveProAccessState(subscription, isOwnerAdmin),
    [subscription, isOwnerAdmin]
  );

  // Smart Keep-Alive for AnatoLab 3D:
  // - Never mounts until user opens /anatolab while Pro (0 KB loaded beforehand).
  // - When switching away, keeps WebGL stage mounted (0 FPS via frameloop="demand") for 3 min
  //   so bouncing Home <-> AnatoLab <-> RxVault is instantaneous (0 ms).
  // - In Lite Mode (low-RAM tablets/phones), unmounts immediately on leave to free VRAM.
  useEffect(() => {
    const clearTimer = () => {
      if (anatolabIdleTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(anatolabIdleTimerRef.current);
        anatolabIdleTimerRef.current = null;
      }
    };

    if (!proAccess.isPro) {
      clearTimer();
      setAnatolabMounted(false);
      return;
    }

    if (activeTab === 'anatolab') {
      clearTimer();
      setAnatolabMounted(true);
      return;
    }

    if (!anatolabMounted) return;

    let liteOn = false;
    if (typeof window !== 'undefined') {
      try {
        liteOn = window.localStorage.getItem('anatolab_lite_mode') === 'true';
      } catch {
        liteOn = false;
      }
    }

    if (liteOn) {
      clearTimer();
      setAnatolabMounted(false);
      return;
    }

    clearTimer();
    anatolabIdleTimerRef.current = window.setTimeout(() => {
      anatolabIdleTimerRef.current = null;
      setAnatolabMounted(false);
    }, 180_000);

    return clearTimer;
  }, [activeTab, proAccess.isPro, anatolabMounted]);

  const openUpgradeModal = useCallback((featureName?: string) => {
    setUpgradeModalState({
      open: true,
      featureName: featureName?.trim() || null,
    });
  }, []);

  const notifyPaymentRequestSubmitted = useCallback(
    (record: PaymentRequestRecord) => {
      setUserPaymentRequests((prev) => [
        record,
        ...prev.filter((item) => item.id !== record.id),
      ]);
    },
    []
  );

  const userUsername =
    leaderboardProfile?.username || authUser?.displayName?.trim() || undefined;

  const proAccessContextValue = useMemo(
    () => ({
      ...proAccess,
      isLoading: subscriptionLoading,
      subscription,
      latestPaymentRequest: userPaymentRequests[0] ?? null,
      userUsername,
      openUpgradeModal,
      notifyPaymentRequestSubmitted,
    }),
    [
      proAccess,
      subscriptionLoading,
      subscription,
      userPaymentRequests,
      userUsername,
      openUpgradeModal,
      notifyPaymentRequestSubmitted,
    ]
  );

  // Auto-revert Pro-only themes when Free access is resolved (never while auth/subscription is still loading)
  useEffect(() => {
    if (!authResolved || subscriptionLoading) return;
    if (!proAccess.isPro && isProTheme(activeTheme)) {
      setTheme(resolveFallbackFreeTheme(activeTheme));
    }
  }, [authResolved, subscriptionLoading, proAccess.isPro, activeTheme, setTheme]);

  // Strict /admin route guard for non-owner users
  useEffect(() => {
    if (!authResolved) return;
    if (activeTab === 'admin' && !isOwnerAdmin) {
      if (typeof window !== 'undefined') {
        window.history.replaceState({ tab: 'home' }, '', '/');
      }
      startTransition(() => {
        setActiveTab('home');
      });
    }
  }, [authResolved, activeTab, isOwnerAdmin]);

  const showExpiryBanner = Boolean(
    !focusMode &&
      !expiryNoticeDismissed &&
      authUser &&
      !isOwnerAdmin &&
      proAccess.isPro &&
      !proAccess.isFounder &&
      proAccess.daysRemaining <= 5
  );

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

  const openSmartSession = useCallback(
    (params: {
      scopeKey: string;
      title: string;
      mode: 'drill' | 'warmup';
      allScopeCards: readonly StudyCard[];
      queueMode: StudyQueueFilter;
      limit?: number;
      highYieldPriority?: boolean;
      mtfNegativeMarking: boolean;
      reset?: boolean;
    }): boolean => {
      const launched = resolveStudySessionLaunch({
        scopeKey: params.scopeKey,
        allScopeCards: params.allScopeCards,
        reviewStates: reviewStatesRef.current,
        queueMode: params.queueMode,
        limit: params.limit,
        highYieldPriority: params.highYieldPriority,
        reset: params.reset,
      });
      if (launched.cards.length === 0) return false;
      openSession({
        scopeKey: params.scopeKey,
        sessionId: `${params.scopeKey}_${Date.now()}`,
        title: params.title,
        mode: params.mode,
        cards: launched.cards,
        initialIndex: launched.initialIndex,
        initialAnsweredIds: launched.initialAnsweredIds,
        mtfNegativeMarking: params.mtfNegativeMarking,
      });
      return true;
    },
    [openSession]
  );

  // Launch handlers
  const handleStartStudySession = async (options?: {
    title?: string;
    limit?: number;
    highYieldPriority?: boolean;
    disableNegativeMarking?: boolean;
  }) => {
    const rawPool = settings.scopeAllModules
      ? buildSessionPool(await ensureAllModulesLoaded(), 'ALL')
      : buildSessionPool(
          await ensureModuleLoaded(settings.activeModule),
          settings.activeModule
        );
    const accessiblePool = proAccess.isPro
      ? rawPool
      : rawPool.filter((c) => !isProStudyFormat(c.format) && !c.isShared);

    if (accessiblePool.length === 0) {
      navigateToTab('create');
      return;
    }

    const scopeSuffix = options?.highYieldPriority
      ? 'hy'
      : options?.limit
        ? `lim${options.limit}`
        : 'primary';
    const scopeKey = buildDeckScopeKey(
      'home',
      `${settings.scopeAllModules ? 'ALL' : settings.activeModule}_${scopeSuffix}`
    );

    const hasDueOrUnanswered = accessiblePool.some((c) => c.due);
    const defaultTitle = hasDueOrUnanswered
      ? settings.scopeAllModules
        ? 'All Modules Due Queue'
        : `${settings.activeModule} Due Queue`
      : '5-Min Quick Sprint';

    const launched = openSmartSession({
      scopeKey,
      title: options?.title || defaultTitle,
      mode: 'drill',
      allScopeCards: accessiblePool,
      queueMode: hasDueOrUnanswered ? 'due' : 'all',
      limit: options?.limit ?? (hasDueOrUnanswered ? undefined : 10),
      highYieldPriority: options?.highYieldPriority,
      mtfNegativeMarking: options?.disableNegativeMarking
        ? false
        : practiceFilters.mtfNegativeMarking,
    });

    if (!launched) {
      openSmartSession({
        scopeKey,
        title: options?.title || defaultTitle,
        mode: 'drill',
        allScopeCards: accessiblePool,
        queueMode: 'all',
        limit: options?.limit ?? 10,
        highYieldPriority: options?.highYieldPriority,
        mtfNegativeMarking: options?.disableNegativeMarking
          ? false
          : practiceFilters.mtfNegativeMarking,
      });
    }
  };

  const handleStartPrimaryStudy = () => handleStartStudySession();

  const handleDrillWeakLecture = (lecture: Lecture) => {
    const rawLecCards = cards.filter((c) => c.lectureId === lecture.id);
    const lecCards = proAccess.isPro
      ? rawLecCards
      : rawLecCards.filter((c) => !isProStudyFormat(c.format) && !c.isShared);
    if (lecCards.length === 0) {
      if (!proAccess.isPro && rawLecCards.length > 0) {
        openUpgradeModal('Curated UiTM Module Packs & Pro Formats');
      }
      return;
    }
    openSmartSession({
      scopeKey: buildDeckScopeKey('lecture', lecture.id),
      title: `Weak Lecture Drill · ${lecture.code}`,
      mode: 'drill',
      allScopeCards: lecCards,
      queueMode: 'all',
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchFormatDrill = async (
    format: StudyFormat,
    options?: { reset?: boolean }
  ) => {
    if (!proAccess.isPro && isProStudyFormat(format)) {
      const label =
        format === 'OSPE'
          ? 'OSPE Stations'
          : format === 'CLASH'
            ? 'Clash Decks'
            : 'Flashcards (Flip & Cloze)';
      openUpgradeModal(label);
      return;
    }
    const pool =
      practiceFilters.module === 'ALL'
        ? buildSessionPool(await ensureAllModulesLoaded(), 'ALL')
        : buildSessionPool(
            await ensureModuleLoaded(practiceFilters.module),
            practiceFilters.module
          );
    const accessiblePool = proAccess.isPro
      ? pool
      : pool.filter((c) => !c.isShared);

    let baseMatched = filterStudyCards(
      accessiblePool,
      { ...practiceFilters, dueOnly: false },
      format
    );
    if (baseMatched.length === 0) {
      const all = buildSessionPool(await ensureAllModulesLoaded(), 'ALL');
      baseMatched = all.filter(
        (c) => c.format === format && (proAccess.isPro || !c.isShared)
      );
    }
    if (baseMatched.length === 0) return;

    const scopeKey = buildPracticeFormatScopeKey(format, practiceFilters);
    const queueMode: StudyQueueFilter = practiceFilters.queueFilter ?? 'due';
    const launched = openSmartSession({
      scopeKey,
      title: `${format} Quick Drill`,
      mode: 'drill',
      allScopeCards: baseMatched,
      queueMode,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
      reset: options?.reset,
    });

    if (!launched) {
      openSmartSession({
        scopeKey,
        title: `${format} Quick Drill`,
        mode: 'drill',
        allScopeCards: baseMatched,
        queueMode: 'all',
        mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
        reset: true,
      });
    }
  };

  const handleLaunchOspeSim = async (config: OspeSimConfig) => {
    if (!proAccess.isPro) {
      openUpgradeModal('OSPE Bell Circuit');
      return;
    }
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
    const accessibleBase = proAccess.isPro
      ? base
      : base.filter((c) => !isProStudyFormat(c.format) && !c.isShared);

    let pool = accessibleBase.filter((c) => {
      if (config.semester && config.semester !== 'ALL' && c.semester !== config.semester) {
        return false;
      }
      if (config.module !== 'ALL' && c.module !== config.module) return false;
      if (config.format !== 'MIXED' && c.format !== config.format) return false;
      return true;
    });
    if (pool.length === 0) {
      pool = accessibleBase.slice(0, Math.min(config.questionCount, accessibleBase.length));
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
      (c) =>
        c.module === module &&
        c.discipline === discipline &&
        (proAccess.isPro || (!isProStudyFormat(c.format) && !c.isShared))
    );
    if (matched.length === 0) {
      if (!proAccess.isPro) {
        openUpgradeModal('Curated UiTM Module Packs & Pro Formats');
      }
      return;
    }
    openSmartSession({
      scopeKey: buildDeckScopeKey('analytics', `${module}_${discipline}`),
      title: `Instant Drill · ${module} ${discipline}`,
      mode: 'drill',
      allScopeCards: matched,
      queueMode: 'all',
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleRecordAttempt = (payload: RecordAttemptPayload) => {
    const attemptId =
      payload.attemptId ||
      `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const isExistingUpdate = Boolean(
      payload.isUpdate &&
        Object.prototype.hasOwnProperty.call(
          sessionAttemptBaselineRef.current,
          attemptId
        )
    );
    if (!isExistingUpdate) {
      sessionAttemptBaselineRef.current[attemptId] =
        reviewStatesRef.current[payload.card.id];
    }
    const baseline = sessionAttemptBaselineRef.current[attemptId];

    const newAttempt: CardAttempt = {
      id: attemptId,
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

    setAttempts((prev) =>
      isExistingUpdate
        ? prev.map((a) => (a.id === attemptId ? newAttempt : a))
        : [...prev, newAttempt]
    );

    const nextFsrs = scheduleNextFsrsReview({
      card: payload.card,
      existing: baseline,
      confidence: payload.confidence,
      errorTags: payload.errorTags,
      scoreRatio: payload.scoreRatio,
      mtfNetScore: payload.mtfNetScore ?? 0,
      missedSubItems: payload.missedSubItems ?? [],
      ownerId: authUser?.uid || 'local',
    });

    const nextReviewMap = mergeReviewStatesSafe(reviewStatesRef.current, {
      [payload.card.id]: nextFsrs,
    });
    reviewStatesRef.current = nextReviewMap;
    saveReviewStatesToLocalStorage(nextReviewMap);
    setReviewStates(nextReviewMap);

    setCardStatusOverrides((prev) => ({
      ...prev,
      [payload.card.id]: {
        due: isReviewDue(nextFsrs, false),
        weak: isReviewWeak(nextFsrs, false),
      },
    }));

    const todayKey = formatUtcDateKey();
    const existingDaily = dailyActivity[todayKey];
    const scorePercent = Math.round(payload.scoreRatio * 100);
    const isMtf = payload.card.format === 'MTF';
    const mtfNet = payload.mtfNetScore ?? 0;

    if (!isExistingUpdate) {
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
    }

    if (authUser) {
      void syncReviewStateDoc(nextFsrs).catch(() => {});
      if (!isExistingUpdate) {
        void recordDailyActivityRemote({
          dateKey: todayKey,
          scorePercent,
          isMtf,
          mtfNetScore: mtfNet,
          existing: existingDaily,
        }).catch(() => {});

        const { grade } = deriveFsrsGrade(payload.confidence, payload.scoreRatio);
        const xpDelta = grade >= 3 ? 15 : 5;
        void awardStudyXp(authUser.uid, xpDelta, 1, {
          streakDays: Math.max(1, streakCount),
        }).then((updated) => {
          if (updated) {
            setLeaderboardProfile(updated);
            setLeaderboardRefreshToken((t) => t + 1);
          }
        });
      }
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

  const handleResetStudyProgress = useCallback(async () => {
    if (authUser) {
      await resetUserCloudProgress(authUser.uid);
      const resetProfile = await resetLeaderboardProgress(authUser.uid);
      if (resetProfile) {
        setLeaderboardProfile(resetProfile);
      }
    }
    await clearLocalStudyProgress({ includeCustomCards: false });
    clearReviewStatesFromLocalStorage();
    clearAllActiveSessionCursors();
    reviewStatesRef.current = {};
    sessionAttemptBaselineRef.current = {};
    setAttempts([]);
    setReviewStates({});
    setDailyActivity({});
    setStreak([]);
    setCardStatusOverrides({});
    setFlaggedCardIds([]);
    setSavedMnemonics({});
    setLeaderboardRefreshToken((t) => t + 1);
    setRxVaultRetryKey((k) => k + 1);
  }, [authUser]);

  const handleDeleteAccount = useCallback(async () => {
    if (!authUser) return;
    await deleteAllUserCloudData(authUser.uid);
    const result = await deleteCurrentUserAccount();
    if (!result.ok) {
      throw new Error(
        result.errorMessage || 'Unable to delete account right now. Please try again.'
      );
    }
    await clearLocalStudyProgress({ includeCustomCards: true });
    clearReviewStatesFromLocalStorage();
    clearAllActiveSessionCursors();
    reviewStatesRef.current = {};
    sessionAttemptBaselineRef.current = {};
    setCustomCards([]);
    setEditedCards({});
    setDeletedCardIds([]);
    setCardStatusOverrides({});
    setAttempts([]);
    setReviewStates({});
    setDailyActivity({});
    setStreak([]);
    setClonedPackIds([]);
    setCustomCohortPacks([]);
    setFlaggedCardIds([]);
    setSavedMnemonics({});
    setRemoteStudyItems([]);
    setLeaderboardProfile(null);
    setLeaderboardProfileLoadedUid(null);
    setLeaderboardRefreshToken((t) => t + 1);
    setRxVaultRetryKey((k) => k + 1);
    navigateToTab('home');
  }, [authUser, navigateToTab]);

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

  const handleCommandSelectModule = useCallback(
    (mod: ModuleId) => {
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
      setLibraryBrowseIntent({
        module: mod,
        quickFilter: 'ALL',
        searchQuery: '',
        token: Date.now(),
      });
      navigateToTab('library');
    },
    [ensureModuleLoaded, navigateToTab]
  );

  const handleCommandSelectDrug = useCallback(
    (drugName: string, drugId: string) => {
      setRxVaultDrugIntent({
        drugId,
        query: drugName,
        tab: 'archive',
        token: Date.now(),
      });
      navigateToTab('rxvault');
    },
    [navigateToTab]
  );

  const handleOpenRxVaultWeakDrugs = useCallback(() => {
    setRxVaultDrugIntent({
      tab: 'weak',
      token: Date.now(),
    });
    navigateToTab('rxvault');
  }, [navigateToTab]);

  const userFirstName = useMemo(() => {
    const raw = authUser?.displayName?.trim();
    if (!raw) return null;
    return raw.split(/\s+/)[0] || null;
  }, [authUser]);

  const isAnatoLabStageActive = activeTab === 'anatolab' && proAccess.isPro;

  return (
    <ProAccessProvider value={proAccessContextValue}>
    <div
      className={`mc-page-bg text-[var(--text-primary)] flex flex-col md:flex-row ${
        isAnatoLabStageActive ? 'h-dvh overflow-hidden' : 'min-h-screen'
      }`}
    >
      {/* Collapsible Grouped Desktop Sidebar (hidden in Focus Mode) */}
      {!focusMode && (
        <Sidebar
          activeTab={activeTab}
          onNavigateTab={navigateToTab}
          onPreloadTab={preloadTabChunk}
          isInstalledPwa={isInstalledPwa}
          shareFeedback={shareFeedback}
          onInstallApp={() => void handleInstallApp()}
          onShareMedChamp={() => void handleShareMedChamp()}
          onReplayOnboarding={() => setShowOnboarding(true)}
        />
      )}

      {/* Floating Exit Focus Mode Pill */}
      {focusMode && (
        <button
          type="button"
          onClick={() => setFocusMode(false)}
          aria-label="Exit Focus Mode"
          className="fixed top-4 right-4 z-40 min-h-[40px] px-3.5 py-2 rounded-full mc-card-elevated text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>Exit Focus</span>
          <kbd className="hidden sm:inline-flex px-1.5 py-0.5 rounded bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-secondary)]">
            ESC
          </kbd>
        </button>
      )}

      {/* Main Content Canvas + Sticky Top Header + Footer */}
      <div className={`flex-1 flex flex-col min-w-0 ${isAnatoLabStageActive ? 'min-h-0' : ''}`}>
        {!focusMode && (
          <TopHeader
            theme={activeTheme}
            onSelectTheme={setTheme}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            onEnterFocusMode={() => setFocusMode(true)}
            activeTab={activeTab}
            activeModule={settings.activeModule}
            scopeAllModules={settings.scopeAllModules}
            onClickBrandOrScope={() => navigateToTab('home')}
            onOpenLeaderboard={() => navigateToTab('leaderboard')}
            onOpenLeaderboardProfile={() =>
              setUsernameModalState({ open: true, mode: 'edit' })
            }
            onOpenSettings={() => navigateToTab('settings')}
            onOpenPricing={() => navigateToTab('pricing')}
            leaderboardProfile={leaderboardProfile}
            authUser={authUser}
            authBusy={authBusy}
            isFirebaseConfigured={isFirebaseConfigured}
            isDeckAdmin={isDeckAdmin}
            isInstalledPwa={isInstalledPwa}
            shareFeedback={shareFeedback}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => void handleSignOut()}
            onInstallApp={() => void handleInstallApp()}
            onShareMedChamp={() => void handleShareMedChamp()}
            onReplayOnboarding={() => setShowOnboarding(true)}
          />
        )}

        {authMessage && !focusMode && (
          <div
            role="status"
            className="px-4 sm:px-6 lg:px-8 py-2 bg-[var(--soft-tint)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs text-[var(--text-primary)]"
          >
            <span className="leading-snug">{authMessage}</span>
            <button
              type="button"
              onClick={() => setAuthMessage(null)}
              className="text-[11px] font-semibold text-[var(--accent-strong)] shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {showExpiryBanner && subscription && (
          <TrialExpiryNoticeBanner
            subscription={subscription}
            onViewPlans={() => navigateToTab('pricing')}
            onDismiss={() => setExpiryNoticeDismissed(true)}
          />
        )}

        {!isAnatoLabStageActive && (
        <main
          className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 ${
            focusMode ? 'pb-12 pt-14' : 'pb-24 md:pb-10'
          }`}
        >
          {activeTab === 'home' && (
            <HomeTab
              userFirstName={userFirstName}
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
              onStartIntentSession={handleStartStudySession}
              onOpenRxVault={handleOpenRxVaultWeakDrugs}
              onOpenAnatoLab={() => navigateToTab('anatolab')}
              onOpenAnalytics={() => navigateToTab('analytics')}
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
                reviewStates={reviewStates}
                flaggedCardIds={flaggedCardIds}
                filters={practiceFilters}
                onChangeFilters={setPracticeFilters}
                onRequestModuleLoad={handleRequestModuleLoad}
                onRequestAllModulesLoad={handleRequestAllModulesLoad}
                onLaunchFormatDrill={(fmt, opts) => void handleLaunchFormatDrill(fmt, opts)}
                onResetPracticeSessions={() => clearActiveSessionCursorsByPrefix('practice')}
                onDrillCards={(title, deck) =>
                  openSmartSession({
                    scopeKey: buildDeckScopeKey('practice_custom', title),
                    title,
                    mode: 'drill',
                    allScopeCards: deck,
                    queueMode: 'all',
                    mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                  })
                }
                onLaunchOspeSim={(cfg) => void handleLaunchOspeSim(cfg)}
                onLaunchMockPaper={(cfg) => void handleLaunchMockPaper(cfg)}
                onOpenAnatoLabOspe={() => {
                  setAnatolabIntent({ mode: 'ospe', token: Date.now() });
                  navigateToTab('anatolab');
                }}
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
                  openSmartSession({
                    scopeKey: buildDeckScopeKey('library', title),
                    title,
                    mode: 'drill',
                    allScopeCards: deck,
                    queueMode: 'all',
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
                  openSmartSession({
                    scopeKey: buildDeckScopeKey('analytics', title),
                    title,
                    mode: 'drill',
                    allScopeCards: deck,
                    queueMode: 'all',
                    mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                  })
                }
              />
            )}

            {activeTab === 'leaderboard' && (
              <LeaderboardPage
                authUser={authUser}
                authBusy={authBusy}
                userProfile={leaderboardProfile}
                refreshToken={leaderboardRefreshToken}
                onOpenEditProfile={() =>
                  setUsernameModalState({ open: true, mode: 'edit' })
                }
                onSignIn={() => void handleSignIn()}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsPage
                authUser={authUser}
                authBusy={authBusy}
                userProfile={leaderboardProfile}
                streakDays={streakCount}
                subscription={subscription}
                isOwnerAdmin={isOwnerAdmin}
                onSignIn={() => void handleSignIn()}
                onProfileSaved={(savedProfile) => {
                  setLeaderboardProfile(savedProfile);
                  if (authUser) setLeaderboardProfileLoadedUid(authUser.uid);
                  setLeaderboardRefreshToken((t) => t + 1);
                }}
                onOpenPricing={() => navigateToTab('pricing')}
                onOpenAdmin={() => navigateToTab('admin')}
                onResetStudyProgress={handleResetStudyProgress}
                onDeleteAccount={handleDeleteAccount}
              />
            )}

            {activeTab === 'pricing' && (
              <PricingPage
                authUser={authUser}
                authBusy={authBusy}
                subscription={subscription}
                subscriptionLoading={subscriptionLoading}
                onSignIn={() => void handleSignIn()}
                onRefreshSubscription={refreshSubscription}
              />
            )}

            {activeTab === 'admin' && authResolved && (
              <AdminPage
                authUser={authUser}
                onRedirectHome={() => navigateToTab('home')}
              />
            )}
          </Suspense>

          {activeTab === 'rxvault' && (
            <ProFeatureGate
              featureName="RxVault Pharmacology"
              description="Unlock interactive prescribing cases, drug safety traps, monograph archives, and weak-drug spaced repetition."
              highlights={[
                'Pharmacy Counter clinical prescribing cases',
                'DDI, allergy & contraindication grader',
                'Weak-drug tracker synced to MedChamp',
                'Full pharmacology monograph archive',
              ]}
              onOpenPricing={() => navigateToTab('pricing')}
            >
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
                        <p className="text-sm font-semibold text-mc-ink dark:text-mc-ink">
                          Loading RxVault…
                        </p>
                        <p className="text-xs text-mc-muted dark:text-mc-muted">
                          Preparing Pharmacology Archive &amp; Pharmacy Counter
                        </p>
                      </div>
                    </div>
                  }
                >
                  <RxVaultTab
                    key={`rxvault-${rxVaultRetryKey}`}
                    theme={settings.theme}
                    initialDrugIntent={rxVaultDrugIntent}
                    existingMedChampCards={cards}
                    activeModule={settings.activeModule}
                    ownerUid={authUser?.uid ?? null}
                    onAddMedChampCards={handleAddCards}
                    onDrillMedChampCards={(title, deck) =>
                      openSmartSession({
                        scopeKey: buildDeckScopeKey('rxvault', title),
                        title,
                        mode: 'drill',
                        allScopeCards: deck,
                        queueMode: 'all',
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
                    onCaseCompleted={() => {
                      if (!authUser) return;
                      void awardStudyXp(authUser.uid, 25, 0, {
                        streakDays: Math.max(1, streakCount),
                      }).then((updated) => {
                        if (updated) {
                          setLeaderboardProfile(updated);
                          setLeaderboardRefreshToken((t) => t + 1);
                        }
                      });
                    }}
                  />
                </Suspense>
              </RxVaultErrorBoundary>
            </ProFeatureGate>
          )}
          {activeTab === 'anatolab' && !proAccess.isPro && (
            <ProFeatureGate
              featureName="AnatoLab 3D Atlas"
              description="Explore 483 interactive Z-Anatomy structures, Guided 3D Tours, AI Anatomy Tutor, cross-section slicing, and the timed 3D OSPE Spotter."
              highlights={[
                '483 Z-Anatomy brain & full-body meshes',
                'Guided 3D Tours & MRI/CT cross-section slicer',
                'Timed 3D OSPE Spotter with MedChamp export',
                'Lite Mode + on-demand offline model caching',
              ]}
              onOpenPricing={() => navigateToTab('pricing')}
            >
              {null}
            </ProFeatureGate>
          )}
        </main>
        )}

        {/* Smart Keep-Alive AnatoLab 3D Stage (isolated z-0 so TopHeader dropdowns always layer above) */}
        {anatolabMounted && proAccess.isPro && (
          <div
            aria-hidden={!isAnatoLabStageActive}
            className={
              isAnatoLabStageActive
                ? `isolate z-0 relative flex-1 min-h-0 w-full overflow-hidden ${
                    focusMode ? '' : 'mb-16 md:mb-0'
                  }`
                : 'hidden'
            }
          >
            <AnatoLabErrorBoundary
              key={`anatolab-boundary-${anatolabRetryKey}`}
              webglContextLost={anatolabWebGLLost}
              onRetry={() => {
                setAnatolabWebGLLost(false);
                setAnatolabRetryKey((k) => k + 1);
              }}
              onRetryLiteMode={() => {
                setAnatolabWebGLLost(false);
                setAnatolabRetryKey((k) => k + 1);
              }}
              onGoHome={() => {
                setAnatolabWebGLLost(false);
                navigateToTab('home');
              }}
            >
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-live="polite"
                    className="h-full w-full flex flex-col items-center justify-center gap-3 text-center p-6"
                  >
                    <div className="w-12 h-12 rounded-2xl mc-pill-lavender flex items-center justify-center">
                      <Box className="w-6 h-6 animate-pulse" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-mc-ink dark:text-mc-ink">
                        Loading AnatoLab 3D…
                      </p>
                      <p className="text-xs text-mc-muted dark:text-mc-muted">
                        Fetching 3D WebGL engine on demand (0 KB preloaded)
                      </p>
                    </div>
                  </div>
                }
              >
                <AnatoLabPage
                  key={`anatolab-${anatolabRetryKey}`}
                  isDark={isDark}
                  isActive={isAnatoLabStageActive}
                  focusMode={focusMode}
                  initialIntent={anatolabIntent}
                  onWebGLContextLost={() => setAnatolabWebGLLost(true)}
                />
              </Suspense>
            </AnatoLabErrorBoundary>
          </div>
        )}

        {/* Mobile Home-Screen Install & Share Quick Actions + Educational Disclaimer Footer */}
        {!isAnatoLabStageActive && (
        <footer
          className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-2 ${
            focusMode ? 'pb-8' : 'pb-28 md:pb-8'
          }`}
        >
          {!focusMode && (
            <div className="md:hidden mb-4 flex items-center justify-center gap-2 flex-wrap">
              <button
                type="button"
                disabled={isInstalledPwa}
                onClick={() => void handleInstallApp()}
                className="min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-semibold mc-btn-secondary inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-default"
              >
                {isInstalledPwa ? (
                  <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Download className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />
                )}
                <span>
                  {isInstalledPwa ? 'Installed on Home Screen' : 'Add to Home Screen'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleShareMedChamp()}
                className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  shareFeedback ? 'mc-pill-sage' : 'mc-btn-secondary'
                }`}
              >
                {shareFeedback ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />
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
          )}

          <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-8 text-xs text-[var(--text-secondary)] text-center sm:text-left">
            <p className="italic max-w-2xl">
              Every small move you made, you will never know how big the impact will be or whose life it touches next. - domino block -
            </p>
            <p className="font-medium shrink-0">made by atoy</p>
          </div>

          <div aria-hidden="true" className="mc-footer-tapestry mt-4" />
        </footer>
        )}
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (h-16 + standalone safe-area bottom, hidden in Focus Mode) */}
      {!focusMode && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-30 mc-safe-bottom mc-nav-surface border-t border-[var(--border-subtle)]"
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
                      ? 'mc-nav-active-text'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-nav-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.8 }}
                      className="absolute inset-x-0.5 sm:inset-x-1 inset-y-2 rounded-2xl mc-nav-active-pill"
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
            <button
              type="button"
              aria-current={activeTab === 'anatolab' ? 'page' : undefined}
              aria-label={proAccess.isPro ? 'AnatoLab 3D' : 'AnatoLab 3D (Pro feature)'}
              title={proAccess.isPro ? 'AnatoLab 3D' : 'AnatoLab 3D (Pro)'}
              onClick={() => navigateToTab('anatolab')}
              className={`relative h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                activeTab === 'anatolab'
                  ? 'mc-nav-active-text'
                  : 'text-[var(--text-secondary)] hover:text-[var(--accent-strong)]'
              }`}
            >
              {activeTab === 'anatolab' && (
                <motion.span
                  layoutId="mobile-nav-active-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.8 }}
                  className="absolute inset-x-0.5 sm:inset-x-1 inset-y-2 rounded-2xl mc-nav-active-pill"
                  aria-hidden="true"
                />
              )}
              <Box
                className={`relative z-10 w-[18px] h-[18px] sm:w-5 sm:h-5 ${
                  activeTab === 'anatolab' ? 'stroke-[2.3]' : ''
                }`}
                aria-hidden="true"
              />
              <span className="relative z-10 text-[9.5px] min-[400px]:text-[10px] min-[460px]:text-[11px] font-semibold tracking-tight whitespace-nowrap">
                <span className="min-[460px]:hidden">AnatoLab</span>
                <span className="hidden min-[460px]:inline">AnatoLab 3D</span>
              </span>
            </button>
          </div>
        </nav>
      )}

      {/* Global Command Search Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={commandPaletteOpen}
        activeTab={activeTab}
        isOwnerAdmin={isOwnerAdmin}
        moduleCardCounts={effectiveModuleCounts}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigateTab={navigateToTab}
        onSelectModule={handleCommandSelectModule}
        onSelectDrug={handleCommandSelectDrug}
      />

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

      {/* MedChamp Leaderboard Nickname / Edit Profile Modal */}
      {authUser && usernameModalState.open && (
        <UsernameModal
          open={usernameModalState.open}
          mode={usernameModalState.mode}
          userUid={authUser.uid}
          userDisplayName={authUser.displayName}
          existingProfile={leaderboardProfile}
          streakDays={streakCount}
          onSaved={(savedProfile) => {
            setLeaderboardProfile(savedProfile);
            setLeaderboardProfileLoadedUid(authUser.uid);
            setLeaderboardRefreshToken((t) => t + 1);
            setUsernameModalState((prev) => ({ ...prev, open: false }));
          }}
          onClose={() =>
            setUsernameModalState((prev) => ({ ...prev, open: false }))
          }
          onMaybeLater={() => {
            markUsernameModalDismissedForSession(authUser.uid);
            setUsernameModalState((prev) => ({ ...prev, open: false }));
          }}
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
              key={activeSession.sessionId || activeSession.scopeKey || activeSession.title}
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

      {/* Freemium Pro Upgrade Modal */}
      <ProUpgradeModal
        open={upgradeModalState.open}
        featureName={upgradeModalState.featureName}
        authUser={authUser}
        authBusy={authBusy}
        onSignIn={() => void handleSignIn()}
        onOpenPricing={() => navigateToTab('pricing')}
        onClose={() => setUpgradeModalState((prev) => ({ ...prev, open: false }))}
      />
    </div>
    </ProAccessProvider>
  );
}
