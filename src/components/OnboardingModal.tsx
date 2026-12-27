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
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF]/80 dark:bg-[#0E1B30]/80">
          <div className="flex items-center gap-3">
            <img
              src="/icon-192.png"
              alt="MedChamp logo"
              className="w-7 h-7 rounded-lg object-cover border border-[#C7DDF6] dark:border-[#32548A] shrink-0"
            />
            <span className="text-xs font-semibold tracking-wide text-[#4C688C] dark:text-[#96B2D6]">
              Step {step} of 2
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-1.5 w-8 rounded-full transition-colors ${
                  step >= 1 ? 'bg-[#4F86E8]' : 'bg-[#D2E4F8] dark:bg-[#26416B]'
                }`}
              />
              <span
                className={`h-1.5 w-8 rounded-full transition-colors ${
                  step === 2 ? 'bg-[#4F86E8]' : 'bg-[#D2E4F8] dark:bg-[#26416B]'
                }`}
              />
            </div>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close onboarding"
              className="min-h-[40px] min-w-[40px] -mr-2 flex items-center justify-center rounded-xl text-[#4C688C] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#96B2D6] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {step === 1 ? (
          <div className="p-6 sm:p-7 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                Welcome to MedChamp
              </p>
              <h2
                id="onboarding-heading"
                className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight"
              >
                Which block are you revising right now?
              </h2>
              <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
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
                        : 'bg-[#F5FAFF] text-[#13294B] hover:bg-[#EAF3FE] border-[#C7DDF6] dark:bg-[#122138] dark:text-[#C2D6F2] dark:hover:bg-[#1E3557] dark:border-[#26416B]'
                    }`}
                  >
                    {modId}
                  </button>
                );
              })}
            </div>

            {selectedInfo && (
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                Selected:{' '}
                <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF]">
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
                  className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1.5"
                >
                  Exam name (optional)
                </label>
                <input
                  id="onboard-exam-name"
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder={`${selectedModule} End-of-Block`}
                  className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#26416B] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
                />
              </div>
              <div>
                <label
                  htmlFor="onboard-exam-date"
                  className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1.5"
                >
                  Exam date (optional)
                </label>
                <input
                  id="onboard-exam-date"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#26416B] text-[#13294B] dark:text-[#EDF4FF] focus:outline-none focus:ring-2 focus:ring-[#4F86E8]/40 tabular-nums"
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
                className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight"
              >
                Start with a quick win
              </h2>
              <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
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
                className="group text-left p-5 rounded-2xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#122138] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] transition-colors flex flex-col justify-between min-h-[136px] cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl mc-pill-sky mb-3">
                  <LayoutDashboard className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-base font-bold leading-snug">
                    Explore My Dashboard
                  </span>
                  <span className="block text-xs text-[#3C587A] dark:text-[#C2D6F2] mt-1">
                    See due queue, weak lectures & formats
                  </span>
                </div>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[40px] px-3 py-2 rounded-xl text-sm font-medium text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to block selection
              </button>
              <span className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                Educational revision only
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
