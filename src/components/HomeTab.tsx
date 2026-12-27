import { ArrowRight, CalendarClock, Flame, Layers, Upload } from 'lucide-react';
import { MODULES } from '../data/seedData';
import type { Lecture, ModuleId } from '../types/medchamp';
import {
  computeExamPacePerDay,
  type WeakLectureSummary,
} from '../utils/studyLogic';

interface HomeTabProps {
  activeModule: ModuleId;
  scopeAllModules: boolean;
  examName: string;
  daysUntilExam: number | null;
  dueCount: number;
  totalAttempts: number;
  streakDays: number;
  cardsReviewedToday: number;
  weakLectures: WeakLectureSummary[];
  onStartPrimaryStudy: () => void;
  onGoToUploadPdf: () => void;
  onToggleScopeAll: (all: boolean) => void;
  onChangeActiveModule: (mod: ModuleId) => void;
  onDrillWeakLecture: (lecture: Lecture) => void;
}

export default function HomeTab({
  activeModule,
  scopeAllModules,
  examName,
  daysUntilExam,
  dueCount,
  totalAttempts,
  streakDays,
  cardsReviewedToday,
  weakLectures,
  onStartPrimaryStudy,
  onGoToUploadPdf,
  onToggleScopeAll,
  onChangeActiveModule,
  onDrillWeakLecture,
}: HomeTabProps) {
  const activeInfo = MODULES.find((m) => m.id === activeModule);
  const scopeLabel = scopeAllModules ? 'All Modules' : activeModule;
  const pacePerDay = computeExamPacePerDay(dueCount, daysUntilExam);

  const primaryCtaLabel =
    dueCount > 0
      ? `Continue ${scopeLabel} — ${dueCount} Due`
      : 'Create or Import Cards';

  return (
    <div className="space-y-6">
      {/* Block 1: Primary Focus Card (V1 Pastel / Midnight Gradient Hero) */}
      <section
        aria-label="Primary study focus"
        className="rounded-3xl mc-hero-card p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {/* Exam Countdown Badge */}
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-2xl sm:rounded-full mc-pill-lavender text-xs font-semibold tabular-nums">
              <CalendarClock className="w-3.5 h-3.5 shrink-0" />
              <span>
                {scopeAllModules
                  ? daysUntilExam !== null
                    ? `All Modules · ${examName || 'Exam'} in ${daysUntilExam} ${daysUntilExam === 1 ? 'day' : 'days'}`
                    : 'All Modules · Cross-Block Revision'
                  : `${examName || `${activeModule} End-of-Block`}${
                      daysUntilExam !== null
                        ? ` in ${daysUntilExam} ${daysUntilExam === 1 ? 'day' : 'days'}`
                        : ' · Active Block'
                    }`}
                {pacePerDay !== null
                  ? ` · pace: ${pacePerDay} ${pacePerDay === 1 ? 'card' : 'cards'}/day`
                  : ''}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight leading-tight">
              {scopeAllModules
                ? 'Ready for a calm cross-block recall session.'
                : `Stay steady on ${activeInfo?.name ?? activeModule}.`}
            </h1>

            <p className="text-sm sm:text-base text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
              {dueCount > 0
                ? `You have ${dueCount} spaced-repetition ${dueCount === 1 ? 'item' : 'items'} queued for active recall today. One focused sprint keeps your retention curve high.`
                : 'Your deck is ready for new questions. Upload a lecture PDF, import a JSON bank, or generate cards from a topic to start studying.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartPrimaryStudy}
              className="min-h-[48px] px-6 py-3 rounded-2xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onGoToUploadPdf}
              className="min-h-[48px] px-5 py-3 rounded-2xl bg-white/85 hover:bg-white dark:bg-[#172A46]/90 dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-4 h-4 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
              <span>Upload Lecture PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Block 2: Active Block Bar */}
      <section
        aria-label="Active block scope"
        className="rounded-2xl mc-card px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-[#4C688C] dark:text-[#96B2D6] mr-1">
            Focus Scope
          </span>

          <div
            className="inline-flex items-center p-1 rounded-full bg-[#EAF3FE] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
            role="group"
            aria-label="Block scope switcher"
          >
            <button
              type="button"
              onClick={() => onToggleScopeAll(false)}
              aria-pressed={!scopeAllModules}
              className={`min-h-[40px] sm:min-h-[36px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                !scopeAllModules
                  ? 'mc-btn-primary shadow-xs'
                  : 'text-[#3C587A] dark:text-[#C2D6F2] hover:text-[#13294B] dark:hover:text-[#EDF4FF]'
              }`}
            >
              {activeModule} Block
            </button>
            <button
              type="button"
              onClick={() => onToggleScopeAll(true)}
              aria-pressed={scopeAllModules}
              className={`min-h-[40px] sm:min-h-[36px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                scopeAllModules
                  ? 'mc-btn-primary shadow-xs'
                  : 'text-[#3C587A] dark:text-[#C2D6F2] hover:text-[#13294B] dark:hover:text-[#EDF4FF]'
              }`}
            >
              All Modules
            </button>
          </div>
        </div>

        {/* Switch Block Dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
          <label
            htmlFor="home-switch-block"
            className="text-xs font-medium text-[#4C688C] dark:text-[#96B2D6] whitespace-nowrap shrink-0"
          >
            Switch Block
          </label>
          <select
            id="home-switch-block"
            value={activeModule}
            onChange={(e) => onChangeActiveModule(e.target.value as ModuleId)}
            className="flex-1 sm:flex-initial sm:w-auto max-w-full min-w-0 h-10 sm:h-[38px] px-3 py-2 rounded-xl text-xs font-semibold bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] cursor-pointer"
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Block 3: Compact Focus Strip (3 Mini-Cards) */}
      <section
        aria-label="Daily focus summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Mini-Card 1: Daily Streak */}
        <div className="rounded-2xl mc-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
              Daily Streak
            </span>
            <span className="w-8 h-8 rounded-xl mc-pill-peach inline-flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#13294B] dark:text-[#EDF4FF] tabular-nums">
              {streakDays}{' '}
              <span className="text-base font-medium text-[#4C688C] dark:text-[#96B2D6]">
                {streakDays === 1 ? 'day' : 'days'}
              </span>
            </div>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-1 tabular-nums">
              {cardsReviewedToday}{' '}
              {cardsReviewedToday === 1 ? 'card' : 'cards'} reviewed today
            </p>
          </div>
        </div>

        {/* Mini-Card 2: Cards Due Today */}
        <div className="rounded-2xl mc-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
              Cards Due Today
            </span>
            <span className="w-8 h-8 rounded-xl mc-pill-sky inline-flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#13294B] dark:text-[#EDF4FF] tabular-nums">
              {dueCount}{' '}
              <span className="text-base font-medium text-[#4C688C] dark:text-[#96B2D6]">
                {dueCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-1">
              In {scopeLabel} active-recall queue
            </p>
          </div>
        </div>

        {/* Mini-Card 3: Top 2 Weak Lectures */}
        <div className="rounded-2xl mc-card p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
              Top 2 Weak Lectures
            </span>
            <span className="text-xs text-[#9C365C] dark:text-[#F9ADC7] font-semibold whitespace-nowrap shrink-0">
              Tap to drill
            </span>
          </div>

          {weakLectures.length > 0 ? (
            <div className="space-y-2">
              {weakLectures.map(({ lecture, masteryPercent }) => (
                <button
                  key={lecture.id}
                  type="button"
                  onClick={() => onDrillWeakLecture(lecture)}
                  className="w-full text-left px-3 py-2.5 rounded-xl mc-pill-blush hover:brightness-[0.98] dark:hover:brightness-110 transition-all flex items-center justify-between gap-2.5 cursor-pointer min-h-[44px]"
                >
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] truncate">
                      {lecture.title}
                    </span>
                    <span className="block text-xs text-[#4C688C] dark:text-[#C2D6F2]">
                      {lecture.module} · {lecture.discipline}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#9C365C] dark:text-[#F9ADC7] tabular-nums shrink-0">
                    {masteryPercent}%
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] py-2 leading-relaxed">
              {totalAttempts === 0
                ? 'Complete a few recall cards to automatically surface your weakest lectures.'
                : scopeAllModules
                  ? 'No weak lectures detected across All Modules yet — keep drilling to track mastery.'
                  : `No weak lectures detected in ${activeModule} yet. Switch to All Modules to review other blocks.`}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
