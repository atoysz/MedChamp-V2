import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  BookOpenCheck,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Columns2,
  FileText,
  Flag,
  Flame,
  Layers,
  Microscope,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../data/seedData';
import type {
  DisciplineId,
  FilterConfig,
  Lecture,
  MockPaperConfig,
  ModuleId,
  OspeSimConfig,
  ReviewStateRecord,
  SemesterId,
  StudyCard,
  StudyFormat,
  StudyQueueFilter,
} from '../types/medchamp';
import { playStationBell, playWarningChime } from '../utils/examAudio';
import { ANATOLAB_URL } from '../config/constants';
import { useProAccess } from '../contexts/ProAccessContext';
import { isProStudyFormat } from '../services/subscriptionService';
import { ProBadge } from './ProFeatureGate';
import {
  computeNightBeforeHotspots,
  filterStudyCards,
} from '../utils/studyLogic';
import {
  buildPracticeFormatScopeKey,
  buildSmartStudyQueue,
  getResumableSessionBadge,
} from '../utils/studyProgress';

interface PracticeTabProps {
  cards: StudyCard[];
  lectures: Lecture[];
  reviewStates: Record<string, ReviewStateRecord>;
  flaggedCardIds?: string[];
  filters: FilterConfig;
  onChangeFilters: (next: FilterConfig) => void;
  onRequestModuleLoad?: (mod: ModuleId) => void;
  onRequestAllModulesLoad?: () => void;
  onLaunchFormatDrill: (format: StudyFormat, options?: { reset?: boolean }) => void;
  onResetPracticeSessions?: () => void;
  onDrillCards?: (title: string, cards: StudyCard[]) => void;
  onLaunchOspeSim: (config: OspeSimConfig) => void;
  onLaunchMockPaper: (config: MockPaperConfig) => void;
}

const FORMAT_CARDS: {
  id: StudyFormat;
  name: string;
  subtitle: string;
  tone: 'sky' | 'sage' | 'lavender' | 'blush' | 'peach';
  icon: typeof CheckSquare;
}[] = [
  {
    id: 'MTF',
    name: 'MTF',
    subtitle: 'True/False statements with trap-word checks',
    tone: 'sky',
    icon: CheckSquare,
  },
  {
    id: 'SBAQ',
    name: 'SBAQ',
    subtitle: 'Clinical vignettes & single best answer',
    tone: 'sage',
    icon: Stethoscope,
  },
  {
    id: 'SEQ',
    name: 'SEQ / SAQ',
    subtitle: 'Short written answers graded by rubric',
    tone: 'lavender',
    icon: FileText,
  },
  {
    id: 'OSPE',
    name: 'OSPE',
    subtitle: 'Timed pinned diagrams & lab panels',
    tone: 'blush',
    icon: Microscope,
  },
  {
    id: 'CLASH',
    name: 'Clash Decks',
    subtitle: 'Beat look-alike diseases & drugs side by side',
    tone: 'peach',
    icon: Columns2,
  },
  {
    id: 'FLASHCARD',
    name: 'Flashcards',
    subtitle: 'Quick flip & fill-in-the-blank cloze recall',
    tone: 'sky',
    icon: Layers,
  },
];

export default function PracticeTab({
  cards,
  lectures,
  reviewStates,
  flaggedCardIds = [],
  filters,
  onChangeFilters,
  onRequestModuleLoad,
  onRequestAllModulesLoad,
  onLaunchFormatDrill,
  onResetPracticeSessions,
  onDrillCards,
  onLaunchOspeSim,
  onLaunchMockPaper,
}: PracticeTabProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [subTab, setSubTab] = useState<'drill' | 'simulator'>('drill');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [reviewAgainArmed, setReviewAgainArmed] = useState(false);

  // Load all modules on demand only when viewing All Modules or Exam Simulator
  useEffect(() => {
    if (filters.module === 'ALL' || subTab === 'simulator') {
      onRequestAllModulesLoad?.();
    } else {
      onRequestModuleLoad?.(filters.module);
    }
  }, [filters.module, subTab, onRequestAllModulesLoad, onRequestModuleLoad]);

  // Simulator states
  const [simMode, setSimMode] = useState<'ospe' | 'mock'>('ospe');
  const [ospeModuleTouched, setOspeModuleTouched] = useState(false);
  const [ospeConfig, setOspeConfig] = useState<OspeSimConfig>({
    stationCount: 4,
    minutesPerStation: 3,
    semester: 'ALL',
    module: filters.module,
    passMarkPercent: 60,
    audioBell: true,
  });
  const [mockConfig, setMockConfig] = useState<MockPaperConfig>({
    questionCount: 10,
    format: 'MIXED',
    semester: 'ALL',
    module: filters.module,
    totalMinutes: 20,
    passMarkPercent: 60,
    negativeMarking: filters.mtfNegativeMarking,
    audioBell: true,
  });

  const totalBankOspeCount = useMemo(
    () => cards.filter((c) => c.format === 'OSPE').length,
    [cards]
  );

  const availableOspeCount = useMemo(
    () =>
      cards.filter((c) => {
        if (c.format !== 'OSPE') return false;
        if (
          ospeConfig.semester &&
          ospeConfig.semester !== 'ALL' &&
          c.semester !== ospeConfig.semester
        ) {
          return false;
        }
        if (ospeConfig.module !== 'ALL' && c.module !== ospeConfig.module) {
          return false;
        }
        return true;
      }).length,
    [cards, ospeConfig.semester, ospeConfig.module]
  );

  // If the student's active block (e.g. CNS) has 0 OSPE stations, auto-default OSPE Simulator to All Modules
  useEffect(() => {
    if (
      !ospeModuleTouched &&
      ospeConfig.module !== 'ALL' &&
      totalBankOspeCount > 0 &&
      availableOspeCount === 0
    ) {
      setOspeConfig((prev) => ({ ...prev, module: 'ALL', semester: 'ALL' }));
    }
  }, [ospeModuleTouched, ospeConfig.module, totalBankOspeCount, availableOspeCount]);

  const availableMockCount = useMemo(
    () =>
      cards.filter((c) => {
        if (
          mockConfig.semester &&
          mockConfig.semester !== 'ALL' &&
          c.semester !== mockConfig.semester
        ) {
          return false;
        }
        if (mockConfig.module !== 'ALL' && c.module !== mockConfig.module) {
          return false;
        }
        if (mockConfig.format !== 'MIXED' && c.format !== mockConfig.format) {
          return false;
        }
        return true;
      }).length,
    [cards, mockConfig.semester, mockConfig.module, mockConfig.format]
  );

  const ospeModuleChoices = useMemo(
    () =>
      ospeConfig.semester && ospeConfig.semester !== 'ALL'
        ? MODULES.filter((m) => m.semester === ospeConfig.semester)
        : MODULES,
    [ospeConfig.semester]
  );

  const mockModuleChoices = useMemo(
    () =>
      mockConfig.semester && mockConfig.semester !== 'ALL'
        ? MODULES.filter((m) => m.semester === mockConfig.semester)
        : MODULES,
    [mockConfig.semester]
  );

  const nightBeforeHotspots = useMemo(
    () =>
      computeNightBeforeHotspots(
        cards,
        { module: filters.module, semester: filters.semester },
        12
      ),
    [cards, filters.module, filters.semester]
  );

  const allBankHotspots = useMemo(
    () => computeNightBeforeHotspots(cards, {}, 12),
    [cards]
  );

  const activeHotspots =
    nightBeforeHotspots.length > 0 ? nightBeforeHotspots : allBankHotspots;

  const flaggedCards = useMemo(() => {
    const set = new Set(flaggedCardIds);
    return cards.filter((c) => set.has(c.id));
  }, [cards, flaggedCardIds]);

  const handleTestAudio = () => {
    playWarningChime();
    window.setTimeout(() => playStationBell(), 650);
  };

  const matchingLectures = lectures.filter((l) => {
    if (filters.module !== 'ALL' && l.module !== filters.module) return false;
    if (filters.discipline !== 'ALL' && l.discipline !== filters.discipline) return false;
    return true;
  });

  const activeFilterCount = [
    filters.semester !== 'ALL',
    filters.module !== 'ALL',
    filters.discipline !== 'ALL',
    filters.lectureId !== 'ALL',
    filters.highYieldOnly,
    filters.dueOnly,
    filters.weakOnly,
    filters.mtfNegativeMarking,
  ].filter(Boolean).length;

  const queueFilter: StudyQueueFilter = filters.queueFilter ?? 'due';

  const baseFilteredCards = useMemo(
    () => filterStudyCards(cards, { ...filters, dueOnly: false }),
    [cards, filters]
  );

  const queueCounts = useMemo(() => {
    const unanswered = buildSmartStudyQueue(
      baseFilteredCards,
      reviewStates,
      'unanswered'
    ).length;
    const due = buildSmartStudyQueue(
      baseFilteredCards,
      reviewStates,
      'due'
    ).length;
    const all = baseFilteredCards.length;
    return {
      unanswered,
      due,
      all,
      answered: Math.max(0, all - unanswered),
    };
  }, [baseFilteredCards, reviewStates]);

  const formatCounts = useMemo(() => {
    const counts = {} as Record<
      StudyFormat,
      {
        filtered: number;
        queueCount: number;
        total: number;
        resumeBadge: ReturnType<typeof getResumableSessionBadge>;
      }
    >;
    const totals = new Map<StudyFormat, number>();
    for (const c of cards) {
      totals.set(c.format, (totals.get(c.format) ?? 0) + 1);
    }
    for (const fmt of FORMAT_CARDS) {
      const formatBase = filterStudyCards(
        cards,
        { ...filters, dueOnly: false },
        fmt.id
      );
      const queueCards = buildSmartStudyQueue(
        formatBase,
        reviewStates,
        queueFilter
      );
      const scopeKey = buildPracticeFormatScopeKey(fmt.id, filters);
      counts[fmt.id] = {
        filtered: formatBase.length,
        queueCount: queueCards.length,
        total: totals.get(fmt.id) ?? 0,
        resumeBadge: getResumableSessionBadge(scopeKey, formatBase, reviewStates),
      };
    }
    return counts;
  }, [cards, filters, reviewStates, queueFilter]);

  const hasAnyResumableFormat = useMemo(
    () => FORMAT_CARDS.some((fmt) => Boolean(formatCounts[fmt.id].resumeBadge)),
    [formatCounts]
  );

  const handleSubTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setSubTab((prev) => (prev === 'drill' ? 'simulator' : 'drill'));
    }
  };

  const toneClasses = (tone: 'sky' | 'sage' | 'lavender' | 'blush' | 'peach') => {
    if (tone === 'sage') return 'mc-pill-sage';
    if (tone === 'lavender') return 'mc-pill-lavender';
    if (tone === 'blush') return 'mc-pill-blush';
    if (tone === 'peach') return 'mc-pill-peach';
    return 'mc-pill-sky';
  };

  return (
    <div className="space-y-6">
      {/* Rich Theme-Artwork Hero Header + 2 Sub-Tabs */}
      <section className="mc-page-hero p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-[28px] font-bold text-mc-ink dark:text-mc-ink tracking-tight">
              Practice
            </h1>
            <p className="text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
              Choose a study format for quick recall or switch to timed exam simulation.
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-2xl bg-mc-well dark:bg-mc-well border border-mc-line-strong dark:border-mc-line self-start sm:self-auto"
            role="tablist"
            aria-label="Practice mode"
          >
            <button
              id="practice-tab-drill"
              type="button"
              role="tab"
              aria-selected={subTab === 'drill'}
              aria-controls="practice-panel-drill"
              tabIndex={subTab === 'drill' ? 0 : -1}
              onClick={() => setSubTab('drill')}
              onKeyDown={handleSubTabKeyDown}
              className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                subTab === 'drill'
                  ? 'bg-white dark:bg-mc-panel text-mc-link dark:text-mc-link shadow-xs'
                  : 'text-mc-sub dark:text-mc-sub hover:text-mc-ink dark:hover:text-mc-ink'
              }`}
            >
              Quick Drill
            </button>
            <button
              id="practice-tab-simulator"
              type="button"
              role="tab"
              aria-selected={subTab === 'simulator'}
              aria-controls="practice-panel-simulator"
              tabIndex={subTab === 'simulator' ? 0 : -1}
              onClick={() => setSubTab('simulator')}
              onKeyDown={handleSubTabKeyDown}
              className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                subTab === 'simulator'
                  ? 'bg-white dark:bg-mc-panel text-mc-link dark:text-mc-link shadow-xs'
                  : 'text-mc-sub dark:text-mc-sub hover:text-mc-ink dark:hover:text-mc-ink'
              }`}
            >
              Exam Simulator
            </button>
          </div>
        </div>
      </section>

      {subTab === 'drill' ? (
        <div
          id="practice-panel-drill"
          role="tabpanel"
          aria-labelledby="practice-tab-drill"
          className="space-y-5"
        >
          {/* Smart Queue Quick Filter Pill Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-mc-well border border-mc-line-strong w-fit"
              role="radiogroup"
              aria-label="Study queue filter"
            >
              {(
                [
                  { id: 'unanswered' as const, label: 'Unanswered Only', count: queueCounts.unanswered },
                  { id: 'due' as const, label: 'Due for Review', count: queueCounts.due },
                  { id: 'all' as const, label: 'All Questions', count: queueCounts.all },
                ] as const
              ).map((pill) => {
                const active = queueFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setReviewAgainArmed(false);
                      onChangeFilters({
                        ...filters,
                        queueFilter: pill.id,
                        dueOnly: pill.id === 'due',
                      });
                    }}
                    className={`min-h-[36px] px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'mc-btn-primary shadow-xs'
                        : 'text-mc-sub hover:text-mc-ink'
                    }`}
                  >
                    <span>{pill.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums px-1.5 py-0.5 rounded-md ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-white/75 dark:bg-mc-panel text-mc-muted'
                      }`}
                    >
                      {pill.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {(queueCounts.answered > 0 || hasAnyResumableFormat) && (
              <button
                type="button"
                onClick={() => {
                  onResetPracticeSessions?.();
                  setReviewAgainArmed(true);
                  onChangeFilters({
                    ...filters,
                    queueFilter: 'all',
                    dueOnly: false,
                  });
                }}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto ${
                  reviewAgainArmed
                    ? 'mc-pill-peach'
                    : 'bg-mc-panel hover:bg-mc-well text-mc-sub hover:text-mc-ink border-mc-line-strong'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset / Review Again</span>
              </button>
            )}
          </div>

          {reviewAgainArmed && (
            <div
              role="status"
              className="rounded-xl mc-pill-sky border px-3.5 py-2 text-xs font-medium flex items-center justify-between gap-2"
            >
              <span>Ready to review all questions from Q1 — pick any format below.</span>
              <button
                type="button"
                onClick={() => setReviewAgainArmed(false)}
                className="text-[11px] font-bold hover:underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Collapsible Customize Filter Trigger */}
          <div className="rounded-2xl mc-card overflow-hidden">
            <button
              type="button"
              aria-expanded={filterDrawerOpen}
              onClick={() => setFilterDrawerOpen((v) => !v)}
              className="w-full min-h-[52px] px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-mc-panel dark:hover:bg-mc-panel/70 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-mc-accent dark:text-mc-link" />
                <span className="text-sm font-semibold text-mc-ink dark:text-mc-ink">
                  Customize Filter
                </span>
                <span className="text-xs text-mc-muted dark:text-mc-muted">
                  · {filters.module === 'ALL' ? 'All Modules' : filters.module}
                  {filters.discipline !== 'ALL' ? ` / ${filters.discipline}` : ''}
                  {filters.mtfNegativeMarking ? ' / MTF -0.5 ON' : ''}
                  {activeFilterCount > 0 ? ` (${activeFilterCount} active)` : ''}
                </span>
              </div>
              {filterDrawerOpen ? (
                <ChevronUp className="w-4 h-4 text-mc-muted dark:text-mc-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-mc-muted dark:text-mc-muted" />
              )}
            </button>

            {filterDrawerOpen && (
              <div className="px-5 pb-5 pt-2 border-t border-mc-line dark:border-mc-line space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 items-end">
                  {/* Semester */}
                  <div>
                    <label
                      htmlFor="filter-semester"
                      className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                    >
                      Semester
                    </label>
                    <select
                      id="filter-semester"
                      value={filters.semester}
                      onChange={(e) =>
                        onChangeFilters({
                          ...filters,
                          semester: e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as SemesterId),
                        })
                      }
                      className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    >
                      <option value="ALL">All Semesters (1–4)</option>
                      <option value="1">Semester 1</option>
                      <option value="2">Semester 2</option>
                      <option value="3">Semester 3</option>
                      <option value="4">Semester 4</option>
                    </select>
                  </div>

                  {/* Module */}
                  <div>
                    <label
                      htmlFor="filter-module"
                      className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                    >
                      Module
                    </label>
                    <select
                      id="filter-module"
                      value={filters.module}
                      onChange={(e) => {
                        const mod = e.target.value as ModuleId | 'ALL';
                        if (mod === 'ALL') onRequestAllModulesLoad?.();
                        else onRequestModuleLoad?.(mod);
                        onChangeFilters({
                          ...filters,
                          module: mod,
                          lectureId: 'ALL',
                        });
                      }}
                      className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    >
                      <option value="ALL">All Modules</option>
                      {MODULES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.id} — {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Discipline */}
                  <div>
                    <label
                      htmlFor="filter-discipline"
                      className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                    >
                      Discipline
                    </label>
                    <select
                      id="filter-discipline"
                      value={filters.discipline}
                      onChange={(e) =>
                        onChangeFilters({
                          ...filters,
                          discipline: e.target.value as DisciplineId | 'ALL',
                          lectureId: 'ALL',
                        })
                      }
                      className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    >
                      <option value="ALL">All Disciplines</option>
                      {DISCIPLINES.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.id} — {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Lecture */}
                  <div>
                    <label
                      htmlFor="filter-lecture"
                      className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                    >
                      Lecture
                    </label>
                    <select
                      id="filter-lecture"
                      value={filters.lectureId}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, lectureId: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    >
                      <option value="ALL">All Lectures</option>
                      {matchingLectures.map((lec) => (
                        <option key={lec.id} value={lec.id}>
                          {lec.code}: {lec.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Power Toggles */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {(
                      [
                        { key: 'highYieldOnly', label: 'High-Yield Only' },
                        { key: 'dueOnly', label: 'Due Only' },
                        { key: 'weakOnly', label: 'Weak Only' },
                        { key: 'mtfNegativeMarking', label: 'MTF Negative Marking (+1 / -0.5)' },
                      ] as const
                    ).map((item) => {
                      const active = filters[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="switch"
                          aria-checked={active}
                          onClick={() => {
                            if (item.key === 'dueOnly') {
                              const nextDue = !active;
                              onChangeFilters({
                                ...filters,
                                dueOnly: nextDue,
                                queueFilter: nextDue ? 'due' : 'all',
                              });
                            } else {
                              onChangeFilters({ ...filters, [item.key]: !active });
                            }
                          }}
                          className={`min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'mc-btn-primary border-transparent'
                              : 'bg-mc-panel text-mc-sub border-mc-line-strong hover:text-mc-ink dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong dark:hover:text-mc-ink'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReviewAgainArmed(false);
                      onChangeFilters({
                        semester: 'ALL',
                        module: 'ALL',
                        discipline: 'ALL',
                        lectureId: 'ALL',
                        highYieldOnly: false,
                        dueOnly: true,
                        weakOnly: false,
                        mtfNegativeMarking: false,
                        queueFilter: 'due',
                      });
                    }}
                    className="min-h-[40px] sm:min-h-[36px] text-xs font-semibold text-mc-link dark:text-mc-link hover:underline cursor-pointer px-3 py-1.5 rounded-xl"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 6 Study Format Cards with DocGnosis-Style Artwork Portrait Headers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FORMAT_CARDS.map((fmt, idx) => {
              const Icon = fmt.icon;
              const {
                filtered: filteredCount,
                queueCount,
                total: totalFormatCount,
                resumeBadge,
              } = formatCounts[fmt.id];
              const isLockedPro = !isPro && isProStudyFormat(fmt.id);
              const isDisabled = !isLockedPro && filteredCount === 0 && totalFormatCount === 0;
              const isCaughtUp =
                !isLockedPro && !reviewAgainArmed && queueCount === 0 && filteredCount > 0;
              const portraitVariant =
                idx % 3 === 1
                  ? 'mc-portrait-2'
                  : idx % 3 === 2
                    ? 'mc-portrait-3'
                    : 'mc-portrait-1';
              const metaCountLabel =
                filteredCount === 0
                  ? `${totalFormatCount} in bank`
                  : queueFilter === 'unanswered'
                    ? `${queueCount} unanswered`
                    : queueFilter === 'due'
                      ? `${queueCount} due`
                      : `${filteredCount} matching`;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    if (isLockedPro) {
                      openUpgradeModal(fmt.name);
                      return;
                    }
                    const shouldReset = reviewAgainArmed || isCaughtUp;
                    setReviewAgainArmed(false);
                    onLaunchFormatDrill(fmt.id, { reset: shouldReset });
                  }}
                  className={`group text-left rounded-[19px] mc-card overflow-hidden flex flex-col justify-between min-h-[192px] ${
                    isDisabled
                      ? 'opacity-55 cursor-not-allowed'
                      : 'mc-card-hover cursor-pointer'
                  }`}
                >
                  <div className={`w-full mc-card-portrait ${portraitVariant}`}>
                    <span
                      className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 shadow-2xs ${toneClasses(
                        fmt.tone
                      )}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {isLockedPro && <ProBadge size="xs" />}
                      {!isLockedPro && resumeBadge && !reviewAgainArmed && (
                        <span className="px-2 py-0.5 rounded-full mc-pill-sage text-[11px] font-mono font-bold tabular-nums">
                          Resume Q{resumeBadge.nextQuestionNumber}
                        </span>
                      )}
                      <span className="mc-portrait-meta text-xs font-mono font-semibold text-mc-ink dark:text-mc-ink tabular-nums">
                        {metaCountLabel}
                      </span>
                    </div>
                  </div>

                  <div className="w-full flex-1 p-5 pt-4 flex flex-col justify-between gap-3.5">
                    <div>
                      <h2
                        className={`text-base font-bold text-mc-ink dark:text-mc-ink transition-colors ${
                          isDisabled
                            ? ''
                            : 'group-hover:text-mc-link dark:group-hover:text-mc-link'
                        }`}
                      >
                        {fmt.name}
                      </h2>
                      <p className="text-sm text-mc-sub dark:text-mc-sub mt-1 leading-snug">
                        {fmt.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-mc-line dark:border-mc-line/70">
                      <span className="text-xs font-semibold text-mc-ink dark:text-mc-ink">
                        {isLockedPro
                          ? 'Unlock with Pro'
                          : isCaughtUp
                            ? 'All caught up — Review Again'
                            : reviewAgainArmed
                              ? 'Review Again from Q1'
                              : resumeBadge
                                ? `Resume at Q${resumeBadge.nextQuestionNumber}`
                                : queueCount > 0
                                  ? 'Start Quick Drill'
                                  : totalFormatCount > 0
                                    ? `Drill All Available (${totalFormatCount})`
                                    : 'No cards yet'}
                      </span>
                      <Play
                        className={`w-3.5 h-3.5 text-mc-accent dark:text-mc-link transition-transform ${
                          isDisabled ? '' : 'group-hover:translate-x-0.5'
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Night-Before Hotspots & Flagged Quick Sprints */}
          {onDrillCards && (activeHotspots.length > 0 || flaggedCards.length > 0) && (
            <section
              aria-label="Night-before hotspots"
              className="rounded-3xl mc-card p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink inline-flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#8C521B] dark:text-[#F8C982]" />
                    Night-Before Hotspots (Repeated Past-Year)
                  </h2>
                  <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
                    {nightBeforeHotspots.length > 0 && filters.module !== 'ALL'
                      ? `Highest-yield repeated questions in ${filters.module}.`
                      : 'Highest-yield repeated past-year items across the MBBS bank.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {flaggedCards.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onDrillCards(
                          `Flagged Cards (${flaggedCards.length})`,
                          flaggedCards
                        )
                      }
                      className="min-h-[42px] sm:min-h-[38px] px-3.5 py-2 rounded-xl mc-pill-blush hover:brightness-95 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Flag className="w-3.5 h-3.5 fill-current" />
                      Flagged ({flaggedCards.length})
                    </button>
                  )}

                  {activeHotspots.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onDrillCards(
                          `High-Yield Sprint (${activeHotspots.length})`,
                          activeHotspots
                        )
                      }
                      className="min-h-[42px] sm:min-h-[38px] px-4 py-2 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Start High-Yield Sprint ({activeHotspots.length})
                    </button>
                  )}
                </div>
              </div>

              {activeHotspots.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeHotspots.slice(0, 6).map((card) => {
                    const lockedCard = !isPro && (isProStudyFormat(card.format) || Boolean(card.isShared));
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => {
                          if (lockedCard) {
                            openUpgradeModal(card.isShared ? 'Curated UiTM Module Packs' : `${card.format} Study Mode`);
                            return;
                          }
                          onDrillCards(`Hotspot · ${card.title}`, [card]);
                        }}
                        className="text-left rounded-2xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-mc-raised border border-mc-line dark:border-mc-line p-3 flex items-start justify-between gap-2.5 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-mono flex-wrap">
                            <span className="font-semibold text-mc-link dark:text-mc-link">
                              {card.format}
                            </span>
                            <span className="text-mc-muted dark:text-mc-muted">
                              · {card.module} · {card.discipline}
                            </span>
                            {lockedCard && <ProBadge size="xs" />}
                          </div>
                          <p className="text-xs font-semibold text-mc-ink dark:text-mc-ink line-clamp-2 leading-snug">
                            {card.title}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full mc-pill-peach text-[11px] font-mono font-bold shrink-0 tabular-nums">
                          ×{card.highYieldCount ?? 2}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      ) : (
        /* Sub-Tab B: Exam Simulator */
        <div
          id="practice-panel-simulator"
          role="tabpanel"
          aria-labelledby="practice-tab-simulator"
          className="rounded-3xl mc-card p-6 sm:p-7 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-mc-line dark:border-mc-line">
            <div>
              <h2 className="text-lg font-bold text-mc-ink dark:text-mc-ink">
                Timed Exam Simulator
              </h2>
              <p className="text-sm text-mc-sub dark:text-mc-sub mt-0.5">
                Rehearse real exam pacing under timed station bells or full written paper constraints.
              </p>
            </div>

            <div
              className="inline-flex p-1 rounded-xl bg-mc-well dark:bg-mc-well border border-mc-line-strong dark:border-mc-line self-start"
              role="group"
              aria-label="Simulator mode"
            >
              <button
                type="button"
                aria-pressed={simMode === 'ospe'}
                onClick={() => setSimMode('ospe')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  simMode === 'ospe'
                    ? 'mc-btn-primary shadow-xs'
                    : 'text-mc-sub dark:text-mc-sub'
                }`}
              >
                <span>OSPE Bell Circuit</span>
                {!isPro && <ProBadge size="xs" />}
              </button>
              <button
                type="button"
                aria-pressed={simMode === 'mock'}
                onClick={() => setSimMode('mock')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  simMode === 'mock'
                    ? 'mc-btn-primary shadow-xs'
                    : 'text-mc-sub dark:text-mc-sub'
                }`}
              >
                Mock Paper
              </button>
            </div>
          </div>

          {simMode === 'ospe' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
                <div>
                  <label
                    htmlFor="sim-ospe-stations"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Station Count
                  </label>
                  <select
                    id="sim-ospe-stations"
                    value={ospeConfig.stationCount}
                    onChange={(e) =>
                      setOspeConfig({ ...ospeConfig, stationCount: Number(e.target.value) })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  >
                    {[2, 4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} stations
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-ospe-mins"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Minutes per Station
                  </label>
                  <select
                    id="sim-ospe-mins"
                    value={ospeConfig.minutesPerStation}
                    onChange={(e) =>
                      setOspeConfig({ ...ospeConfig, minutesPerStation: Number(e.target.value) })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  >
                    {[1, 2, 3, 5, 7].map((m) => (
                      <option key={m} value={m}>
                        {m} min / station
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-ospe-semester"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Semester
                  </label>
                  <select
                    id="sim-ospe-semester"
                    value={ospeConfig.semester ?? 'ALL'}
                    onChange={(e) => {
                      setOspeModuleTouched(true);
                      const nextSem =
                        e.target.value === 'ALL'
                          ? 'ALL'
                          : (Number(e.target.value) as SemesterId);
                      const modStillValid =
                        ospeConfig.module === 'ALL' ||
                        nextSem === 'ALL' ||
                        MODULES.some(
                          (m) => m.id === ospeConfig.module && m.semester === nextSem
                        );
                      setOspeConfig({
                        ...ospeConfig,
                        semester: nextSem,
                        module: modStillValid ? ospeConfig.module : 'ALL',
                      });
                    }}
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    <option value="ALL">All Semesters</option>
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                    <option value="3">Semester 3</option>
                    <option value="4">Semester 4</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-ospe-module"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Module Scope
                  </label>
                  <select
                    id="sim-ospe-module"
                    value={ospeConfig.module}
                    onChange={(e) => {
                      setOspeModuleTouched(true);
                      setOspeConfig({
                        ...ospeConfig,
                        module: e.target.value as ModuleId | 'ALL',
                      });
                    }}
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    <option value="ALL">All Modules</option>
                    {ospeModuleChoices.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.id} — {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-ospe-pass"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Pass Mark (%)
                  </label>
                  <input
                    id="sim-ospe-pass"
                    type="number"
                    min={40}
                    max={90}
                    step={5}
                    value={ospeConfig.passMarkPercent}
                    onChange={(e) =>
                      setOspeConfig({ ...ospeConfig, passMarkPercent: Number(e.target.value) || 60 })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  />
                </div>
              </div>

              {availableOspeCount === 0 && totalBankOspeCount > 0 && (
                <div className="rounded-2xl mc-pill-peach px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span>
                    No OSPE stations in the selected scope yet ({totalBankOspeCount} available across All Modules; starting will automatically pull from the full OSPE bank).
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOspeModuleTouched(true);
                      setOspeConfig((prev) => ({
                        ...prev,
                        semester: 'ALL',
                        module: 'ALL',
                      }));
                    }}
                    className="min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-semibold text-mc-link dark:text-mc-link cursor-pointer shrink-0"
                  >
                    Use All Modules ({totalBankOspeCount})
                  </button>
                </div>
              )}

              {totalBankOspeCount === 0 && (
                <div className="rounded-2xl mc-pill-peach px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span>
                    No OSPE stations are loaded yet. Add some in Create → Slide to OSPE, or practise spotting structures in 3D with AnatoLab&apos;s timed OSPE Spotter.
                  </span>
                  {isPro ? (
                    <a
                      href={ANATOLAB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-semibold text-mc-link dark:text-mc-link inline-flex items-center shrink-0"
                    >
                      Open AnatoLab OSPE Spotter ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openUpgradeModal('AnatoLab 3D')}
                      className="min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <span>Open AnatoLab OSPE Spotter</span>
                      <ProBadge size="xs" />
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-mc-line dark:border-mc-line">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={ospeConfig.audioBell}
                    onClick={() =>
                      setOspeConfig({ ...ospeConfig, audioBell: !ospeConfig.audioBell })
                    }
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors cursor-pointer ${
                      ospeConfig.audioBell
                        ? 'mc-pill-sage'
                        : 'bg-mc-panel text-mc-muted border-mc-line-strong dark:bg-mc-panel dark:text-mc-muted dark:border-mc-line-strong'
                    }`}
                  >
                    {ospeConfig.audioBell ? (
                      <Bell className="w-4 h-4" />
                    ) : (
                      <BellOff className="w-4 h-4" />
                    )}
                    Audio Bell: {ospeConfig.audioBell ? 'Enabled' : 'Muted'}
                  </button>

                  <button
                    type="button"
                    onClick={handleTestAudio}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-mc-raised border border-mc-line-strong dark:border-mc-line-strong text-mc-link dark:text-mc-link inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Test Chime &amp; Bell
                  </button>

                  <span className="text-xs text-mc-muted dark:text-mc-muted tabular-nums inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Total circuit: {ospeConfig.stationCount * ospeConfig.minutesPerStation} mins · Pass {ospeConfig.passMarkPercent}% · {availableOspeCount} OSPE {availableOspeCount === 1 ? 'station' : 'stations'} loaded
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!isPro) {
                      openUpgradeModal('OSPE Bell Circuit');
                      return;
                    }
                    onLaunchOspeSim(ospeConfig);
                  }}
                  disabled={isPro && totalBankOspeCount === 0}
                  title={isPro && totalBankOspeCount === 0 ? 'No OSPE stations loaded yet' : undefined}
                  className="min-h-[46px] px-6 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start OSPE Bell Circuit</span>
                  {!isPro && <ProBadge size="xs" />}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
                <div>
                  <label
                    htmlFor="sim-mock-count"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Question Count
                  </label>
                  <select
                    id="sim-mock-count"
                    value={mockConfig.questionCount}
                    onChange={(e) =>
                      setMockConfig({ ...mockConfig, questionCount: Number(e.target.value) })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  >
                    {[5, 10, 15, 25, 40].map((n) => (
                      <option key={n} value={n}>
                        {n} questions
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-mock-format"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Paper Format
                  </label>
                  <select
                    id="sim-mock-format"
                    value={mockConfig.format}
                    onChange={(e) =>
                      setMockConfig({ ...mockConfig, format: e.target.value as StudyFormat | 'MIXED' })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    <option value="MIXED">Mixed Paper</option>
                    <option value="MTF">MTF Only</option>
                    <option value="SBAQ">SBAQ Only</option>
                    <option value="SEQ">SEQ / SAQ Only</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-mock-semester"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Semester
                  </label>
                  <select
                    id="sim-mock-semester"
                    value={mockConfig.semester ?? 'ALL'}
                    onChange={(e) => {
                      const nextSem =
                        e.target.value === 'ALL'
                          ? 'ALL'
                          : (Number(e.target.value) as SemesterId);
                      const modStillValid =
                        mockConfig.module === 'ALL' ||
                        nextSem === 'ALL' ||
                        MODULES.some(
                          (m) => m.id === mockConfig.module && m.semester === nextSem
                        );
                      setMockConfig({
                        ...mockConfig,
                        semester: nextSem,
                        module: modStillValid ? mockConfig.module : 'ALL',
                      });
                    }}
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    <option value="ALL">All Semesters</option>
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                    <option value="3">Semester 3</option>
                    <option value="4">Semester 4</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-mock-module"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Module
                  </label>
                  <select
                    id="sim-mock-module"
                    value={mockConfig.module}
                    onChange={(e) =>
                      setMockConfig({ ...mockConfig, module: e.target.value as ModuleId | 'ALL' })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    <option value="ALL">All Modules</option>
                    {mockModuleChoices.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-mock-timer"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Total Timer (min)
                  </label>
                  <input
                    id="sim-mock-timer"
                    type="number"
                    min={5}
                    max={120}
                    step={5}
                    value={mockConfig.totalMinutes}
                    onChange={(e) =>
                      setMockConfig({ ...mockConfig, totalMinutes: Number(e.target.value) || 20 })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sim-mock-pass"
                    className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                  >
                    Pass Mark (%)
                  </label>
                  <input
                    id="sim-mock-pass"
                    type="number"
                    min={40}
                    max={90}
                    step={5}
                    value={mockConfig.passMarkPercent}
                    onChange={(e) =>
                      setMockConfig({ ...mockConfig, passMarkPercent: Number(e.target.value) || 60 })
                    }
                    className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink tabular-nums"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-mc-line dark:border-mc-line">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={mockConfig.negativeMarking}
                    onClick={() =>
                      setMockConfig({ ...mockConfig, negativeMarking: !mockConfig.negativeMarking })
                    }
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors cursor-pointer ${
                      mockConfig.negativeMarking
                        ? 'mc-pill-blush'
                        : 'bg-mc-panel text-mc-muted border-mc-line-strong dark:bg-mc-panel dark:text-mc-muted dark:border-mc-line-strong'
                    }`}
                  >
                    <BookOpenCheck className="w-4 h-4" />
                    MTF Negative Marking (+1 / −0.5): {mockConfig.negativeMarking ? 'ON' : 'OFF'}
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={mockConfig.audioBell !== false}
                    onClick={() =>
                      setMockConfig({
                        ...mockConfig,
                        audioBell: mockConfig.audioBell === false,
                      })
                    }
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                      mockConfig.audioBell !== false
                        ? 'mc-pill-sage'
                        : 'bg-mc-panel text-mc-muted border-mc-line-strong dark:bg-mc-panel dark:text-mc-muted dark:border-mc-line-strong'
                    }`}
                  >
                    {mockConfig.audioBell !== false ? (
                      <Bell className="w-3.5 h-3.5" />
                    ) : (
                      <BellOff className="w-3.5 h-3.5" />
                    )}
                    Bell: {mockConfig.audioBell !== false ? 'ON' : 'Muted'}
                  </button>

                  <span className="text-xs text-mc-muted dark:text-mc-muted tabular-nums">
                    {availableMockCount} matching items loaded
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchMockPaper(mockConfig)}
                  className="min-h-[46px] px-6 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Start Mock Paper
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
