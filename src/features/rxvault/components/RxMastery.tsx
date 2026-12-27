import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Download,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type { ModuleId, StudyCard } from '../../../types/medchamp';
import { COUNTER_CASES } from '../data/cases';
import { DRUGS } from '../data/drugs';
import type { CaseAttemptRecord, DrugEntry } from '../types';
import {
  prepareWeakDrugsForMedChampDeck,
  type WeakDrugSyncSummary,
} from '../utils/medchampDeckBridge';
import { DrugDetailModal } from './DrugDetailModal';

interface MedChampClozeCard {
  id: string;
  deck: string;
  drugId: string;
  genericName: string;
  category: 'MOA' | 'Red-Flag ADR' | 'DDI' | 'Contraindication';
  tags: string[];
  text: string;
}

function buildClozeCardsForDrugs(drugs: DrugEntry[]): MedChampClozeCard[] {
  const cards: MedChampClozeCard[] = [];

  for (const drug of drugs) {
    const baseTags = [
      'RxVault',
      'Pharmacology',
      ...drug.systems.map((s) => s.replace(/\s+/g, '_')),
    ];

    cards.push({
      id: `${drug.id}-moa`,
      deck: 'RxVault Weak Drugs',
      drugId: drug.id,
      genericName: drug.genericName,
      category: 'MOA',
      tags: [...baseTags, 'MOA'],
      text: `**${drug.genericName}** (${drug.class}) — Mechanism of Action: {{c1::${drug.moaPD}}}`,
    });

    if (drug.adrs.redFlag.length > 0) {
      cards.push({
        id: `${drug.id}-red-flag-adr`,
        deck: 'RxVault Weak Drugs',
        drugId: drug.id,
        genericName: drug.genericName,
        category: 'Red-Flag ADR',
        tags: [...baseTags, 'ADR', 'RedFlag'],
        text: `Red-flag adverse effect(s) of **${drug.genericName}**: {{c1::${drug.adrs.redFlag.join('; ')}}}`,
      });
    }

    if (drug.ddis.length > 0) {
      const topDdi = drug.ddis[0];
      cards.push({
        id: `${drug.id}-ddi`,
        deck: 'RxVault Weak Drugs',
        drugId: drug.id,
        genericName: drug.genericName,
        category: 'DDI',
        tags: [...baseTags, 'DDI', topDdi.severity],
        text: `Major interaction with **${drug.genericName}**: {{c1::${topDdi.interactingDrug}}} — ${topDdi.mechanism} (Action: {{c2::${topDdi.management}}})`,
      });
    }

    if (drug.contraindications.length > 0) {
      cards.push({
        id: `${drug.id}-ci`,
        deck: 'RxVault Weak Drugs',
        drugId: drug.id,
        genericName: drug.genericName,
        category: 'Contraindication',
        tags: [...baseTags, 'Contraindication'],
        text: `Key contraindication(s) for **${drug.genericName}**: {{c1::${drug.contraindications.join('; ')}}}`,
      });
    }
  }

  return cards;
}

export interface RxMasteryProps {
  drugs?: readonly DrugEntry[];
  weakDrugIds: string[];
  caseAttempts: Record<string, CaseAttemptRecord>;
  totalDangerousErrors: number;
  onToggleWeak: (drugId: string) => void;
  onMarkMastered: (drugId: string) => void;
  onRetryCase: (caseIndex: number) => void;
  onResetProgress: () => void;
  existingMedChampCards?: readonly StudyCard[];
  activeModule?: ModuleId;
  ownerUid?: string | null;
  onAddMedChampCards?: (cards: StudyCard[]) => void;
  onDrillMedChampCards?: (title: string, cards: StudyCard[]) => void;
  onOpenLibrary?: () => void;
}

export function RxMastery({
  drugs = DRUGS,
  weakDrugIds,
  caseAttempts,
  totalDangerousErrors,
  onToggleWeak,
  onMarkMastered,
  onRetryCase,
  onResetProgress,
  existingMedChampCards = [],
  activeModule = 'CVS',
  ownerUid = null,
  onAddMedChampCards,
  onDrillMedChampCards,
  onOpenLibrary,
}: RxMasteryProps) {
  const [selectedDrug, setSelectedDrug] = useState<DrugEntry | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [syncNotice, setSyncNotice] = useState<{
    summary: WeakDrugSyncSummary;
    syncedToCloud: boolean;
  } | null>(null);

  const drugMap = useMemo(
    () => new Map<string, DrugEntry>(drugs.map((d) => [d.id, d])),
    [drugs],
  );
  const weakDrugSet = useMemo(() => new Set(weakDrugIds), [weakDrugIds]);

  const weakDrugs = useMemo(
    () =>
      weakDrugIds
        .map((id) => drugMap.get(id))
        .filter((drug): drug is DrugEntry => Boolean(drug)),
    [drugMap, weakDrugIds],
  );

  const stats = useMemo(() => {
    const totalCases = COUNTER_CASES.length;
    const attemptedEntries = Object.values(caseAttempts);
    const attemptedCount = attemptedEntries.length;
    const masteredCount = COUNTER_CASES.filter((c) => {
      const attempt = caseAttempts[c.id];
      return attempt && (attempt.lastVerdict === 'SAFE_OPTIMAL' || attempt.bestScore >= 90);
    }).length;
    const safeRate =
      attemptedCount > 0 ? Math.round((masteredCount / attemptedCount) * 100) : 0;

    return {
      totalCases,
      attemptedCount,
      masteredCount,
      safeRate,
    };
  }, [caseAttempts]);

  const missedOrUnsolvedCases = useMemo(
    () =>
      COUNTER_CASES.map((c, index) => ({
        caseData: c,
        index,
        attempt: caseAttempts[c.id],
      })).filter(({ attempt }) => {
        if (!attempt) return true;
        return attempt.lastVerdict !== 'SAFE_OPTIMAL' && attempt.bestScore < 90;
      }),
    [caseAttempts],
  );

  const handleExportJson = () => {
    const cards = buildClozeCardsForDrugs(weakDrugs);
    const payload = {
      source: 'RxVault',
      format: 'medchamp-v2-cloze-v1',
      exportedAt: new Date().toISOString(),
      weakDrugCount: weakDrugs.length,
      cardCount: cards.length,
      cards,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.download = `rxvault-weak-drugs-medchamp-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleAddWeakDrugsToMedChamp = () => {
    if (!onAddMedChampCards || weakDrugs.length === 0) return;
    const summary = prepareWeakDrugsForMedChampDeck({
      weakDrugs,
      existingCards: existingMedChampCards,
      ownerUid,
      fallbackModule: activeModule,
    });
    if (summary.cardsToAdd.length > 0) {
      onAddMedChampCards(summary.cardsToAdd);
    }
    setSyncNotice({
      summary,
      syncedToCloud: Boolean(ownerUid),
    });
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmingReset(false);
    setSyncNotice(null);
  };

  return (
    <section aria-label="My Weak Drugs and Mastery" className="space-y-4">
      {/* Header + Send to MedChamp / Export / Reset Actions */}
      <div className="mc-card flex flex-col gap-3 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between sm:p-5">
        <div className="min-w-0">
          <h2 className="text-base font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF]">
            My Weak Drugs &amp; Mastery
          </h2>
          <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
            Track local revision progress, send weak drugs straight to your
            MedChamp deck, or export cloze JSON.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap lg:shrink-0">
          {onAddMedChampCards && (
            <button
              type="button"
              disabled={weakDrugs.length === 0}
              onClick={handleAddWeakDrugsToMedChamp}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl mc-btn-primary px-3 py-1.5 text-xs font-semibold whitespace-nowrap shadow-xs transition-colors disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Add Weak Drugs to MedChamp
            </button>
          )}

          <button
            type="button"
            disabled={weakDrugs.length === 0}
            onClick={handleExportJson}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl mc-pill-sky px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors hover:brightness-[0.97] disabled:cursor-not-allowed disabled:opacity-45 dark:hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Export JSON
          </button>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#3C587A] transition-colors hover:border-rose-500/40 hover:text-rose-600 dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:border-rose-400/40 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-50 px-2.5 py-1 dark:border-rose-400/35 dark:bg-rose-500/15">
              <span className="text-xs font-semibold whitespace-nowrap text-rose-700 dark:text-rose-200">
                Clear all data?
              </span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-8 cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-8 cursor-pointer rounded-lg border border-[#C7DDF6] bg-white px-2.5 py-1 text-xs font-medium text-[#3C587A] hover:bg-[#EAF3FE] dark:border-[#32548A] dark:bg-[#122138] dark:text-[#C2D6F2]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sync Confirmation Banner */}
      {syncNotice && (
        <div
          role="status"
          aria-live="polite"
          className={`flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between ${
            syncNotice.summary.addedCardCount > 0 ? 'mc-pill-sage' : 'mc-pill-sky'
          }`}
        >
          <div className="flex items-start gap-2.5 text-xs font-medium">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              {syncNotice.summary.addedCardCount > 0 ? (
                <p>
                  <strong>
                    Added {syncNotice.summary.addedCardCount} flashcard
                    {syncNotice.summary.addedCardCount === 1 ? '' : 's'}
                  </strong>{' '}
                  from {syncNotice.summary.addedDrugCount} weak drug
                  {syncNotice.summary.addedDrugCount === 1 ? '' : 's'}{' '}
                  {syncNotice.syncedToCloud
                    ? 'to your synced MedChamp deck'
                    : 'to your local MedChamp deck'}
                  {syncNotice.summary.skippedDuplicateDrugCount > 0
                    ? ` (${syncNotice.summary.skippedDuplicateDrugCount} already in deck skipped).`
                    : '.'}
                </p>
              ) : (
                <p>
                  All {syncNotice.summary.totalWeakDrugCount} weak drug
                  {syncNotice.summary.totalWeakDrugCount === 1 ? '' : 's'} are
                  already in your MedChamp deck —{' '}
                  <strong>0 duplicates added</strong>.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
            {onDrillMedChampCards && syncNotice.summary.allDeckCards.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onDrillMedChampCards(
                    'RxVault Weak Drugs Drill',
                    syncNotice.summary.allDeckCards,
                  )
                }
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl mc-btn-primary px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Drill Now ({syncNotice.summary.allDeckCards.length})
              </button>
            )}
            {onOpenLibrary && (
              <button
                type="button"
                onClick={onOpenLibrary}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-current/20 bg-white/75 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-white dark:bg-[#0E1B30]/60 dark:hover:bg-[#0E1B30]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Open Library
              </button>
            )}
            <button
              type="button"
              onClick={() => setSyncNotice(null)}
              aria-label="Dismiss deck sync notification"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="mc-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Cases Mastered
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-[#13294B] dark:text-[#EDF4FF]">
            {stats.masteredCount}{' '}
            <span className="text-sm font-medium text-[#4C688C] dark:text-[#96B2D6]">
              / {stats.totalCases}
            </span>
          </p>
        </div>

        <div className="mc-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Safe Prescribing Rate
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-[#13294B] dark:text-[#EDF4FF]">
            {stats.safeRate}%
          </p>
          <p className="mt-0.5 text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
            {stats.attemptedCount} case{stats.attemptedCount === 1 ? '' : 's'}{' '}
            attempted
          </p>
        </div>

        <div className="mc-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
            <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
            Dangerous Errors
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-[#13294B] dark:text-[#EDF4FF]">
            {totalDangerousErrors}
          </p>
          <p className="mt-0.5 text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
            Lifetime traps triggered
          </p>
        </div>

        <div className="mc-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Weak Drugs
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-[#13294B] dark:text-[#EDF4FF]">
            {weakDrugs.length}
          </p>
          <p className="mt-0.5 text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
            Flagged for revision
          </p>
        </div>
      </div>

      {/* Weak Drugs List */}
      <div className="mc-card rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Weak Drugs List ({weakDrugs.length})
          </h3>
          {weakDrugs.length > 0 && (
            <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
              Click a drug to review full monograph
            </span>
          )}
        </div>

        {weakDrugs.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#C7DDF6] bg-[#F5FAFF] px-4 py-8 text-center dark:border-[#32548A] dark:bg-[#0E1B30]/70">
            <BookmarkCheck
              className="mx-auto h-6 w-6 text-emerald-500"
              aria-hidden="true"
            />
            <p className="mt-2 text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
              No weak drugs flagged right now
            </p>
            <p className="mt-1 text-xs text-[#4C688C] dark:text-[#96B2D6]">
              Mark tricky drugs from the Archive or complete Pharmacy Counter
              cases — any missed drugs will appear here automatically.
            </p>
          </div>
        ) : (
          <ul className="mt-3.5 space-y-2.5">
            {weakDrugs.map((drug) => (
              <li
                key={drug.id}
                className="flex flex-col gap-3 rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#26416B] dark:bg-[#0E1B30]/80"
              >
                <button
                  type="button"
                  onClick={() => setSelectedDrug(drug)}
                  className="min-w-0 flex-1 cursor-pointer text-left"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#13294B] transition-colors hover:text-[#1D4ED8] dark:text-[#EDF4FF] dark:hover:text-[#82B8FF]">
                      {drug.genericName}
                    </span>
                    <span className="inline-flex items-center rounded-full mc-pill-sky px-2 py-0.5 text-[10px] font-semibold">
                      {drug.systems[0]}
                    </span>
                    <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                      {drug.class}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                    {drug.summary}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onMarkMastered(drug.id)}
                  className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl mc-pill-sage px-3.5 py-2 text-xs font-semibold transition-colors hover:brightness-[0.97] dark:hover:brightness-110"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Mark Mastered
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Missed / Unsolved Cases */}
      <div className="mc-card rounded-2xl p-4 sm:p-5">
        <h3 className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF]">
          Missed / Unsolved Cases ({missedOrUnsolvedCases.length})
        </h3>

        {missedOrUnsolvedCases.length === 0 ? (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-50/70 px-4 py-6 text-center dark:border-emerald-400/30 dark:bg-emerald-500/10">
            <ShieldCheck
              className="mx-auto h-6 w-6 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <p className="mt-2 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              All 10 Pharmacy Counter cases mastered!
            </p>
          </div>
        ) : (
          <ul className="mt-3.5 space-y-2.5">
            {missedOrUnsolvedCases.map(({ caseData, index, attempt }) => {
              let statusLabel = 'Not Attempted';
              let statusClass =
                'border-[#C7DDF6] bg-[#EAF3FE] text-[#3C587A] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2]';

              if (attempt?.lastVerdict === 'DANGEROUS_ERROR') {
                statusLabel = 'Dangerous Error';
                statusClass =
                  'border-rose-500/30 bg-rose-500/12 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200';
              } else if (attempt?.lastVerdict === 'SUBOPTIMAL') {
                statusLabel = 'Suboptimal';
                statusClass =
                  'border-amber-500/30 bg-amber-500/12 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/20 dark:text-amber-200';
              }

              return (
                <li
                  key={caseData.id}
                  className="flex flex-col gap-3 rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#26416B] dark:bg-[#0E1B30]/80"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-[#82B8FF]">
                        Case {caseData.caseNumber}
                      </span>
                      <span className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                        {caseData.title}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusClass}`}
                      >
                        {attempt?.lastVerdict === 'DANGEROUS_ERROR' && (
                          <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                        )}
                        {statusLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4C688C] dark:text-[#96B2D6]">
                      {caseData.system} · {caseData.difficulty}
                      {attempt
                        ? ` · Best Score: ${attempt.bestScore}/100 · ${attempt.attemptsCount} attempt${attempt.attemptsCount === 1 ? '' : 's'}`
                        : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRetryCase(index)}
                    className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl mc-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
                  >
                    Retry Case
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* DrugDetailModal reused directly */}
      <DrugDetailModal
        drug={selectedDrug}
        isWeak={selectedDrug ? weakDrugSet.has(selectedDrug.id) : false}
        onToggleWeak={onToggleWeak}
        onClose={() => setSelectedDrug(null)}
      />
    </section>
  );
}
