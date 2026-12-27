import { BookOpen, Search, ShieldCheck, Sparkles } from 'lucide-react';

export function ArchivePlaceholder() {
  return (
    <section
      aria-label="Pharmacology Archive"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors dark:border-slate-400/20 dark:bg-[#162847] sm:p-8"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F86E8]/12 text-[#4F86E8] dark:bg-[#4F86E8]/20 dark:text-[#7BA7F2]">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Pharmacology Archive
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A9BDD8]">
          Structured, exam-focused drug monographs organized by body system will
          appear here in the next phase — covering MOA, ADME &amp; CYP notes,
          first-line indications, red-flag ADRs, DDIs, and exam pearls.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            First-line / Safe
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-amber-700 dark:text-amber-300">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            Caution / DDI
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-rose-700 dark:text-rose-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Contraindication / Red Flag
          </span>
        </div>

        <p className="mt-6 text-xs text-slate-400 dark:text-slate-400/80">
          Phase 1 shell ready — drug dataset coming in Phase 2.
        </p>
      </div>
    </section>
  );
}
