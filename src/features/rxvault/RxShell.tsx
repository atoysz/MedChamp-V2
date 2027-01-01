import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import type { ModuleId, StudyCard } from '../../types/medchamp';
import type {
  DrugEntry,
  GradeResult,
  RxProgress,
  RxTabId,
  RxTheme,
} from './types';
import { DRUGS } from './data/drugs';
import { DrugArchive } from './components/DrugArchive';
import { PharmacyCounter } from './components/PharmacyCounter';
import { RxMastery } from './components/RxMastery';
import {
  loadRxProgress,
  mergeCustomDrugs,
  recordCaseAttempt,
  removeWeakDrugId,
  resetCustomDrugsToSeed,
  resetRxProgress,
  toggleWeakDrugId,
} from './utils/storage';

const TABS: Array<{
  id: RxTabId;
  label: string;
  shortLabel: string;
  icon: typeof BookOpen;
}> = [
  {
    id: 'archive',
    label: 'Pharmacology Archive',
    shortLabel: 'Archive',
    icon: BookOpen,
  },
  {
    id: 'counter',
    label: 'Pharmacy Counter',
    shortLabel: 'Counter',
    icon: Stethoscope,
  },
  {
    id: 'weak',
    label: 'Weak-Drug Tracker',
    shortLabel: 'Weak',
    icon: RotateCcw,
  },
];

export interface RxShellProps {
  /** Synced from MedChamp V2's active Light / Midnight Dark theme. */
  theme?: RxTheme;
  /** Optional command-palette or Home jump intent to open a specific RxVault tab/drug. */
  initialDrugIntent?: {
    drugId?: string;
    query?: string;
    tab?: RxTabId;
    token: number;
  } | null;
  /** Existing MedChamp V2 deck cards for deduplication when sending weak drugs. */
  existingMedChampCards?: readonly StudyCard[];
  /** Current MedChamp V2 module fallback for Emergency-only drugs. */
  activeModule?: ModuleId;
  /** Signed-in Firebase Auth UID (null when signed out / guest). */
  ownerUid?: string | null;
  /** Saves converted flashcards directly into MedChamp V2's custom deck store. */
  onAddMedChampCards?: (cards: StudyCard[]) => void;
  /** Launches MedChamp V2's StudyRunner directly on synced weak-drug flashcards. */
  onDrillMedChampCards?: (title: string, cards: StudyCard[]) => void;
  /** Navigates directly to MedChamp V2's Library tab. */
  onOpenLibrary?: () => void;
  /** Optional hook invoked whenever the user completes/grades a Pharmacy Counter case. */
  onCaseCompleted?: (result: GradeResult) => void;
}

const RXVAULT_SESSION_KEY = 'rxvault_session_v1';
const RXVAULT_COUNTER_DRAFT_KEY = 'rxvault_counter_draft_v1';

function loadRxSessionState(): { activeTab: RxTabId; targetCaseIndex: number } {
  if (typeof window === 'undefined') {
    return { activeTab: 'archive', targetCaseIndex: 0 };
  }
  try {
    const raw = window.sessionStorage.getItem(RXVAULT_SESSION_KEY);
    if (!raw) return { activeTab: 'archive', targetCaseIndex: 0 };
    const parsed = JSON.parse(raw) as {
      activeTab?: unknown;
      targetCaseIndex?: unknown;
    };
    const activeTab: RxTabId =
      parsed.activeTab === 'archive' ||
      parsed.activeTab === 'counter' ||
      parsed.activeTab === 'weak'
        ? parsed.activeTab
        : 'archive';
    const targetCaseIndex =
      typeof parsed.targetCaseIndex === 'number' &&
      Number.isInteger(parsed.targetCaseIndex) &&
      parsed.targetCaseIndex >= 0
        ? parsed.targetCaseIndex
        : 0;
    return { activeTab, targetCaseIndex };
  } catch {
    return { activeTab: 'archive', targetCaseIndex: 0 };
  }
}

export function RxShell({
  theme = 'light',
  initialDrugIntent = null,
  existingMedChampCards = [],
  activeModule = 'CVS',
  ownerUid = null,
  onAddMedChampCards,
  onDrillMedChampCards,
  onOpenLibrary,
  onCaseCompleted,
}: RxShellProps = {}) {
  const initialSession = useMemo(() => loadRxSessionState(), []);
  const [progress, setProgress] = useState<RxProgress>(() => loadRxProgress());
  const [activeTab, setActiveTab] = useState<RxTabId>(initialSession.activeTab);
  const [targetCaseIndex, setTargetCaseIndex] = useState(
    initialSession.targetCaseIndex,
  );
  const [counterMountKey, setCounterMountKey] = useState(0);

  useEffect(() => {
    if (!initialDrugIntent) return;
    if (initialDrugIntent.tab) {
      setActiveTab(initialDrugIntent.tab);
    } else if (initialDrugIntent.drugId || initialDrugIntent.query) {
      setActiveTab('archive');
    }
  }, [initialDrugIntent]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(
        RXVAULT_SESSION_KEY,
        JSON.stringify({ activeTab, targetCaseIndex }),
      );
    } catch {
      // Ignore restricted storage environments
    }
  }, [activeTab, targetCaseIndex]);

  const allDrugs = useMemo<DrugEntry[]>(
    () => [...DRUGS, ...progress.customDrugs],
    [progress.customDrugs],
  );

  const seedDrugIds = useMemo(() => new Set(DRUGS.map((d) => d.id)), []);

  const weakDrugSet = useMemo(
    () => new Set(progress.weakDrugIds),
    [progress.weakDrugIds],
  );

  const handleToggleWeak = (drugId: string) => {
    setProgress((prev) => toggleWeakDrugId(prev, drugId));
  };

  const handleMarkMastered = (drugId: string) => {
    setProgress((prev) => removeWeakDrugId(prev, drugId));
  };

  const handleImportDrugs = (newDrugs: DrugEntry[]) => {
    setProgress((prev) => mergeCustomDrugs(prev, newDrugs));
  };

  const handleResetToSeed = () => {
    setProgress((prev) => resetCustomDrugsToSeed(prev, seedDrugIds));
  };

  const handleRecordAttempt = (
    result: GradeResult,
    autoWeakDrugIds: string[],
  ): string[] => {
    const outcome = recordCaseAttempt(progress, result, autoWeakDrugIds);
    setProgress(outcome.progress);
    onCaseCompleted?.(result);
    return outcome.autoAddedDrugIds;
  };

  const handleRetryCase = (caseIndex: number) => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(
          RXVAULT_COUNTER_DRAFT_KEY,
          JSON.stringify({ caseIndex, itemsByCase: {} }),
        );
      } catch {
        // Ignore restricted storage environments
      }
    }
    setTargetCaseIndex(caseIndex);
    setCounterMountKey((k) => k + 1);
    setActiveTab('counter');
  };

  const handleResetProgress = () => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem(RXVAULT_COUNTER_DRAFT_KEY);
      } catch {
        // Ignore restricted storage environments
      }
    }
    setProgress((prev) => resetRxProgress(theme, prev.customDrugs));
    setTargetCaseIndex(0);
    setCounterMountKey((k) => k + 1);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveTab(TABS[(idx + 1) % TABS.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  const weakCount = progress.weakDrugIds.length;

  return (
    <div className="space-y-6" data-rx-theme={theme}>
      {/* Rich Theme-Artwork Hero Header + Inner Tab Switcher */}
      <section className="mc-page-hero p-5 sm:p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-lg">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-mc-ink dark:text-mc-ink">
                RxVault
              </h1>
              <span className="rounded-full mc-pill-sky px-2.5 py-0.5 text-xs font-semibold">
                Pharmacology &amp; Counter
              </span>
            </div>
            <p className="mt-1 text-sm text-mc-sub dark:text-mc-sub leading-relaxed">
              Explore high-yield drug monographs, practice Pharmacy Counter
              prescribing vignettes, and clear weak drugs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="RxVault sections"
            className="grid w-full max-w-full grid-cols-3 rounded-2xl border border-mc-line-strong bg-mc-well p-1 sm:inline-flex sm:w-auto sm:self-start xl:self-auto dark:border-mc-line dark:bg-mc-well"
          >
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`rxvault-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`rxvault-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[40px] sm:gap-1.5 sm:px-3 xl:px-3.5 sm:text-sm ${
                    isActive
                      ? 'bg-white text-mc-link shadow-xs dark:bg-mc-panel dark:text-mc-link'
                      : 'text-mc-sub hover:text-mc-ink dark:text-mc-sub dark:hover:text-mc-ink'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="lg:hidden">{tab.shortLabel}</span>
                  <span className="hidden lg:inline">{tab.label}</span>
                  {tab.id === 'weak' && weakCount > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none font-bold tabular-nums ${
                        isActive
                          ? 'mc-pill-blush'
                          : 'bg-[#FFF2F6] text-[#9C365C] dark:bg-[#2D1826] dark:text-[#F9ADC7]'
                      }`}
                    >
                      {weakCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Inner Tab Panel */}
      {activeTab === 'archive' && (
        <div
          id="rxvault-panel-archive"
          role="tabpanel"
          aria-labelledby="rxvault-tab-archive"
        >
          <DrugArchive
            drugs={allDrugs}
            initialDrugIntent={initialDrugIntent}
            seedDrugCount={DRUGS.length}
            customDrugCount={progress.customDrugs.length}
            weakDrugIds={weakDrugSet}
            onToggleWeak={handleToggleWeak}
            onImportDrugs={handleImportDrugs}
            onResetToSeed={handleResetToSeed}
          />
        </div>
      )}

      {activeTab === 'counter' && (
        <div
          id="rxvault-panel-counter"
          role="tabpanel"
          aria-labelledby="rxvault-tab-counter"
        >
          <PharmacyCounter
            key={counterMountKey}
            drugs={allDrugs}
            initialCaseIndex={targetCaseIndex}
            weakDrugIds={weakDrugSet}
            caseAttempts={progress.caseAttempts}
            onToggleWeak={handleToggleWeak}
            onRecordAttempt={handleRecordAttempt}
          />
        </div>
      )}

      {activeTab === 'weak' && (
        <div
          id="rxvault-panel-weak"
          role="tabpanel"
          aria-labelledby="rxvault-tab-weak"
        >
          <RxMastery
            drugs={allDrugs}
            weakDrugIds={progress.weakDrugIds}
            caseAttempts={progress.caseAttempts}
            totalDangerousErrors={progress.totalDangerousErrors}
            onToggleWeak={handleToggleWeak}
            onMarkMastered={handleMarkMastered}
            onRetryCase={handleRetryCase}
            onResetProgress={handleResetProgress}
            existingMedChampCards={existingMedChampCards}
            activeModule={activeModule}
            ownerUid={ownerUid}
            onAddMedChampCards={onAddMedChampCards}
            onDrillMedChampCards={onDrillMedChampCards}
            onOpenLibrary={onOpenLibrary}
          />
        </div>
      )}
    </div>
  );
}

export default RxShell;
