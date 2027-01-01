import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Flag,
  Folder,
  FolderInput,
  Lightbulb,
  Link2,
  Pencil,
  Play,
  RotateCcw,
  Search,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../data/seedData';
import type {
  CohortPack,
  DisciplineId,
  Lecture,
  ModuleId,
  SemesterId,
  StudyCard,
  StudyFormat,
  VerificationStatus,
} from '../types/medchamp';
import { buildCohortPackShareUrl } from '../utils/cohortPacks';
import {
  downloadJsonFile,
  exportLibraryBackupJson,
  parseLibraryBackupJson,
} from '../utils/libraryBackup';
import { copyTextToClipboard } from '../utils/pwaShare';
import type { SharedPackRecord } from '../utils/localDb';
import type { PreparedSharedPack } from '../utils/packUploader';
import {
  findPossibleDuplicateCardIds,
  resolveFirstPopulatedModule,
} from '../utils/studyLogic';
import InlineCardEditor from './InlineCardEditor';
import DeckAdminPackUploader from './library/DeckAdminPackUploader';
import { useProAccess } from '../contexts/ProAccessContext';
import { isProStudyFormat } from '../services/subscriptionService';
import { ProBadge } from './ProFeatureGate';

const LIBRARY_CARD_PAGE_SIZE = 40;

type LibraryQuickFilter =
  | 'ALL'
  | 'HIGH_YIELD'
  | 'FLAGGED'
  | 'MY_CARDS'
  | 'BUILT_IN'
  | 'SHARED'
  | 'DUPLICATES';

interface LibraryTabProps {
  activeModule: ModuleId;
  initialBrowseIntent?: {
    module?: ModuleId;
    quickFilter?: LibraryQuickFilter;
    searchQuery?: string;
    token: number;
  } | null;
  lectures: Lecture[];
  cards: StudyCard[];
  seedModuleCounts?: Record<ModuleId, number>;
  flaggedCardIds?: string[];
  cohortPacks: CohortPack[];
  clonedPackIds: string[];
  deletedSeedCount?: number;
  incomingSharedPack?: CohortPack | null;
  isDeckAdmin?: boolean;
  publishedSharedPacks?: SharedPackRecord[];
  onPublishSharedPacks?: (packs: PreparedSharedPack[]) => Promise<void>;
  onDeleteSharedPack?: (packId: string, moduleId: ModuleId) => Promise<void>;
  onRefreshSharedPacks?: () => Promise<void>;
  onSaveSharedCard?: (card: StudyCard) => void | Promise<void>;
  onDeleteSharedCard?: (cardId: string) => void | Promise<void>;
  onDismissIncomingPack?: () => void;
  onPublishCohortPack?: (pack: CohortPack) => void;
  onRequestModuleLoad?: (mod: ModuleId) => void;
  onRequestAllModulesLoad?: () => void;
  onDrillCards: (title: string, cards: StudyCard[]) => void;
  onUpdateCard?: (updated: StudyCard) => void;
  onBulkMoveCards?: (
    cardIds: string[],
    target: { module: ModuleId; discipline: DisciplineId; lectureTitle: string }
  ) => void;
  onBulkDeleteCards?: (cardIds: string[]) => void;
  onBulkVerifyCards?: (cardIds: string[], status: VerificationStatus) => void;
  onRestoreDeletedSeeds?: () => void;
  onImportBackupCards?: (cards: StudyCard[]) => void;
  onClonePack: (pack: CohortPack) => void;
}

export default function LibraryTab({
  activeModule,
  initialBrowseIntent = null,
  lectures,
  cards,
  seedModuleCounts,
  flaggedCardIds = [],
  cohortPacks,
  clonedPackIds,
  deletedSeedCount = 0,
  incomingSharedPack = null,
  isDeckAdmin = false,
  publishedSharedPacks = [],
  onPublishSharedPacks,
  onDeleteSharedPack,
  onRefreshSharedPacks,
  onSaveSharedCard,
  onDeleteSharedCard,
  onDismissIncomingPack,
  onPublishCohortPack,
  onRequestModuleLoad,
  onRequestAllModulesLoad,
  onDrillCards,
  onUpdateCard,
  onBulkMoveCards,
  onBulkDeleteCards,
  onBulkVerifyCards,
  onRestoreDeletedSeeds,
  onImportBackupCards,
  onClonePack,
}: LibraryTabProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [subTab, setSubTab] = useState<'folders' | 'cohort'>('folders');
  const [selectedModule, setSelectedModule] = useState<ModuleId>(() => {
    const counts: Partial<Record<ModuleId, number>> = { ...seedModuleCounts };
    for (const c of cards) {
      counts[c.module] = (counts[c.module] ?? 0) + 1;
    }
    return resolveFirstPopulatedModule(
      activeModule,
      counts,
      MODULES.map((m) => m.id)
    );
  });
  const userPickedModuleRef = useRef(false);
  const [selectedLectureId, setSelectedLectureId] = useState<string>(() => {
    const counts: Partial<Record<ModuleId, number>> = { ...seedModuleCounts };
    for (const c of cards) {
      counts[c.module] = (counts[c.module] ?? 0) + 1;
    }
    const initialMod = resolveFirstPopulatedModule(
      activeModule,
      counts,
      MODULES.map((m) => m.id)
    );
    const first = lectures.find((l) => l.module === initialMod);
    return first?.id ?? lectures[0]?.id ?? '';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState<SemesterId | 'ALL'>('ALL');
  const [visibleCardCount, setVisibleCardCount] = useState(LIBRARY_CARD_PAGE_SIZE);

  // Ensure the auto-selected (or active) module's cards are loaded when opening Library
  useEffect(() => {
    onRequestModuleLoad?.(selectedModule);
  }, [selectedModule, onRequestModuleLoad]);

  // If the initially selected module turns out to be empty once cards hydrate,
  // auto-switch to the first populated module (unless the user manually picked a module)
  useEffect(() => {
    if (userPickedModuleRef.current) return;
    const counts: Partial<Record<ModuleId, number>> = { ...seedModuleCounts };
    for (const c of cards) {
      counts[c.module] = (counts[c.module] ?? 0) + 1;
    }
    if ((counts[selectedModule] ?? 0) > 0) return;
    const best = resolveFirstPopulatedModule(
      selectedModule,
      counts,
      MODULES.map((m) => m.id)
    );
    if (best !== selectedModule) {
      setSelectedModule(best);
      const firstLec = lectures.find((l) => l.module === best);
      setSelectedLectureId(firstLec?.id ?? '');
    }
  }, [cards, lectures, seedModuleCounts, selectedModule]);

  useEffect(() => {
    setVisibleCardCount(LIBRARY_CARD_PAGE_SIZE);
  }, [selectedLectureId, searchQuery, semesterFilter]);
  const [quickFilter, setQuickFilter] = useState<LibraryQuickFilter>('ALL');
  const [verificationFilter, setVerificationFilter] = useState<
    'ALL' | VerificationStatus
  >('ALL');
  const [formatFilter, setFormatFilter] = useState<'ALL' | StudyFormat>('ALL');
  const [cheatSheetMode, setCheatSheetMode] = useState(false);
  const lastAppliedIntentTokenRef = useRef<number | null>(null);

  useEffect(() => {
    if (!initialBrowseIntent) return;
    if (lastAppliedIntentTokenRef.current === initialBrowseIntent.token) return;
    lastAppliedIntentTokenRef.current = initialBrowseIntent.token;
    setSubTab('folders');
    setSemesterFilter('ALL');
    setCheatSheetMode(false);
    setVerificationFilter('ALL');
    setFormatFilter('ALL');
    if (initialBrowseIntent.module) {
      userPickedModuleRef.current = true;
      setSelectedModule(initialBrowseIntent.module);
      const firstLec = lectures.find((l) => l.module === initialBrowseIntent.module);
      setSelectedLectureId(firstLec?.id ?? '');
      onRequestModuleLoad?.(initialBrowseIntent.module);
    }
    if (initialBrowseIntent.quickFilter) {
      setQuickFilter(initialBrowseIntent.quickFilter);
    }
    if (typeof initialBrowseIntent.searchQuery === 'string') {
      setSearchQuery(initialBrowseIntent.searchQuery);
    }
  }, [initialBrowseIntent, lectures, onRequestModuleLoad]);

  // Bulk selection & actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moveOpen, setMoveOpen] = useState(false);
  const [moveModule, setMoveModule] = useState<ModuleId>(activeModule);
  const [moveDiscipline, setMoveDiscipline] = useState<DisciplineId>('ANA');
  const [moveLectureTitle, setMoveLectureTitle] = useState('');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  // Inline editor & status banner
  const [editingCard, setEditingCard] = useState<StudyCard | null>(null);
  const [libraryBanner, setLibraryBanner] = useState<string | null>(null);

  // Batch Deck Hub state
  const [hubSearch, setHubSearch] = useState('');
  const [hubModuleFilter, setHubModuleFilter] = useState<ModuleId | 'ALL'>('ALL');
  const [previewPackId, setPreviewPackId] = useState<string | null>(null);
  const [expandedCardsPackId, setExpandedCardsPackId] = useState<string | null>(
    null
  );
  const [copiedPackId, setCopiedPackId] = useState<string | null>(null);

  const visibleModules = useMemo(
    () =>
      semesterFilter === 'ALL'
        ? MODULES
        : MODULES.filter((m) => m.semester === semesterFilter),
    [semesterFilter]
  );

  const flaggedSet = useMemo(() => new Set(flaggedCardIds), [flaggedCardIds]);
  const duplicateCardIds = useMemo(
    () => findPossibleDuplicateCardIds(cards),
    [cards]
  );

  // Precompute O(1) lookup maps for module & lecture card counts
  const { moduleCardCounts, lectureCardCounts } = useMemo(() => {
    const byModule = new Map<ModuleId, number>();
    const byLecture = new Map<string, number>();
    for (const c of cards) {
      byModule.set(c.module, (byModule.get(c.module) ?? 0) + 1);
      byLecture.set(c.lectureId, (byLecture.get(c.lectureId) ?? 0) + 1);
    }
    return { moduleCardCounts: byModule, lectureCardCounts: byLecture };
  }, [cards]);

  const handleSubTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setSubTab((prev) => (prev === 'folders' ? 'cohort' : 'folders'));
    }
  };

  const quickFilterCounts = useMemo(() => {
    const semCards =
      semesterFilter === 'ALL'
        ? cards
        : cards.filter((c) => c.semester === semesterFilter);
    return {
      highYield: semCards.filter((c) => c.highYield || (c.highYieldCount ?? 1) >= 2)
        .length,
      flagged: semCards.filter((c) => flaggedSet.has(c.id)).length,
      myCards: semCards.filter((c) => !c.isSeed && !c.isShared).length,
      builtIn: semCards.filter((c) => Boolean(c.isSeed)).length,
      shared: semCards.filter((c) => Boolean(c.isShared)).length,
      duplicates: semCards.filter((c) => duplicateCardIds.has(c.id)).length,
    };
  }, [cards, semesterFilter, flaggedSet, duplicateCardIds]);

  const moduleLectures = useMemo(
    () => lectures.filter((l) => l.module === selectedModule),
    [lectures, selectedModule]
  );

  const selectedLecture = useMemo(() => {
    return (
      moduleLectures.find((l) => l.id === selectedLectureId) ??
      moduleLectures[0] ??
      null
    );
  }, [moduleLectures, selectedLectureId]);

  const isGlobalCardView =
    searchQuery.trim().length > 0 || quickFilter !== 'ALL';

  const lectureCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let base: StudyCard[];
    if (isGlobalCardView) {
      base = cards.filter((c) => {
        if (semesterFilter !== 'ALL' && c.semester !== semesterFilter) {
          return false;
        }
        if (
          q &&
          !(
            c.title.toLowerCase().includes(q) ||
            c.module.toLowerCase().includes(q) ||
            c.discipline.toLowerCase().includes(q) ||
            c.format.toLowerCase().includes(q) ||
            (c.lectureTitle ?? '').toLowerCase().includes(q)
          )
        ) {
          return false;
        }
        return true;
      });
    } else {
      base = selectedLecture
        ? cards.filter((c) => c.lectureId === selectedLecture.id)
        : [];
    }

    return base.filter((c) => {
      if (quickFilter === 'HIGH_YIELD' && !(c.highYield || (c.highYieldCount ?? 1) >= 2)) {
        return false;
      }
      if (quickFilter === 'FLAGGED' && !flaggedSet.has(c.id)) return false;
      if (quickFilter === 'MY_CARDS' && (c.isSeed || c.isShared)) return false;
      if (quickFilter === 'BUILT_IN' && !c.isSeed) return false;
      if (quickFilter === 'SHARED' && !c.isShared) return false;
      if (quickFilter === 'DUPLICATES' && !duplicateCardIds.has(c.id)) {
        return false;
      }
      if (
        verificationFilter !== 'ALL' &&
        c.verification !== verificationFilter
      ) {
        return false;
      }
      if (formatFilter !== 'ALL' && c.format !== formatFilter) return false;
      return true;
    });
  }, [
    cards,
    searchQuery,
    isGlobalCardView,
    semesterFilter,
    quickFilter,
    flaggedSet,
    duplicateCardIds,
    selectedLecture,
    verificationFilter,
    formatFilter,
  ]);

  const filteredCohortPacks = useMemo(() => {
    const q = hubSearch.trim().toLowerCase();
    return cohortPacks.filter((p) => {
      if (hubModuleFilter !== 'ALL' && p.module !== hubModuleFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.authorBatch.toLowerCase().includes(q) ||
        p.module.toLowerCase().includes(q)
      );
    });
  }, [cohortPacks, hubSearch, hubModuleFilter]);

  const handleSelectModule = (modId: ModuleId) => {
    userPickedModuleRef.current = true;
    setSelectedModule(modId);
    setCheatSheetMode(false);
    setSelectedIds([]);
    onRequestModuleLoad?.(modId);
    const firstLec = lectures.find((l) => l.module === modId);
    setSelectedLectureId(firstLec?.id ?? '');
  };

  const toggleSelectId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAllVisible = () => {
    const visibleIds = lectureCards.map((c) => c.id);
    const allSelected =
      visibleIds.length > 0 &&
      visibleIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleIds);
    }
  };

  const handleExportBackup = () => {
    const json = exportLibraryBackupJson(cards);
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadJsonFile(`medchamp-v2-backup-${dateStamp}.json`, json);
    setLibraryBanner(
      `Exported ${cards.length} loaded cards to JSON backup.`
    );
  };

  const handleImportBackupFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onImportBackupCards) return;
    const raw = await file.text();
    const res = parseLibraryBackupJson(raw);
    if (res.cards.length > 0) {
      onImportBackupCards(res.cards);
      setLibraryBanner(
        `Imported ${res.cards.length} card(s) from ${file.name}${
          res.skippedCount > 0 ? ` (${res.skippedCount} skipped)` : ''
        }.`
      );
    } else {
      setLibraryBanner(res.errors[0] || 'No valid cards found in JSON backup.');
    }
  };

  const handleShareLecturePack = () => {
    if (!selectedLecture || lectureCards.length === 0) return;
    const pack: CohortPack = {
      id: `custom-${selectedLecture.id}-${Date.now().toString(36)}`,
      title: `${selectedLecture.module}: ${selectedLecture.title}`,
      authorBatch: 'My Shared Lecture Pack',
      module: selectedLecture.module,
      cardCount: lectureCards.length,
      verifiedBy: 'Peer-Shared Deck',
      shareUrl: '',
      description: `Shared ${lectureCards.length} cards from ${selectedLecture.title}.`,
      sampleCards: lectureCards.slice(0, 15),
    };
    const shareUrl = buildCohortPackShareUrl(pack);
    const finalPack: CohortPack = { ...pack, shareUrl };
    onPublishCohortPack?.(finalPack);
    void copyTextToClipboard(shareUrl);
    setLibraryBanner(
      `Published "${selectedLecture.title}" to Batch Deck Hub and copied share link!`
    );
  };

  const handleCopyShareLink = (pack: CohortPack) => {
    const url = buildCohortPackShareUrl(pack);
    void copyTextToClipboard(url);
    setCopiedPackId(pack.id);
    window.setTimeout(() => setCopiedPackId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-Tab Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight">
              Library
            </h1>
            {isDeckAdmin && (
              <span className="px-2.5 py-0.5 rounded-full mc-pill-peach text-xs font-bold">
                Deck Admin Unlocked
              </span>
            )}
          </div>
          <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-0.5">
            Browse lecture decks, bulk manage cards, read Pre-Exam Cheat Sheets, or clone Cohort Packs.
          </p>
        </div>

        <div
          className="inline-flex p-1 rounded-2xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B] self-start sm:self-auto"
          role="tablist"
          aria-label="Library view"
        >
          <button
            id="library-tab-folders"
            type="button"
            role="tab"
            aria-selected={subTab === 'folders'}
            aria-controls="library-panel-folders"
            tabIndex={subTab === 'folders' ? 0 : -1}
            onClick={() => setSubTab('folders')}
            onKeyDown={handleSubTabKeyDown}
            className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'folders'
                ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                : 'text-[#3C587A] dark:text-[#C2D6F2]'
            }`}
          >
            My Folders
          </button>
          <button
            id="library-tab-cohort"
            type="button"
            role="tab"
            aria-selected={subTab === 'cohort'}
            aria-controls="library-panel-cohort"
            tabIndex={subTab === 'cohort' ? 0 : -1}
            onClick={() => setSubTab('cohort')}
            onKeyDown={handleSubTabKeyDown}
            className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'cohort'
                ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                : 'text-[#3C587A] dark:text-[#C2D6F2]'
            }`}
          >
            Cohort Packs &amp; Batch Hub
          </button>
        </div>
      </div>

      {/* Incoming Shared Cohort Pack Banner */}
      {incomingSharedPack && (
        <div className="rounded-3xl mc-hero-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="px-2.5 py-0.5 rounded-full mc-pill-sky">
                Shared Pack Link
              </span>
              <span className="text-[#4C688C] dark:text-[#96B2D6]">
                {incomingSharedPack.module} · {incomingSharedPack.authorBatch}
              </span>
            </div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              {incomingSharedPack.title} ({incomingSharedPack.sampleCards.length}{' '}
              {incomingSharedPack.sampleCards.length === 1 ? 'card' : 'cards'})
            </h2>
            <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
              {incomingSharedPack.description}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!isPro) {
                  openUpgradeModal('Curated UiTM Module Packs & Batch Hub');
                  return;
                }
                onClonePack(incomingSharedPack);
                setLibraryBanner(
                  `Cloned "${incomingSharedPack.title}" into your Library!`
                );
                onDismissIncomingPack?.();
              }}
              className="min-h-[40px] px-4 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Clone Pack</span>
              {!isPro && <ProBadge size="xs" />}
            </button>
            <button
              type="button"
              onClick={() => onDismissIncomingPack?.()}
              aria-label="Dismiss shared pack banner"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white/80 dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {libraryBanner && (
        <div
          role="status"
          className="rounded-2xl mc-pill-sage pl-4 pr-2 py-2 text-xs sm:text-sm font-medium flex items-center justify-between gap-2"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {libraryBanner}
          </span>
          <button
            type="button"
            onClick={() => setLibraryBanner(null)}
            className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] rounded-xl inline-flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss message"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {subTab === 'folders' ? (
        <div
          id="library-panel-folders"
          role="tabpanel"
          aria-labelledby="library-tab-folders"
          className="space-y-4"
        >
          {isDeckAdmin && onPublishSharedPacks && onDeleteSharedPack && (
            <DeckAdminPackUploader
              publishedPacks={publishedSharedPacks}
              onPublishPacks={onPublishSharedPacks}
              onDeletePack={onDeleteSharedPack}
              onRefreshPacks={onRefreshSharedPacks}
            />
          )}

          {/* Search + Backup + Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#4C688C] dark:text-[#96B2D6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search library cards by title, module, or format"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val.trim().length > 0) {
                    onRequestAllModulesLoad?.();
                  }
                }}
                placeholder="Search cards, topics..."
                className="w-full h-11 pl-11 pr-4 rounded-2xl text-sm mc-card text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Verification Filter */}
              <div className="inline-flex p-0.5 rounded-xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B]">
                {(['ALL', 'Verified', 'AI Draft'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setVerificationFilter(status)}
                    className={`min-h-[38px] sm:min-h-[34px] px-3 sm:px-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      verificationFilter === status
                        ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF]'
                        : 'text-[#4C688C] dark:text-[#96B2D6]'
                    }`}
                  >
                    {status === 'ALL' ? 'All' : status}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter by semester"
                value={semesterFilter}
                onChange={(e) => {
                  const nextSem =
                    e.target.value === 'ALL'
                      ? 'ALL'
                      : (Number(e.target.value) as SemesterId);
                  setSemesterFilter(nextSem);
                  onRequestAllModulesLoad?.();
                  if (nextSem !== 'ALL') {
                    const semMods = MODULES.filter((m) => m.semester === nextSem);
                    const populatedInSem = semMods.find(
                      (m) =>
                        (moduleCardCounts.get(m.id) ?? 0) > 0 ||
                        (seedModuleCounts?.[m.id] ?? 0) > 0
                    );
                    const targetMod = populatedInSem ?? semMods[0];
                    if (targetMod && targetMod.id !== selectedModule) {
                      handleSelectModule(targetMod.id);
                    }
                  }
                }}
                className="h-10 sm:h-9 px-2.5 rounded-xl text-xs font-semibold mc-card text-[#13294B] dark:text-[#EDF4FF]"
              >
                <option value="ALL">All Semesters</option>
                <option value="1">Sem 1</option>
                <option value="2">Sem 2</option>
                <option value="3">Sem 3</option>
                <option value="4">Sem 4</option>
              </select>

              <select
                aria-label="Filter by format"
                value={formatFilter}
                onChange={(e) =>
                  setFormatFilter(e.target.value as 'ALL' | StudyFormat)
                }
                className="h-10 sm:h-9 px-2.5 rounded-xl text-xs font-semibold mc-card text-[#13294B] dark:text-[#EDF4FF]"
              >
                <option value="ALL">All Formats</option>
                <option value="MTF">MTF</option>
                <option value="SBAQ">SBAQ</option>
                <option value="SEQ">SEQ</option>
                <option value="OSPE">OSPE</option>
                <option value="CLASH">CLASH</option>
                <option value="FLASHCARD">FLASHCARD</option>
              </select>

              <button
                type="button"
                onClick={handleExportBackup}
                className="h-10 sm:h-9 px-3 rounded-xl mc-card hover:border-[#4F86E8] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#4F86E8]" />
                Export JSON
              </button>

              <label className="h-10 sm:h-9 px-3 rounded-xl mc-card hover:border-[#4F86E8] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#266042] dark:text-[#8BE2B6]" />
                Import JSON
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={(e) => void handleImportBackupFile(e)}
                  className="sr-only"
                />
              </label>

              {deletedSeedCount > 0 && onRestoreDeletedSeeds && (
                <button
                  type="button"
                  onClick={() => {
                    onRestoreDeletedSeeds();
                    setLibraryBanner('Restored deleted seed cards.');
                  }}
                  className="h-10 sm:h-9 px-3 rounded-xl mc-pill-peach text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore ({deletedSeedCount})
                </button>
              )}
            </div>
          </div>

          {/* Quick Filter Pills (V1 Power Filters) */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'ALL', label: 'All' },
                {
                  id: 'HIGH_YIELD',
                  label: `High-Yield (${quickFilterCounts.highYield})`,
                },
                {
                  id: 'FLAGGED',
                  label: `Flagged (${quickFilterCounts.flagged})`,
                },
                {
                  id: 'MY_CARDS',
                  label: `My Cards (${quickFilterCounts.myCards})`,
                },
                {
                  id: 'BUILT_IN',
                  label: `Built-in (${quickFilterCounts.builtIn})`,
                },
                {
                  id: 'SHARED',
                  label: `Shared Bank (${quickFilterCounts.shared})`,
                },
                {
                  id: 'DUPLICATES',
                  label: `Possible Duplicates (${quickFilterCounts.duplicates})`,
                },
              ] as { id: LibraryQuickFilter; label: string }[]
            ).map((pill) => {
              const active = quickFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setQuickFilter(pill.id);
                    setSelectedIds([]);
                    if (pill.id !== 'ALL') {
                      setCheatSheetMode(false);
                      onRequestAllModulesLoad?.();
                    }
                  }}
                  className={`min-h-[38px] sm:min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'mc-btn-primary border-transparent shadow-xs'
                      : 'mc-card text-[#3C587A] dark:text-[#C2D6F2] hover:border-[#4F86E8]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* 3-Column Folder Browser: Module -> Lecture -> Cards/CheatSheet */}
          <div className="grid grid-cols-1 lg:grid-cols-[172px_minmax(0,0.85fr)_minmax(0,1.35fr)] gap-4 items-start">
            {/* Column 1: Modules (horizontal chip strip on <lg, vertical list on lg+) */}
            <div className="rounded-2xl mc-card overflow-hidden min-w-0">
              <div className="px-3.5 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 text-xs font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                Modules
              </div>
              <div className="flex lg:block gap-1.5 lg:gap-0 p-2 lg:p-0 overflow-x-auto lg:overflow-x-visible mc-no-scrollbar lg:divide-y lg:divide-[#EAF3FE] dark:lg:divide-[#26416B]/60 lg:max-h-[540px] lg:overflow-y-auto">
                {visibleModules.map((mod) => {
                  const loadedCount = moduleCardCounts.get(mod.id) ?? 0;
                  const modCardCount =
                    loadedCount > 0
                      ? loadedCount
                      : seedModuleCounts?.[mod.id] ?? 0;
                  const active = selectedModule === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleSelectModule(mod.id)}
                      className={`shrink-0 lg:w-full min-h-[42px] lg:min-h-[44px] px-3 lg:px-3.5 py-2 rounded-xl lg:rounded-none flex items-center justify-between gap-2 text-left transition-colors cursor-pointer border lg:border-0 ${
                        active
                          ? 'bg-[#DCEBFF]/85 border-[#BED9F7] text-[#1D4ED8] dark:bg-[#172A46] dark:border-[#32548A] dark:text-[#82B8FF]'
                          : 'border-[#D2E4F8]/80 dark:border-[#26416B]/80 hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60 text-[#3C587A] dark:text-[#C2D6F2]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Folder className="w-4 h-4 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
                        <span className="text-xs sm:text-sm font-semibold truncate">
                          {mod.id}
                        </span>
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#4C688C] dark:text-[#96B2D6] shrink-0">
                        {modCardCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Lectures */}
            <div className="rounded-2xl mc-card overflow-hidden min-w-0">
              <div className="px-4 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 flex items-center justify-between text-xs font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                <span>{selectedModule} Lectures</span>
                <span className="font-mono tabular-nums">
                  {moduleLectures.length}
                </span>
              </div>
              {moduleLectures.length > 0 ? (
                <div className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]/60 lg:max-h-[540px] lg:overflow-y-auto">
                  {moduleLectures.map((lec) => {
                    const count = lectureCardCounts.get(lec.id) ?? 0;
                    const active = selectedLecture?.id === lec.id;
                    return (
                      <button
                        key={lec.id}
                        type="button"
                        onClick={() => {
                          setSelectedLectureId(lec.id);
                          setSearchQuery('');
                          setQuickFilter('ALL');
                          setSelectedIds([]);
                        }}
                        className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#DCEBFF]/75 dark:bg-[#172A46]'
                            : 'hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60'
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <span className="block text-[11px] font-mono text-[#4C688C] dark:text-[#96B2D6]">
                            {lec.code} · {lec.discipline} · Sem {lec.semester}
                          </span>
                          <span className="block text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF] leading-snug">
                            {lec.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 text-xs font-mono text-[#4C688C] dark:text-[#96B2D6] pt-1">
                          <span>{count}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                    No lectures in {selectedModule} yet
                  </p>
                  <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                    Upload a lecture PDF in the Create tab or clone a Cohort Pack to populate this block.
                  </p>
                </div>
              )}
            </div>

            {/* Column 3: Cards List OR Pre-Exam Cheat Sheet */}
            <div className="rounded-2xl mc-card overflow-hidden min-w-0">
              <div className="px-4 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] block line-clamp-2 leading-snug">
                    {searchQuery.trim()
                      ? `Search Results (${lectureCards.length})`
                      : quickFilter !== 'ALL'
                        ? `${
                            quickFilter === 'HIGH_YIELD'
                              ? 'High-Yield Cards'
                              : quickFilter === 'FLAGGED'
                                ? 'Flagged Cards'
                                : quickFilter === 'MY_CARDS'
                                  ? 'My Cards'
                                  : quickFilter === 'BUILT_IN'
                                    ? 'Built-in Bank'
                                    : quickFilter === 'SHARED'
                                      ? 'Shared Bank'
                                      : 'Possible Duplicates'
                          } (${lectureCards.length})`
                        : selectedLecture
                          ? selectedLecture.title
                          : 'Select a Lecture'}
                  </span>
                </div>

                {selectedLecture && !isGlobalCardView && (
                  <div className="flex items-center gap-1.5">
                    {lectureCards.length > 0 && (
                      <button
                        type="button"
                        onClick={handleShareLecturePack}
                        title="Share lecture pack link"
                        className="min-h-[40px] sm:min-h-[34px] px-3 sm:px-2.5 py-1 rounded-xl text-xs font-semibold bg-white text-[#13294B] border border-[#C7DDF6] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:border-[#32548A] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5 text-[#4F86E8]" />
                        <span className="hidden sm:inline">Share</span>
                      </button>
                    )}

                    <button
                      type="button"
                      role="switch"
                      aria-checked={cheatSheetMode}
                      onClick={() => setCheatSheetMode((v) => !v)}
                      className={`min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                        cheatSheetMode
                          ? 'mc-btn-primary border-transparent'
                          : 'bg-white text-[#13294B] border-[#C7DDF6] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:border-[#32548A]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Pre-Exam Cheat Sheet
                    </button>
                  </div>
                )}
              </div>

              {cheatSheetMode && selectedLecture && !searchQuery.trim() ? (
                /* Fast Read-Only Pre-Exam Cheat Sheet View */
                <div className="p-5 space-y-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                    <span>Read-Only Rapid Pre-Exam Summary</span>
                    <span className="px-2 py-0.5 rounded-full mc-pill-sky">
                      {selectedLecture.code}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold text-[#266042] dark:text-[#8BE2B6] inline-flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Clinical Pearls
                    </h3>
                    {selectedLecture.cheatSheet.clinicalPearls.length > 0 ? (
                      <ul className="space-y-2">
                        {selectedLecture.cheatSheet.clinicalPearls.map(
                          (pearl, i) => (
                            <li
                              key={i}
                              className="rounded-xl mc-pill-sage p-3 text-xs sm:text-sm text-[#13294B] dark:text-[#EDF4FF] leading-relaxed"
                            >
                              {pearl}
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                        No pearls extracted yet.
                      </p>
                    )}
                  </div>

                  {selectedLecture.cheatSheet.trapWords.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-bold text-[#9C365C] dark:text-[#F9ADC7] inline-flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" />
                        High-Risk Trap Words
                      </h3>
                      <div className="space-y-2">
                        {selectedLecture.cheatSheet.trapWords.map((tw, i) => (
                          <div
                            key={i}
                            className="rounded-xl mc-pill-blush p-3 text-xs space-y-0.5"
                          >
                            <span className="font-bold text-[#9C365C] dark:text-[#F9ADC7] block">
                              “{tw.term}”
                            </span>
                            <span className="text-[#3C587A] dark:text-[#EDF4FF] leading-relaxed block">
                              {tw.warning}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedLecture.cheatSheet.clashTables.map((table) => (
                    <div key={table.title} className="space-y-2">
                      <h3 className="text-xs font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                        Clash Summary · {table.title}
                      </h3>
                      <div className="rounded-xl border border-[#C7DDF6] dark:border-[#32548A] overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-[#F5FAFF] dark:bg-[#172A46] border-b border-[#C7DDF6] dark:border-[#32548A]">
                              <th className="px-3 py-2 text-[#4C688C] dark:text-[#96B2D6]">
                                Feature
                              </th>
                              <th className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">
                                {table.leftHeader}
                              </th>
                              <th className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">
                                {table.rightHeader}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]">
                            {table.rows.map((r) => (
                              <tr key={r.feature}>
                                <td className="px-3 py-2 font-medium text-[#4C688C] dark:text-[#96B2D6]">
                                  {r.feature}
                                </td>
                                <td className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">
                                  {r.left}
                                </td>
                                <td className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">
                                  {r.right}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Cards List + Bulk Selection */
                <div>
                  {lectureCards.length > 0 ? (
                    <>
                      {/* Bulk Select Header */}
                      <div className="px-4 py-2 border-b border-[#EAF3FE] dark:border-[#26416B] bg-[#F9FCFF] dark:bg-[#0E1B30]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <label className="inline-flex items-center gap-2 font-semibold text-[#3C587A] dark:text-[#C2D6F2] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={
                              lectureCards.length > 0 &&
                              lectureCards.every((c) =>
                                selectedIds.includes(c.id)
                              )
                            }
                            onChange={toggleSelectAllVisible}
                            className="rounded border-[#C7DDF6]"
                          />
                          <span>
                            {selectedIds.length > 0
                              ? `${selectedIds.length} selected`
                              : `Select all (${lectureCards.length})`}
                          </span>
                        </label>

                        {selectedIds.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setMoveModule(selectedModule);
                                setMoveLectureTitle(
                                  selectedLecture?.title ?? ''
                                );
                                setMoveOpen((v) => !v);
                                setConfirmDeleteOpen(false);
                              }}
                              className="px-2.5 py-1 rounded-lg mc-pill-sky font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <FolderInput className="w-3 h-3" />
                              Move
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onBulkVerifyCards?.(selectedIds, 'Verified');
                                setLibraryBanner(
                                  `Marked ${selectedIds.length} card(s) Verified.`
                                );
                                setSelectedIds([]);
                              }}
                              className="px-2.5 py-1 rounded-lg mc-pill-sage font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              Verify
                            </button>
                            {isDeckAdmin && onSaveSharedCard && (
                              <button
                                type="button"
                                onClick={async () => {
                                  const selectedCards = lectureCards.filter((c) =>
                                    selectedIds.includes(c.id)
                                  );
                                  let okCount = 0;
                                  let lastErr = '';
                                  for (const c of selectedCards) {
                                    try {
                                      await onSaveSharedCard(c);
                                      okCount += 1;
                                    } catch (err) {
                                      lastErr =
                                        err instanceof Error
                                          ? err.message
                                          : 'Failed to publish shared item.';
                                    }
                                  }
                                  setLibraryBanner(
                                    lastErr
                                      ? `Published ${okCount}/${selectedCards.length} card(s) to Shared Bank (${lastErr}).`
                                      : `Published ${okCount} card(s) to Shared Bank.`
                                  );
                                  setSelectedIds([]);
                                }}
                                className="px-2.5 py-1 rounded-lg mc-pill-peach font-semibold inline-flex items-center gap-1 cursor-pointer"
                                title="Deck Admin: publish selected cards to sharedItems"
                              >
                                <Share2 className="w-3 h-3" />
                                Share Bank
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteOpen((v) => !v);
                                setMoveOpen(false);
                              }}
                              className="px-2.5 py-1 rounded-lg mc-pill-blush font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Inline Bulk Move Bar */}
                      {moveOpen && selectedIds.length > 0 && (
                        <div className="p-3.5 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#EEF6FF] dark:bg-[#132847] space-y-2.5 text-xs">
                          <div className="font-bold text-[#13294B] dark:text-[#EDF4FF]">
                            Move {selectedIds.length} selected card(s) to:
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <select
                              aria-label="Target module"
                              value={moveModule}
                              onChange={(e) =>
                                setMoveModule(e.target.value as ModuleId)
                              }
                              className="h-10 sm:h-9 px-2.5 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                            >
                              {MODULES.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.id}
                                </option>
                              ))}
                            </select>
                            <select
                              aria-label="Target discipline"
                              value={moveDiscipline}
                              onChange={(e) =>
                                setMoveDiscipline(
                                  e.target.value as DisciplineId
                                )
                              }
                              className="h-10 sm:h-9 px-2.5 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                            >
                              {DISCIPLINES.map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.id}
                                </option>
                              ))}
                            </select>
                            <input
                              type="text"
                              aria-label="Target lecture title"
                              value={moveLectureTitle}
                              onChange={(e) =>
                                setMoveLectureTitle(e.target.value)
                              }
                              placeholder="Target lecture title"
                              className="h-10 sm:h-9 px-2.5 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
                            />
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setMoveOpen(false)}
                              className="min-h-[38px] sm:min-h-[34px] px-3.5 py-1 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onBulkMoveCards?.(selectedIds, {
                                  module: moveModule,
                                  discipline: moveDiscipline,
                                  lectureTitle:
                                    moveLectureTitle.trim() ||
                                    `${moveModule} Lecture`,
                                });
                                setLibraryBanner(
                                  `Moved ${selectedIds.length} card(s) to ${moveModule}.`
                                );
                                setSelectedIds([]);
                                setMoveOpen(false);
                              }}
                              className="min-h-[38px] sm:min-h-[34px] px-3.5 py-1 rounded-xl mc-btn-primary font-semibold cursor-pointer"
                            >
                              Confirm Move
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Inline Bulk Delete Confirm */}
                      {confirmDeleteOpen && selectedIds.length > 0 && (
                        <div className="p-3 border-b border-[#F4C6D7] dark:border-[#6F3551] bg-[#FFF2F6] dark:bg-[#2D1826] flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#9C365C] dark:text-[#F9ADC7]">
                            Delete {selectedIds.length} selected card(s)?
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteOpen(false)}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onBulkDeleteCards?.(selectedIds);
                                setLibraryBanner(
                                  `Deleted ${selectedIds.length} card(s).`
                                );
                                setSelectedIds([]);
                                setConfirmDeleteOpen(false);
                              }}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1 rounded-xl bg-[#9C365C] text-white font-semibold cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]/60 lg:max-h-[440px] lg:overflow-y-auto">
                        {lectureCards.slice(0, visibleCardCount).map((card) => (
                          <div
                            key={card.id}
                            className="p-4 flex flex-col gap-2.5 hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60 transition-colors"
                          >
                            <div className="flex items-start gap-1.5 min-w-0">
                              <label className="min-h-[36px] min-w-[36px] -ml-2 -mt-1.5 inline-flex items-center justify-center rounded-lg cursor-pointer shrink-0">
                                <input
                                  type="checkbox"
                                  aria-label={`Select ${card.title}`}
                                  checked={selectedIds.includes(card.id)}
                                  onChange={() => toggleSelectId(card.id)}
                                  className="w-4 h-4 rounded border-[#C7DDF6]"
                                />
                              </label>
                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                                    {card.format}
                                  </span>
                                  <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                                    · {card.module} · {card.discipline}
                                  </span>
                                  <button
                                    type="button"
                                    title="Click to toggle Verified / AI Draft"
                                    onClick={() =>
                                      onBulkVerifyCards?.(
                                        [card.id],
                                        card.verification === 'Verified'
                                          ? 'AI Draft'
                                          : 'Verified'
                                      )
                                    }
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                                      card.verification === 'Verified'
                                        ? 'mc-pill-sage'
                                        : 'mc-pill-lavender'
                                    }`}
                                  >
                                    {card.verification === 'Verified' ? (
                                      <CheckCircle2 className="w-3 h-3" />
                                    ) : (
                                      <Sparkles className="w-3 h-3" />
                                    )}
                                    {card.verification}
                                  </button>
                                  {flaggedCardIds.includes(card.id) && (
                                    <span
                                      title="Flagged for review"
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold mc-pill-blush"
                                    >
                                      <Flag className="w-3 h-3 fill-current" />
                                      Flagged
                                    </span>
                                  )}
                                  {card.isShared && (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold mc-pill-sky">
                                      Shared Bank
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF] leading-snug">
                                  {card.title}
                                </p>
                              </div>
                            </div>
                            <div className="pl-8 flex flex-wrap items-center justify-end gap-1.5">
                              {isDeckAdmin && onSaveSharedCard && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      await onSaveSharedCard(card);
                                      setLibraryBanner(
                                        `Published "${card.title}" to sharedItems.`
                                      );
                                    } catch (err) {
                                      setLibraryBanner(
                                        err instanceof Error
                                          ? err.message
                                          : 'Failed to publish card to sharedItems.'
                                      );
                                    }
                                  }}
                                  className="min-h-[36px] px-2.5 rounded-xl mc-pill-peach text-[11px] font-semibold cursor-pointer"
                                  title="Deck Admin: publish to sharedItems"
                                >
                                  {card.isShared ? 'Update Shared' : 'Share'}
                                </button>
                              )}
                              {isDeckAdmin && card.isShared && onDeleteSharedCard && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      await onDeleteSharedCard(card.id);
                                      setLibraryBanner(
                                        `Removed "${card.title}" from sharedItems.`
                                      );
                                    } catch (err) {
                                      setLibraryBanner(
                                        err instanceof Error
                                          ? err.message
                                          : 'Failed to remove card from sharedItems.'
                                      );
                                    }
                                  }}
                                  aria-label={`Remove shared ${card.title}`}
                                  className="min-h-[36px] min-w-[36px] rounded-xl mc-pill-blush flex items-center justify-center cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {onUpdateCard && (
                                <button
                                  type="button"
                                  onClick={() => setEditingCard(card)}
                                  aria-label={`Edit ${card.title}`}
                                  className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] rounded-xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] flex items-center justify-center text-[#3C587A] dark:text-[#C2D6F2] cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  const lockedCard =
                                    !isPro && (Boolean(card.isShared) || isProStudyFormat(card.format));
                                  if (lockedCard) {
                                    openUpgradeModal(
                                      card.isShared
                                        ? 'Curated UiTM Module Packs'
                                        : `${card.format} Study Mode`
                                    );
                                    return;
                                  }
                                  onDrillCards(card.title, [card]);
                                }}
                                aria-label={`Study ${card.title}`}
                                className="min-h-[40px] sm:min-h-[36px] px-3 rounded-xl mc-pill-sky hover:brightness-[0.97] dark:hover:brightness-110 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>Study</span>
                                {!isPro && (Boolean(card.isShared) || isProStudyFormat(card.format)) && (
                                  <ProBadge size="xs" />
                                )}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      {lectureCards.length > visibleCardCount && (
                        <div className="px-4 py-3 border-t border-[#D2E4F8] dark:border-[#26416B] bg-white/70 dark:bg-[#122138]/70 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleCardCount((n) => n + LIBRARY_CARD_PAGE_SIZE)
                            }
                            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] cursor-pointer"
                          >
                            Load more ({lectureCards.length - visibleCardCount} remaining)
                          </button>
                        </div>
                      )}
                      <div className="p-4 border-t border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70">
                        {(() => {
                          const drillableCards = isPro
                            ? lectureCards
                            : lectureCards.filter(
                                (c) => !c.isShared && !isProStudyFormat(c.format)
                              );
                          const allLockedForFree = !isPro && drillableCards.length === 0;
                          return (
                            <button
                              type="button"
                              onClick={() => {
                                if (allLockedForFree) {
                                  openUpgradeModal('Curated UiTM Module Packs & Pro Formats');
                                  return;
                                }
                                onDrillCards(
                                  selectedLecture?.title ?? 'Filtered Deck',
                                  drillableCards
                                );
                              }}
                              className="w-full min-h-[42px] rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>
                                {allLockedForFree
                                  ? 'Unlock Folder with Pro'
                                  : drillableCards.length === 1
                                    ? 'Drill 1 Card'
                                    : !isPro && drillableCards.length < lectureCards.length
                                      ? `Drill ${drillableCards.length} Free Cards`
                                      : `Drill All ${drillableCards.length} Cards`}
                              </span>
                              {allLockedForFree && <ProBadge size="xs" />}
                            </button>
                          );
                        })()}
                      </div>
                    </>
                  ) : (
                    <div className="p-8 text-center text-sm text-[#4C688C] dark:text-[#96B2D6]">
                      No cards match this filter yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Sub-Tab: Cohort Packs & Browsable Batch Deck Hub */
        <div
          id="library-panel-cohort"
          role="tabpanel"
          aria-labelledby="library-tab-cohort"
          className="space-y-4"
        >
          <div className="flex flex-col gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#4C688C] dark:text-[#96B2D6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search batch decks"
                value={hubSearch}
                onChange={(e) => setHubSearch(e.target.value)}
                placeholder="Search batch decks..."
                className="w-full h-11 pl-11 pr-4 rounded-2xl text-sm mc-card text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
              />
            </div>

            <div className="flex md:flex-wrap items-center gap-1.5 overflow-x-auto md:overflow-visible mc-no-scrollbar pb-0.5">
              {(['ALL', ...MODULES.map((m) => m.id)] as const).map((mod) => (
                <button
                  key={mod}
                  type="button"
                  aria-pressed={hubModuleFilter === mod}
                  onClick={() => setHubModuleFilter(mod)}
                  className={`min-h-[38px] sm:min-h-[34px] px-3 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    hubModuleFilter === mod
                      ? 'mc-btn-primary border-transparent shadow-xs'
                      : 'mc-card text-[#3C587A] dark:text-[#C2D6F2] hover:border-[#4F86E8]'
                  }`}
                >
                  {mod === 'ALL' ? 'All Blocks' : mod}
                </button>
              ))}
            </div>
          </div>

          {filteredCohortPacks.length === 0 ? (
            <div className="rounded-3xl mc-card p-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl mc-pill-sky mx-auto inline-flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  {hubSearch.trim() || hubModuleFilter !== 'ALL'
                    ? 'No cohort packs match this filter'
                    : 'No cohort packs published yet'}
                </h2>
                <p className="text-xs sm:text-sm text-[#4C688C] dark:text-[#96B2D6]">
                  {hubSearch.trim() || hubModuleFilter !== 'ALL'
                    ? 'Try switching back to All Blocks or clearing your search query.'
                    : 'Share any lecture from My Folders using the Share button to publish a peer pack link here, or open a classmate’s ?pack= link.'}
                </p>
              </div>
              {(hubSearch.trim() || hubModuleFilter !== 'ALL') && (
                <button
                  type="button"
                  onClick={() => {
                    setHubSearch('');
                    setHubModuleFilter('ALL');
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
                >
                  Show All Blocks
                </button>
              )}
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCohortPacks.map((pack) => {
              const isCloned = clonedPackIds.includes(pack.id);
              const isPreviewOpen = previewPackId === pack.id;
              const isCardsOpen = expandedCardsPackId === pack.id;
              const isCopied = copiedPackId === pack.id;
              const shareUrl = buildCohortPackShareUrl(pack);

              return (
                <article
                  key={pack.id}
                  className="rounded-3xl mc-card mc-card-hover p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full mc-pill-sky font-semibold truncate max-w-[75%]">
                        {pack.module} · {pack.authorBatch}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full mc-pill-sage font-semibold whitespace-nowrap shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
                      {pack.title}
                    </h2>

                    <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
                      {pack.description}
                    </p>

                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <Users className="w-3.5 h-3.5 shrink-0" />
                          <span>Vetted by {pack.verifiedBy}</span>
                        </span>
                        <span className="font-mono tabular-nums whitespace-nowrap text-[#3C587A] dark:text-[#C2D6F2]">
                          ({pack.sampleCards.length}{' '}
                          {pack.sampleCards.length === 1 ? 'card' : 'cards'})
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCardsPackId(isCardsOpen ? null : pack.id)
                        }
                        className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Preview Cards
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            isCardsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isCardsOpen && (
                      <div className="rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] p-3 space-y-1.5">
                        {pack.sampleCards.map((sc) => (
                          <div
                            key={sc.id}
                            className="text-xs flex items-center justify-between gap-2"
                          >
                            <span className="truncate font-medium">
                              {sc.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#1D4ED8] dark:text-[#82B8FF] shrink-0">
                              {sc.format}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {isPreviewOpen && (
                    <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-[#13294B] dark:text-[#EDF4FF] truncate">
                        {shareUrl}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyShareLink(pack)}
                        className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#266042] dark:text-[#8BE2B6]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
                    <button
                      type="button"
                      disabled={isPro && isCloned}
                      onClick={() => {
                        if (!isPro) {
                          openUpgradeModal('Curated UiTM Module Packs & Batch Hub');
                          return;
                        }
                        onClonePack(pack);
                      }}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer disabled:cursor-default ${
                        isPro && isCloned ? 'mc-pill-sage' : 'mc-btn-primary'
                      }`}
                    >
                      {isPro && isCloned ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Cloned
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Clone to Library</span>
                          {!isPro && <ProBadge size="xs" />}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!isPreviewOpen) {
                          handleCopyShareLink(pack);
                          setPreviewPackId(pack.id);
                        } else {
                          setPreviewPackId(null);
                        }
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#266042] dark:text-[#8BE2B6]" />
                          Link copied!
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3.5 h-3.5" />
                          {isPreviewOpen ? 'Hide Link' : 'Share Link'}
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          )}
        </div>
      )}

      {/* Inline Card Editor Modal */}
      {editingCard && onUpdateCard && (
        <InlineCardEditor
          card={editingCard}
          onSave={(updated) => {
            onUpdateCard(updated);
            setEditingCard(null);
            setLibraryBanner(`Updated "${updated.title}".`);
          }}
          onClose={() => setEditingCard(null)}
        />
      )}
    </div>
  );
}
