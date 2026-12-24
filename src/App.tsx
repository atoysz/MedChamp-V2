/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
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
  SEED_CARDS,
  SEED_COHORT_PACKS,
  SEED_LECTURES,
  SEED_STREAK,
} from './data/seedData';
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
} from './types/medchamp';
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

const STORAGE_KEY = 'medchamp_v2_state_v2';

interface PersistedState {
  settings: AppSettings;
  cards: StudyCard[];
  attempts: CardAttempt[];
  streak: DayStreakEntry[];
  clonedPackIds: string[];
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
        cards: parsed.cards && parsed.cards.length > 0 ? parsed.cards : SEED_CARDS,
        attempts: parsed.attempts ?? SEED_ATTEMPTS,
        streak: parsed.streak ?? SEED_STREAK,
        clonedPackIds: parsed.clonedPackIds ?? [],
        flaggedCardIds: parsed.flaggedCardIds ?? [],
        savedMnemonics: parsed.savedMnemonics ?? {},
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
    cards: SEED_CARDS,
    attempts: SEED_ATTEMPTS,
    streak: SEED_STREAK,
    clonedPackIds: [],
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
  const [cards, setCards] = useState<StudyCard[]>(initial.cards);
  const [attempts, setAttempts] = useState<CardAttempt[]>(initial.attempts);
  const [streak, setStreak] = useState<DayStreakEntry[]>(initial.streak);
  const [clonedPackIds, setClonedPackIds] = useState<string[]>(initial.clonedPackIds);
  const [flaggedCardIds, setFlaggedCardIds] = useState<string[]>(initial.flaggedCardIds);
  const [savedMnemonics, setSavedMnemonics] = useState<Record<string, string>>(
    initial.savedMnemonics
  );

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [createInitialStudio, setCreateInitialStudio] = useState<'pdf' | 'pyq' | 'manual' | null>(null);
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
        cards,
        attempts,
        streak,
        clonedPackIds,
        flaggedCardIds,
        savedMnemonics,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings, cards, attempts, streak, clonedPackIds, flaggedCardIds, savedMnemonics]);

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
    () => computeWeakLectures(SEED_LECTURES, cards, attempts, homeScopeModule, 2),
    [cards, attempts, homeScopeModule]
  );

  const daysUntilExam = useMemo(
    () => computeDaysUntilExam(settings.examDate),
    [settings.examDate]
  );

  const todayEntry = streak[streak.length - 1];
  const streakCount = streak.filter((d) => d.active).length;

  // Onboarding handler
  const handleCompleteOnboarding = (config: {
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

    if (config.startWarmup) {
      const modCards = cards.filter((c) => c.module === config.module);
      const warmupCards =
        modCards.length >= 3
          ? modCards.slice(0, 3)
          : [...modCards, ...cards.filter((c) => c.module !== config.module)].slice(0, 3);
      setActiveSession({
        title: `${config.module} 3-Card Warm-Up`,
        mode: 'warmup',
        cards: warmupCards,
        mtfNegativeMarking: false,
      });
    }
  };

  // Launch handlers
  const handleStartPrimaryStudy = () => {
    const pool =
      dueCardsInScope.length > 0
        ? dueCardsInScope
        : cards.filter((c) => homeScopeModule === 'ALL' || c.module === homeScopeModule);
    const chosen = pool.length > 0 ? pool : cards.slice(0, 5);
    setActiveSession({
      title:
        dueCardsInScope.length > 0
          ? `${settings.scopeAllModules ? 'All Modules' : settings.activeModule} Due Queue`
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

  const handleLaunchFormatDrill = (format: StudyFormat) => {
    let matched = filterStudyCards(cards, practiceFilters, format);
    if (matched.length === 0) {
      matched = cards.filter((c) => c.format === format);
    }
    setActiveSession({
      title: `${format} Quick Drill`,
      mode: 'drill',
      cards: matched,
      mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
    });
  };

  const handleLaunchOspeSim = (config: OspeSimConfig) => {
    const ospePool = cards.filter(
      (c) =>
        c.format === 'OSPE' && (config.module === 'ALL' || c.module === config.module)
    );
    const fallbackPool = ospePool.length > 0 ? ospePool : cards.filter((c) => c.format === 'OSPE');
    const circuitCards: StudyCard[] = [];
    for (let i = 0; i < Math.min(config.stationCount, Math.max(fallbackPool.length, 2)); i++) {
      circuitCards.push(fallbackPool[i % fallbackPool.length]);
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

  const handleLaunchMockPaper = (config: MockPaperConfig) => {
    let pool = cards.filter((c) => {
      if (config.module !== 'ALL' && c.module !== config.module) return false;
      if (config.format !== 'MIXED' && c.format !== config.format) return false;
      return true;
    });
    if (pool.length === 0) {
      pool = cards.slice(0, Math.min(config.questionCount, cards.length));
    } else {
      pool = pool.slice(0, config.questionCount);
    }
    setActiveSession({
      title: `Mock Paper (${config.format})`,
      mode: 'mock-paper',
      cards: pool,
      mtfNegativeMarking: config.negativeMarking,
      totalMinutes: config.totalMinutes,
      passMarkPercent: config.passMarkPercent,
    });
  };

  const handleInstantDrillFromAnalytics = (module: ModuleId, discipline: DisciplineId) => {
    const matched = cards.filter(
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

    // Update due / weak flags based on confidence
    setCards((prev) =>
      prev.map((c) =>
        c.id === payload.card.id
          ? {
              ...c,
              due: payload.confidence === 'Blanked',
              weak: payload.confidence !== 'Solid',
            }
          : c
      )
    );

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

  const handleClonePack = (pack: CohortPack) => {
    if (clonedPackIds.includes(pack.id)) return;
    setClonedPackIds((prev) => [...prev, pack.id]);
    setCards((prev) => {
      const existingIds = new Set(prev.map((c) => c.id));
      const additions = pack.sampleCards.filter((sc) => !existingIds.has(sc.id));
      return [...additions, ...prev];
    });
  };

  const handleAddCards = (newCards: StudyCard[]) => {
    setCards((prev) => [...newCards, ...prev]);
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
              lectures={SEED_LECTURES}
              filters={practiceFilters}
              onChangeFilters={setPracticeFilters}
              onLaunchFormatDrill={handleLaunchFormatDrill}
              onLaunchOspeSim={handleLaunchOspeSim}
              onLaunchMockPaper={handleLaunchMockPaper}
            />
          )}

          {activeTab === 'library' && (
            <LibraryTab
              activeModule={settings.activeModule}
              lectures={SEED_LECTURES}
              cards={cards}
              cohortPacks={SEED_COHORT_PACKS}
              clonedPackIds={clonedPackIds}
              onDrillCards={(title, deck) =>
                setActiveSession({
                  title,
                  mode: 'drill',
                  cards: deck,
                  mtfNegativeMarking: practiceFilters.mtfNegativeMarking,
                })
              }
              onClonePack={handleClonePack}
            />
          )}

          {activeTab === 'create' && (
            <CreateTab
              activeModule={settings.activeModule}
              lectures={SEED_LECTURES}
              initialStudio={createInitialStudio}
              onAddCards={(newCards) => handleAddCards(newCards)}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab
              cards={cards}
              attempts={attempts}
              streakHistory={streak}
              onInstantDrill={handleInstantDrillFromAnalytics}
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
          onComplete={handleCompleteOnboarding}
          onDismiss={
            settings.hasCompletedOnboarding
              ? () => setShowOnboarding(false)
              : undefined
          }
        />
      )}

      {/* Interactive Study Runner Overlay */}
      {activeSession && (
        <StudyRunner
          session={activeSession}
          savedMnemonics={savedMnemonics}
          flaggedCardIds={flaggedCardIds}
          onRecordAttempt={handleRecordAttempt}
          onToggleFlag={handleToggleFlag}
          onSaveMnemonic={handleSaveMnemonic}
          onClose={() => setActiveSession(null)}
        />
      )}
    </div>
  );
}
