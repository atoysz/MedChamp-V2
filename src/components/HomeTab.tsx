import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BatteryCharging,
  Box,
  CalendarClock,
  Coffee,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  Pill,
  Play,
  Timer,
  Upload,
  Zap,
} from 'lucide-react';
import { ANATOLAB_URL } from '../config/constants';
import { useProAccess } from '../contexts/ProAccessContext';
import { MODULES } from '../data/seedData';
import { ProBadge } from './ProFeatureGate';
import type { Lecture, ModuleId } from '../types/medchamp';
import {
  computeExamPacePerDay,
  type WeakLectureSummary,
} from '../utils/studyLogic';

type EnergyLevelId = 'low' | 'moderate' | 'high' | 'deep';

interface EnergyOption {
  id: EnergyLevelId;
  label: string;
  recommendation: string;
  cardLimit?: number;
  sessionTitle: string;
  disableNegativeMarking?: boolean;
}

const SESSION_ENERGY_STORAGE_KEY = 'medchamp_session_energy';

const ENERGY_OPTIONS: readonly EnergyOption[] = [
  {
    id: 'low',
    label: 'Low energy',
    recommendation: '10 quick cards · ~5 min — keep your streak alive.',
    cardLimit: 10,
    sessionTitle: 'Low-Energy 10-Card Sprint',
    disableNegativeMarking: true,
  },
  {
    id: 'moderate',
    label: 'Moderate',
    recommendation: '25 FSRS cards · ~15 min — steady daily recall.',
    cardLimit: 25,
    sessionTitle: 'Moderate FSRS Session (25 Cards)',
  },
  {
    id: 'high',
    label: 'High energy',
    recommendation: '40 cards + RxVault drill · ~30 min — build mastery.',
    cardLimit: 40,
    sessionTitle: 'High-Energy Mastery Sprint (40 Cards)',
  },
  {
    id: 'deep',
    label: 'Deep focus',
    recommendation: 'Full due queue + Analytics check · ~45 min.',
    sessionTitle: 'Deep Focus Due Queue',
  },
] as const;

function readStoredEnergy(): EnergyLevelId {
  if (typeof window === 'undefined') return 'moderate';
  try {
    const raw = window.localStorage.getItem(SESSION_ENERGY_STORAGE_KEY);
    if (raw === 'low' || raw === 'moderate' || raw === 'high' || raw === 'deep') {
      return raw;
    }
  } catch {
    // Ignore storage access failures
  }
  return 'moderate';
}

function getLocalGreeting(firstName?: string | null): string {
  const hour = new Date().getHours();
  const base =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return firstName ? `${base}, ${firstName}.` : `${base}.`;
}

/**
 * Subtle botanical / batik line watermark anchored along the right edge of the Greeting Banner.
 */
function GreetingBatikCorner() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-y-0 right-0 w-64 sm:w-80 overflow-hidden text-[var(--text-primary)] opacity-[0.06] dark:opacity-[0.08]"
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMaxYMid slice"
      >
        <g
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Flowing botanical / Nusantara batik curves */}
          <path d="M320 18 C258 24, 214 66, 206 122 C246 102, 286 98, 320 112" />
          <path d="M206 122 C194 168, 218 202, 266 220" />
          <path d="M320 74 C272 90, 240 130, 234 188 C268 170, 296 164, 320 170" />
          <path d="M286 -8 C236 16, 174 44, 146 98 C184 86, 224 72, 262 42" />
          <path d="M168 164 C202 140, 246 138, 288 158 C250 182, 214 202, 182 220" />
          {/* Kawung petal accents */}
          <ellipse cx="242" cy="72" rx="26" ry="10" transform="rotate(-24 242 72)" />
          <ellipse cx="272" cy="144" rx="28" ry="11" transform="rotate(20 272 144)" />
          <ellipse cx="188" cy="126" rx="22" ry="8.5" transform="rotate(-34 188 126)" />
          <ellipse cx="222" cy="188" rx="24" ry="9" transform="rotate(14 222 188)" />
          {/* Dotted batik stippling */}
          <circle cx="242" cy="72" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="272" cy="144" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="188" cy="126" r="2" fill="currentColor" stroke="none" />
          <circle cx="222" cy="188" r="2" fill="currentColor" stroke="none" />
          <circle cx="294" cy="48" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="296" cy="196" r="1.8" fill="currentColor" stroke="none" />
          <path d="M138 206 Q 204 134, 316 86" strokeDasharray="3 6" />
          <path d="M174 22 Q 238 66, 316 40" strokeDasharray="2.5 5.5" />
        </g>
      </svg>
    </div>
  );
}

export interface HomeIntentSessionOptions {
  title?: string;
  limit?: number;
  highYieldPriority?: boolean;
  disableNegativeMarking?: boolean;
}

interface HomeTabProps {
  userFirstName?: string | null;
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
  onStartIntentSession: (options?: HomeIntentSessionOptions) => void;
  onOpenRxVault: () => void;
  onOpenAnalytics: () => void;
  onGoToUploadPdf: () => void;
  onToggleScopeAll: (all: boolean) => void;
  onChangeActiveModule: (mod: ModuleId) => void;
  onDrillWeakLecture: (lecture: Lecture) => void;
}

export default function HomeTab({
  userFirstName = null,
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
  onStartIntentSession,
  onOpenRxVault,
  onOpenAnalytics,
  onGoToUploadPdf,
  onToggleScopeAll,
  onChangeActiveModule,
  onDrillWeakLecture,
}: HomeTabProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [energyId, setEnergyId] = useState<EnergyLevelId>(readStoredEnergy);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(SESSION_ENERGY_STORAGE_KEY, energyId);
    } catch {
      // Ignore storage access failures
    }
  }, [energyId]);

  const activeInfo = MODULES.find((m) => m.id === activeModule);
  const scopeLabel = scopeAllModules ? 'All Modules' : activeModule;
  const pacePerDay = computeExamPacePerDay(dueCount, daysUntilExam);
  const greetingText = useMemo(() => getLocalGreeting(userFirstName), [userFirstName]);
  const selectedEnergy =
    ENERGY_OPTIONS.find((opt) => opt.id === energyId) ?? ENERGY_OPTIONS[1];

  const primaryCtaLabel =
    dueCount > 0
      ? `Continue ${scopeLabel} — ${dueCount} Due`
      : 'Create or Import Cards';

  const statusSubtitle =
    dueCount > 0
      ? `You have ${dueCount} spaced-repetition ${dueCount === 1 ? 'card' : 'cards'} due in ${
          scopeAllModules ? 'All Modules' : activeInfo?.name ?? activeModule
        }${
          cardsReviewedToday > 0
            ? ` · ${cardsReviewedToday} reviewed today.`
            : ' — pick your pace below or dive straight in.'
        }`
      : 'Your review queue is clear. Upload a lecture PDF, drill RxVault pharmacology, or explore your analytics below.';

  const compassCardClass =
    'group relative w-full text-left rounded-[19px] p-4 bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] shadow-[var(--card-shadow)] transition-all flex items-start gap-3.5 cursor-pointer min-h-[84px]';

  return (
    <div className="space-y-6">
      {/* 1. Time-Aware Greeting Banner with Subtle Batik Corner */}
      <section
        aria-label="Daily greeting and study status"
        className="relative overflow-hidden rounded-[19px] mc-hero-card border border-[var(--border-subtle)] p-6 sm:p-7"
      >
        <GreetingBatikCorner />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            {/* Exam Countdown & Scope Pill */}
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full mc-pill-lavender text-xs font-semibold tabular-nums">
              <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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

            <h1 className="text-2xl sm:text-[32px] font-bold text-[var(--text-primary)] tracking-[-0.03em] leading-tight">
              {greetingText}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-6">
              {statusSubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row xl:flex-nowrap items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onStartPrimaryStudy}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onGoToUploadPdf}
              className="min-h-[46px] px-4 py-2.5 rounded-2xl mc-btn-secondary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload
                className="w-4 h-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>Upload Lecture PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Intent-Based Study Compass */}
      <section aria-label="Study Compass" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2">
            <Compass
              className="w-4 h-4 text-[var(--accent)] shrink-0"
              aria-hidden="true"
            />
            <h2 className="text-lg font-bold text-[var(--text-primary)] tracking-[-0.03em]">
              What do you need right now?
            </h2>
          </div>
          <span className="text-xs font-medium text-[var(--text-secondary)] hidden sm:inline">
            Study Compass
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* 1. 10-Min Quick Review */}
          <button
            type="button"
            onClick={() =>
              onStartIntentSession({
                title: '10-Min Quick Review',
                limit: 15,
              })
            }
            className={compassCardClass}
          >
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <Timer className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors">
                10-Min Quick Review
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                Focused 15-card FSRS due sprint.
              </p>
            </div>
          </button>

          {/* 2. I'm Exhausted (Light 10 Cards) */}
          <button
            type="button"
            onClick={() =>
              onStartIntentSession({
                title: 'Light 10-Card Review',
                limit: 10,
                disableNegativeMarking: true,
              })
            }
            className={compassCardClass}
          >
            <span className="w-10 h-10 rounded-xl mc-pill-sage inline-flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors">
                I&apos;m Exhausted (Light 10 Cards)
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                Low-friction 10-card streak saver.
              </p>
            </div>
          </button>

          {/* 3. Exam Tomorrow */}
          <button
            type="button"
            onClick={() =>
              onStartIntentSession({
                title: 'Exam Tomorrow · High-Yield Drill',
                limit: 25,
                highYieldPriority: true,
              })
            }
            className={compassCardClass}
          >
            <span className="w-10 h-10 rounded-xl mc-pill-blush inline-flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors">
                Exam Tomorrow
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                High-yield &amp; urgent weak-card drill.
              </p>
            </div>
          </button>

          {/* 4. Weak Drugs Drill */}
          <button
            type="button"
            onClick={onOpenRxVault}
            className={compassCardClass}
          >
            <span className="w-10 h-10 rounded-xl mc-pill-peach inline-flex items-center justify-center shrink-0">
              <Pill className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors truncate">
                  Weak Drugs Drill
                </span>
                {!isPro && <ProBadge size="xs" />}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                Open RxVault pharmacology &amp; weak tracker.
              </p>
            </div>
          </button>

          {/* 5. 3D Anatomy OSPE */}
          {isPro ? (
            <a
              href={ANATOLAB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="3D Anatomy OSPE — opens AnatoLab 3D in a new tab"
              className={compassCardClass}
            >
              <span className="w-10 h-10 rounded-xl mc-pill-lavender inline-flex items-center justify-center shrink-0">
                <Box className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors truncate">
                    3D Anatomy OSPE
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                  Launch AnatoLab 3D interactive models.
                </p>
              </div>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openUpgradeModal('AnatoLab 3D')}
              className={compassCardClass}
            >
              <span className="w-10 h-10 rounded-xl mc-pill-lavender inline-flex items-center justify-center shrink-0">
                <Box className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors truncate">
                    3D Anatomy OSPE
                  </span>
                  <ProBadge size="xs" />
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                  Launch AnatoLab 3D interactive models.
                </p>
              </div>
            </button>
          )}

          {/* 6. Check My Progress */}
          <button
            type="button"
            onClick={onOpenAnalytics}
            className={compassCardClass}
          >
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-strong)] transition-colors">
                Check My Progress
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
                View FSRS retention &amp; mastery heatmap.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 3. Today's Session Energy Selector */}
      <section
        aria-label="Today's Session energy selector"
        className="rounded-[19px] mc-card p-5 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <BatteryCharging
              className="w-4 h-4 text-[var(--accent)] shrink-0"
              aria-hidden="true"
            />
            <h2 className="text-base font-bold text-[var(--text-primary)] tracking-[-0.03em]">
              Today&apos;s Session
            </h2>
          </div>

          <div
            role="radiogroup"
            aria-label="Select study energy level"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ENERGY_OPTIONS.map((option) => {
              const selected = option.id === energyId;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setEnergyId(option.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'mc-btn-primary shadow-xs'
                      : 'mc-btn-secondary'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm font-medium text-[var(--text-primary)] leading-6">
            {selectedEnergy.recommendation}
          </p>

          <button
            type="button"
            onClick={() =>
              onStartIntentSession({
                title: selectedEnergy.sessionTitle,
                limit: selectedEnergy.cardLimit,
                disableNegativeMarking: selectedEnergy.disableNegativeMarking,
              })
            }
            className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer shrink-0 shadow-xs"
          >
            <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Start Session</span>
          </button>
        </div>
      </section>

      {/* 4. Active Block Scope Bar */}
      <section
        aria-label="Active block scope"
        className="rounded-[19px] mc-card px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-[var(--text-secondary)] mr-1">
            Focus Scope
          </span>

          <div
            className="inline-flex items-center p-1 rounded-full bg-[var(--bg-well)] border border-[var(--border-subtle)]"
            role="group"
            aria-label="Block scope switcher"
          >
            <button
              type="button"
              onClick={() => onToggleScopeAll(false)}
              aria-pressed={!scopeAllModules}
              className={`min-h-[38px] sm:min-h-[34px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                !scopeAllModules
                  ? 'mc-btn-primary shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {activeModule} Block
            </button>
            <button
              type="button"
              onClick={() => onToggleScopeAll(true)}
              aria-pressed={scopeAllModules}
              className={`min-h-[38px] sm:min-h-[34px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                scopeAllModules
                  ? 'mc-btn-primary shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
            className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0"
          >
            Switch Block
          </label>
          <select
            id="home-switch-block"
            value={activeModule}
            onChange={(e) => onChangeActiveModule(e.target.value as ModuleId)}
            className="flex-1 sm:flex-initial sm:w-auto max-w-full min-w-0 h-10 sm:h-[38px] px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* 5. Unified KPI / Focus Summary Tiles */}
      <section
        aria-label="Daily focus summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Mini-Card 1: Daily Streak */}
        <div className="rounded-[19px] mc-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Daily Streak
            </span>
            <span className="w-8 h-8 rounded-xl mc-pill-peach inline-flex items-center justify-center">
              <Flame className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div>
            <div className="text-3xl font-bold text-[var(--text-primary)] tabular-nums tracking-[-0.03em]">
              {streakDays}{' '}
              <span className="text-base font-medium text-[var(--text-secondary)]">
                {streakDays === 1 ? 'day' : 'days'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1 tabular-nums">
              {cardsReviewedToday}{' '}
              {cardsReviewedToday === 1 ? 'card' : 'cards'} reviewed today
            </p>
          </div>
        </div>

        {/* Mini-Card 2: Cards Due Today */}
        <div className="rounded-[19px] mc-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Cards Due Today
            </span>
            <span className="w-8 h-8 rounded-xl mc-pill-sky inline-flex items-center justify-center">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div>
            <div className="text-3xl font-bold text-[var(--text-primary)] tabular-nums tracking-[-0.03em]">
              {dueCount}{' '}
              <span className="text-base font-medium text-[var(--text-secondary)]">
                {dueCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              In {scopeLabel} active-recall queue
            </p>
          </div>
        </div>

        {/* Mini-Card 3: Top 2 Weak Lectures */}
        <div className="rounded-[19px] mc-card p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Top 2 Weak Lectures
            </span>
            <span className="text-xs text-[#9C365C] dark:text-[#FBC0D5] font-semibold whitespace-nowrap shrink-0">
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
                    <span className="block text-xs font-semibold text-[var(--text-primary)] truncate">
                      {lecture.title}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)]">
                      {lecture.module} · {lecture.discipline}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#9C365C] dark:text-[#FBC0D5] tabular-nums shrink-0">
                    {masteryPercent}%
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)] py-2 leading-relaxed">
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
