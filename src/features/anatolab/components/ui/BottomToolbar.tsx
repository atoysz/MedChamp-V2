import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  Contrast,
  Download,
  Eye,
  EyeOff,
  FlipHorizontal2,
  HardDrive,
  MapPin,
  Pin,
  RotateCcw,
  Scan,
  Scissors,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { formatSideLabel } from '../../data/brainManifest';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore, type CustomSurfacePin } from '../../store/useAnatoLabStore';
import {
  getAnatomicalSliceLevel,
  getSliceWorldCoord,
  type SlicerMode,
} from '../canvas/clippingPlane';

const SLICER_OPTIONS: { id: SlicerMode; label: string; shortLabel: string }[] = [
  { id: 'off', label: 'Off', shortLabel: 'Off' },
  { id: 'axial', label: 'Axial (Transverse)', shortLabel: 'Axial' },
  { id: 'sagittal', label: 'Sagittal', shortLabel: 'Sagittal' },
  { id: 'coronal', label: 'Coronal', shortLabel: 'Coronal' },
];

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function BottomToolbar() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospePhase = useAnatoLabStore((s) => s.ospe.phase);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const selectedMeshUuid = useAnatoLabStore((s) => s.selectedMeshUuid);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const hoveredBrainNode = useAnatoLabStore((s) => s.hoveredBrainNode);
  const hoveredSystemMesh = useAnatoLabStore((s) => s.hoveredSystemMesh);
  const hoveredMeshLabel = useAnatoLabStore((s) => s.hoveredMeshLabel);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const showPins = useAnatoLabStore((s) => s.showPins);
  const dropPinMode = useAnatoLabStore((s) => s.dropPinMode);
  const customPins = useAnatoLabStore((s) => s.customPins);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const localMeshes = useAnatoLabStore((s) => s.localMeshes);

  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const slicerPosition = useAnatoLabStore((s) => s.slicerPosition);
  const slicerFlipped = useAnatoLabStore((s) => s.slicerFlipped);
  const loadedFromOfflineCache = useAnatoLabStore((s) => s.loadedFromOfflineCache);
  const offlineCacheBadgeDismissed = useAnatoLabStore((s) => s.offlineCacheBadgeDismissed);
  const rightInspectorOpen = useAnatoLabStore((s) => s.rightInspectorOpen);
  const leftDockOpen = useAnatoLabStore((s) => s.leftDockOpen);

  const resetView = useAnatoLabStore((s) => s.resetView);
  const dismissOfflineCacheBadge = useAnatoLabStore((s) => s.dismissOfflineCacheBadge);
  const toggleXray = useAnatoLabStore((s) => s.toggleXray);
  const toggleFadeOthers = useAnatoLabStore((s) => s.toggleFadeOthers);
  const hideSelectedStructure = useAnatoLabStore((s) => s.hideSelectedStructure);
  const showAllDissected = useAnatoLabStore((s) => s.showAllDissected);
  const togglePins = useAnatoLabStore((s) => s.togglePins);
  const toggleDropPinMode = useAnatoLabStore((s) => s.toggleDropPinMode);
  const importCustomPins = useAnatoLabStore((s) => s.importCustomPins);
  const clearCustomPins = useAnatoLabStore((s) => s.clearCustomPins);
  const setSlicerMode = useAnatoLabStore((s) => s.setSlicerMode);
  const setSlicerPosition = useAnatoLabStore((s) => s.setSlicerPosition);
  const toggleSlicerFlipped = useAnatoLabStore((s) => s.toggleSlicerFlipped);
  const setSlicerDragging = useAnatoLabStore((s) => s.setSlicerDragging);

  const [slicerOpen, setSlicerOpen] = useState(false);
  const prevSlicerModeRef = useRef<SlicerMode>(slicerMode);
  const pinImportRef = useRef<HTMLInputElement>(null);

  // Auto-close the cutaway panel when slicerMode is reset externally (e.g., pressing R or Reset View)
  useEffect(() => {
    if (prevSlicerModeRef.current !== 'off' && slicerMode === 'off') {
      setSlicerOpen(false);
    }
    prevSlicerModeRef.current = slicerMode;
  }, [slicerMode]);

  // Desktop keyboard shortcuts (R, X, P, Esc) when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const key = e.key.toLowerCase();
      const state = useAnatoLabStore.getState();

      if (key === 'escape') {
        if (state.pendingPinDrop) {
          state.cancelPendingPinDrop();
        } else if (state.dropPinMode) {
          state.setDropPinMode(false);
        } else if (state.isolatedId) {
          state.toggleIsolate();
        } else if (state.fadeOthersMode) {
          state.toggleFadeOthers();
        } else if (
          state.selectedId ||
          state.selectedBrainNodeId !== null ||
          state.selectedSystemMesh ||
          state.unmappedSelection
        ) {
          state.selectStructure(null);
        } else if (state.slicerMode !== 'off') {
          state.setSlicerMode('off');
          setSlicerOpen(false);
        }
      } else if (key === 'r') {
        e.preventDefault();
        state.resetView();
      } else if (key === 'x') {
        e.preventDefault();
        state.toggleXray();
      } else if (key === 'p') {
        if (!state.localModel && !(state.mode === 'ospe' && state.ospe.phase === 'active')) {
          e.preventDefault();
          state.togglePins();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isOspeActive = mode === 'ospe' && ospePhase === 'active';

  const hasSelection =
    !isOspeActive &&
    Boolean(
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
    !isOspeActive && (totalHiddenCount > 0 || fadeOthersMode || Boolean(isolatedId));

  const hoveredItem = !isOspeActive && hoveredId ? ANATOMY_MAP[hoveredId] : null;
  const hoveredSys = hoveredItem ? BODY_SYSTEM_MAP[hoveredItem.system] : null;
  const isSlicerActive = slicerMode !== 'off';

  const sliceLevelLabel =
    slicerMode !== 'off'
      ? getAnatomicalSliceLevel(
          slicerMode,
          getSliceWorldCoord(slicerMode, slicerPosition, Boolean(localModel)),
          Boolean(localModel)
        )
      : null;

  const handleExportPins = () => {
    const payload = {
      schema: 'anatolab-custom-pins-v1',
      exportedAt: new Date().toISOString(),
      pins: customPins,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anatolab-custom-pins-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportPins = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const list: CustomSurfacePin[] = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.pins)
            ? parsed.pins
            : [];
        if (list.length > 0) {
          importCustomPins(list);
        }
      } catch {
        // Ignore malformed JSON
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex select-none flex-col items-center gap-2 px-3 sm:bottom-4">
      {/* Live Hover Caption (Z-Anatomy brain, full-body GLB, catalog organ, or local GLB) */}
      {!isOspeActive &&
        (hoveredBrainNode ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredBrainNode.label}
            </span>
            <span className="rounded-full bg-[#4F86E8]/14 px-1.5 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
              {formatSideLabel(hoveredBrainNode.side)}
            </span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              {hoveredBrainNode.region}
            </span>
          </div>
        ) : hoveredSystemMesh ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: BODY_SYSTEM_MAP[hoveredSystemMesh.systemId].color }}
            />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredSystemMesh.label}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              {BODY_SYSTEM_MAP[hoveredSystemMesh.systemId].name}
            </span>
          </div>
        ) : hoveredItem && hoveredSys ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: hoveredSys.color }}
            />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredItem.name}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              {hoveredSys.name}
            </span>
          </div>
        ) : hoveredMeshLabel ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span className="h-2 w-2 rounded-full bg-[#4F86E8]" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredMeshLabel}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              Click to inspect mesh
            </span>
          </div>
        ) : loadedFromOfflineCache && !offlineCacheBadgeDismissed ? (
          <div
            role="status"
            aria-live="polite"
            className={`anatolab-glass pointer-events-auto items-center gap-1.5 rounded-full border-emerald-500/30 px-2.5 py-1 text-[11px] font-medium text-emerald-700 shadow-sm dark:border-emerald-400/25 dark:text-emerald-300 ${
              rightInspectorOpen
                ? 'hidden lg:flex'
                : leftDockOpen
                  ? 'hidden sm:flex'
                  : 'flex'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <HardDrive className="h-3 w-3 shrink-0" />
            <span>Loaded from offline cache</span>
            <button
              type="button"
              onClick={dismissOfflineCacheBadge}
              aria-label="Dismiss offline cache badge"
              className="ml-0.5 rounded-full p-0.5 text-emerald-600/75 transition hover:bg-emerald-500/15 hover:text-emerald-800 dark:text-emerald-300/75 dark:hover:text-emerald-100"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : null)}

      {/* Drop Pin Mode Bar + Export/Import JSON Controls */}
      {dropPinMode && !isOspeActive && (
        <div className="anatolab-glass pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border-rose-500/35 px-3.5 py-2 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-rose-700 dark:text-rose-300">
            <Pin className="h-3.5 w-3.5" />
            <span>Click any 3D surface to drop a pin</span>
          </div>

          <span className="hidden h-4 w-px bg-slate-200 sm:block dark:bg-blue-300/15" />

          <div className="flex items-center gap-1.5">
            <input
              ref={pinImportRef}
              type="file"
              accept=".json"
              onChange={handleImportPins}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleExportPins}
              disabled={customPins.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] disabled:opacity-45 dark:border-blue-300/15 dark:bg-[#0D1D37] dark:text-slate-200"
            >
              <Download className="h-3 w-3" />
              Export ({customPins.length})
            </button>

            <button
              type="button"
              onClick={() => pinImportRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0D1D37] dark:text-slate-200"
            >
              <Upload className="h-3 w-3" />
              Import JSON
            </button>

            {customPins.length > 0 && (
              <button
                type="button"
                onClick={clearCustomPins}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-500/10 dark:text-red-300"
                title="Clear all custom pins"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Real-Time MRI/CT Anatomical Cross-Section Slicer Panel */}
      {slicerOpen && (
        <div className="anatolab-glass pointer-events-auto w-full max-w-md rounded-2xl px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Scissors className="h-3.5 w-3.5 text-[#4F86E8]" />
              <span className="font-display text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                Cutaway Plane
              </span>
              {sliceLevelLabel && (
                <span className="rounded-md bg-[#4F86E8]/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#3B73D9] dark:text-blue-200">
                  {sliceLevelLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-slate-100/80 p-0.5 dark:bg-[#0B172B]/80">
              {SLICER_OPTIONS.map((opt) => {
                const active = slicerMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSlicerMode(opt.id);
                      if (opt.id === 'off') setSlicerOpen(false);
                    }}
                    title={opt.label}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'bg-[#4F86E8] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {isSlicerActive && (
            <div className="mt-2.5 flex items-center gap-2.5">
              <input
                type="range"
                min={-100}
                max={100}
                step={1}
                value={Math.round(slicerPosition * 100)}
                aria-label="Cross-section slice position"
                onPointerDown={() => setSlicerDragging(true)}
                onPointerUp={() => setSlicerDragging(false)}
                onPointerCancel={() => setSlicerDragging(false)}
                onBlur={() => setSlicerDragging(false)}
                onChange={(e) => setSlicerPosition(Number(e.target.value) / 100)}
                className="anatolab-slider flex-1"
              />
              <button
                type="button"
                onClick={toggleSlicerFlipped}
                aria-pressed={slicerFlipped}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  slicerFlipped
                    ? 'border-[#4F86E8] bg-[#4F86E8]/15 text-[#3B73D9] dark:text-blue-200'
                    : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/40 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                }`}
                title="Reverse clipped half"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                <span>Flip Side</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main NeuroAtlas-Style Dissection & 3D Viewport Toolbar */}
      <div
        role="toolbar"
        aria-label="3D Viewport and Dissection Controls"
        className="anatolab-glass pointer-events-auto flex max-w-[96vw] items-center gap-0.5 overflow-x-auto rounded-2xl p-1 [scrollbar-width:none] sm:gap-1 sm:p-1.5 [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          onClick={resetView}
          className="inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300"
          title="Reset camera and restore scene (Shortcut: R)"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Reset View</span>
          <span className="lg:hidden">Reset</span>
        </button>

        <span className="h-5 w-px shrink-0 bg-slate-200/80 dark:bg-blue-300/15" />

        {/* Dissection Actions: Fade Others | Hide Selected | Show All */}
        {!isOspeActive && (
          <>
            <button
              type="button"
              onClick={toggleFadeOthers}
              disabled={!hasSelection && !fadeOthersMode}
              aria-pressed={fadeOthersMode}
              className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                fadeOthersMode
                  ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
                  : hasSelection
                    ? 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
                    : 'cursor-not-allowed text-slate-400 opacity-65 dark:text-slate-400/80 dark:opacity-75'
              }`}
              title={
                hasSelection || fadeOthersMode
                  ? 'Keep selected mesh at 100% and fade all others to 15% glass'
                  : 'Select a structure first to fade others'
              }
            >
              <Contrast className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Fade Others</span>
            </button>

            <button
              type="button"
              onClick={hideSelectedStructure}
              disabled={!hasSelection}
              className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                hasSelection
                  ? 'text-slate-700 hover:bg-amber-500/12 hover:text-amber-700 dark:text-slate-200 dark:hover:text-amber-300'
                  : 'cursor-not-allowed text-slate-400 opacity-65 dark:text-slate-400/80 dark:opacity-75'
              }`}
              title={
                hasSelection
                  ? 'Temporarily hide selected structure to dissect underneath'
                  : 'Select a structure first to hide it'
              }
            >
              <EyeOff className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Hide Selected</span>
            </button>

            <button
              type="button"
              onClick={showAllDissected}
              disabled={!canShowAll}
              className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                canShowAll
                  ? 'bg-emerald-500/14 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white'
                  : 'cursor-not-allowed text-slate-400 opacity-65 dark:text-slate-400/80 dark:opacity-75'
              }`}
              title="Restore all hidden structures and clear fade"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Show All</span>
              {totalHiddenCount > 0 && (
                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                  {totalHiddenCount}
                </span>
              )}
            </button>

            <span className="h-5 w-px shrink-0 bg-slate-200/80 dark:bg-blue-300/15" />
          </>
        )}

        {/* X-Ray Mode */}
        <button
          type="button"
          onClick={toggleXray}
          aria-pressed={xrayMode}
          className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
            xrayMode
              ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
              : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
          }`}
          title="Toggle translucent X-Ray mode (Shortcut: X)"
        >
          <Scan className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">X-Ray</span>
        </button>

        {/* Labels / 3D Pins */}
        {!localModel && !isOspeActive && (
          <button
            type="button"
            onClick={togglePins}
            aria-pressed={showPins}
            className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
              showPins
                ? 'bg-[#4F86E8]/14 text-[#3B73D9] dark:bg-[#4F86E8]/25 dark:text-blue-200'
                : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
            }`}
            title="Toggle 3D anatomical labels & pins (Shortcut: P)"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{showPins ? 'Labels On' : 'Labels Off'}</span>
          </button>
        )}

        {/* Drop Pin */}
        {!isOspeActive && (
          <button
            type="button"
            onClick={toggleDropPinMode}
            aria-label="Drop custom landmark pin"
            aria-pressed={dropPinMode}
            className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
              dropPinMode
                ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                : 'text-slate-700 hover:bg-slate-100 hover:text-rose-600 dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-rose-300'
            }`}
            title="Drop numbered custom landmark pins on any 3D surface"
          >
            <Pin className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Drop Pin</span>
            {customPins.length > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                  dropPinMode
                    ? 'bg-white/25 text-white'
                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                }`}
              >
                {customPins.length}
              </span>
            )}
          </button>
        )}

        {/* Cutaway Plane */}
        <button
          type="button"
          onClick={() => setSlicerOpen((prev) => !prev)}
          aria-pressed={isSlicerActive || slicerOpen}
          className={`inline-flex min-h-[44px] shrink-0 sm:min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
            isSlicerActive
              ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
              : slicerOpen
                ? 'bg-[#4F86E8]/14 text-[#3B73D9] dark:bg-[#4F86E8]/25 dark:text-blue-200'
                : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
          }`}
          title="Real-time MRI/CT anatomical cross-section slicer"
        >
          <Scissors className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Cutaway</span>
        </button>
      </div>
    </div>
  );
}
