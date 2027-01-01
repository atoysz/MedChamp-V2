import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Brain,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../data/seedData';
import type {
  CardAttempt,
  DayStreakEntry,
  DisciplineId,
  ErrorTag,
  Lecture,
  ModuleId,
  ReviewStateRecord,
  SemesterId,
  StudyCard,
} from '../types/medchamp';
import {
  getWeakModulesDisciplinesFromFsrs,
  summarizeFsrsMetrics,
} from '../utils/fsrs';
import {
  computeErrorTagBreakdown,
  computeLectureMasteryList,
  computeMasteryGrid,
  computeRecurringMissedItems,
  type HeatmapCell,
} from '../utils/studyLogic';

interface AnalyticsTabProps {
  cards: StudyCard[];
  lectures: Lecture[];
  attempts: CardAttempt[];
  reviewStates: Record<string, ReviewStateRecord>;
  streakHistory: DayStreakEntry[];
  consecutiveStreakDays?: number;
  onRequestAllModulesLoad?: () => void;
  onInstantDrill: (module: ModuleId, discipline: DisciplineId) => void;
  onDrillCards?: (title: string, cards: StudyCard[]) => void;
}

export default function AnalyticsTab({
  cards,
  lectures,
  attempts,
  reviewStates,
  streakHistory,
  consecutiveStreakDays,
  onRequestAllModulesLoad,
  onInstantDrill,
  onDrillCards,
}: AnalyticsTabProps) {
  useEffect(() => {
    onRequestAllModulesLoad?.();
  }, [onRequestAllModulesLoad]);

  const [semesterFilter, setSemesterFilter] = useState<SemesterId | 'ALL'>('ALL');
  const [hideEmpty, setHideEmpty] = useState(false);
  const [selectedCell, setSelectedCell] = useState<HeatmapCell | null>(null);
  const [showAllMissed, setShowAllMissed] = useState(false);
  const [showAllLectures, setShowAllLectures] = useState(false);

  const disciplineIds = DISCIPLINES.map((d) => d.id);

  const fsrsSummary = useMemo(
    () => summarizeFsrsMetrics(cards, reviewStates),
    [cards, reviewStates]
  );

  const weakModuleDisciplines = useMemo(
    () => getWeakModulesDisciplinesFromFsrs(reviewStates).slice(0, 3),
    [reviewStates]
  );

  const grid = useMemo(
    () =>
      computeMasteryGrid(
        MODULES,
        disciplineIds,
        cards,
        attempts,
        semesterFilter,
        hideEmpty
      ),
    [cards, attempts, semesterFilter, hideEmpty] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const errorBreakdown = useMemo(
    () => computeErrorTagBreakdown(attempts),
    [attempts]
  );

  const recurringMissed = useMemo(
    () => computeRecurringMissedItems(cards, reviewStates, attempts, 12),
    [cards, reviewStates, attempts]
  );

  const lectureMastery = useMemo(
    () =>
      computeLectureMasteryList(
        lectures,
        cards,
        attempts,
        reviewStates,
        semesterFilter
      ),
    [lectures, cards, attempts, reviewStates, semesterFilter]
  );

  const visibleRecurringMissed = showAllMissed
    ? recurringMissed
    : recurringMissed.slice(0, 4);

  const visibleLectures = showAllLectures
    ? lectureMastery
    : lectureMastery.slice(0, 4);

  const maxTagCount = Math.max(1, ...errorBreakdown.map((b) => b.count));

  const selectedCellFsrs = useMemo(() => {
    if (!selectedCell) return null;
    const states = Object.values(reviewStates).filter(
      (s) =>
        s.module === selectedCell.module &&
        s.discipline === selectedCell.discipline
    );
    const dueCount = cards.filter(
      (c) =>
        c.module === selectedCell.module &&
        c.discipline === selectedCell.discipline &&
        c.due
    ).length;
    const meanStability =
      states.length > 0
        ? (
            states.reduce((sum, s) => sum + (s.stability || 0), 0) / states.length
          ).toFixed(1)
        : null;
    return { dueCount, meanStability };
  }, [selectedCell, reviewStates, cards]);

  const handleDrillErrorTag = (tag: ErrorTag) => {
    if (!onDrillCards) return;
    const taggedCardIds = new Set<string>();
    for (const att of attempts) {
      if (att.errorTags.includes(tag)) taggedCardIds.add(att.cardId);
    }
    for (const st of Object.values(reviewStates)) {
      if (st.errorTags.includes(tag)) taggedCardIds.add(st.itemId);
    }
    const matched = cards.filter((c) => taggedCardIds.has(c.id));
    if (matched.length > 0) {
      onDrillCards(`Fix "${tag}" (${matched.length})`, matched);
    }
  };

  const handleDrillWeakCards = () => {
    if (!onDrillCards || fsrsSummary.weakestCards.length === 0) return;
    onDrillCards(
      `FSRS Weak-Spot Drill (${fsrsSummary.weakestCards.length})`,
      fsrsSummary.weakestCards.map((w) => w.card)
    );
  };

  const cellStyle = (pct: number | null) => {
    if (pct === null) {
      return 'bg-mc-panel dark:bg-mc-well text-mc-muted/60 dark:text-mc-muted/45 border-mc-line dark:border-mc-line';
    }
    if (pct < 60) return 'mc-pill-blush';
    if (pct < 80) return 'mc-pill-peach';
    return 'mc-pill-sage';
  };

  const streakDaysDisplay =
    consecutiveStreakDays ?? streakHistory.filter((d) => d.active).length;

  return (
    <div className="space-y-6">
      <section className="mc-page-hero p-5 sm:p-6">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-[28px] font-bold text-mc-ink dark:text-mc-ink tracking-tight">
            Analytics &amp; FSRS Memory
          </h1>
          <p className="text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
            Adaptive FSRS retention tracking, Module × Discipline heatmap, error habits, and instant weak-spot drills.
          </p>
        </div>
      </section>

      {/* FSRS Adaptive Memory Strip */}
      <section
        aria-label="FSRS memory metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
      >
        <div className="rounded-2xl mc-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-mc-muted dark:text-mc-muted">
            <span>Avg Retrievability</span>
            <Brain className="w-4 h-4 text-mc-accent dark:text-mc-link" />
          </div>
          <div className="text-2xl font-bold font-mono text-mc-ink dark:text-mc-ink tabular-nums">
            {fsrsSummary.trackedCount > 0 ? `${fsrsSummary.avgRetrievabilityPercent}%` : '—'}
          </div>
          <p className="text-[11px] text-mc-muted dark:text-mc-muted">
            Target retention 90%
          </p>
        </div>

        <div className="rounded-2xl mc-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-mc-muted dark:text-mc-muted">
            <span>Mean Stability</span>
            <Clock className="w-4 h-4 text-[#266042] dark:text-[#8BE2B6]" />
          </div>
          <div className="text-2xl font-bold font-mono text-mc-ink dark:text-mc-ink tabular-nums">
            {fsrsSummary.meanStabilityDays}d
          </div>
          <p className="text-[11px] text-mc-muted dark:text-mc-muted tabular-nums">
            {fsrsSummary.trackedCount} tracked ({fsrsSummary.reviewCount} review ·{' '}
            {fsrsSummary.learningCount + fsrsSummary.relearningCount} learning)
          </p>
        </div>

        <div className="rounded-2xl mc-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-mc-muted dark:text-mc-muted">
            <span>FSRS Due Queue</span>
            <Target className="w-4 h-4 text-[#5B3E9E] dark:text-[#CBB9FF]" />
          </div>
          <div className="text-2xl font-bold font-mono text-mc-ink dark:text-mc-ink tabular-nums">
            {fsrsSummary.dueCount}
          </div>
          <p className="text-[11px] text-mc-muted dark:text-mc-muted">
            Due or &lt;90% recall
          </p>
        </div>

        <div className="rounded-2xl mc-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-mc-muted dark:text-mc-muted">
            <span>Overconfident Misses</span>
            <AlertTriangle className="w-4 h-4 text-[#9C365C] dark:text-[#F9ADC7]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#9C365C] dark:text-[#F9ADC7] tabular-nums">
            {fsrsSummary.overconfidentMissCount}
          </div>
          <p className="text-[11px] text-mc-muted dark:text-mc-muted">
            Rated Solid, scored &lt;70%
          </p>
        </div>
      </section>

      {/* Section 1: Module x Discipline Mastery Heatmap */}
      <section className="rounded-3xl mc-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
              Module × Discipline Mastery Heatmap
            </h2>
            <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
              Tap any active cell to inspect FSRS stability and launch an Instant Drill.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter heatmap by semester"
              value={semesterFilter}
              onChange={(e) =>
                setSemesterFilter(
                  e.target.value === 'ALL'
                    ? 'ALL'
                    : (Number(e.target.value) as SemesterId)
                )
              }
              className="h-9 px-3 py-2 rounded-xl text-xs font-semibold bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
            >
              <option value="ALL">All Semesters</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
            </select>

            <button
              type="button"
              role="switch"
              aria-checked={hideEmpty}
              onClick={() => setHideEmpty((v) => !v)}
              className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                hideEmpty
                  ? 'mc-btn-primary border-transparent'
                  : 'bg-mc-panel text-mc-sub border-mc-line-strong dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong'
              }`}
            >
              Hide Empty
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-mc-muted dark:text-mc-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded mc-pill-blush" />
            Needs Focus (&lt;60%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded mc-pill-peach" />
            Building (60–79%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded mc-pill-sage" />
            Mastered (80%+)
          </span>
        </div>

        {/* Interactive Heatmap Grid */}
        <p className="sm:hidden text-[11px] text-mc-muted dark:text-mc-muted">
          Swipe table sideways to view all {grid.visibleDisciplines.length} disciplines →
        </p>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full border-separate border-spacing-1 text-xs">
            <thead>
              <tr>
                <th className="text-left font-semibold text-mc-muted dark:text-mc-muted py-1 px-1.5 min-w-[68px]">
                  Module
                </th>
                {grid.visibleDisciplines.map((disc) => (
                  <th
                    key={disc}
                    className="text-center font-mono font-semibold text-mc-sub dark:text-mc-sub py-1 px-0.5 min-w-[44px]"
                  >
                    {disc}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.visibleModules.map((mod) => (
                <tr key={mod.id}>
                  <td className="font-semibold text-mc-ink dark:text-mc-ink py-1 px-1.5 whitespace-nowrap">
                    {mod.id}
                  </td>
                  {grid.visibleDisciplines.map((disc) => {
                    const cell = grid.cells[`${mod.id}:${disc}`];
                    const isSelected =
                      selectedCell?.module === mod.id &&
                      selectedCell?.discipline === disc;
                    return (
                      <td key={disc} className="p-0">
                        <button
                          type="button"
                          disabled={!cell || cell.cardCount === 0}
                          aria-label={`${mod.id} ${disc}: ${
                            cell?.masteryPercent !== null
                              ? `${cell.masteryPercent}% mastery, ${cell.cardCount} cards`
                              : cell && cell.cardCount > 0
                                ? `not studied yet, ${cell.cardCount} cards`
                                : 'empty'
                          }`}
                          onClick={() => setSelectedCell(cell)}
                          className={`w-full min-h-[42px] rounded-xl border font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer disabled:cursor-default ${cellStyle(
                            cell?.masteryPercent ?? null
                          )} ${
                            isSelected
                              ? 'ring-2 ring-mc-accent dark:ring-mc-link scale-[1.03]'
                              : ''
                          }`}
                        >
                          {cell?.masteryPercent !== null ? `${cell.masteryPercent}%` : '—'}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Cell Instant Drill Bar */}
        {selectedCell && selectedCell.cardCount > 0 && (
          <div className="rounded-2xl bg-mc-well dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-mc-ink dark:text-mc-ink">
                {selectedCell.module} · {selectedCell.discipline} (
                {selectedCell.masteryPercent !== null
                  ? `${selectedCell.masteryPercent}% mastery`
                  : 'Not studied yet'}
                )
              </p>
              <p className="text-xs text-mc-sub dark:text-mc-sub tabular-nums">
                {selectedCell.cardCount} active-recall {selectedCell.cardCount === 1 ? 'card' : 'cards'}
                {selectedCellFsrs ? ` · ${selectedCellFsrs.dueCount} due` : ''}
                {selectedCellFsrs?.meanStability
                  ? ` · ${selectedCellFsrs.meanStability}d mean stability`
                  : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onInstantDrill(selectedCell.module, selectedCell.discipline)
              }
              className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Instant Drill
            </button>
          </div>
        )}
      </section>

      {/* Instant Weak-Spot Drills (FSRS Priority) */}
      {(fsrsSummary.weakestCards.length > 0 || weakModuleDisciplines.length > 0) && (
        <section className="rounded-3xl mc-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-mc-accent dark:text-mc-link" />
                Instant Weak-Spot Drills
              </h2>
              <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
                Cards with lowest FSRS retrievability, high difficulty, or overconfident misses.
              </p>
            </div>

            {fsrsSummary.weakestCards.length > 0 && onDrillCards && (
              <button
                type="button"
                onClick={handleDrillWeakCards}
                className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Drill Top {fsrsSummary.weakestCards.length} Weak Spots
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fsrsSummary.weakestCards.slice(0, 4).map(({ card, state, retrievabilityPercent }) => (
              <div
                key={card.id}
                className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span className="px-2 py-0.5 rounded-md mc-pill-sky font-semibold">
                      {card.module} · {card.discipline}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md font-semibold ${
                        state.overconfidentMiss ? 'mc-pill-blush' : 'mc-pill-peach'
                      }`}
                    >
                      {state.overconfidentMiss ? 'Overconfident Miss' : `R: ${retrievabilityPercent}%`}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-mc-ink dark:text-mc-ink truncate">
                    {card.title}
                  </p>
                </div>
                {onDrillCards && (
                  <button
                    type="button"
                    onClick={() => onDrillCards(`Weak Spot · ${card.title}`, [card])}
                    className="min-h-[36px] px-3 rounded-xl mc-pill-blush text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Drill
                  </button>
                )}
              </div>
            ))}
          </div>

          {weakModuleDisciplines.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-mc-muted dark:text-mc-muted">
                Weakest Intersections:
              </span>
              {weakModuleDisciplines.map((wd) => (
                <button
                  key={`${wd.module}:${wd.discipline}`}
                  type="button"
                  onClick={() => onInstantDrill(wd.module, wd.discipline)}
                  className="px-3 py-1.5 rounded-xl mc-pill-peach text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-95"
                >
                  <span>
                    {wd.module} · {wd.discipline} ({wd.avgRetrievabilityPercent}% R)
                  </span>
                  <Play className="w-3 h-3 fill-current" />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Section 2: Error-Tag Breakdown + 7-Day Study Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Error-Tag Breakdown Bar Chart */}
        <section className="rounded-3xl mc-card p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
              Error-Tag Breakdown
            </h2>
            <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
              Why marks were dropped across recent active-recall sessions. Tap any tag to drill those cards.
            </p>
          </div>

          <div className="space-y-3.5 pt-1">
            {errorBreakdown.map((item, idx) => {
              const widthPct = Math.max(6, Math.round((item.count / maxTagCount) * 100));
              const barColors = [
                'bg-[#D65B84] dark:bg-[#F9ADC7]',
                'bg-mc-accent dark:bg-mc-link',
                'bg-[#7C5CC4] dark:bg-[#CBB9FF]',
                'bg-[#D98A3C] dark:bg-[#F8C982]',
              ];
              return (
                <button
                  key={item.tag}
                  type="button"
                  disabled={item.count === 0 || !onDrillCards}
                  onClick={() => handleDrillErrorTag(item.tag)}
                  className="w-full text-left space-y-1.5 cursor-pointer disabled:cursor-default group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-mc-ink dark:text-mc-ink group-hover:text-mc-link dark:group-hover:text-mc-link transition-colors">
                      {item.tag}
                    </span>
                    <span className="font-mono text-mc-muted dark:text-mc-muted tabular-nums">
                      {item.count} ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-mc-well dark:bg-mc-panel overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColors[idx % barColors.length]}`}
                      style={{ width: `${item.count === 0 ? 0 : widthPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 7-Day Study Streak Strip */}
        <section className="rounded-3xl mc-card p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
                7-Day Study Streak
              </h2>
              <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
                Consistent short sessions outperform late-night cramming.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl mc-pill-peach text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
              <Flame className="w-4 h-4 shrink-0" />
              {streakDaysDisplay}d streak
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 pt-2">
            {streakHistory.map((day) => {
              const barH = Math.min(88, Math.max(18, day.cardsReviewed * 3));
              return (
                <div
                  key={day.dateIso}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="h-24 w-full flex items-end justify-center">
                    <div
                      className={`w-full max-w-[32px] rounded-xl transition-all ${
                        day.active
                          ? 'bg-mc-accent'
                          : 'bg-mc-well dark:bg-mc-panel'
                      }`}
                      style={{ height: `${barH}px` }}
                      title={`${day.dayLabel}: ${day.cardsReviewed} cards`}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-mc-muted dark:text-mc-muted tabular-nums">
                    {day.cardsReviewed}
                  </span>
                  <span className="text-xs font-semibold text-mc-ink dark:text-mc-ink">
                    {day.dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Section 3: Recurring Missed Statements & Traps */}
      <section className="rounded-3xl mc-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#9C365C] dark:text-[#F9ADC7]" />
              Recurring Missed Statements &amp; Traps
            </h2>
            <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
              Exact MTF statements, SEQ rubric points, and OSPE sub-questions where marks were dropped.
            </p>
          </div>

          {recurringMissed.length > 0 && onDrillCards && (
            <button
              type="button"
              onClick={() => {
                const uniqueCards = Array.from(
                  new Map(recurringMissed.map((m) => [m.card.id, m.card])).values()
                );
                onDrillCards(
                  `Missed Statements & Traps (${uniqueCards.length})`,
                  uniqueCards
                );
              }}
              className="min-h-[38px] px-4 py-2 rounded-xl mc-pill-blush hover:brightness-95 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer self-start sm:self-auto"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Drill Missed Cards
            </button>
          )}
        </div>

        {recurringMissed.length > 0 ? (
          <>
            <div
              id="analytics-recurring-missed-list"
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              {visibleRecurringMissed.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="px-2 py-0.5 rounded-md mc-pill-sky font-mono font-semibold">
                        {item.card.module} · {item.subLabel}
                      </span>
                      {item.trapWord && (
                        <span className="px-2 py-0.5 rounded-md mc-pill-blush font-semibold">
                          Trap: “{item.trapWord}”
                        </span>
                      )}
                      {item.overconfident && (
                        <span className="px-2 py-0.5 rounded-md mc-pill-peach font-semibold">
                          Overconfident
                        </span>
                      )}
                      {item.missCount > 1 && (
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-mono font-bold text-[#9C365C] dark:text-[#F9ADC7] tabular-nums">
                          ×{item.missCount}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-mc-ink dark:text-mc-ink leading-snug">
                      {item.text}
                    </p>
                    {item.rationale && (
                      <p className="text-[11px] text-mc-muted dark:text-mc-muted leading-relaxed line-clamp-2">
                        {item.rationale}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-mc-line dark:border-mc-line/70">
                    <span className="text-[11px] text-mc-muted dark:text-mc-muted truncate">
                      {item.card.title}
                    </span>
                    {onDrillCards && (
                      <button
                        type="button"
                        onClick={() => onDrillCards(`Fix Trap · ${item.card.title}`, [item.card])}
                        className="min-h-[34px] px-2.5 rounded-lg mc-pill-sky text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Drill
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {recurringMissed.length > 4 && (
              <button
                type="button"
                aria-expanded={showAllMissed}
                aria-controls="analytics-recurring-missed-list"
                onClick={() => setShowAllMissed((v) => !v)}
                className="w-full min-h-[40px] sm:min-h-[38px] rounded-xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-mc-raised border border-mc-line-strong dark:border-mc-line-strong text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                {showAllMissed ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Show Top 4 Missed
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show More ({recurringMissed.length - 4} more missed)
                  </>
                )}
              </button>
            )}
          </>
        ) : (
          <div className="rounded-2xl bg-mc-panel dark:bg-mc-well/70 border border-mc-line dark:border-mc-line p-4 text-xs text-mc-muted dark:text-mc-muted">
            No missed statements or traps logged yet. As you complete MTF, SEQ, and OSPE drills, missed sub-items will appear here automatically for targeted review.
          </div>
        )}
      </section>

      {/* Section 4: Per-Lecture Mastery Breakdown */}
      <section className="rounded-3xl mc-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-mc-accent dark:text-mc-link" />
              Per-Lecture Mastery ({lectureMastery.length})
            </h2>
            <p className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
              Lowest-mastery lectures appear first. Tap any lecture to launch a focused drill.
            </p>
          </div>
        </div>

        <div
          id="analytics-lecture-mastery-list"
          className="divide-y divide-mc-well dark:divide-mc-line/70 rounded-2xl border border-mc-line dark:border-mc-line overflow-hidden"
        >
          {visibleLectures.map((entry) => {
            const pct = entry.masteryPercent;
            const barClass =
              pct === null
                ? 'bg-mc-line-strong dark:bg-mc-line'
                : pct < 60
                  ? 'bg-[#D65B84] dark:bg-[#F9ADC7]'
                  : pct < 80
                    ? 'bg-[#D98A3C] dark:bg-[#F8C982]'
                    : 'bg-[#266042] dark:bg-[#8BE2B6]';
            return (
              <div
                key={entry.lecture.id}
                className="px-4 py-3 bg-white/80 dark:bg-mc-card flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold text-mc-link dark:text-mc-link">
                      {entry.lecture.module} · {entry.lecture.discipline}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-mc-ink dark:text-mc-ink truncate">
                      {entry.lecture.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 max-w-[260px] rounded-full bg-mc-well dark:bg-mc-panel overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${barClass}`}
                        style={{ width: `${pct === null ? 0 : Math.max(8, pct)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-mc-muted dark:text-mc-muted tabular-nums whitespace-nowrap">
                      {pct !== null ? `${pct}% mastery` : 'Not studied'} ·{' '}
                      {entry.cardCount} {entry.cardCount === 1 ? 'card' : 'cards'}
                      {entry.dueCount > 0 ? ` · ${entry.dueCount} due` : ''}
                    </span>
                  </div>
                </div>

                {onDrillCards && (
                  <button
                    type="button"
                    onClick={() => {
                      const lecCards = cards.filter(
                        (c) => c.lectureId === entry.lecture.id
                      );
                      if (lecCards.length > 0) {
                        onDrillCards(
                          `${entry.lecture.module} · ${entry.lecture.title}`,
                          lecCards
                        );
                      }
                    }}
                    className="min-h-[34px] px-3.5 rounded-xl mc-pill-sky hover:brightness-95 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Drill
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {lectureMastery.length > 4 && (
          <button
            type="button"
            aria-expanded={showAllLectures}
            aria-controls="analytics-lecture-mastery-list"
            onClick={() => setShowAllLectures((v) => !v)}
            className="w-full min-h-[40px] sm:min-h-[38px] rounded-xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-mc-raised border border-mc-line-strong dark:border-mc-line-strong text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            {showAllLectures ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Show Top 4 Lectures
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show All {lectureMastery.length} Lectures
              </>
            )}
          </button>
        )}
      </section>
    </div>
  );
}
