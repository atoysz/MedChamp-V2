import { type DragEvent, useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import './anatolab.css';
import { AnatoLabScene } from './components/canvas/AnatoLabScene';
import { AnatomyPins } from './components/canvas/AnatomyPins';
import { CustomPins3D } from './components/canvas/CustomPins3D';
import { TopBar } from './components/ui/TopBar';
import { SystemLayerDock } from './components/ui/SystemLayerDock';
import { LocalModelTreeDock } from './components/ui/LocalModelTreeDock';
import { ClinicalInspector } from './components/ui/ClinicalInspector';
import { OspeSpotter } from './components/ui/OspeSpotter';
import { BottomToolbar } from './components/ui/BottomToolbar';
import { CustomPinModal } from './components/ui/CustomPinModal';
import { CreditsModal } from './components/ui/CreditsModal';
import { useAnatoLabStore } from './store/useAnatoLabStore';
import { attachAnatoLabCacheListener } from './utils/modelCacheSw';

export interface AnatoLabPageProps {
  isDark: boolean;
  isActive?: boolean;
  focusMode?: boolean;
  initialIntent?: { mode?: 'explore' | 'ospe'; token: number } | null;
  onWebGLContextLost?: () => void;
}

export default function AnatoLabPage({
  isDark,
  isActive = true,
  focusMode = false,
  initialIntent = null,
  onWebGLContextLost,
}: AnatoLabPageProps) {
  const applyDeepLink = useAnatoLabStore((s) => s.applyDeepLink);
  const loadDefaultLectureNotes = useAnatoLabStore((s) => s.loadDefaultLectureNotes);
  const setTheme = useAnatoLabStore((s) => s.setTheme);
  const setMode = useAnatoLabStore((s) => s.setMode);
  const mode = useAnatoLabStore((s) => s.mode);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const loadLocalModel = useAnatoLabStore((s) => s.loadLocalModel);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  // Sync MedChamp V2's active 4-theme polarity (light / dark) into AnatoLab store
  useEffect(() => {
    setTheme(isDark ? 'dark' : 'light');
  }, [isDark, setTheme]);

  // Apply navigation intent (e.g. from PracticeTab → 3D OSPE Spotter)
  useEffect(() => {
    if (!initialIntent?.mode) return;
    setMode(initialIntent.mode);
  }, [initialIntent?.token, initialIntent?.mode, setMode]);

  // Reset body cursor when hiding kept-alive stage so pointer/crosshair never leaks to other tabs
  useEffect(() => {
    if (!isActive && typeof document !== 'undefined') {
      document.body.style.cursor = 'auto';
    }
  }, [isActive]);

  // Listen for runtime Cache-First hits reported by MedChamp V2's /sw.js
  useEffect(() => attachAnatoLabCacheListener(), []);

  // Load pluggable UiTM lecture-notes.json overlay on mount
  useEffect(() => {
    void loadDefaultLectureNotes();
  }, [loadDefaultLectureNotes]);

  // URL Deep-Linking (?structure=<id>&system=<system>) for MedChamp V2 flashcard links
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const structureId = params.get('structure');
    const systemParam = params.get('system');
    if (structureId || systemParam) {
      applyDeepLink({ structureId, systemParam });
    }
  }, [applyDeepLink]);

  // Revoke any active object URL when leaving /anatolab
  useEffect(() => {
    return () => {
      const current = useAnatoLabStore.getState().localModel;
      if (current?.url) {
        URL.revokeObjectURL(current.url);
      }
    };
  }, []);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDraggingFile) setIsDraggingFile(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setIsDraggingFile(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const files = Array.from(e.dataTransfer.files);
    const glbFile = files.find((f) => /\.(glb|gltf)$/i.test(f.name));
    if (glbFile) {
      loadLocalModel(glbFile);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="anatolab-root anatolab-stage-bg relative h-full w-full overflow-hidden"
    >
      {/* Container-scoped Interactive 3D Anatomy Stage */}
      <AnatoLabScene isActive={isActive} onWebGLContextLost={onWebGLContextLost} />

      {/* Projected 3D Labels & Custom Pins strictly beneath UI panels (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <AnatomyPins />
        <CustomPins3D />
      </div>

      {/* Floating Glass Navigation, Layers, Clinical Inspector / AI Tutor & OSPE Spotter */}
      <TopBar focusMode={focusMode} />
      {localModel ? <LocalModelTreeDock /> : <SystemLayerDock />}
      {mode === 'ospe' ? <OspeSpotter /> : <ClinicalInspector />}
      <BottomToolbar />
      <CustomPinModal />
      <CreditsModal />

      {/* Drag-and-Drop .glb / .gltf Overlay */}
      {isDraggingFile && (
        <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center bg-[#091323]/50 p-6 backdrop-blur-xs">
          <div className="anatolab-glass flex max-w-md flex-col items-center rounded-3xl border-2 border-dashed border-[#4F86E8] px-8 py-10 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4F86E8]/15 text-[#4F86E8]">
              <Upload className="h-7 w-7" />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Drop .glb or .gltf Model
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Instant local 3D preview for Z-Anatomy, BodyParts3D, NIH 3D, or Mint models with sub-mesh inspection &amp; cross-section slicing.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
