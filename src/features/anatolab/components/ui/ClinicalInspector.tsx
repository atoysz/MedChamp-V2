import { type ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Contrast,
  Crosshair,
  Eye,
  EyeOff,
  FileJson,
  GraduationCap,
  Layers,
  Link2,
  RotateCcw,
  Route,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { formatSideLabel } from '../../data/brainManifest';
import {
  buildStudyGuideCardData,
  resolveAtlasTarget,
  type ResolvedAtlasTarget,
} from '../../data/lectureNotes';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { AnatomyTutor } from './AnatomyTutor';
import { GuidedTours } from './GuidedTours';

interface ImportStatus {
  type: 'success' | 'error';
  message: string;
}

export function ClinicalInspector() {
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const selectedMeshUuid = useAnatoLabStore((s) => s.selectedMeshUuid);
  const brainManifest = useAnatoLabStore((s) => s.brainManifest);
  const discoveredSystemMeshes = useAnatoLabStore((s) => s.discoveredSystemMeshes);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const unmappedSelection = useAnatoLabStore((s) => s.unmappedSelection);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const localMeshes = useAnatoLabStore((s) => s.localMeshes);
  const leftDockOpen = useAnatoLabStore((s) => s.leftDockOpen);
  const rightInspectorOpen = useAnatoLabStore((s) => s.rightInspectorOpen);
  const rightPanelTab = useAnatoLabStore((s) => s.rightPanelTab);

  const lectureNotes = useAnatoLabStore((s) => s.lectureNotes);
  const customLectureNotes = useAnatoLabStore((s) => s.customLectureNotes);
  const lectureNotesFileName = useAnatoLabStore((s) => s.lectureNotesFileName);

  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const selectBrainNode = useAnatoLabStore((s) => s.selectBrainNode);
  const selectSystemMesh = useAnatoLabStore((s) => s.selectSystemMesh);
  const exitLocalModel = useAnatoLabStore((s) => s.exitLocalModel);
  const toggleIsolate = useAnatoLabStore((s) => s.toggleIsolate);
  const toggleFadeOthers = useAnatoLabStore((s) => s.toggleFadeOthers);
  const hideSelectedStructure = useAnatoLabStore((s) => s.hideSelectedStructure);
  const showAllDissected = useAnatoLabStore((s) => s.showAllDissected);
  const setRightInspectorOpen = useAnatoLabStore((s) => s.setRightInspectorOpen);
  const setRightPanelTab = useAnatoLabStore((s) => s.setRightPanelTab);
  const importLectureNotesJson = useAnatoLabStore((s) => s.importLectureNotesJson);
  const resetLectureNotesToDefault = useAnatoLabStore((s) => s.resetLectureNotesToDefault);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<ImportStatus | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const statusTimerRef = useRef<number | null>(null);

  const structure = selectedId ? ANATOMY_MAP[selectedId] : null;
  const selectedBrainNode =
    selectedBrainNodeId !== null
      ? brainManifest.find((n) => n.id === selectedBrainNodeId) ?? null
      : null;

  const cardData = useMemo(
    () =>
      buildStudyGuideCardData({
        selection: {
          selectedBrainNode,
          selectedSystemMesh,
          structure,
          unmappedSelection,
        },
        notes: lectureNotes,
        brainManifest,
        discoveredSystemMeshes,
      }),
    [
      selectedBrainNode,
      selectedSystemMesh,
      structure,
      unmappedSelection,
      lectureNotes,
      brainManifest,
      discoveredSystemMeshes,
    ]
  );

  const sys = structure ? BODY_SYSTEM_MAP[structure.system] : null;

  const activeIsolateKey = localModel && selectedMeshUuid
    ? `local:${selectedMeshUuid}`
    : selectedBrainNodeId !== null
      ? `brain:${selectedBrainNodeId}`
      : selectedSystemMesh
        ? `sysmesh:${selectedSystemMesh.key}`
        : selectedId;

  const isIsolated =
    localModel && selectedMeshUuid
      ? localMeshes.length > 1 &&
        localMeshes.every((m) => m.uuid === selectedMeshUuid || !m.visible)
      : Boolean(activeIsolateKey && isolatedId === activeIsolateKey);

  const hasDissectionSelection = Boolean(
    selectedId ||
      selectedBrainNodeId !== null ||
      selectedSystemMesh ||
      (localModel && selectedMeshUuid)
  );

  const localHiddenCount = localModel
    ? localMeshes.filter((m) => !m.visible).length
    : 0;
  const totalHiddenCount = hiddenMeshKeys.length + localHiddenCount;
  const canShowAll =
    totalHiddenCount > 0 || fadeOthersMode || Boolean(isolatedId);

  const isCopied = Boolean(
    cardData?.deepLinkStructureId && copiedId === cardData.deepLinkStructureId
  );

  const hasCustomNotes = customLectureNotes.length > 0;

  useEffect(() => {
    setCopiedId(null);
  }, [selectedId, selectedBrainNodeId, selectedSystemMesh]);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const showTransientStatus = (status: ImportStatus) => {
    setImportStatus(status);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setImportStatus(null);
      statusTimerRef.current = null;
    }, 4800);
  };

  const handleCopyDeepLink = async () => {
    const deepId = cardData?.deepLinkStructureId;
    if (!deepId || typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}?structure=${encodeURIComponent(deepId)}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedId(deepId);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === deepId ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked in restricted iframe/context
    }
  };

  const handleJumpToTarget = (target: ResolvedAtlasTarget) => {
    if (localModel) {
      exitLocalModel();
    }
    if (target.kind === 'brain') {
      selectBrainNode(target.node.id, {
        matchedCatalogId: target.matchedCatalogId,
        requestMeshFocus: true,
      });
    } else if (target.kind === 'system-mesh') {
      selectSystemMesh(target.mesh, { requestMeshFocus: true });
    } else {
      selectStructure(target.structureId);
    }
  };

  const handleImportFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importLectureNotesJson(String(reader.result ?? ''), file.name);
      if (result.ok) {
        showTransientStatus({
          type: 'success',
          message: `Imported ${result.count} lecture note${result.count === 1 ? '' : 's'} from ${file.name}.`,
        });
      } else {
        showTransientStatus({
          type: 'error',
          message: result.error ?? 'Could not import lecture notes JSON.',
        });
      }
    };
    reader.onerror = () => {
      showTransientStatus({
        type: 'error',
        message: 'Failed to read the selected JSON file.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetNotes = () => {
    resetLectureNotesToDefault();
    showTransientStatus({
      type: 'success',
      message: 'Restored default lecture notes overlay.',
    });
  };

  // Collapsed top-right launcher buttons (Inspector + 3D Tour + AI Tutor)
  // Hide on < lg when leftDockOpen is true so pills never overlap the System Layers dock header on phones
  if (!rightInspectorOpen) {
    return (
      <div
        className={`pointer-events-none absolute top-[112px] right-2.5 z-20 items-center gap-1 sm:top-[76px] sm:right-4 sm:gap-1.5 ${
          leftDockOpen ? 'hidden lg:flex' : 'flex'
        }`}
      >
        <button
          type="button"
          onClick={() => setRightPanelTab('inspector')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] sm:gap-2 sm:px-3 sm:py-2.5 sm:text-xs dark:text-slate-100"
          aria-label="Open Clinical Inspector"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#4F86E8] sm:h-4 sm:w-4" />
          <span className="max-w-[78px] truncate sm:max-w-[125px]">
            {selectedBrainNode
              ? selectedBrainNode.label
              : selectedSystemMesh
                ? selectedSystemMesh.label
                : structure
                  ? structure.name
                  : unmappedSelection
                    ? unmappedSelection.displayName
                    : 'Inspector'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setRightPanelTab('tour')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs dark:text-slate-100"
          aria-label="Open Guided 3D Tours"
        >
          <Route className="h-3.5 w-3.5 text-[#4F86E8] sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">3D Tour</span>
          <span className="sm:hidden">Tour</span>
        </button>

        <button
          type="button"
          onClick={() => setRightPanelTab('tutor')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1 rounded-xl border-[#4F86E8]/35 px-2.5 py-2 text-[11px] font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8] hover:text-white sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
          aria-label="Open AI Anatomy Tutor"
        >
          <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">AI Tutor</span>
          <span className="sm:hidden">AI</span>
        </button>
      </div>
    );
  }

  const focusedShortName = selectedBrainNode
    ? `${selectedBrainNode.label} (${formatSideLabel(selectedBrainNode.side)})`
    : selectedSystemMesh
      ? selectedSystemMesh.label
      : structure
        ? structure.name.replace(/\s*\(.*?\)\s*/g, '').trim()
        : unmappedSelection
          ? unmappedSelection.displayName
          : null;

  const lectureStarterShortcuts = lectureNotes.slice(0, 5).map((note) => ({
    note,
    target: resolveAtlasTarget(note.name, brainManifest, discoveredSystemMeshes),
  }));

  const hasCallout = Boolean(
    cardData &&
      (cardData.clinicalCorrelate ||
        (cardData.clinicalLesionsFallback && cardData.clinicalLesionsFallback.length > 0) ||
        cardData.ospePearl)
  );

  return (
    <aside
      aria-label="Clinical Inspector and AI Anatomy Tutor"
      className="pointer-events-none absolute inset-x-3 bottom-20 z-25 flex max-h-[48%] flex-col lg:inset-x-auto lg:top-[76px] lg:right-4 lg:bottom-20 lg:max-h-none lg:w-[378px] xl:w-[404px]"
    >
      <div className="anatolab-glass pointer-events-auto flex max-h-full flex-1 flex-col overflow-hidden rounded-2xl">
        {/* Hidden JSON Importer Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImportFileChange}
          className="hidden"
        />

        {/* Mobile bottom-sheet pull handle */}
        <div className="flex shrink-0 justify-center pt-2 lg:hidden">
          <span className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        {/* Top Panel Switcher (Inspector | 3D Tour | AI Tutor) + Focused Badge */}
        <div className="shrink-0 space-y-2 border-b border-slate-200/70 px-3.5 py-2.5 dark:border-blue-300/12">
          <div className="flex items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Right Panel Mode"
              className="grid flex-1 grid-cols-3 gap-1 rounded-xl bg-slate-100/85 p-1 dark:bg-[#0B172B]/85"
            >
              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'inspector'}
                onClick={() => setRightPanelTab('inspector')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'inspector'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Inspector</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'tour'}
                onClick={() => setRightPanelTab('tour')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'tour'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Route className="h-3.5 w-3.5" />
                <span>3D Tour</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'tutor'}
                onClick={() => setRightPanelTab('tutor')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'tutor'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Tutor</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRightInspectorOpen(false)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8 dark:hover:text-slate-200"
              aria-label="Collapse Right Panel"
            >
              <ChevronRight className="hidden h-4 w-4 lg:block" />
              <X className="h-4 w-4 lg:hidden" />
            </button>
          </div>

          {/* Currently Focused 3D Structure Badge */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-blue-300/18 dark:bg-[#0D1D37]/80 dark:text-slate-200">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: cardData
                    ? cardData.systemColor
                    : sys
                      ? sys.color
                      : '#94A3B8',
                }}
              />
              <span className="truncate">
                {focusedShortName ? `Focused: ${focusedShortName}` : 'Focused: None selected'}
              </span>
            </div>

            {(structure || selectedBrainNode || selectedSystemMesh) &&
              rightPanelTab === 'inspector' && (
                <button
                  type="button"
                  onClick={() => setRightPanelTab('tutor')}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#4F86E8] transition hover:underline dark:text-blue-300"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Ask AI</span>
                </button>
              )}
          </div>
        </div>

        {/* PANEL TAB C: AI Tutor | PANEL TAB B: Guided 3D Tours | PANEL TAB A: Unified Study Guide Card */}
        {rightPanelTab === 'tutor' ? (
          <AnatomyTutor />
        ) : rightPanelTab === 'tour' ? (
          <GuidedTours />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Scrollable Unified Study Guide Card */}
            <div className="anatolab-scroll min-h-0 flex-1 overflow-y-auto p-3.5">
              {cardData ? (
                <article className="space-y-3.5">
                  {/* 1. Study Guide Header */}
                  <header className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold tracking-[0.14em] text-[#4F86E8] uppercase dark:text-blue-300">
                        STUDY GUIDE
                      </span>
                      <div className="flex items-center gap-1">
                        {cardData.matchedFromLectureNotes && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/18 dark:text-emerald-300">
                            <FileJson className="h-2.5 w-2.5" />
                            <span>Lecture Notes</span>
                          </span>
                        )}
                        {cardData.deepLinkStructureId && (
                          <button
                            type="button"
                            onClick={handleCopyDeepLink}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
                              isCopied
                                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'border-slate-200/90 bg-white/80 text-slate-600 hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-300'
                            }`}
                            title="Copy direct ?structure= link for MedChamp V2 flashcards"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-2.5 w-2.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Link2 className="h-2.5 w-2.5" />
                                <span>Link</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    <div>
                      <h2 className="font-display text-lg leading-tight font-bold text-slate-900 dark:text-white">
                        {cardData.title}
                      </h2>
                      {cardData.subtitle && (
                        <p className="mt-0.5 text-xs italic text-slate-500 dark:text-slate-400">
                          {cardData.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:border-blue-300/15 dark:bg-white/10 dark:text-slate-100">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: cardData.systemColor }}
                        />
                        <span>{cardData.systemPill}</span>
                      </span>
                      {cardData.sideBadge && (
                        <span className="rounded-full bg-[#4F86E8]/12 px-2 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                          {cardData.sideBadge}
                        </span>
                      )}
                    </div>
                  </header>

                  {/* 2. Compact 1-Row Action Bar (Isolate | Hide | In Context | Show All) */}
                  <div
                    role="group"
                    aria-label="Structure visibility actions"
                    className="grid grid-cols-4 gap-1.5"
                  >
                    <button
                      type="button"
                      onClick={toggleIsolate}
                      disabled={!hasDissectionSelection && !isIsolated}
                      aria-pressed={isIsolated}
                      className={`inline-flex items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-[11px] font-semibold transition ${
                        isIsolated
                          ? 'border-[#4F86E8] bg-[#4F86E8] text-white shadow-xs shadow-[#4F86E8]/30'
                          : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/45 hover:text-[#4F86E8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                      }`}
                      title="Isolate this structure in 3D"
                    >
                      <Crosshair className="h-3 w-3 shrink-0" />
                      <span className="truncate">{isIsolated ? 'Isolated' : 'Isolate'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={hideSelectedStructure}
                      disabled={!hasDissectionSelection}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200/90 bg-white/80 px-1.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-amber-400/50 hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200 dark:hover:text-amber-300"
                      title="Temporarily hide this structure to dissect underneath"
                    >
                      <EyeOff className="h-3 w-3 shrink-0" />
                      <span className="truncate">Hide</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleFadeOthers}
                      disabled={!hasDissectionSelection && !fadeOthersMode}
                      aria-pressed={fadeOthersMode}
                      className={`inline-flex items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-[11px] font-semibold transition ${
                        fadeOthersMode
                          ? 'border-[#4F86E8] bg-[#4F86E8] text-white shadow-xs shadow-[#4F86E8]/30'
                          : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/45 hover:text-[#4F86E8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                      }`}
                      title="Keep selected structure at 100% and fade surrounding anatomy"
                    >
                      <Contrast className="h-3 w-3 shrink-0" />
                      <span className="truncate">In Context</span>
                    </button>

                    <button
                      type="button"
                      onClick={showAllDissected}
                      disabled={!canShowAll}
                      className={`inline-flex items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-[11px] font-semibold transition ${
                        canShowAll
                          ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:bg-emerald-500/18 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white'
                          : 'border-slate-200/90 bg-white/60 text-slate-400 opacity-50 cursor-not-allowed dark:border-blue-300/10 dark:bg-[#0B172B]/60 dark:text-slate-500'
                      }`}
                      title="Restore all hidden structures and clear fade"
                    >
                      <Eye className="h-3 w-3 shrink-0" />
                      <span className="truncate">Show All</span>
                      {totalHiddenCount > 0 && (
                        <span className="rounded-full bg-emerald-600 px-1 py-0 font-mono text-[9px] font-bold text-white">
                          {totalHiddenCount}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* 3. Dynamic Key-Value Study Guide Rows */}
                  {cardData.fields.length > 0 && (
                    <section
                      aria-label="Study guide details"
                      className="divide-y divide-slate-200/70 rounded-xl border border-slate-200/80 bg-white/75 dark:divide-blue-300/10 dark:border-blue-300/14 dark:bg-[#0C1A31]/75"
                    >
                      {cardData.fields.map((row, idx) => (
                        <div
                          key={`${row.label}-${idx}`}
                          className="grid grid-cols-[minmax(86px,31%)_1fr] gap-2.5 px-3 py-2 text-xs leading-relaxed"
                        >
                          <dt className="font-bold text-slate-800 dark:text-slate-100">
                            {row.label}
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </section>
                  )}

                  {/* 4. Clinical Correlate & OSPE Pearl Callout Box */}
                  {hasCallout && (
                    <section
                      aria-label="Clinical correlate and OSPE pearl"
                      className="space-y-2.5 rounded-xl border border-[#4F86E8]/28 bg-gradient-to-br from-[#4F86E8]/[0.09] via-amber-500/[0.04] to-rose-500/[0.05] p-3 dark:border-[#4F86E8]/32 dark:from-[#4F86E8]/[0.16] dark:via-amber-500/[0.06] dark:to-rose-500/[0.08]"
                    >
                      {cardData.clinicalCorrelate ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-rose-700 uppercase dark:text-rose-300">
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            <span>Clinical / Lesion</span>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                            {cardData.clinicalCorrelate}
                          </p>
                        </div>
                      ) : (
                        cardData.clinicalLesionsFallback &&
                        cardData.clinicalLesionsFallback.length > 0 && (
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-rose-700 uppercase dark:text-rose-300">
                              <AlertCircle className="h-3 w-3 shrink-0" />
                              <span>Clinical / Lesion</span>
                            </div>
                            <ul className="space-y-1.5">
                              {cardData.clinicalLesionsFallback.map((lesion, idx) => (
                                <li
                                  key={idx}
                                  className="text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                                >
                                  <strong className="font-semibold text-slate-900 dark:text-white">
                                    {lesion.title}:{' '}
                                  </strong>
                                  <span>{lesion.presentation}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}

                      {cardData.ospePearl && (
                        <div
                          className={`space-y-1 ${
                            cardData.clinicalCorrelate ||
                            (cardData.clinicalLesionsFallback &&
                              cardData.clinicalLesionsFallback.length > 0)
                              ? 'border-t border-slate-200/70 pt-2 dark:border-blue-300/15'
                              : ''
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#3B73D9] uppercase dark:text-blue-300">
                            <GraduationCap className="h-3 w-3 shrink-0" />
                            <span>OSPE Pearl</span>
                          </div>
                          <p className="text-xs leading-relaxed font-medium text-slate-800 dark:text-blue-50">
                            {cardData.ospePearl}
                          </p>
                        </div>
                      )}
                    </section>
                  )}

                  {/* 5. Regional Relations Block */}
                  {cardData.regionalRelations && (
                    <section aria-label="Regional relations" className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        <Layers className="h-3 w-3 text-[#4F86E8]" />
                        <span>Regional Relations</span>
                      </div>
                      <p className="rounded-xl border border-slate-200/75 bg-slate-50/75 px-3 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-blue-300/12 dark:bg-[#0B172B]/70 dark:text-slate-300">
                        {cardData.regionalRelations}
                      </p>
                    </section>
                  )}

                  {/* 6. Nearby Structures (Clickable Jump Pills) */}
                  {cardData.nearby.length > 0 && (
                    <section aria-label="Nearby structures" className="space-y-1.5">
                      <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Nearby Structures
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cardData.nearby.map((item) =>
                          item.target ? (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleJumpToTarget(item.target!)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:bg-[#4F86E8]/10 hover:text-[#3B73D9] dark:border-blue-300/18 dark:bg-[#0E1E38] dark:text-slate-200 dark:hover:border-[#4F86E8] dark:hover:text-blue-200"
                              title={`Select and focus ${item.label} in 3D`}
                            >
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: item.color ?? '#4F86E8' }}
                              />
                              <span>{item.label}</span>
                              <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70" />
                            </button>
                          ) : (
                            <span
                              key={item.label}
                              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-300/80 bg-slate-100/60 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:border-blue-300/15 dark:bg-white/[0.04] dark:text-slate-400"
                              title="Reference term — not segmented as a separate 3D mesh in this atlas"
                            >
                              <span>{item.label}</span>
                            </span>
                          )
                        )}
                      </div>
                    </section>
                  )}

                  {/* Compact TA2 Hierarchy (Z-Anatomy Brain Nodes) */}
                  {cardData.ta2Path && cardData.ta2Path.length > 0 && (
                    <section className="space-y-1 border-t border-slate-200/70 pt-2.5 dark:border-blue-300/12">
                      <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        TA2 Path
                      </div>
                      <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {cardData.ta2Path.join(' › ')}
                      </p>
                    </section>
                  )}

                  {/* Compact AI Tutor prompt for uncatalogued Z-Anatomy / local meshes */}
                  {cardData.isUnmappedFallback && (
                    <section className="rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/[0.07] p-3 dark:bg-[#4F86E8]/[0.12]">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        Need supply, lesions, or an SBAQ for {cardData.title}?
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                        Import a matching entry in{' '}
                        <span className="font-mono text-[10px]">lecture-notes.json</span> or ask the
                        AI Tutor — this mesh is already loaded as context.
                      </p>
                      <button
                        type="button"
                        onClick={() => setRightPanelTab('tutor')}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#3B73D9]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Open AI Tutor</span>
                      </button>
                    </section>
                  )}
                </article>
              ) : (
                /* Empty State: Lecture Notes Overlay + Starter Shortcuts + Quick Inspect */
                <div className="space-y-4 py-1">
                  <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center dark:border-blue-300/15">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Click any 3D structure or floating pin to open its Study Guide
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      All role, relations, supply, clinical correlates, OSPE pearls, and nearby jumps
                      appear in one card backed by UiTM lecture notes.
                    </p>
                  </div>

                  {/* Lecture Notes Overlay Status & Starter Shortcuts */}
                  <div className="space-y-2 rounded-xl border border-[#4F86E8]/22 bg-[#4F86E8]/[0.05] p-3 dark:border-blue-300/18 dark:bg-[#0D1E38]/75">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <FileJson className="h-3.5 w-3.5 text-[#4F86E8]" />
                        <span className="text-[10px] font-bold tracking-wider text-slate-700 uppercase dark:text-slate-100">
                          Lecture Notes Overlay
                        </span>
                      </div>
                      <span className="rounded-full bg-[#4F86E8]/14 px-2 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                        {lectureNotes.length} loaded
                      </span>
                    </div>

                    {lectureStarterShortcuts.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {lectureStarterShortcuts.map(({ note, target }) =>
                          target ? (
                            <button
                              key={note.name}
                              type="button"
                              onClick={() => handleJumpToTarget(target)}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0B172B] dark:text-slate-200"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: target.color }}
                              />
                              <span>{note.name}</span>
                              <ArrowUpRight className="h-2.5 w-2.5 opacity-60" />
                            </button>
                          ) : null
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#4F86E8]/35 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8] hover:text-white dark:bg-[#0B172B] dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
                      >
                        <Upload className="h-3 w-3" />
                        <span>Import JSON</span>
                      </button>
                      {hasCustomNotes && (
                        <button
                          type="button"
                          onClick={handleResetNotes}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white/75 px-2 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-blue-300/15 dark:bg-[#0B172B] dark:text-slate-300"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      Quick Inspect — All 7 Body Systems
                    </div>
                    <div className="space-y-1.5">
                      {(
                        [
                          'cranium',
                          'pectoralis-major',
                          'heart',
                          'right-lung-superior',
                          'liver',
                          'right-kidney',
                          'frontal-lobe',
                        ] as const
                      )
                        .map((id) => ANATOMY_MAP[id])
                        .filter((item): item is NonNullable<typeof item> => Boolean(item))
                        .map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectStructure(item.id)}
                            className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/45 hover:text-[#4F86E8] dark:border-blue-300/12 dark:bg-[#0D1C35]/70 dark:text-slate-200"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: BODY_SYSTEM_MAP[item.system].color }}
                              />
                              <span className="truncate">{item.name}</span>
                            </div>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Persistent Source & Disclaimer Footer */}
            <footer className="shrink-0 space-y-1.5 border-t border-slate-200/75 bg-slate-50/80 px-3.5 py-2.5 dark:border-blue-300/14 dark:bg-[#0A1629]/85">
              {importStatus && (
                <div
                  role="status"
                  className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-[10px] font-semibold ${
                    importStatus.type === 'success'
                      ? 'bg-emerald-500/14 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/14 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <span className="truncate">{importStatus.message}</span>
                  <button
                    type="button"
                    onClick={() => setImportStatus(null)}
                    aria-label="Dismiss import message"
                    className="shrink-0 opacity-75 hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <p className="min-w-0 truncate text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {cardData?.lectureSource ? (
                    <>
                      Source:{' '}
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {cardData.lectureSource}
                      </span>
                    </>
                  ) : cardData ? (
                    <>
                      Source:{' '}
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {cardData.isUnmappedFallback
                          ? 'Z-Anatomy TA2'
                          : 'AnatoLab MBBS Atlas'}
                      </span>
                    </>
                  ) : (
                    <>
                      Overlay:{' '}
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {lectureNotesFileName
                          ? `${lectureNotes.length} notes (${lectureNotesFileName})`
                          : `${lectureNotes.length} lecture notes`}
                      </span>
                    </>
                  )}
                </p>

                <div className="flex shrink-0 items-center gap-1">
                  {hasCustomNotes && (
                    <button
                      type="button"
                      onClick={handleResetNotes}
                      title="Reset to default lecture-notes.json"
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-100"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      <span>Reset</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Import custom lecture notes JSON file"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-white/85 px-1.5 py-0.5 text-[10px] font-semibold text-[#3B73D9] transition hover:border-[#4F86E8] hover:bg-[#4F86E8] hover:text-white dark:border-blue-300/18 dark:bg-[#0D1E38] dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
                  >
                    <Upload className="h-2.5 w-2.5" />
                    <span>Import JSON</span>
                  </button>
                </div>
              </div>

              <p className="text-[10px] leading-snug text-slate-400 dark:text-slate-500">
                Educational revision only — not for clinical diagnosis or procedural planning
              </p>
            </footer>
          </div>
        )}
      </div>
    </aside>
  );
}
