import { BookmarkCheck, RotateCcw } from 'lucide-react';

export function WeakDrugsPlaceholder() {
  return (
    <section
      aria-label="My Weak Drugs"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors dark:border-slate-400/20 dark:bg-[#162847] sm:p-8"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
          <RotateCcw className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          No weak drugs tracked yet
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A9BDD8]">
          Once you start practicing cases in Pharmacy Counter or bookmarking
          tricky monographs in the Archive, drugs that need extra revision will
          be collected here automatically on this device.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F9FAFD] px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-400/20 dark:bg-[#10203A]/70 dark:text-[#A9BDD8]">
          <BookmarkCheck className="h-3.5 w-3.5 text-[#4F86E8]" aria-hidden="true" />
          Stored locally only (`rxvault_state_v1`)
        </div>

        <p className="mt-6 text-xs text-slate-400 dark:text-slate-400/80">
          Phase 1 shell ready — progress tracking activates in later phases.
        </p>
      </div>
    </section>
  );
}
