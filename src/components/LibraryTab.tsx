import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  Flag,
  Folder,
  Lightbulb,
  Link2,
  Play,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { MODULES } from '../data/seedData';
import type {
  CohortPack,
  Lecture,
  ModuleId,
  StudyCard,
} from '../types/medchamp';

interface LibraryTabProps {
  activeModule: ModuleId;
  lectures: Lecture[];
  cards: StudyCard[];
  seedModuleCounts?: Record<ModuleId, number>;
  flaggedCardIds?: string[];
  cohortPacks: CohortPack[];
  clonedPackIds: string[];
  onRequestModuleLoad?: (mod: ModuleId) => void;
  onRequestAllModulesLoad?: () => void;
  onDrillCards: (title: string, cards: StudyCard[]) => void;
  onClonePack: (pack: CohortPack) => void;
}

export default function LibraryTab({
  activeModule,
  lectures,
  cards,
  seedModuleCounts,
  flaggedCardIds = [],
  cohortPacks,
  clonedPackIds,
  onRequestModuleLoad,
  onRequestAllModulesLoad,
  onDrillCards,
  onClonePack,
}: LibraryTabProps) {
  const [subTab, setSubTab] = useState<'folders' | 'cohort'>('folders');
  const [selectedModule, setSelectedModule] = useState<ModuleId>(activeModule);
  const [selectedLectureId, setSelectedLectureId] = useState<string>(() => {
    const first = lectures.find((l) => l.module === activeModule);
    return first?.id ?? lectures[0]?.id ?? '';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [cheatSheetMode, setCheatSheetMode] = useState(false);

  // Shareable link preview state
  const [previewPackId, setPreviewPackId] = useState<string | null>(null);
  const [copiedPackId, setCopiedPackId] = useState<string | null>(null);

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

  const lectureCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return cards.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.module.toLowerCase().includes(q) ||
          c.discipline.toLowerCase().includes(q) ||
          c.format.toLowerCase().includes(q)
      );
    }
    if (!selectedLecture) return [];
    return cards.filter((c) => c.lectureId === selectedLecture.id);
  }, [cards, searchQuery, selectedLecture]);

  const handleSelectModule = (modId: ModuleId) => {
    setSelectedModule(modId);
    setCheatSheetMode(false);
    onRequestModuleLoad?.(modId);
    const firstLec = lectures.find((l) => l.module === modId);
    setSelectedLectureId(firstLec?.id ?? '');
  };

  const handleCopyShareLink = (pack: CohortPack) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(pack.shareUrl).catch(() => {});
    }
    setCopiedPackId(pack.id);
    window.setTimeout(() => setCopiedPackId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-Tab Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight">
            Library
          </h1>
          <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-0.5">
            Browse lecture decks, switch into Pre-Exam Cheat Sheets, or clone verified batch packs.
          </p>
        </div>

        <div
          className="inline-flex p-1 rounded-2xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B] self-start sm:self-auto"
          role="tablist"
          aria-label="Library view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'folders'}
            onClick={() => setSubTab('folders')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'folders'
                ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                : 'text-[#3C587A] dark:text-[#C2D6F2]'
            }`}
          >
            My Folders
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'cohort'}
            onClick={() => setSubTab('cohort')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'cohort'
                ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                : 'text-[#3C587A] dark:text-[#C2D6F2]'
            }`}
          >
            Cohort Packs &amp; Batch Hub
          </button>
        </div>
      </div>

      {subTab === 'folders' ? (
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#5C799B] dark:text-[#96B2D6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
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
              placeholder="Search cards across all modules (e.g. Wallenberg, PICA, Diuretics, OSPE)..."
              className="w-full h-11 pl-11 pr-4 rounded-2xl text-sm mc-card text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#5C799B] dark:placeholder:text-[#96B2D6] focus:outline-none focus:ring-2 focus:ring-[#4F86E8]/40"
            />
          </div>

          {/* 3-Column Folder Browser: Module -> Lecture -> Cards/CheatSheet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Column 1: Modules */}
            <div className="lg:col-span-3 rounded-2xl mc-card overflow-hidden">
              <div className="px-4 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 text-xs font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                Modules
              </div>
              <div className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]/60 max-h-[320px] lg:max-h-[520px] overflow-y-auto">
                {MODULES.map((mod) => {
                  const loadedModCards = cards.filter((c) => c.module === mod.id);
                  const modCardCount =
                    loadedModCards.length > 0
                      ? loadedModCards.length
                      : seedModuleCounts?.[mod.id] ?? 0;
                  const active = selectedModule === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleSelectModule(mod.id)}
                      className={`w-full min-h-[46px] px-4 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#DCEBFF]/80 text-[#1D4ED8] dark:bg-[#172A46] dark:text-[#82B8FF]'
                          : 'hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60 text-[#3C587A] dark:text-[#C2D6F2]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <Folder className="w-4 h-4 shrink-0 text-[#4F86E8] dark:text-[#82B8FF]" />
                        <span className="text-sm font-semibold truncate">{mod.id}</span>
                      </span>
                      <span className="text-xs font-mono tabular-nums opacity-80">
                        {modCardCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Lectures */}
            <div className="lg:col-span-4 rounded-2xl mc-card overflow-hidden">
              <div className="px-4 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 flex items-center justify-between text-xs font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                <span>{selectedModule} Lectures</span>
                <span className="font-mono tabular-nums">{moduleLectures.length}</span>
              </div>
              {moduleLectures.length > 0 ? (
                <div className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]/60">
                  {moduleLectures.map((lec) => {
                    const count = cards.filter((c) => c.lectureId === lec.id).length;
                    const active = selectedLecture?.id === lec.id;
                    return (
                      <button
                        key={lec.id}
                        type="button"
                        onClick={() => {
                          setSelectedLectureId(lec.id);
                          setSearchQuery('');
                        }}
                        className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#DCEBFF]/75 dark:bg-[#172A46]'
                            : 'hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60'
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <span className="block text-[11px] font-mono text-[#5C799B] dark:text-[#96B2D6]">
                            {lec.code} · {lec.discipline} · Sem {lec.semester}
                          </span>
                          <span className="block text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF] leading-snug">
                            {lec.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 text-xs font-mono text-[#5C799B] dark:text-[#96B2D6] pt-1">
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
                  <p className="text-xs text-[#5C799B] dark:text-[#96B2D6]">
                    Upload a lecture PDF in the Create tab or clone a Cohort Pack to populate this block.
                  </p>
                </div>
              )}
            </div>

            {/* Column 3: Cards List OR Pre-Exam Cheat Sheet */}
            <div className="lg:col-span-5 rounded-2xl mc-card overflow-hidden">
              <div className="px-4 py-3 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] block truncate">
                    {searchQuery.trim()
                      ? `Search Results (${lectureCards.length})`
                      : selectedLecture
                        ? selectedLecture.title
                        : 'Select a Lecture'}
                  </span>
                </div>

                {selectedLecture && !searchQuery.trim() && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={cheatSheetMode}
                    onClick={() => setCheatSheetMode((v) => !v)}
                    className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                      cheatSheetMode
                        ? 'mc-btn-primary border-transparent'
                        : 'bg-white text-[#13294B] border-[#C7DDF6] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:border-[#32548A]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Pre-Exam Cheat Sheet
                  </button>
                )}
              </div>

              {cheatSheetMode && selectedLecture && !searchQuery.trim() ? (
                /* Fast Read-Only Pre-Exam Cheat Sheet View */
                <div className="p-5 space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold text-[#266042] dark:text-[#8BE2B6] inline-flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Clinical Pearls
                    </h3>
                    <ul className="space-y-2">
                      {selectedLecture.cheatSheet.clinicalPearls.map((pearl, i) => (
                        <li
                          key={i}
                          className="rounded-xl mc-pill-sage p-3 text-xs sm:text-sm text-[#16263D] dark:text-[#EDF4FF] leading-relaxed"
                        >
                          {pearl}
                        </li>
                      ))}
                    </ul>
                  </div>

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

                  {selectedLecture.cheatSheet.clashTables.map((table) => (
                    <div key={table.title} className="space-y-2">
                      <h3 className="text-xs font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                        Clash Summary · {table.title}
                      </h3>
                      <div className="rounded-xl border border-[#C7DDF6] dark:border-[#32548A] overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-[#F5FAFF] dark:bg-[#172A46] border-b border-[#C7DDF6] dark:border-[#32548A]">
                              <th className="px-3 py-2 text-[#4C688C] dark:text-[#96B2D6]">Feature</th>
                              <th className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">{table.leftHeader}</th>
                              <th className="px-3 py-2 text-[#13294B] dark:text-[#EDF4FF]">{table.rightHeader}</th>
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
                /* Cards List */
                <div>
                  {lectureCards.length > 0 ? (
                    <>
                      <div className="divide-y divide-[#EAF3FE] dark:divide-[#26416B]/60">
                        {lectureCards.map((card) => (
                          <div
                            key={card.id}
                            className="p-4 flex items-start justify-between gap-3 hover:bg-[#F5FAFF] dark:hover:bg-[#172A46]/60 transition-colors"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                                  {card.format}
                                </span>
                                <span className="text-[11px] text-[#5C799B] dark:text-[#96B2D6]">
                                  · {card.module} · {card.discipline}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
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
                                </span>
                                {flaggedCardIds.includes(card.id) && (
                                  <span
                                    title="Flagged for review"
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold mc-pill-blush"
                                  >
                                    <Flag className="w-3 h-3 fill-current" />
                                    Flagged
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF] leading-snug">
                                {card.title}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onDrillCards(card.title, [card])}
                              aria-label={`Study ${card.title}`}
                              className="min-h-[38px] px-3 rounded-xl mc-pill-sky hover:brightness-[0.97] dark:hover:brightness-110 text-xs font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              Study
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 border-t border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30]/70">
                        <button
                          type="button"
                          onClick={() =>
                            onDrillCards(
                              selectedLecture?.title ?? 'Filtered Deck',
                              lectureCards
                            )
                          }
                          className="w-full min-h-[42px] rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Drill All {lectureCards.length} Cards
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-8 text-center text-sm text-[#5C799B] dark:text-[#96B2D6]">
                      No cards match this filter yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Sub-Tab: Cohort Packs & Batch Hub */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cohortPacks.map((pack) => {
            const isCloned = clonedPackIds.includes(pack.id);
            const isPreviewOpen = previewPackId === pack.id;
            const isCopied = copiedPackId === pack.id;

            return (
              <article
                key={pack.id}
                className="rounded-3xl mc-card p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full mc-pill-sky font-semibold">
                      {pack.module} · {pack.authorBatch}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full mc-pill-sage font-semibold">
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

                  <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] flex items-center gap-2 pt-1">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Vetted by {pack.verifiedBy} ·{' '}
                      <span className="font-mono tabular-nums">{pack.cardCount}</span> high-yield cards
                    </span>
                  </div>
                </div>

                {isPreviewOpen && (
                  <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-center justify-between gap-2">
                    <code className="text-xs font-mono text-[#13294B] dark:text-[#EDF4FF] truncate">
                      {pack.shareUrl}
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

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
                  <button
                    type="button"
                    disabled={isCloned}
                    onClick={() => onClonePack(pack)}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:cursor-default ${
                      isCloned ? 'mc-pill-sage' : 'mc-btn-primary'
                    }`}
                  >
                    {isCloned ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Cloned to My Library
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        Clone to My Library
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPreviewPackId(isPreviewOpen ? null : pack.id)
                    }
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    {isPreviewOpen ? 'Hide Share Link' : 'Shareable Link'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
