import { AlertTriangle, ClipboardCheck, Stethoscope } from 'lucide-react';

export function CounterPlaceholder() {
  return (
    <section
      aria-label="Pharmacy Counter Simulator"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors dark:border-slate-400/20 dark:bg-[#162847] sm:p-8"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F86E8]/12 text-[#4F86E8] dark:bg-[#4F86E8]/20 dark:text-[#7BA7F2]">
          <Stethoscope className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Pharmacy Counter Simulator
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A9BDD8]">
          Interactive clinical vignettes will appear here. You&apos;ll screen
          patient allergies, comorbidities, pregnancy/pediatric status, and
          major DDIs with deterministic grading and structured feedback.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-[#F9FAFD] p-3.5 dark:border-slate-400/15 dark:bg-[#10203A]/70">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Safety Checks
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-[#A9BDD8]">
              Allergies, organ impairment, pregnancy, pediatrics &amp; CYP DDIs.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-[#F9FAFD] p-3.5 dark:border-slate-400/15 dark:bg-[#10203A]/70">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Deterministic Grading
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-[#A9BDD8]">
              Rule-based scoring with counseling checklist and exam pearls.
            </p>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400 dark:text-slate-400/80">
          Phase 1 shell ready — clinical cases &amp; grader coming next.
        </p>
      </div>
    </section>
  );
}
