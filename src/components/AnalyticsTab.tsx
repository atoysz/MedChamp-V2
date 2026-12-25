import { useEffect, useMemo, useState } from 'react';
import { Flame, Play } from 'lucide-react';
import { DISCIPLINES, MODULES } from '../data/seedData';
import type {
  CardAttempt,
  DayStreakEntry,
  DisciplineId,
  ModuleId,
  SemesterId,
  StudyCard,
} from '../types/medchamp';
import {
  computeErrorTagBreakdown,
  computeMasteryGrid,
  type HeatmapCell,
} from '../utils/studyLogic';

interface AnalyticsTabProps {
  cards: StudyCard[];
  attempts: CardAttempt[];
  streakHistory: DayStreakEntry[];
  onRequestAllModulesLoad?: () => void;
  onInstantDrill: (module: ModuleId, discipline: DisciplineId) => void;
}

export default function AnalyticsTab({
  cards,
  attempts,
  streakHistory,
  onRequestAllModulesLoad,
  onInstantDrill,
}: AnalyticsTabProps) {
  useEffect(() => {
    onRequestAllModulesLoad?.();
  }, [onRequestAllModulesLoad]);
  const [semesterFilter, setSemesterFilter] = useState<SemesterId | 'ALL'>('ALL');
  const [hideEmpty, setHideEmpty] = useState(false);
  const [selectedCell, setSelectedCell] = useState<HeatmapCell | null>(null);

  const disciplineIds = DISCIPLINES.map((d) => d.id);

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

  const maxTagCount = Math.max(1, ...errorBreakdown.map((b) => b.count));

  const cellStyle = (pct: number | null) => {
    if (pct === null) {
      return 'bg-[#F6FAFF] dark:bg-[#0E1B30] text-[#5C799B]/60 dark:text-[#96B2D6]/45 border-[#D7E3F4] dark:border-[#26416B]';
    }
    if (pct < 60) {
      return 'mc-pill-blush';
    }
    if (pct < 80) {
      return 'mc-pill-peach';
    }
    return 'mc-pill-sage';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight">
          Analytics
        </h1>
        <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-0.5">
          Spot weak Module × Discipline intersections early and eliminate recurring error habits.
        </p>
      </div>

      {/* Section 1: Module x Discipline Mastery Heatmap */}
      <section className="rounded-3xl mc-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Module × Discipline Mastery Heatmap
            </h2>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5">
              Tap any active cell to inspect mastery and launch an Instant Drill.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter heatmap by semester"
              value={semesterFilter}
              onChange={(e) =>
                setSemesterFilter(
                  e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as SemesterId)
                )
              }
              className="h-9 px-3 rounded-xl text-xs font-semibold bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                  : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
              }`}
            >
              Hide Empty
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[#4C688C] dark:text-[#96B2D6]">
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
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full border-separate border-spacing-1.5 text-xs">
            <thead>
              <tr>
                <th className="text-left font-semibold text-[#4C688C] dark:text-[#96B2D6] py-1 px-2 min-w-[96px]">
                  Module
                </th>
                {grid.visibleDisciplines.map((disc) => (
                  <th
                    key={disc}
                    className="text-center font-mono font-semibold text-[#3C587A] dark:text-[#C2D6F2] py-1 px-1 min-w-[64px]"
                  >
                    {disc}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.visibleModules.map((mod) => (
                <tr key={mod.id}>
                  <td className="font-semibold text-[#13294B] dark:text-[#EDF4FF] py-1 px-2 whitespace-nowrap">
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
                              : 'empty'
                          }`}
                          onClick={() => setSelectedCell(cell)}
                          className={`w-full min-h-[42px] rounded-xl border font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer disabled:cursor-default ${cellStyle(
                            cell?.masteryPercent ?? null
                          )} ${
                            isSelected
                              ? 'ring-2 ring-[#4F86E8] dark:ring-[#82B8FF] scale-[1.03]'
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
          <div className="rounded-2xl bg-[#EAF3FE] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF]">
                {selectedCell.module} · {selectedCell.discipline} ({selectedCell.masteryPercent}% mastery)
              </p>
              <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2] tabular-nums">
                {selectedCell.cardCount} active-recall {selectedCell.cardCount === 1 ? 'card' : 'cards'} ready for targeted revision.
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

      {/* Section 2: Error-Tag Breakdown + 7-Day Study Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Error-Tag Breakdown Bar Chart */}
        <section className="rounded-3xl mc-card p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Error-Tag Breakdown
            </h2>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5">
              Why marks were dropped across recent active-recall sessions.
            </p>
          </div>

          <div className="space-y-3.5 pt-1">
            {errorBreakdown.map((item, idx) => {
              const widthPct = Math.max(6, Math.round((item.count / maxTagCount) * 100));
              const barColors = [
                'bg-[#D65B84] dark:bg-[#F9ADC7]',
                'bg-[#4F86E8] dark:bg-[#8CC2FF]',
                'bg-[#7C5CC4] dark:bg-[#CBB9FF]',
                'bg-[#D98A3C] dark:bg-[#F8C982]',
              ];
              return (
                <div key={item.tag} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[#4C688C] dark:text-[#96B2D6] tabular-nums">
                      {item.count} ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#EAF3FE] dark:bg-[#172A46] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColors[idx % barColors.length]}`}
                      style={{ width: `${item.count === 0 ? 0 : widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7-Day Study Streak Strip */}
        <section className="rounded-3xl mc-card p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
                7-Day Study Streak
              </h2>
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5">
                Consistent short sessions outperform late-night cramming.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl mc-pill-peach text-xs font-bold tabular-nums">
              <Flame className="w-4 h-4" />
              {streakHistory.filter((d) => d.active).length}d streak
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
                          ? 'bg-[#4F86E8]'
                          : 'bg-[#DCEBFF] dark:bg-[#172A46]'
                      }`}
                      style={{ height: `${barH}px` }}
                      title={`${day.dayLabel}: ${day.cardsReviewed} cards`}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-[#5C799B] dark:text-[#96B2D6] tabular-nums">
                    {day.cardsReviewed}
                  </span>
                  <span className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                    {day.dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
