/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  Home,
  Moon,
  PlusCircle,
  RotateCcw,
  Sun,
} from 'lucide-react';
import {
  SEED_ATTEMPTS,
  SEED_COHORT_PACKS,
  SEED_LECTURES,
  SEED_STREAK,
  buildLecturesForCards,
} from './data/seedData';
import {
  SEED_MODULE_COUNTS,
  loadAllSeeds,
  loadModuleSeeds,
} from './data/seeds';
import { MODULE_MAP, makeLectureId } from './data/taxonomy';
import type {
  ActiveSession,
  AppSettings,
  CardAttempt,
  CohortPack,
  ConfidenceLevel,
  DayStreakEntry,
  DisciplineId,
  ErrorTag,
  FilterConfig,
  Lecture,
  MockPaperConfig,
  ModuleId,
  OspeSimConfig,
  StudyCard,
  StudyFormat,
  TabId,
  VerificationStatus,
} from './types/medchamp';
import { resolvePackFromSearch } from './utils/cohortPacks';
import {
  computeDaysUntilExam,
  computeWeakLectures,
  filterStudyCards,
} from './utils/studyLogic';
import OnboardingModal from './components/OnboardingModal';
import HomeTab from './components/HomeTab';
import PracticeTab from './components/PracticeTab';
import LibraryTab from './components/LibraryTab';
import CreateTab from './components/CreateTab';
import AnalyticsTab from './components/AnalyticsTab';
import StudyRunner from './components/StudyRunner';
import ExamSimulatorRunner from './components/ExamSimulatorRunner';

const STORAGE_KEY = 'medchamp_v2_state_v3';
const LEGACY_STORAGE_KEY = 'medchamp_v2_state_v2';

interface PersistedState {
  settings: AppSettings;
  customCards: StudyCard[];
  editedCards: Record<string, StudyCard>;
  deletedCardIds: string[];
  cardStatusOverrides: Record<string, { due: boolean; weak: boolean }>;
  attempts: CardAttempt[];
  streak: DayStreakEntry[];
  clonedPackIds: string[];
  customCohortPacks: CohortPack[];
  flaggedCardIds: string[];
  savedMnemonics: Record<string, string>;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  hasCompletedOnboarding: false,
  activeModule: 'CNS',
  scopeAllModules: false,
  examName: 'CNS End-of-Block',
  examDate: '2027-01-11',
};

function loadInitialState(): PersistedState {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        settings: {
          ...DEFAULT_SETTINGS,
          ...(parsed.settings ?? {}),
          hasCompletedOnboarding: autostart
            ? true
            : Boolean(parsed.settings?.hasCompletedOnboarding),
        },
        customCards: parsed.customCards ?? [],
        editedCards: parsed.editedCards ?? {},
        deletedCardIds: parsed.deletedCardIds ?? [],
        cardStatusOverrides: parsed.cardStatusOverrides ?? {},
        attempts: parsed.attempts ?? SEED_ATTEMPTS,
        streak: parsed.streak ?? SEED_STREAK,
        clonedPackIds: parsed.clonedPackIds ?? [],
        customCohortPacks: parsed.customCohortPacks ?? [],
        flaggedCardIds: parsed.flaggedCardIds ?? [],
        savedMnemonics: parsed.savedMnemonics ?? {},
      };
    }

    // Migrate user preferences/notes from v2 if present
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        settings?: AppSettings;
        streak?: DayStreakEntry[];
        flaggedCardIds?: string[];
        savedMnemonics?: Record<string, string>;
      };
      return {
        settings: {
          ...DEFAULT_SETTINGS,
          ...(legacy.settings ?? {}),
          hasCompletedOnboarding: autostart
            ? true
            : Boolean(legacy.settings?.hasCompletedOnboarding),
        },
        customCards: [],
        editedCards: {},
        deletedCardIds: [],
        cardStatusOverrides: {},
        attempts: SEED_ATTEMPTS,
        streak: legacy.streak ?? SEED_STREAK,
        clonedPackIds: [],
        customCohortPacks: [],
        flaggedCardIds: legacy.flaggedCardIds ?? [],
        savedMnemonics: legacy.savedMnemonics ?? {},
      };
    }
  } catch {
    // Ignore storage read errors in restricted frames
  }

  return {
    settings: {
      ...DEFAULT_SETTINGS,
      hasCompletedOnboarding: autostart,
    },
    customCards: [],
    editedCards: {},
    deletedCardIds: [],
    cardStatusOverrides: {},
    attempts: SEED_ATTEMPTS,
    streak: SEED_STREAK,
    clonedPackIds: [],
    customCohortPacks: [],
    flaggedCardIds: [],
    savedMnemonics: {},
  };
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'practice', label: 'Practice', icon: Compass },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'create', label: 'Create', icon: PlusCircle },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [settings, setSettings] = useState<AppSettings>(initial.settings);
  const [loadedSeedModules, setLoadedSeedModules] = useState<
    Partial<Record<ModuleId, StudyCard[]>>
  >({});
  const [customCards, setCustomCards] = useState<StudyCard[]>(initial.customCards);
  const [editedCards, setEditedCards] = useState<Record<string, StudyCard>>(
    initial.editedCards
  );
  const [deletedCardIds, setDeletedCardIds] = useState<string[]>(
    initial.deletedCardIds
  );
  const [cardStatusOverrides, setCardStatusOverrides] = useState<
    Record<string, { due: boolean; weak: boolean }>
  >(initial.cardStatusOverrides);
  const [attempts, setAttempts] = useState<CardAttempt[]>(initial.attempts);
  const [streak, setStreak] = useState<DayStreakEntry[]>(initial.streak);
  const [clonedPackIds, setClonedPackIds] = useState<string[]>(initial.clonedPackIds);
  const [customCohortPacks, setCustomCohortPacks] = useState<CohortPack[]>(
    initial.customCohortPacks
  );
  const [incomingSharedPack, setIncomingSharedPack] = useState<CohortPack | null>(
    () => {
      if (typeof window === 'undefined') return null;
      return resolvePackFromSearch(window.location.search, [
        ...SEED_COHORT_PACKS,
        ...initial.customCohortPacks,
      ]);
    }
  );
  const [flaggedCardIds, setFlaggedCardIds] = useState<string[]>(initial.flaggedCardIds);
  const [savedMnemonics, setSavedMnemonics] = useState<Record<string, string>>(
    initial.savedMnemonics
  );

  const [activeTab, setActiveTab] = useState<TabId>(() =>
    incomingSharedPack ? 'library' : 'home'
  );
  const [createInitialStudio, setCreateInitialStudio] = useState<
    'pdf' | 'pyq' | 'manual' | null
  >(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(
    !initial.settings.hasCompletedOnboarding
  );
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  const [practiceFilters, setPracticeFilters] = useState<FilterConfig>({
    semester: 'ALL',
    module: initial.settings.activeModule,
    discipline: 'ALL',
    lectureId: 'ALL',
    highYieldOnly: false,
    dueOnly: false,
    weakOnly: false,
    mtfNegativeMarking: false,
  });

  const ensureModuleLoaded = useCallback(async (mod: ModuleId): Promise<StudyCard[]> => {
    const loaded = await loadModuleSeeds(mod);
    setLoadedSeedModules((prev) => (prev[mod] ? prev : { ...prev, [mod]: loaded }));
    return loaded;
  }, []);

  const ensureAllModulesLoaded = useCallback(async (): Promise<StudyCard[]> => {
    const all = await loadAllSeeds();
    const grouped: Partial<Record<ModuleId, StudyCard[]>> = {};
    for (const card of all) {
      grouped[card.module] = grouped[card.module] ?? [];
      grouped[card.module]!.push(card);
    }
    setLoadedSeedModules((prev) => ({ ...prev, ...grouped }));
    return all;
  }, []);

  // Lazy-load only the active module on mount (or all if scopeAllModules is active)
  useEffect(() => {
    if (settings.scopeAllModules) {
      void ensureAllModulesLoaded();
    } else {
      void ensureModuleLoaded(settings.activeModule);
    }
  }, [settings.activeModule, settings.scopeAllModules, ensureModuleLoaded, ensureAllModulesLoaded]);

  // Merge loaded seed chunks + custom cards + inline edits + due/weak status overrides
  const cards = useMemo<StudyCard[]>(() => {
    const deletedSet = new Set(deletedCardIds);
    const seedList = Object.values(loadedSeedModules).flat().filter(Boolean) as StudyCard[];
    const merged = [...customCards, ...seedList].filter((c) => !deletedSet.has(c.id));
    return merged.map((c) => {
      const base = editedCards[c.id] ?? c;
      const status = cardStatusOverrides[base.id];
      return status ? { ...base, due: status.due, weak: status.weak } : base;
    });
  }, [loadedSeedModules, customCards, editedCards, deletedCardIds, cardStatusOverrides]);

  const lectures = useMemo(
    () => buildLecturesForCards(cards, SEED_LECTURES),
    [cards]
  );

  // Sync dark OLED class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Persist to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        settings,
        customCards,
        editedCards,
        deletedCardIds,
        cardStatusOverrides,
        attempts,
        streak,
        clonedPackIds,
        customCohortPacks,
        flaggedCardIds,
        savedMnemonics,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    settings,
    customCards,
    editedCards,
    deletedCardIds,
    cardStatusOverrides,
    attempts,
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

  const weakLectures = useMemo(
    () => computeWeakLectures(lectures, cards, attempts, homeScopeModule, 2),
    [lectures, cards, attempts, homeScopeModule]
  );

  const daysUntilExam = useMemo(
    () => computeDaysUntilExam(settings.examDate),
    [settings.examDate]
  );

  const todayEntry = streak[streak.length - 1];
  const streakCount = streak.filter((d) => d.active).length;

  const applyOverrides = useCallback(
    (list: StudyCard[]) => {
      const deletedSet = new Set(deletedCardIds);
      return list
        .filter((c) => !deletedSet.has(c.id))
        .map((c) => {
          const base = editedCards[c.id] ?? c;
          const status = cardStatusOverrides[base.id];
          return status ? { ...base, due: status.due, weak: status.weak } : base;
        });
    },
    [editedCards, deletedCardIds, cardStatusOverrides]
  );

  // Onboarding handler
  const handleCompleteOnboarding = async (config: {
    module: ModuleId;
    examName: string;
    examDate: string;
    startWarmup: boolean;
  }) => {
    setSettings((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      activeModule: config.module,
      scopeAllModules: false,
      examName: config.examName,
      examDate: config.examDate,
    }));
    setPracticeFilters((prev) => ({ ...prev, module: config.module, lectureId: 'ALL' }));
    setShowOnboarding(false);

    const modSeeds = await ensureModuleLoaded(config.module);
    if (config.startWarmup) {
      const modCards = applyOverrides([
        ...customCards.filter((c) => c.module === config.module),
        ...modSeeds,
      ]);
      const warmupCards =
        modCards.length >= 3
          ? modCards.slice(0, 3)
          : modCards.length > 0
            ? modCards
            : cards.slice(0, 3);
      if (warmupCards.length > 0) {
        setActiveSession({
          title: `${config.module} 3-Card Warm-Up`,
          mode: 'warmup',
          cards: warmupCards,
          mtfNegativeMarking: false,
        });
      }
    }
  };

  // Launch handlers
  const handleStartPrimaryStudy = async () => {
    if (settings.scopeAllModules) {
      const all = applyOverrides([...customCards, ...(await ensureAllModulesLoaded())]);
      const pool = all.filter((c) => c.due);
      const chosen = pool.length > 0 ? pool : all.slice(0, 5);
      if (chosen.length === 0) return;
      setActiveSession({
        title: pool.length > 0 ? 'All Modules Due Queue' : '5-Min Quick Sprint',
        mode: 'drill',
        cards: chosen,
        mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
      });
      return;
    }

    const modSeeds = await ensureModuleLoaded(settings.activeModule);
    const modPool = applyOverrides([
      ...customCards.filter((c) => c.module === settings.activeModule),
      ...modSeeds,
    ]);
    const duePool = modPool.filter((c) => c.due);
    const chosen = duePool.length > 0 ? duePool : modPool.slice(0, 5);
    if (chosen.length === 0) return;
    setActiveSession({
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
    setActiveSession({
      title: `Weak Lecture Drill · ${lecture.code}`,
      mode: 'drill',
      cards: lecCards,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchFormatDrill = async (format: StudyFormat) => {
    const pool =
      practiceFilters.module === 'ALL'
        ? applyOverrides([...customCards, ...(await ensureAllModulesLoaded())])
        : applyOverrides([
            ...customCards.filter((c) => c.module === practiceFilters.module),
            ...(await ensureModuleLoaded(practiceFilters.module)),
          ]);

    let matched = filterStudyCards(pool, practiceFilters, format);
    if (matched.length === 0) {
      const all = applyOverrides([...customCards, ...(await ensureAllModulesLoaded())]);
      matched = all.filter((c) => c.format === format);
    }
    if (matched.length === 0) return;
    setActiveSession({
      title: `${format} Quick Drill`,
      mode: 'drill',
      cards: matched,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchOspeSim = async (config: OspeSimConfig) => {
    const pool =
      config.module === 'ALL'
        ? applyOverrides([...customCards, ...(await ensureAllModulesLoaded())])
        : applyOverrides([
            ...customCards.filter((c) => c.module === config.module),
            ...(await ensureModuleLoaded(config.module)),
          ]);

    const ospePool = pool.filter((c) => c.format === 'OSPE');
    const fallbackPool =
      ospePool.length > 0
        ? ospePool
        : applyOverrides([...customCards, ...(await ensureAllModulesLoaded())]).filter(
            (c) => c.format === 'OSPE'
          );
    if (fallbackPool.length === 0) return;

    const circuitCards: StudyCard[] = [];
    for (let i = 0; i < Math.min(config.stationCount, fallbackPool.length); i++) {
      circuitCards.push(fallbackPool[i]);
    }
    setActiveSession({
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
        ? applyOverrides([...customCards, ...(await ensureAllModulesLoaded())])
        : applyOverrides([
            ...customCards.filter((c) => c.module === config.module),
            ...(await ensureModuleLoaded(config.module)),
          ]);

    let pool = base.filter((c) => {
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
    setActiveSession({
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
    const pool = applyOverrides([
      ...customCards.filter((c) => c.module === module),
      ...modSeeds,
    ]);
    const matched = pool.filter(
      (c) => c.module === module && c.discipline === discipline
    );
    if (matched.length === 0) return;
    setActiveSession({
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
      timestamp: new Date().toISOString(),
    };

    setAttempts((prev) => [...prev, newAttempt]);

    setCardStatusOverrides((prev) => ({
      ...prev,
      [payload.card.id]: {
        due: payload.confidence === 'Blanked',
        weak: payload.confidence !== 'Solid',
      },
    }));

    // Increment today's reviewed count in 7-day streak
    setStreak((prev) =>
      prev.map((d, idx) =>
        idx === prev.length - 1
          ? { ...d, cardsReviewed: d.cardsReviewed + 1, active: true }
          : d
      )
    );
  };

  const handleToggleFlag = (cardId: string) => {
    setFlaggedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleSaveMnemonic = (cardId: string, note: string) => {
    setSavedMnemonics((prev) => ({ ...prev, [cardId]: note }));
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
    setCustomCards((prev) => [...newCards, ...prev]);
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
  };

  const handleBulkDeleteCards = (cardIds: string[]) => {
    const idSet = new Set(cardIds);
    setCustomCards((prev) => prev.filter((c) => !idSet.has(c.id)));
    setDeletedCardIds((prev) => Array.from(new Set([...prev, ...cardIds])));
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
        className="hidden md:flex md:flex-col md:w-60 lg:w-64 shrink-0 mc-nav-surface border-r sticky top-0 h-screen justify-between p-4"
      >
        <div className="space-y-6">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <img
              src="/assets/aistudio/image_2d86f620.png"
              alt="MedChamp logo"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-cover shadow-xs border border-[#C7DDF6] dark:border-[#32548A] shrink-0"
            />
            <span className="text-lg font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF] whitespace-nowrap">
              MedChamp V2
            </span>
          </div>

          {/* 5 Top-Level Tabs */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== 'create') setCreateInitialStudio(null);
                  }}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#DCEBFF] text-[#1D4ED8] border-[#BED9F7] dark:bg-[#172A46] dark:text-[#82B8FF] dark:border-[#32548A]'
                      : 'border-transparent text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE]/80 dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46]/65'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Rail Controls: Replay Onboarding + Light/Midnight Dark Toggle */}
        <div className="space-y-2 pt-4 border-t border-[#D2E4F8] dark:border-[#26416B]">
          <button
            type="button"
            onClick={() => setShowOnboarding(true)}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Replay Onboarding</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              settings.theme === 'dark'
                ? 'Switch to Light theme'
                : 'Switch to Midnight Dark theme'
            }
            className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#F8C982]" />
              ) : (
                <Moon className="w-4 h-4 text-[#4F86E8]" />
              )}
              <span>{settings.theme === 'dark' ? 'Midnight Dark' : 'Pastel Light'}</span>
            </span>
            <span className="text-[11px] text-[#5C799B] dark:text-[#96B2D6]">Toggle</span>
          </button>
        </div>
      </aside>

      {/* Mobile Clean Top Bar (h-[52px], sticky) */}
      <header className="md:hidden sticky top-0 z-30 h-[52px] mc-nav-surface border-b px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/assets/aistudio/image_2d86f620.png"
            alt="MedChamp logo"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-lg object-cover border border-[#C7DDF6] dark:border-[#32548A] shrink-0"
          />
          <span className="text-base font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF] whitespace-nowrap">
            MedChamp V2
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="min-h-[34px] px-3 py-1 rounded-full mc-pill-sky text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            {settings.scopeAllModules ? 'All Blocks' : settings.activeModule}
          </button>

          <button
            type="button"
            onClick={() => setShowOnboarding(true)}
            aria-label="Replay Onboarding"
            className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-[#3C587A] dark:text-[#C2D6F2] hover:bg-[#EAF3FE] dark:hover:bg-[#172A46] cursor-pointer"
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
            className="min-h-[36px] min-w-[36px] rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] flex items-center justify-center text-[#4F86E8] dark:text-[#F8C982] cursor-pointer"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Canvas + Footer */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 md:pb-10">
          {activeTab === 'home' && (
            <HomeTab
              activeModule={settings.activeModule}
              scopeAllModules={settings.scopeAllModules}
              examName={settings.examName}
              daysUntilExam={daysUntilExam}
              dueCount={dueCardsInScope.length}
              streakDays={streakCount}
              cardsReviewedToday={todayEntry?.cardsReviewed ?? 0}
              weakLectures={weakLectures}
              onStartPrimaryStudy={handleStartPrimaryStudy}
              onGoToUploadPdf={() => {
                setCreateInitialStudio('pdf');
                setActiveTab('create');
              }}
              onToggleScopeAll={(all) =>
                setSettings((prev) => ({ ...prev, scopeAllModules: all }))
              }
              onChangeActiveModule={handleChangeActiveModule}
              onDrillWeakLecture={handleDrillWeakLecture}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeTab
              cards={cards}
              lectures={lectures}
              filters={practiceFilters}
              onChangeFilters={setPracticeFilters}
              onRequestModuleLoad={(mod) => void ensureModuleLoaded(mod)}
              onRequestAllModulesLoad={() => void ensureAllModulesLoaded()}
              onLaunchFormatDrill={(fmt) => void handleLaunchFormatDrill(fmt)}
              onLaunchOspeSim={(cfg) => void handleLaunchOspeSim(cfg)}
              onLaunchMockPaper={(cfg) => void handleLaunchMockPaper(cfg)}
            />
          )}

          {activeTab === 'library' && (
            <LibraryTab
              activeModule={settings.activeModule}
              lectures={lectures}
              cards={cards}
              seedModuleCounts={SEED_MODULE_COUNTS}
              flaggedCardIds={flaggedCardIds}
              cohortPacks={[...customCohortPacks, ...SEED_COHORT_PACKS]}
              clonedPackIds={clonedPackIds}
              deletedSeedCount={deletedCardIds.length}
              incomingSharedPack={incomingSharedPack}
              onDismissIncomingPack={handleDismissIncomingPack}
              onPreviewSharedPack={(pack) => setIncomingSharedPack(pack)}
              onPublishCohortPack={handlePublishCohortPack}
              onRequestModuleLoad={(mod) => void ensureModuleLoaded(mod)}
              onRequestAllModulesLoad={() => void ensureAllModulesLoaded()}
              onDrillCards={(title, deck) =>
                setActiveSession({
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
              onAddCards={(newCards) => handleAddCards(newCards)}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab
              cards={cards}
              attempts={attempts}
              streakHistory={streak}
              onRequestAllModulesLoad={() => void ensureAllModulesLoaded()}
              onInstantDrill={(mod, disc) =>
                void handleInstantDrillFromAnalytics(mod, disc)
              }
            />
          )}
        </main>

        {/* Subtle Educational Disclaimer Footer */}
        <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pb-24 md:pb-8 pt-2">
          <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] border-t border-[#D2E4F8] dark:border-[#26416B] pt-4 text-center sm:text-left">
            MedChamp is an educational exam-revision tool for medical students—not for clinical diagnosis or medical advice.
          </p>
        </footer>
      </div>

      {/* Mobile Fixed 5-Tab Bottom Navigation Bar (h-16) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-16 mc-nav-surface border-t grid grid-cols-5 items-center px-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => {
                setActiveTab(item.id);
                if (item.id !== 'create') setCreateInitialStudio(null);
              }}
              className={`h-full flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active
                  ? 'text-[#1D4ED8] dark:text-[#82B8FF]'
                  : 'text-[#4C688C] dark:text-[#96B2D6]'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.3]' : ''}`} />
              <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* First-Launch / Replay 30-Second Guided Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal
          initialModule={settings.activeModule}
          initialExamName={settings.examName}
          initialExamDate={settings.examDate}
          onComplete={(cfg) => void handleCompleteOnboarding(cfg)}
          onDismiss={
            settings.hasCompletedOnboarding
              ? () => setShowOnboarding(false)
              : undefined
          }
        />
      )}

      {/* Interactive Study Runner or Timed Exam Simulator Overlay */}
      {activeSession &&
        (activeSession.mode === 'ospe-sim' ||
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
        ))}
    </div>
  );
}
