import { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, LayoutDashboard, X } from 'lucide-react';
import { MODULES } from '../data/seedData';
import { SEED_MODULE_COUNTS } from '../data/seeds';
import type { ModuleId } from '../types/medchamp';

interface OnboardingModalProps {
  initialModule: ModuleId;
  initialExamName: string;
  initialExamDate: string;
  hasCards?: boolean;
  moduleCardCounts?: Partial<Record<ModuleId, number>>;
  onComplete: (config: {
    module: ModuleId;
    examName: string;
    examDate: string;
    startWarmup: boolean;
  }) => void;
  onDismiss?: () => void;
}

const MODULE_PILL_ORDER: ModuleId[] = [
  'MSK',
  'CVS',
  'RESPI',
  'URS',
  'CNS',
  'GIT',
  'HNL',
  'REPRO',
  'ENDOCRINE',
  'ICD',
];

export default function OnboardingModal({
  initialModule,
  initialExamName,
  initialExamDate,
  hasCards = false,
  moduleCardCounts = SEED_MODULE_COUNTS,
  onComplete,
  onDismiss,
}: OnboardingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedModule, setSelectedModule] = useState<ModuleId>(initialModule || 'MSK');
  const [examName, setExamName] = useState<string>(initialExamName);
  const [examDate, setExamDate] = useState<string>(initialExamDate);

  const selectedInfo = MODULES.find((m) => m.id === selectedModule);
  const selectedModuleHasCards = (moduleCardCounts[selectedModule] ?? 0) > 0;
  const fallbackModule = MODULE_PILL_ORDER.find(
    (mod) => (moduleCardCounts[mod] ?? 0) > 0
  );
  const hasAnyWarmupCards =
    selectedModuleHasCards || hasCards || Boolean(fallbackModule);

  const handleModulePick = (mod: ModuleId) => {
    setSelectedModule(mod);
    if (!examName || examName.endsWith('End-of-Block')) {
      setExamName(`${mod} End-of-Block`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/60 dark:bg-[#050B16]/80 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-heading"
    >
      <div className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl mc-card-elevated overflow-hidden">
        {/* Progress & close bar */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-mc-line dark:border-mc-line bg-mc-panel/80 dark:bg-mc-well/80">
          <div className="flex items-center gap-3">
            <img
              src="/icon-192.png"
              alt="MedChamp logo"
              className="w-7 h-7 rounded-lg object-cover border border-mc-line-strong dark:border-mc-line-strong shrink-0"
            />
            <span className="text-xs font-semibold tracking-wide text-mc-muted dark:text-mc-muted">
              Step {step} of 2
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-1.5 w-8 rounded-full transition-colors ${
                  step >= 1 ? 'bg-mc-accent' : 'bg-mc-line dark:bg-mc-line'
                }`}
              />
              <span
                className={`h-1.5 w-8 rounded-full transition-colors ${
                  step === 2 ? 'bg-mc-accent' : 'bg-mc-line dark:bg-mc-line'
                }`}
              />
            </div>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close onboarding"
              className="min-h-[40px] min-w-[40px] -mr-2 flex items-center justify-center rounded-xl text-mc-muted hover:text-mc-ink hover:bg-mc-well dark:text-mc-muted dark:hover:text-mc-ink dark:hover:bg-mc-panel transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {step === 1 ? (
          <div className="p-6 sm:p-7 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-mc-link dark:text-mc-link">
                Welcome to MedChamp
              </p>
              <h2
                id="onboarding-heading"
                className="text-2xl font-bold text-mc-ink dark:text-mc-ink tracking-tight"
              >
                Which block are you revising right now?
              </h2>
              <p className="text-sm text-mc-sub dark:text-mc-sub">
                We will focus your Home screen on one block so revision feels calm and clear. You can switch blocks anytime.
              </p>
            </div>

            {/* 10 MBBS Module Pills */}
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select active MBBS module">
              {MODULE_PILL_ORDER.map((modId) => {
                const active = selectedModule === modId;
                return (
                  <button
                    key={modId}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleModulePick(modId)}
                    className={`min-h-[42px] px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                      active
                        ? 'mc-btn-primary border-transparent shadow-xs'
                        : 'bg-mc-panel text-mc-ink hover:bg-mc-well border-mc-line-strong dark:bg-mc-card dark:text-mc-sub dark:hover:bg-mc-raised dark:border-mc-line'
                    }`}
                  >
                    {modId}
                  </button>
                );
              })}
            </div>

            {selectedInfo && (
              <p className="text-xs text-mc-muted dark:text-mc-muted">
                Selected:{' '}
                <span className="font-semibold text-mc-ink dark:text-mc-ink">
                  {selectedInfo.name}
                </span>{' '}
                · Semester {selectedInfo.semester}
              </p>
            )}

            {/* Optional Exam Name & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div>
                <label
                  htmlFor="onboard-exam-name"
                  className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                >
                  Exam name (optional)
                </label>
                <input
                  id="onboard-exam-name"
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder={`${selectedModule} End-of-Block`}
                  className="w-full h-11 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted"
                />
              </div>
              <div>
                <label
                  htmlFor="onboard-exam-date"
                  className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                >
                  Exam date (optional)
                </label>
                <input
                  id="onboard-exam-date"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line text-mc-ink dark:text-mc-ink focus:outline-none focus:ring-2 focus:ring-mc-accent/40 tabular-nums"
                />
              </div>
            </div>

            <div className="flex items-center justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[46px] px-6 py-2.5 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-7 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#266042] dark:text-[#8BE2B6]">
                {selectedModule} workspace ready
              </p>
              <h2
                id="onboarding-heading"
                className="text-2xl font-bold text-mc-ink dark:text-mc-ink tracking-tight"
              >
                Start with a quick win
              </h2>
              <p className="text-sm text-mc-sub dark:text-mc-sub">
                {selectedModuleHasCards
                  ? `Active recall works best in short bursts. Try 3 curated ${selectedModule} cards right now, or head straight into your calm daily dashboard.`
                  : hasAnyWarmupCards
                    ? `No ${selectedModule} cards are loaded yet, so your 3-card warm-up will pull from curated built-in MBBS cards${fallbackModule ? ` (${fallbackModule})` : ''} while keeping All Modules ready on Home.`
                    : `Your ${selectedModule} workspace is fresh and empty. Upload a lecture PDF, import a JSON deck, or jump straight into your dashboard.`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() =>
                  onComplete({
                    module: selectedModule,
                    examName: examName.trim() || `${selectedModule} End-of-Block`,
                    examDate,
                    startWarmup: true,
                  })
                }
                className="group text-left p-5 rounded-2xl mc-btn-primary transition-colors flex flex-col justify-between min-h-[136px] cursor-pointer shadow-xs"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 mb-3">
                  <Play className="w-5 h-5 fill-current" />
                </span>
                <div>
                  <span className="block text-base font-bold leading-snug">
                    {hasAnyWarmupCards ? 'Start 3-Card Warm-Up' : 'Upload or Create Cards'}
                  </span>
                  <span className="block text-xs text-white/85 mt-1">
                    {selectedModuleHasCards
                      ? `Launches 3 ${selectedModule} cards in ~90 seconds`
                      : hasAnyWarmupCards
                        ? `Uses curated built-in${fallbackModule ? ` ${fallbackModule}` : ''} cards (~90 seconds)`
                        : 'Open Create Studio to add your first deck'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onComplete({
                    module: selectedModule,
                    examName: examName.trim() || `${selectedModule} End-of-Block`,
                    examDate,
                    startWarmup: false,
                  })
                }
                className="group text-left p-5 rounded-2xl bg-mc-panel hover:bg-mc-well dark:bg-mc-card dark:hover:bg-mc-raised border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink transition-colors flex flex-col justify-between min-h-[136px] cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl mc-pill-sky mb-3">
                  <LayoutDashboard className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-base font-bold leading-snug">
                    Explore My Dashboard
                  </span>
                  <span className="block text-xs text-mc-sub dark:text-mc-sub mt-1">
                    See due queue, weak lectures & formats
                  </span>
                </div>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[40px] px-3 py-2 rounded-xl text-sm font-medium text-mc-sub hover:text-mc-ink dark:text-mc-sub dark:hover:text-mc-ink inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to block selection
              </button>
              <span className="text-xs text-mc-muted dark:text-mc-muted">
                Educational revision only
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
