import { useEffect, useRef } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Ban,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  FlaskConical,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import type { DrugDDI, DrugEntry } from '../types';

interface DrugDetailModalProps {
  drug: DrugEntry | null;
  isWeak: boolean;
  onToggleWeak: (drugId: string) => void;
  onClose: () => void;
}

const SEVERITY_STYLES: Record<DrugDDI['severity'], string> = {
  major:
    'border-rose-500/30 bg-rose-500/12 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200',
  moderate:
    'border-amber-500/30 bg-amber-500/15 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/20 dark:text-amber-200',
  minor:
    'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-400/25 dark:bg-slate-700/40 dark:text-slate-200',
};

export function DrugDetailModal({
  drug,
  isWeak,
  onToggleWeak,
  onClose,
}: DrugDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!drug) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [drug, onClose]);

  if (!drug) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drug-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 md:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#091323]/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal (desktop) / Bottom-sheet drawer (mobile) */}
      <div className="relative z-10 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#C7DDF6] bg-[#F9FAFD] shadow-2xl sm:h-auto sm:max-h-[88vh] sm:max-w-3xl sm:rounded-3xl dark:border-[#32548A] dark:bg-[#0E1B30]">
        {/* Mobile drag handle indicator */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-[#C7DDF6] dark:bg-[#32548A]" />
        </div>

        {/* Sticky header */}
        <div className="border-b border-[#D2E4F8] bg-white/95 px-4 py-3.5 sm:px-6 sm:py-4 dark:border-[#26416B] dark:bg-[#122138]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {drug.systems.map((sys) => (
                  <span
                    key={sys}
                    className="inline-flex items-center rounded-full mc-pill-sky px-2.5 py-0.5 text-[11px] font-semibold"
                  >
                    {sys}
                  </span>
                ))}
                <span className="inline-flex items-center rounded-full border border-[#C7DDF6] bg-[#F5FAFF] px-2.5 py-0.5 text-[11px] font-medium text-[#3C587A] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2]">
                  {drug.class}
                </span>
                {drug.isPrototype && (
                  <span className="inline-flex items-center gap-1 rounded-full mc-pill-sage px-2.5 py-0.5 text-[11px] font-semibold">
                    Prototype
                  </span>
                )}
              </div>

              <h2
                id="drug-detail-title"
                className="mt-2 text-xl font-bold tracking-tight text-[#13294B] sm:text-2xl dark:text-[#EDF4FF]"
              >
                {drug.genericName}
              </h2>

              {drug.brandExamples && drug.brandExamples.length > 0 && (
                <p className="mt-0.5 text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Common names: {drug.brandExamples.join(' · ')}
                </p>
              )}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close monograph"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] text-[#3C587A] transition-colors hover:bg-[#EAF3FE] hover:text-[#13294B] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:bg-[#1E3557] dark:hover:text-[#EDF4FF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Action bar with Mark as Weak Drug toggle */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => onToggleWeak(drug.id)}
              aria-pressed={isWeak}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isWeak
                  ? 'mc-pill-blush hover:brightness-[0.97] dark:hover:brightness-110'
                  : 'border-[#C7DDF6] bg-[#F5FAFF] text-[#3C587A] hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:border-[#82B8FF]/60 dark:hover:text-[#EDF4FF]'
              }`}
            >
              {isWeak ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Marked as Weak Drug
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  Mark as Weak Drug
                </>
              )}
            </button>

            {drug.pk.halfLife && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4C688C] dark:text-[#96B2D6]">
                <Clock className="h-3.5 w-3.5 text-[#4F86E8] dark:text-[#82B8FF]" aria-hidden="true" />
                t½: {drug.pk.halfLife}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable monograph sections */}
        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 pt-4 pb-8 sm:px-6 sm:py-5">
          {/* 1. PD / Mechanism of Action */}
          <section className="rounded-xl border border-[#D7E3F4] bg-white/95 p-4 dark:border-[#26416B] dark:bg-[#122138]">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
              <FlaskConical className="h-4 w-4 text-[#4F86E8] dark:text-[#82B8FF]" aria-hidden="true" />
              Pharmacodynamics &amp; Mechanism of Action
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#13294B] dark:text-[#EDF4FF]">
              {drug.moaPD}
            </p>
          </section>

          {/* 2. PK (ADME + CYP450) */}
          <section className="rounded-xl border border-[#D7E3F4] bg-white/95 p-4 dark:border-[#26416B] dark:bg-[#122138]">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
              <Activity className="h-4 w-4 text-[#4F86E8] dark:text-[#82B8FF]" aria-hidden="true" />
              Pharmacokinetics (ADME &amp; CYP450)
            </h3>

            <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-lg border border-[#D2E4F8] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
                <dt className="text-[11px] font-semibold tracking-wide text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                  Absorption
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]">
                  {drug.pk.absorption}
                </dd>
              </div>
              <div className="rounded-lg border border-[#D2E4F8] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
                <dt className="text-[11px] font-semibold tracking-wide text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                  Distribution
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]">
                  {drug.pk.distribution}
                </dd>
              </div>
              <div className="rounded-lg border border-[#D2E4F8] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
                <dt className="text-[11px] font-semibold tracking-wide text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                  Metabolism
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]">
                  {drug.pk.metabolism}
                </dd>
              </div>
              <div className="rounded-lg border border-[#D2E4F8] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
                <dt className="text-[11px] font-semibold tracking-wide text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                  Elimination
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]">
                  {drug.pk.elimination}
                </dd>
              </div>
            </dl>

            <div className="mt-2.5 rounded-lg border border-amber-500/25 bg-amber-50/70 px-3 py-2.5 dark:border-amber-400/25 dark:bg-amber-500/10">
              <p className="text-xs leading-relaxed text-amber-900 dark:text-amber-100">
                <span className="font-semibold">CYP450 Notes: </span>
                {drug.pk.cypNotes}
              </p>
            </div>
          </section>

          {/* 3. Indications */}
          <section className="rounded-xl border border-[#D7E3F4] bg-white/95 p-4 dark:border-[#26416B] dark:bg-[#122138]">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Clinical Indications
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {drug.indications.map((indication) => (
                <li
                  key={indication}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[#13294B] dark:text-[#EDF4FF]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                  />
                  <span>{indication}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Common vs Red-Flag ADRs */}
          <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {/* Common ADRs */}
            <div className="rounded-xl border border-[#D7E3F4] bg-white/95 p-4 dark:border-[#26416B] dark:bg-[#122138]">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                <ShieldAlert className="h-4 w-4 text-[#4C688C] dark:text-[#96B2D6]" aria-hidden="true" />
                Common ADRs
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {drug.adrs.common.map((adr) => (
                  <li
                    key={adr}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C688C]/60 dark:bg-[#96B2D6]/60"
                    />
                    <span>{adr}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Red-Flag ADRs (Rose highlight) */}
            <div className="rounded-xl border border-rose-500/30 bg-rose-50/80 p-4 dark:border-rose-400/30 dark:bg-rose-500/10">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
                <AlertOctagon className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                Red-Flag ADRs
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {drug.adrs.redFlag.map((adr) => (
                  <li
                    key={adr}
                    className="flex items-start gap-2 text-xs leading-relaxed font-medium text-rose-900 dark:text-rose-100"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500"
                    />
                    <span>{adr}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 5. Drug-Drug Interactions (Amber highlight) */}
          <section className="rounded-xl border border-amber-500/30 bg-amber-50/75 p-4 dark:border-amber-400/25 dark:bg-amber-500/10">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Key Drug–Drug Interactions (DDIs)
            </h3>
            <div className="mt-3 space-y-2.5">
              {drug.ddis.map((ddi) => (
                <div
                  key={ddi.interactingDrug}
                  className="rounded-lg border border-amber-500/25 bg-white/85 p-3 dark:border-amber-400/20 dark:bg-[#10203A]/85"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">
                      {ddi.interactingDrug}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${SEVERITY_STYLES[ddi.severity]}`}
                    >
                      {ddi.severity}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {ddi.mechanism}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-amber-800 dark:text-amber-200">
                    Action: {ddi.management}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Contraindications */}
          <section className="rounded-xl border border-rose-500/25 bg-white/95 p-4 dark:border-rose-400/25 dark:bg-[#122138]">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
              <Ban className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              Contraindications
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {drug.contraindications.map((ci) => (
                <li
                  key={ci}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500"
                  />
                  <span>{ci}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Antidote & Monitoring */}
          <section className="rounded-xl border border-emerald-500/25 bg-emerald-50/60 p-4 dark:border-emerald-400/25 dark:bg-emerald-500/10">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
              <Stethoscope className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Antidote &amp; Clinical Monitoring
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:text-emerald-100">
              {drug.antidoteOrMonitoring}
            </p>
          </section>

          {/* 8. Exam Pearl */}
          <section className="rounded-xl mc-pill-sky p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              MBBS Exam Pearl
            </h3>
            <p className="mt-2 text-xs leading-relaxed font-medium text-[#13294B] sm:text-sm dark:text-[#EDF4FF]">
              {drug.examPearl}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
