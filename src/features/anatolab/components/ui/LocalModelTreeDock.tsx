import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Box,
  ChevronLeft,
  Eye,
  EyeOff,
  Search,
  Sparkles,
} from 'lucide-react';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function LocalModelTreeDock() {
  const localModel = useAnatoLabStore((s) => s.localModel);
  const localMeshes = useAnatoLabStore((s) => s.localMeshes);
  const localModelOpacity = useAnatoLabStore((s) => s.localModelOpacity);
  const selectedMeshUuid = useAnatoLabStore((s) => s.selectedMeshUuid);
  const leftDockOpen = useAnatoLabStore((s) => s.leftDockOpen);

  const exitLocalModel = useAnatoLabStore((s) => s.exitLocalModel);
  const toggleLocalMeshVisibility = useAnatoLabStore((s) => s.toggleLocalMeshVisibility);
  const setAllLocalMeshesVisibility = useAnatoLabStore((s) => s.setAllLocalMeshesVisibility);
  const setLocalModelOpacity = useAnatoLabStore((s) => s.setLocalModelOpacity);
  const selectGlbMesh = useAnatoLabStore((s) => s.selectGlbMesh);
  const setHoveredMesh = useAnatoLabStore((s) => s.setHoveredMesh);
  const setLeftDockOpen = useAnatoLabStore((s) => s.setLeftDockOpen);

  const [filter, setFilter] = useState('');

  const filteredMeshes = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return localMeshes;
    return localMeshes.filter(
      (m) =>
        m.displayName.toLowerCase().includes(q) ||
        m.rawName.toLowerCase().includes(q)
    );
  }, [localMeshes, filter]);

  if (!localModel) return null;

  const visibleCount = localMeshes.filter((m) => m.visible).length;
  const pct = Math.round(localModelOpacity * 100);

  if (!leftDockOpen) {
    return (
      <div className="pointer-events-none absolute top-[112px] left-2.5 z-20 sm:top-[76px] sm:left-4">
        <button
          type="button"
          onClick={() => setLeftDockOpen(true)}
          className="anatolab-glass pointer-events-auto inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:text-slate-100"
          aria-label="Open GLB Mesh Tree"
        >
          <Box className="h-4 w-4 text-[#4F86E8]" />
          <span>Meshes</span>
          <span className="rounded-md bg-[#4F86E8]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#4F86E8]">
            {visibleCount}/{localMeshes.length}
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Loaded GLB Sub-Mesh Tree"
      className="pointer-events-none absolute top-[112px] bottom-20 left-2.5 z-20 flex w-[284px] max-w-[calc(100%-20px)] flex-col sm:top-[76px] sm:left-4 sm:w-[304px]"
    >
      <div className="anatolab-glass pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-2.5 dark:border-blue-300/12">
          <div className="flex min-w-0 items-center gap-2">
            <Box className="h-4 w-4 shrink-0 text-[#4F86E8]" />
            <div className="min-w-0">
              <h2 className="font-display truncate text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-100">
                GLB Mesh Tree
              </h2>
              <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                {localModel.fileName} · {formatFileSize(localModel.fileSize)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLeftDockOpen(false)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8 dark:hover:text-slate-200"
            aria-label="Collapse GLB Mesh Tree"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Return to Full-Body Atlas + Opacity + Filter */}
        <div className="space-y-2.5 border-b border-slate-200/70 p-3 dark:border-blue-300/12">
          <button
            type="button"
            onClick={exitLocalModel}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-[#4F86E8]/30 transition hover:bg-[#3B73D9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Full-Body Atlas</span>
          </button>

          {/* Model Opacity Slider */}
          <div className="rounded-xl border border-slate-200/80 bg-white/60 px-2.5 py-2 dark:border-blue-300/15 dark:bg-[#0D1C35]/60">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              <span>Model Opacity</span>
              <span className="font-mono text-[10px]">{pct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={pct}
              aria-label="Local model opacity"
              onChange={(e) => setLocalModelOpacity(Number(e.target.value) / 100)}
              className="anatolab-slider w-full"
            />
          </div>

          {/* Search + Show/Hide All */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Filter ${localMeshes.length} sub-meshes...`}
              className="w-full rounded-xl border border-slate-200/80 bg-slate-50/80 py-1.5 pr-2.5 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4F86E8] focus:bg-white focus:outline-none dark:border-blue-300/15 dark:bg-[#0B172B]/80 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-500 dark:text-slate-400">
              Visible: {visibleCount}/{localMeshes.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllLocalMeshesVisibility(true)}
                className="font-semibold text-[#4F86E8] hover:underline"
              >
                Show All
              </button>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <button
                type="button"
                onClick={() => setAllLocalMeshesVisibility(false)}
                className="font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                Hide All
              </button>
            </div>
          </div>
        </div>

        {/* Discovered Sub-Meshes List */}
        <div className="anatolab-scroll flex-1 space-y-1 overflow-y-auto p-2.5">
          {filteredMeshes.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {localMeshes.length === 0
                ? 'Discovering sub-meshes...'
                : 'No matching sub-meshes'}
            </div>
          ) : (
            filteredMeshes.map((mesh) => {
              const isSelected = selectedMeshUuid === mesh.uuid;
              const matched = mesh.matchedStructureId
                ? ANATOMY_MAP[mesh.matchedStructureId]
                : null;
              const dotColor = matched
                ? BODY_SYSTEM_MAP[matched.system].color
                : '#4F86E8';

              return (
                <div
                  key={mesh.uuid}
                  onMouseEnter={() => setHoveredMesh(mesh.uuid, mesh.displayName)}
                  onMouseLeave={() => {
                    if (useAnatoLabStore.getState().hoveredMeshUuid === mesh.uuid) {
                      setHoveredMesh(null, null);
                    }
                  }}
                  className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-1.5 transition ${
                    isSelected
                      ? 'border-[#4F86E8] bg-[#4F86E8]/12 dark:bg-[#4F86E8]/22'
                      : mesh.visible
                        ? 'border-transparent bg-white/60 hover:border-slate-200/80 dark:bg-[#132645]/60 dark:hover:border-blue-300/18'
                        : 'border-transparent bg-slate-100/40 opacity-55 dark:bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      selectGlbMesh({
                        uuid: mesh.uuid,
                        rawName: mesh.rawName,
                        displayName: mesh.displayName,
                        matchedStructureId: mesh.matchedStructureId,
                        source: 'local-glb',
                      })
                    }
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {mesh.displayName}
                      </div>
                      {matched && (
                        <div className="flex items-center gap-1 text-[10px] font-medium text-[#4F86E8] dark:text-blue-300">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span className="truncate">MBBS Linked: {matched.name}</span>
                        </div>
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLocalMeshVisibility(mesh.uuid)}
                    aria-label={`${mesh.visible ? 'Hide' : 'Show'} ${mesh.displayName}`}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition ${
                      mesh.visible
                        ? 'text-[#4F86E8] hover:bg-[#4F86E8]/12'
                        : 'text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/8'
                    }`}
                  >
                    {mesh.visible ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
