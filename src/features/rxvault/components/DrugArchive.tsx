import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { DRUGS, DRUG_SYSTEMS } from '../data/drugs';
import type { DrugEntry, DrugSystem } from '../types';
import { DrugDetailModal } from './DrugDetailModal';
import { DrugImportModal } from './DrugImportModal';

type SystemFilter = 'All' | DrugSystem;

const SYSTEM_FILTERS: readonly SystemFilter[] = ['All', ...DRUG_SYSTEMS];

function matchesQuery(drug: DrugEntry, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;

  const searchableParts: string[] = [
    drug.genericName,
    drug.class,
    drug.summary,
    drug.moaPD,
    drug.antidoteOrMonitoring,
    drug.examPearl,
    ...drug.systems,
    ...(drug.block ? [drug.block] : []),
    ...(drug.brandExamples ?? []),
    ...drug.indications,
    ...drug.adrs.common,
    ...drug.adrs.redFlag,
    ...drug.contraindications,
    ...(drug.highYieldTags ?? []),
    ...drug.ddis.map((d) => d.interactingDrug),
  ];

  return searchableParts.some((part) =>
    part.toLowerCase().includes(normalizedQuery),
  );
}

export interface DrugArchiveProps {
  drugs?: readonly DrugEntry[];
  initialDrugIntent?: {
    drugId?: string;
    query?: string;
    token: number;
  } | null;
  seedDrugCount?: number;
  customDrugCount?: number;
  weakDrugIds?: Set<string>;
  onToggleWeak?: (drugId: string) => void;
  onImportDrugs?: (newDrugs: DrugEntry[]) => void;
  onResetToSeed?: () => void;
}

export function DrugArchive({
  drugs = DRUGS,
  initialDrugIntent = null,
  seedDrugCount = DRUGS.length,
  customDrugCount = 0,
  weakDrugIds: controlledWeakIds,
  onToggleWeak: controlledToggleWeak,
  onImportDrugs,
  onResetToSeed,
}: DrugArchiveProps = {}) {
  const [query, setQuery] = useState('');
  const [activeSystem, setActiveSystem] = useState<SystemFilter>('All');
  const [prototypesOnly, setPrototypesOnly] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<DrugEntry | null>(null);
  const lastIntentTokenRef = useRef<number | null>(null);

  useEffect(() => {
    if (!initialDrugIntent) return;
    if (lastIntentTokenRef.current === initialDrugIntent.token) return;
    lastIntentTokenRef.current = initialDrugIntent.token;
    setActiveSystem('All');
    setPrototypesOnly(false);
    if (typeof initialDrugIntent.query === 'string') {
      setQuery(initialDrugIntent.query);
    }
    if (initialDrugIntent.drugId) {
      const match = drugs.find((d) => d.id === initialDrugIntent.drugId);
      if (match) setSelectedDrug(match);
    }
  }, [initialDrugIntent, drugs]);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [localWeakDrugIds, setLocalWeakDrugIds] = useState<Set<string>>(
    () => new Set(),
  );

  const weakDrugIds = controlledWeakIds ?? localWeakDrugIds;

  const systemCounts = useMemo(() => {
    const counts = { All: drugs.length } as Record<SystemFilter, number>;
    for (const sys of DRUG_SYSTEMS) {
      counts[sys] = 0;
    }
    for (const drug of drugs) {
      for (const sys of drug.systems) {
        counts[sys] = (counts[sys] ?? 0) + 1;
      }
    }
    return counts;
  }, [drugs]);

  const prototypeCount = useMemo(
    () => drugs.filter((drug) => drug.isPrototype).length,
    [drugs],
  );

  const filteredDrugs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return drugs.filter((drug) => {
      if (prototypesOnly && !drug.isPrototype) return false;
      const matchesSystem =
        activeSystem === 'All' || drug.systems.includes(activeSystem);
      if (!matchesSystem) return false;
      return matchesQuery(drug, normalizedQuery);
    });
  }, [drugs, query, activeSystem, prototypesOnly]);

  const handleToggleWeak = (drugId: string) => {
    if (controlledToggleWeak) {
      controlledToggleWeak(drugId);
      return;
    }
    setLocalWeakDrugIds((prev) => {
      const next = new Set(prev);
      if (next.has(drugId)) {
        next.delete(drugId);
      } else {
        next.add(drugId);
      }
      return next;
    });
  };

  const resetFilters = () => {
    setQuery('');
    setActiveSystem('All');
    setPrototypesOnly(false);
  };

  const handleImportSuccess = (newDrugs: DrugEntry[]) => {
    if (onImportDrugs) {
      onImportDrugs(newDrugs);
    }
    setImportNotice(
      `Imported ${newDrugs.length} new drug${newDrugs.length === 1 ? '' : 's'} into your local Archive.`,
    );
  };

  const handleResetSeed = () => {
    if (onResetToSeed) {
      onResetToSeed();
    }
    setActiveSystem('All');
    setImportNotice(`Formulary reset to the ${seedDrugCount} built-in seed drugs.`);
  };

  return (
    <section aria-label="Pharmacology Archive" className="space-y-4">
      {/* Search & System Filter Controls */}
      <div className="mc-card rounded-2xl p-4 sm:p-5 transition-colors">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-base font-bold tracking-tight text-mc-ink dark:text-mc-ink">
              Pharmacology Archive
            </h2>
            <p className="text-xs text-mc-sub dark:text-mc-sub">
              Search by generic name, class, indication, or ADR — click any drug
              for full monograph.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {weakDrugIds.size > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full mc-pill-blush px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                <Bookmark className="h-3 w-3 fill-current" aria-hidden="true" />
                {weakDrugIds.size} weak
              </span>
            )}
            <span className="inline-flex items-center rounded-full border border-mc-line-strong bg-mc-panel px-2.5 py-1 text-[11px] font-medium tabular-nums text-mc-sub dark:border-mc-line-strong dark:bg-mc-panel dark:text-mc-sub">
              {filteredDrugs.length} of {drugs.length} drugs
            </span>
            {onImportDrugs && (
              <button
                type="button"
                onClick={() => setIsImportOpen(true)}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl mc-pill-sky px-3 py-1.5 text-xs font-semibold transition-colors hover:brightness-[0.97] dark:hover:brightness-110"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Import Drug Pack</span>
                {customDrugCount > 0 && (
                  <span className="rounded-full bg-mc-accent/20 px-1.5 py-0.25 text-[10px] font-bold tabular-nums">
                    +{customDrugCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Dismissible import / seed reset notice */}
        {importNotice && (
          <div
            role="status"
            className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/85 px-3 py-2 text-xs font-medium text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/12 dark:text-emerald-200"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              {importNotice}
            </span>
            <button
              type="button"
              onClick={() => setImportNotice(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Instant search bar */}
        <div className="relative mt-3.5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-mc-muted dark:text-mc-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. Warfarin, CYP2C9, anaphylaxis, hyperkalemia, cough..."
            aria-label="Search drugs by name, class, indication, or ADR"
            className="min-h-11 w-full rounded-xl border border-mc-line-strong bg-mc-panel py-2.5 pr-11 pl-10 text-sm text-mc-ink placeholder:text-mc-muted focus:border-mc-accent focus:ring-2 focus:ring-mc-accent/25 focus:outline-none dark:border-mc-line-strong dark:bg-mc-panel dark:text-mc-ink dark:placeholder:text-mc-muted/80"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-mc-muted hover:bg-mc-well hover:text-mc-ink dark:text-mc-muted dark:hover:bg-mc-raised dark:hover:text-mc-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* System filter pills */}
        <div
          role="group"
          aria-label="Filter by clinical system"
          className="mc-no-scrollbar -mx-1 mt-3 flex gap-1.5 overflow-x-auto px-1 py-0.5 sm:flex-wrap sm:overflow-visible"
        >
          {SYSTEM_FILTERS.map((system) => {
            const isActive = activeSystem === system;
            return (
              <button
                key={system}
                type="button"
                onClick={() => setActiveSystem(system)}
                aria-pressed={isActive}
                className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-mc-accent mc-btn-primary shadow-xs'
                    : 'border-mc-line-strong bg-mc-panel text-mc-sub hover:border-mc-accent/60 hover:text-mc-link dark:border-mc-line-strong dark:bg-mc-panel dark:text-mc-sub dark:hover:border-mc-link/60 dark:hover:text-mc-ink'
                }`}
              >
                <span>{system}</span>
                <span
                  className={`rounded-full px-1.5 py-0.25 text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-mc-well text-mc-muted dark:bg-mc-well dark:text-mc-muted'
                  }`}
                >
                  {systemCounts[system]}
                </span>
              </button>
            );
          })}

          {prototypeCount > 0 && (
            <button
              type="button"
              onClick={() => setPrototypesOnly((prev) => !prev)}
              aria-pressed={prototypesOnly}
              className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                prototypesOnly
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-[#B9E2CC] bg-[#ECFBF2] text-[#1E6040] hover:border-emerald-500/60 dark:border-[#245340] dark:bg-[#122D25] dark:text-[#9BE2BD]'
              }`}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Prototypes</span>
              <span
                className={`rounded-full px-1.5 py-0.25 text-[10px] font-semibold tabular-nums ${
                  prototypesOnly
                    ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                    : 'bg-emerald-600/12 text-[#1E6040] dark:bg-emerald-400/15 dark:text-[#9BE2BD]'
                }`}
              >
                {prototypeCount}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Drug Cards Grid */}
      {filteredDrugs.length === 0 ? (
        <div className="mc-card rounded-2xl px-6 py-12 text-center">
          <p className="text-sm font-semibold text-mc-ink dark:text-mc-ink">
            No drugs match &ldquo;{query}&rdquo;
            {activeSystem !== 'All' ? ` in ${activeSystem}` : ''}
          </p>
          <p className="mt-1 text-xs text-mc-muted dark:text-mc-muted">
            Try searching a different generic name, indication, or side effect,
            or switch back to All systems.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-10 cursor-pointer items-center rounded-xl mc-btn-primary px-4 py-2 text-xs font-semibold transition-colors"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDrugs.map((drug) => {
            const isWeak = weakDrugIds.has(drug.id);
            return (
              <button
                key={drug.id}
                type="button"
                onClick={() => setSelectedDrug(drug)}
                className="group mc-card flex cursor-pointer flex-col rounded-2xl p-4 text-left transition-all hover:border-mc-accent dark:hover:border-mc-link dark:hover:bg-mc-panel"
              >
                {/* Top row: System tag(s) + Weak flag */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {drug.systems.map((sys, idx) => (
                      <span
                        key={sys}
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          idx === 0
                            ? 'mc-pill-sky'
                            : 'border border-mc-line-strong bg-mc-panel text-mc-sub dark:border-mc-line-strong dark:bg-mc-well dark:text-mc-sub'
                        }`}
                      >
                        {sys}
                      </span>
                    ))}
                    {drug.isPrototype && (
                      <span className="inline-flex items-center gap-0.5 rounded-full mc-pill-sage px-2 py-0.5 text-[10px] font-semibold">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        Prototype
                      </span>
                    )}
                  </div>

                  {isWeak && (
                    <span
                      title="Marked as Weak Drug"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full mc-pill-blush px-2 py-0.5 text-[10px] font-semibold"
                    >
                      <Bookmark
                        className="h-2.5 w-2.5 fill-current"
                        aria-hidden="true"
                      />
                      Weak
                    </span>
                  )}
                </div>

                {/* Drug generic name & class badge */}
                <h3 className="mt-2.5 text-base font-bold tracking-tight text-mc-ink transition-colors group-hover:text-mc-link dark:text-mc-ink dark:group-hover:text-mc-link">
                  {drug.genericName}
                </h3>
                <span className="mt-1 inline-flex w-fit items-center rounded-md bg-mc-well px-2 py-0.5 text-[11px] font-medium text-mc-sub dark:bg-mc-well dark:text-mc-muted">
                  {drug.class}
                </span>

                {/* 1-line high-yield summary */}
                <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-mc-sub dark:text-mc-sub">
                  {drug.summary}
                </p>

                {/* Subtle metadata footer */}
                <div className="mt-3.5 flex items-center justify-between border-t border-mc-line pt-2.5 text-[11px] dark:border-mc-line">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 font-medium text-rose-600 dark:text-rose-300">
                      <AlertOctagon className="h-3 w-3" aria-hidden="true" />
                      {drug.adrs.redFlag.length} red flag
                      {drug.adrs.redFlag.length === 1 ? '' : 's'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-300">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      {drug.ddis.length} DDI{drug.ddis.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 text-mc-muted transition-transform group-hover:translate-x-0.5 group-hover:text-mc-link dark:text-mc-muted dark:group-hover:text-mc-link"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detail Modal / Mobile Drawer */}
      <DrugDetailModal
        drug={selectedDrug}
        isWeak={selectedDrug ? weakDrugIds.has(selectedDrug.id) : false}
        onToggleWeak={handleToggleWeak}
        onClose={() => setSelectedDrug(null)}
      />

      {/* Bulk Drug Pack Importer Modal / Mobile Drawer */}
      {onImportDrugs && (
        <DrugImportModal
          isOpen={isImportOpen}
          existingDrugs={drugs}
          seedDrugCount={seedDrugCount}
          customDrugCount={customDrugCount}
          onImport={handleImportSuccess}
          onResetToSeed={handleResetSeed}
          onClose={() => setIsImportOpen(false)}
        />
      )}
    </section>
  );
}
