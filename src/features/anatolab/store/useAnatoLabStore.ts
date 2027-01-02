import { create } from 'zustand';
import {
  BODY_SYSTEMS,
  BODY_SYSTEM_MAP,
  CAMERA_PRESETS,
  type BodySystemId,
  type ViewPresetId,
} from '../data/systemsRegistry';
import { ANATOMY_MAP, resolveCatalogStructureId } from '../data/anatomyCatalog';
import {
  generateOspeQuestions,
  type OspeDrillMode,
  type OspeQuestion,
  type OspeSystemFilter,
} from '../data/ospeGenerator';
import {
  buildInitialNeuroSubLayers,
  type BrainManifestNode,
  type HemisphereFilter,
  type NeuroSubLayerId,
} from '../data/brainManifest';
import {
  loadStoredCustomLectureNotes,
  mergeLectureNotes,
  parseLectureNotesJson,
  persistCustomLectureNotes,
  type LectureNoteEntry,
} from '../data/lectureNotes';
import type { SlicerMode } from '../components/canvas/clippingPlane';
import { getInitialLiteMode, persistLiteMode } from '../utils/devicePerformance';

export type AppMode = 'explore' | 'ospe';
export type ThemeMode = 'light' | 'dark';
export type RightPanelTab = 'inspector' | 'tour' | 'tutor';
export type OspePhase = 'setup' | 'active' | 'summary';

export interface OspeAnswerRecord {
  questionId: string;
  structureId: string;
  correct: boolean;
  chosenId: string;
  prompt: string;
  rationale: string;
}

export interface CustomSurfacePin {
  id: string;
  number: number;
  label: string;
  note: string;
  position: [number, number, number];
  createdAt: string;
}

export interface PendingPinDrop {
  position: [number, number, number];
  suggestedLabel: string;
}

export interface DiscoveredSystemMesh {
  key: string;
  systemId: BodySystemId;
  rawName: string;
  label: string;
  baseName: string;
  side: 'left' | 'right' | 'median';
  matchedCatalogId: string | null;
}

export interface HoveredBrainNode {
  id: number;
  label: string;
  side: 'left' | 'right' | 'median';
  category: string;
  region: string;
}

export interface OspeSessionState {
  phase: OspePhase;
  drillMode: OspeDrillMode;
  systemFilter: OspeSystemFilter;
  timerEnabled: boolean;
  timerDurationSec: number;
  startedAtMs: number | null;
  endedAtMs: number | null;
  questions: OspeQuestion[];
  currentIndex: number;
  answers: OspeAnswerRecord[];
  /** Non-null after current question is answered until user taps Next */
  currentFeedback: {
    correct: boolean;
    targetId: string;
    chosenId: string;
  } | null;
  /** Transient hint shown if user clicks an unmapped mesh during OSPE find-3d */
  unmappedClickHint: string | null;
}

export interface SystemLayerState {
  visible: boolean;
  opacity: number;
}

export interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  nonce: number;
}

export interface LocalModelInfo {
  url: string;
  fileName: string;
  fileSize: number;
}

export interface LocalMeshNode {
  uuid: string;
  rawName: string;
  displayName: string;
  matchedStructureId: string | null;
  visible: boolean;
}

export interface UnmappedMeshSelection {
  rawName: string;
  displayName: string;
  source: 'system-glb' | 'local-glb';
  meshUuid?: string;
  systemId?: BodySystemId;
}

interface AnatoLabState {
  activeSystems: Record<BodySystemId, SystemLayerState>;
  availableGlbSystems: Partial<Record<BodySystemId, string>>;
  showMannequin: boolean;
  mannequinOpacity: number;
  selectedId: string | null;
  hoveredId: string | null;
  isolatedId: string | null;
  xrayMode: boolean;
  showPins: boolean;
  viewPreset: ViewPresetId;
  cameraGoal: CameraGoal | null;
  mode: AppMode;
  theme: ThemeMode;
  liteMode: boolean;
  loadedFromOfflineCache: boolean;
  offlineCacheHitCount: number;
  offlineCacheBadgeDismissed: boolean;
  leftDockOpen: boolean;
  rightInspectorOpen: boolean;
  rightPanelTab: RightPanelTab;

  // Phase 3: Real-time MRI/CT Cross-Section Slicer
  slicerMode: SlicerMode;
  /** Normalized slice position in [-1, 1] along active axis */
  slicerPosition: number;
  slicerFlipped: boolean;
  slicerDragging: boolean;

  // Phase 3: Local .glb Previewer & Unmapped GLB Mesh fallback
  localModel: LocalModelInfo | null;
  localModelOpacity: number;
  localMeshes: LocalMeshNode[];
  selectedMeshUuid: string | null;
  hoveredMeshUuid: string | null;
  hoveredMeshLabel: string | null;
  unmappedSelection: UnmappedMeshSelection | null;

  // Phase 5: 3D OSPE Spotter Station
  ospe: OspeSessionState;

  // High-Detail Z-Anatomy Brain Manifest & Neuroanatomy Sub-Layers
  brainManifest: BrainManifestNode[];
  neuroSubLayers: Record<NeuroSubLayerId, boolean>;
  hemisphereFilter: HemisphereFilter;
  cortexOpacity: number;
  selectedBrainNodeId: number | null;
  hoveredBrainNode: HoveredBrainNode | null;
  /** Nonce incremented to request HighDetailBrain to focus camera on selectedBrainNodeId */
  brainFocusNonce: number;

  // Custom 3D Surface Landmark Pinning (persisted in localStorage)
  dropPinMode: boolean;
  customPins: CustomSurfacePin[];
  pendingPinDrop: PendingPinDrop | null;
  creditsModalOpen: boolean;

  // NeuroAtlas-Style Dissection Controls & Full-Body Z-Anatomy System Meshes
  fadeOthersMode: boolean;
  hiddenMeshKeys: string[];
  discoveredSystemMeshes: Partial<Record<BodySystemId, DiscoveredSystemMesh[]>>;
  selectedSystemMesh: DiscoveredSystemMesh | null;
  hoveredSystemMesh: DiscoveredSystemMesh | null;
  systemMeshFocusNonce: number;

  // Guided 3D Tours
  activeTourId: string | null;
  activeTourStopIndex: number;

  // Pluggable UiTM Lecture Notes Overlay
  defaultLectureNotes: LectureNoteEntry[];
  customLectureNotes: LectureNoteEntry[];
  lectureNotes: LectureNoteEntry[];
  lectureNotesFileName: string | null;

  // Actions
  setAvailableGlbSystems: (map: Partial<Record<BodySystemId, string>>) => void;
  toggleSystem: (id: BodySystemId) => void;
  setSystemOpacity: (id: BodySystemId, opacity: number) => void;
  showAllSystems: () => void;
  resetDefaultLayers: () => void;
  toggleMannequin: () => void;
  setMannequinOpacity: (opacity: number) => void;
  selectStructure: (id: string | null) => void;
  setHoveredId: (id: string | null) => void;
  toggleIsolate: () => void;
  toggleXray: () => void;
  togglePins: () => void;
  setViewPreset: (preset: ViewPresetId) => void;
  flyCameraTo: (position: [number, number, number], target: [number, number, number]) => void;
  resetView: () => void;
  clearCameraGoal: () => void;
  applyDeepLink: (params: { structureId?: string | null; systemParam?: string | null }) => void;
  setMode: (mode: AppMode) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  toggleLiteMode: () => void;
  setLiteMode: (enabled: boolean) => void;
  markOfflineCacheHit: () => void;
  dismissOfflineCacheBadge: () => void;
  setLeftDockOpen: (open: boolean) => void;
  setRightInspectorOpen: (open: boolean) => void;
  setRightPanelTab: (tab: RightPanelTab) => void;
  focusStructureFromTutor: (id: string) => void;

  // Phase 3: Slicer actions
  setSlicerMode: (mode: SlicerMode) => void;
  setSlicerPosition: (pos: number) => void;
  toggleSlicerFlipped: () => void;
  setSlicerDragging: (dragging: boolean) => void;

  // Phase 3: Local .glb & GLB Mesh actions
  loadLocalModel: (file: File) => void;
  exitLocalModel: () => void;
  setLocalMeshes: (meshes: LocalMeshNode[]) => void;
  toggleLocalMeshVisibility: (uuid: string) => void;
  setAllLocalMeshesVisibility: (visible: boolean) => void;
  setLocalModelOpacity: (opacity: number) => void;
  selectGlbMesh: (payload: {
    uuid: string;
    rawName: string;
    displayName: string;
    matchedStructureId: string | null;
    source: 'system-glb' | 'local-glb';
    systemId?: BodySystemId;
    focusPosition?: [number, number, number];
    focusTarget?: [number, number, number];
  }) => void;
  setHoveredMesh: (uuid: string | null, label?: string | null) => void;

  // Phase 5: OSPE Spotter actions
  setOspeConfig: (patch: Partial<Pick<OspeSessionState, 'drillMode' | 'systemFilter' | 'timerEnabled'>>) => void;
  startOspeStation: (questionCount?: number) => void;
  submitOspeFindClick: (clickedStructureId: string) => void;
  setOspeUnmappedClickHint: (hint: string | null) => void;
  submitOspeSbaqOption: (optionId: string) => void;
  nextOspeQuestion: () => void;
  finishOspeStation: () => void;
  resetOspeToSetup: () => void;
  inspectMissedStructure: (structureId: string) => void;

  // High-Detail Brain & Neuro Sub-Layer actions
  setBrainManifest: (nodes: BrainManifestNode[]) => void;
  toggleNeuroSubLayer: (id: NeuroSubLayerId) => void;
  setHemisphereFilter: (filter: HemisphereFilter) => void;
  setCortexOpacity: (opacity: number) => void;
  peelCortexPreset: () => void;
  resetNeuroSubLayers: () => void;
  selectBrainNode: (
    nodeId: number | null,
    opts?: {
      matchedCatalogId?: string | null;
      focusPosition?: [number, number, number];
      focusTarget?: [number, number, number];
      requestMeshFocus?: boolean;
    }
  ) => void;
  setHoveredBrainNode: (node: HoveredBrainNode | null) => void;

  // Custom 3D Surface Landmark Pinning & Credits Modal
  toggleDropPinMode: () => void;
  setDropPinMode: (enabled: boolean) => void;
  openPendingPinDrop: (position: [number, number, number], suggestedLabel: string) => void;
  cancelPendingPinDrop: () => void;
  saveCustomPin: (label: string, note: string) => void;
  deleteCustomPin: (id: string) => void;
  importCustomPins: (pins: CustomSurfacePin[]) => void;
  clearCustomPins: () => void;
  setCreditsModalOpen: (open: boolean) => void;

  // Dissection Controls (Fade Others, Hide Selected, Show All)
  toggleFadeOthers: () => void;
  hideSelectedStructure: () => void;
  showAllDissected: () => void;

  // Full-Body Z-Anatomy System Mesh Discovery & Selection
  registerSystemMeshes: (systemId: BodySystemId, meshes: DiscoveredSystemMesh[]) => void;
  selectSystemMesh: (
    mesh: DiscoveredSystemMesh | null,
    opts?: {
      focusPosition?: [number, number, number];
      focusTarget?: [number, number, number];
      requestMeshFocus?: boolean;
    }
  ) => void;
  setHoveredSystemMesh: (mesh: DiscoveredSystemMesh | null) => void;

  // Guided 3D Tours
  setActiveTourState: (tourId: string | null, stopIndex?: number) => void;
  applyTourSystems: (
    systemsConfig: Partial<Record<BodySystemId, { visible: boolean; opacity: number }>>,
    neuroConfig?: {
      cortexOpacity: number;
      hemisphere: HemisphereFilter;
      subLayers: Partial<Record<NeuroSubLayerId, boolean>>;
    }
  ) => void;

  // Pluggable Lecture Notes Overlay actions
  loadDefaultLectureNotes: () => Promise<void>;
  importLectureNotesJson: (
    rawText: string,
    fileName?: string
  ) => { ok: boolean; count: number; error?: string };
  resetLectureNotesToDefault: () => void;
}

function buildInitialSystems(): Record<BodySystemId, SystemLayerState> {
  const initial = {} as Record<BodySystemId, SystemLayerState>;
  for (const sys of BODY_SYSTEMS) {
    initial[sys.id] = {
      visible: sys.defaultVisible,
      opacity: sys.defaultOpacity,
    };
  }
  return initial;
}

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 1024;
}

const CUSTOM_PINS_STORAGE = 'anatolab_custom_pins';

function loadStoredCustomPins(): CustomSurfacePin[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_PINS_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (p): p is CustomSurfacePin =>
        p &&
        typeof p.id === 'string' &&
        typeof p.label === 'string' &&
        Array.isArray(p.position) &&
        p.position.length === 3
    );
  } catch {
    return [];
  }
}

function persistCustomPins(pins: CustomSurfacePin[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CUSTOM_PINS_STORAGE, JSON.stringify(pins));
  } catch {
    // Ignore storage quota errors
  }
}

let cameraNonce = 1;
let brainFocusCounter = 1;
const initialCustomLectureNotes = loadStoredCustomLectureNotes();

export const useAnatoLabStore = create<AnatoLabState>((set, get) => ({
  activeSystems: buildInitialSystems(),
  availableGlbSystems: {},
  showMannequin: true,
  mannequinOpacity: 1,
  selectedId: null,
  hoveredId: null,
  isolatedId: null,
  xrayMode: false,
  showPins: false,
  viewPreset: 'full-body',
  cameraGoal: null,
  mode: 'explore',
  theme: getInitialTheme(),
  liteMode: getInitialLiteMode(),
  loadedFromOfflineCache: false,
  offlineCacheHitCount: 0,
  offlineCacheBadgeDismissed: false,
  leftDockOpen: isDesktopViewport(),
  rightInspectorOpen: false,
  rightPanelTab: 'inspector',

  slicerMode: 'off',
  slicerPosition: 0.15,
  slicerFlipped: false,
  slicerDragging: false,

  localModel: null,
  localModelOpacity: 1,
  localMeshes: [],
  selectedMeshUuid: null,
  hoveredMeshUuid: null,
  hoveredMeshLabel: null,
  unmappedSelection: null,

  ospe: {
    phase: 'setup',
    drillMode: 'find-3d',
    systemFilter: 'all',
    timerEnabled: true,
    timerDurationSec: 180,
    startedAtMs: null,
    endedAtMs: null,
    questions: [],
    currentIndex: 0,
    answers: [],
    currentFeedback: null,
    unmappedClickHint: null,
  },

  brainManifest: [],
  neuroSubLayers: buildInitialNeuroSubLayers(),
  hemisphereFilter: 'both',
  cortexOpacity: 1,
  selectedBrainNodeId: null,
  hoveredBrainNode: null,
  brainFocusNonce: 0,

  dropPinMode: false,
  customPins: loadStoredCustomPins(),
  pendingPinDrop: null,
  creditsModalOpen: false,

  fadeOthersMode: false,
  hiddenMeshKeys: [],
  discoveredSystemMeshes: {},
  selectedSystemMesh: null,
  hoveredSystemMesh: null,
  systemMeshFocusNonce: 0,

  activeTourId: null,
  activeTourStopIndex: 0,

  defaultLectureNotes: [],
  customLectureNotes: initialCustomLectureNotes,
  lectureNotes: initialCustomLectureNotes,
  lectureNotesFileName: null,

  setAvailableGlbSystems: (map) => set({ availableGlbSystems: map }),

  toggleSystem: (id) =>
    set((state) => {
      const nextVisible = !state.activeSystems[id].visible;
      const selected = state.selectedId ? ANATOMY_MAP[state.selectedId] : null;
      const clearSelected = !nextVisible && selected?.system === id;
      return {
        activeSystems: {
          ...state.activeSystems,
          [id]: {
            ...state.activeSystems[id],
            visible: nextVisible,
            opacity:
              nextVisible && state.activeSystems[id].opacity <= 0.02
                ? BODY_SYSTEM_MAP[id].defaultOpacity
                : state.activeSystems[id].opacity,
          },
        },
        selectedId: clearSelected ? null : state.selectedId,
        isolatedId: clearSelected ? null : state.isolatedId,
      };
    }),

  setSystemOpacity: (id, opacity) =>
    set((state) => ({
      activeSystems: {
        ...state.activeSystems,
        [id]: {
          ...state.activeSystems[id],
          opacity: Math.max(0, Math.min(1, opacity)),
        },
      },
    })),

  showAllSystems: () =>
    set((state) => {
      const next = { ...state.activeSystems };
      for (const sys of BODY_SYSTEMS) {
        next[sys.id] = {
          visible: true,
          opacity: sys.id === 'muscular' ? 0.45 : sys.defaultOpacity,
        };
      }
      return { activeSystems: next, isolatedId: null };
    }),

  resetDefaultLayers: () =>
    set(() => ({
      activeSystems: buildInitialSystems(),
      showMannequin: true,
      mannequinOpacity: 1,
      isolatedId: null,
      fadeOthersMode: false,
      hiddenMeshKeys: [],
      xrayMode: false,
      unmappedSelection: null,
      selectedMeshUuid: null,
      viewPreset: 'full-body',
      cameraGoal: {
        position: CAMERA_PRESETS['full-body'].position,
        target: CAMERA_PRESETS['full-body'].target,
        nonce: ++cameraNonce,
      },
    })),

  toggleMannequin: () => set((state) => ({ showMannequin: !state.showMannequin })),

  setMannequinOpacity: (opacity) =>
    set({ mannequinOpacity: Math.max(0, Math.min(1, opacity)) }),

  selectStructure: (id) => {
    if (!id) {
      set({
        selectedId: null,
        selectedBrainNodeId: null,
        selectedSystemMesh: null,
        isolatedId: null,
        fadeOthersMode: false,
        selectedMeshUuid: null,
        unmappedSelection: null,
        rightInspectorOpen: false,
      });
      return;
    }
    const resolvedId = resolveCatalogStructureId(id);
    const item = ANATOMY_MAP[resolvedId];
    if (!item) return;

    set((state) => {
      const sysState = state.activeSystems[item.system];
      const needsSystemUpdate = !sysState.visible || sysState.opacity < 0.15;
      const nextSystems = needsSystemUpdate
        ? {
            ...state.activeSystems,
            [item.system]: {
              visible: true,
              opacity:
                sysState.opacity < 0.15
                  ? BODY_SYSTEM_MAP[item.system].defaultOpacity
                  : sysState.opacity,
            },
          }
        : state.activeSystems;

      const nextPreset: ViewPresetId =
        item.region === 'Head & Neck'
          ? 'head-brain'
          : item.region === 'Thorax'
            ? 'thorax'
            : item.region === 'Abdomen' || item.region === 'Pelvis'
              ? 'abdomen'
              : state.viewPreset;

      return {
        activeSystems: nextSystems,
        selectedId: resolvedId,
        selectedBrainNodeId: null,
        selectedSystemMesh: null,
        unmappedSelection: null,
        isolatedId: state.isolatedId && state.isolatedId !== resolvedId ? resolvedId : state.isolatedId,
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        viewPreset: nextPreset,
        cameraGoal: state.localModel
          ? state.cameraGoal
          : {
              position: item.cameraPosition,
              target: item.cameraTarget,
              nonce: ++cameraNonce,
            },
      };
    });
  },

  setHoveredId: (id) => set({ hoveredId: id }),

  toggleIsolate: () =>
    set((state) => {
      if (state.localModel && state.selectedMeshUuid) {
        const allOthersHidden = state.localMeshes.every(
          (m) => m.uuid === state.selectedMeshUuid || !m.visible
        );
        return {
          localMeshes: state.localMeshes.map((m) => ({
            ...m,
            visible: allOthersHidden ? true : m.uuid === state.selectedMeshUuid,
          })),
        };
      }
      let isolateKey: string | null = null;
      if (state.selectedBrainNodeId !== null) {
        isolateKey = `brain:${state.selectedBrainNodeId}`;
      } else if (state.selectedSystemMesh) {
        isolateKey = `sysmesh:${state.selectedSystemMesh.key}`;
      } else if (state.selectedId) {
        isolateKey = state.selectedId;
      }
      if (!isolateKey) return state;
      const nextIsolated = state.isolatedId === isolateKey ? null : isolateKey;
      return {
        isolatedId: nextIsolated,
        fadeOthersMode: nextIsolated ? false : state.fadeOthersMode,
      };
    }),

  toggleXray: () => set((state) => ({ xrayMode: !state.xrayMode })),

  togglePins: () => set((state) => ({ showPins: !state.showPins })),

  setViewPreset: (preset) => {
    const cfg = CAMERA_PRESETS[preset];
    set({
      viewPreset: preset,
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  flyCameraTo: (position, target) =>
    set({
      cameraGoal: {
        position,
        target,
        nonce: ++cameraNonce,
      },
    }),

  resetView: () => {
    const state = get();
    if (state.localModel) {
      set({
        selectedId: null,
        selectedMeshUuid: null,
        unmappedSelection: null,
        xrayMode: false,
        slicerMode: 'off',
        localMeshes: state.localMeshes.map((m) => ({ ...m, visible: true })),
        cameraGoal: {
          position: [0, 0.25, 2.25],
          target: [0, 0, 0],
          nonce: ++cameraNonce,
        },
      });
      return;
    }

    const cfg = CAMERA_PRESETS['full-body'];
    set({
      selectedId: null,
      selectedBrainNodeId: null,
      selectedSystemMesh: null,
      isolatedId: null,
      fadeOthersMode: false,
      hiddenMeshKeys: [],
      selectedMeshUuid: null,
      unmappedSelection: null,
      xrayMode: false,
      slicerMode: 'off',
      dropPinMode: false,
      pendingPinDrop: null,
      viewPreset: 'full-body',
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  clearCameraGoal: () => set({ cameraGoal: null }),

  applyDeepLink: ({ structureId, systemParam }) => {
    set((state) => {
      const nextSystems = { ...state.activeSystems };
      let systemApplied: BodySystemId | null = null;

      if (systemParam) {
        const requestedSystems = systemParam
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter((s): s is BodySystemId => s in BODY_SYSTEM_MAP);

        if (requestedSystems.length > 0) {
          for (const sysId of requestedSystems) {
            nextSystems[sysId] = {
              visible: true,
              opacity:
                nextSystems[sysId].opacity < 0.15
                  ? BODY_SYSTEM_MAP[sysId].defaultOpacity
                  : nextSystems[sysId].opacity,
            };
          }
          systemApplied = requestedSystems[0];
        }
      }

      const cleanStructureId = structureId
        ? resolveCatalogStructureId(structureId)
        : '';
      const structure = cleanStructureId ? ANATOMY_MAP[cleanStructureId] : null;

      if (structure) {
        nextSystems[structure.system] = {
          visible: true,
          opacity:
            nextSystems[structure.system].opacity < 0.15
              ? BODY_SYSTEM_MAP[structure.system].defaultOpacity
              : nextSystems[structure.system].opacity,
        };

        return {
          activeSystems: nextSystems,
          selectedId: structure.id,
          unmappedSelection: null,
          isolatedId: null,
          rightInspectorOpen: true,
          viewPreset:
            structure.region === 'Head & Neck'
              ? 'head-brain'
              : structure.region === 'Thorax'
                ? 'thorax'
                : structure.region === 'Abdomen'
                  ? 'abdomen'
                  : 'full-body',
          cameraGoal: {
            position: structure.cameraPosition,
            target: structure.cameraTarget,
            nonce: ++cameraNonce,
          },
        };
      }

      if (systemApplied) {
        const presetBySystem: Record<BodySystemId, ViewPresetId> = {
          nervous: 'head-brain',
          skeletal: 'full-body',
          muscular: 'full-body',
          cardiovascular: 'thorax',
          respiratory: 'thorax',
          digestive: 'abdomen',
          urinary: 'abdomen',
        };
        const targetPreset = presetBySystem[systemApplied];
        const cfg = CAMERA_PRESETS[targetPreset];
        return {
          activeSystems: nextSystems,
          viewPreset: targetPreset,
          cameraGoal: {
            position: cfg.position,
            target: cfg.target,
            nonce: ++cameraNonce,
          },
        };
      }

      return state;
    });
  },

  setMode: (mode) =>
    set((state) => {
      if (mode === 'ospe') {
        const prevLocal = state.localModel;
        if (prevLocal?.url) {
          URL.revokeObjectURL(prevLocal.url);
        }
        return {
          mode: 'ospe',
          localModel: null,
          localMeshes: [],
          rightInspectorOpen: false,
          selectedId: null,
          isolatedId: null,
          hoveredId: null,
          unmappedSelection: null,
          leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        };
      }
      return {
        mode: 'explore',
        ospe: {
          ...state.ospe,
          phase: state.ospe.phase === 'active' ? 'setup' : state.ospe.phase,
          currentFeedback: null,
        },
      };
    }),

  setTheme: (theme) => {
    set({ theme });
  },

  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
    set({ theme: next });
  },

  toggleLiteMode: () => {
    const next = !get().liteMode;
    persistLiteMode(next);
    set({ liteMode: next });
  },

  setLiteMode: (enabled) => {
    persistLiteMode(enabled);
    set({ liteMode: enabled });
  },

  markOfflineCacheHit: () =>
    set((state) => ({
      loadedFromOfflineCache: true,
      offlineCacheHitCount: state.offlineCacheHitCount + 1,
    })),

  dismissOfflineCacheBadge: () => set({ offlineCacheBadgeDismissed: true }),

  setLeftDockOpen: (open) =>
    set((state) => ({
      leftDockOpen: open,
      rightInspectorOpen: open && !isDesktopViewport() ? false : state.rightInspectorOpen,
    })),
  setRightInspectorOpen: (open) =>
    set((state) => ({
      rightInspectorOpen: open,
      leftDockOpen: open && !isDesktopViewport() ? false : state.leftDockOpen,
    })),
  setRightPanelTab: (tab) =>
    set((state) => ({
      rightPanelTab: tab,
      rightInspectorOpen: true,
      leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
    })),

  focusStructureFromTutor: (id) => {
    const item = ANATOMY_MAP[id];
    if (!item) return;

    const prevLocal = get().localModel;
    if (prevLocal?.url) {
      URL.revokeObjectURL(prevLocal.url);
    }

    set((state) => {
      const sysState = state.activeSystems[item.system];
      const needsSystemUpdate = !sysState.visible || sysState.opacity < 0.15;
      const nextSystems = needsSystemUpdate
        ? {
            ...state.activeSystems,
            [item.system]: {
              visible: true,
              opacity:
                sysState.opacity < 0.15
                  ? BODY_SYSTEM_MAP[item.system].defaultOpacity
                  : sysState.opacity,
            },
          }
        : state.activeSystems;

      return {
        localModel: null,
        localMeshes: [],
        activeSystems: nextSystems,
        selectedId: id,
        selectedMeshUuid: null,
        unmappedSelection: null,
        isolatedId: state.isolatedId && state.isolatedId !== id ? id : state.isolatedId,
        xrayMode: item.isDeepStructure ? true : state.xrayMode,
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        viewPreset:
          item.region === 'Head & Neck'
            ? 'head-brain'
            : item.region === 'Thorax'
              ? 'thorax'
              : item.region === 'Abdomen'
                ? 'abdomen'
                : state.viewPreset,
        cameraGoal: {
          position: item.cameraPosition,
          target: item.cameraTarget,
          nonce: ++cameraNonce,
        },
      };
    });
  },

  // Phase 3: Cross-Section Slicer
  setSlicerMode: (mode) =>
    set((state) => ({
      slicerMode: mode,
      // Center slice smoothly when switching into a new plane from 'off'
      slicerPosition:
        mode !== 'off' && state.slicerMode === 'off'
          ? mode === 'axial'
            ? 0.25
            : 0
          : state.slicerPosition,
    })),

  setSlicerPosition: (pos) =>
    set({ slicerPosition: Math.max(-1, Math.min(1, pos)) }),

  toggleSlicerFlipped: () =>
    set((state) => ({ slicerFlipped: !state.slicerFlipped })),

  setSlicerDragging: (dragging) => set({ slicerDragging: dragging }),

  // Phase 3: Local .glb Previewer
  loadLocalModel: (file) => {
    const prev = get().localModel;
    if (prev?.url) {
      URL.revokeObjectURL(prev.url);
    }
    const url = URL.createObjectURL(file);
    set({
      mode: 'explore',
      localModel: {
        url,
        fileName: file.name,
        fileSize: file.size,
      },
      localModelOpacity: 1,
      localMeshes: [],
      selectedId: null,
      isolatedId: null,
      selectedMeshUuid: null,
      hoveredMeshUuid: null,
      hoveredMeshLabel: null,
      unmappedSelection: null,
      rightInspectorOpen: false,
      leftDockOpen: isDesktopViewport(),
    });
  },

  exitLocalModel: () => {
    const prev = get().localModel;
    if (prev?.url) {
      URL.revokeObjectURL(prev.url);
    }
    const cfg = CAMERA_PRESETS['full-body'];
    set({
      localModel: null,
      localModelOpacity: 1,
      localMeshes: [],
      selectedId: null,
      isolatedId: null,
      selectedMeshUuid: null,
      hoveredMeshUuid: null,
      hoveredMeshLabel: null,
      unmappedSelection: null,
      rightInspectorOpen: false,
      slicerMode: 'off',
      viewPreset: 'full-body',
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  setLocalMeshes: (meshes) => set({ localMeshes: meshes }),

  toggleLocalMeshVisibility: (uuid) =>
    set((state) => ({
      localMeshes: state.localMeshes.map((m) =>
        m.uuid === uuid ? { ...m, visible: !m.visible } : m
      ),
    })),

  setAllLocalMeshesVisibility: (visible) =>
    set((state) => ({
      localMeshes: state.localMeshes.map((m) => ({ ...m, visible })),
    })),

  setLocalModelOpacity: (opacity) =>
    set({ localModelOpacity: Math.max(0, Math.min(1, opacity)) }),

  selectGlbMesh: ({
    uuid,
    rawName,
    displayName,
    matchedStructureId,
    source,
    systemId,
    focusPosition,
    focusTarget,
  }) => {
    set((state) => {
      const nextGoal =
        focusPosition && focusTarget
          ? { position: focusPosition, target: focusTarget, nonce: ++cameraNonce }
          : state.cameraGoal;

      if (matchedStructureId && ANATOMY_MAP[matchedStructureId]) {
        return {
          selectedId: matchedStructureId,
          selectedMeshUuid: uuid,
          unmappedSelection: null,
          leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
          rightInspectorOpen: true,
          cameraGoal: nextGoal,
        };
      }

      return {
        selectedId: null,
        selectedMeshUuid: uuid,
        unmappedSelection: {
          rawName,
          displayName,
          source,
          meshUuid: uuid,
          systemId,
        },
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        cameraGoal: nextGoal,
      };
    });
  },

  setHoveredMesh: (uuid, label = null) =>
    set({ hoveredMeshUuid: uuid, hoveredMeshLabel: label }),

  // Phase 5: OSPE Spotter Actions
  setOspeConfig: (patch) =>
    set((state) => ({
      ospe: { ...state.ospe, ...patch },
    })),

  startOspeStation: (questionCount = 6) => {
    const state = get();
    const { drillMode, systemFilter } = state.ospe;
    const questions = generateOspeQuestions(drillMode, systemFilter, questionCount);
    if (questions.length === 0) return;

    const first = questions[0];
    const firstStructure = ANATOMY_MAP[first.structureId];

    // Configure visible body systems for the chosen filter
    const nextSystems = buildInitialSystems();
    if (systemFilter === 'all') {
      for (const sys of BODY_SYSTEMS) {
        nextSystems[sys.id] = {
          visible: true,
          opacity: sys.id === 'muscular' ? 0.35 : sys.defaultOpacity,
        };
      }
    } else {
      for (const sys of BODY_SYSTEMS) {
        nextSystems[sys.id] = {
          visible: sys.id === systemFilter,
          opacity: sys.defaultOpacity,
        };
      }
    }

    // Ensure first question's system is visible
    if (firstStructure) {
      nextSystems[firstStructure.system] = {
        visible: true,
        opacity:
          firstStructure.system === 'muscular' && systemFilter === 'all'
            ? 0.6
            : BODY_SYSTEM_MAP[firstStructure.system].defaultOpacity,
      };
    }

    const presetByFilter: Record<OspeSystemFilter, ViewPresetId> = {
      all: 'full-body',
      skeletal: 'full-body',
      muscular: 'full-body',
      cardiovascular: 'thorax',
      respiratory: 'thorax',
      digestive: 'abdomen',
      urinary: 'abdomen',
      nervous: 'head-brain',
    };

    const isPinned = drillMode === 'pinned-sbaq';
    const shouldXray = Boolean(isPinned && firstStructure?.isDeepStructure);
    const defaultPreset = presetByFilter[systemFilter] ?? 'full-body';
    const presetCfg = CAMERA_PRESETS[defaultPreset];

    set({
      mode: 'ospe',
      activeSystems: nextSystems,
      showMannequin: true,
      selectedId: null,
      hoveredId: null,
      isolatedId: null,
      xrayMode: shouldXray,
      rightInspectorOpen: false,
      leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
      viewPreset: isPinned && firstStructure?.region === 'Head & Neck' ? 'head-brain' : defaultPreset,
      cameraGoal:
        isPinned && firstStructure
          ? {
              position: firstStructure.cameraPosition,
              target: firstStructure.cameraTarget,
              nonce: ++cameraNonce,
            }
          : {
              position: presetCfg.position,
              target: presetCfg.target,
              nonce: ++cameraNonce,
            },
      ospe: {
        ...state.ospe,
        phase: 'active',
        startedAtMs: Date.now(),
        endedAtMs: null,
        questions,
        currentIndex: 0,
        answers: [],
        currentFeedback: null,
        unmappedClickHint: null,
      },
    });
  },

  setOspeUnmappedClickHint: (hint) =>
    set((state) => ({
      ospe: {
        ...state.ospe,
        unmappedClickHint: hint,
      },
    })),

  submitOspeFindClick: (clickedStructureId) => {
    const state = get();
    if (state.mode !== 'ospe' || state.ospe.phase !== 'active') return;
    if (state.ospe.drillMode !== 'find-3d' || state.ospe.currentFeedback) return;

    const currentQ = state.ospe.questions[state.ospe.currentIndex];
    if (!currentQ) return;

    const target = ANATOMY_MAP[currentQ.structureId];
    const isCorrect = clickedStructureId === currentQ.structureId;

    const record: OspeAnswerRecord = {
      questionId: currentQ.id,
      structureId: currentQ.structureId,
      correct: isCorrect,
      chosenId: clickedStructureId,
      prompt: currentQ.prompt,
      rationale: currentQ.rationale,
    };

    set({
      xrayMode: !isCorrect && target?.isDeepStructure ? true : state.xrayMode,
      cameraGoal: target
        ? {
            position: target.cameraPosition,
            target: target.cameraTarget,
            nonce: ++cameraNonce,
          }
        : state.cameraGoal,
      ospe: {
        ...state.ospe,
        answers: [...state.ospe.answers, record],
        unmappedClickHint: null,
        currentFeedback: {
          correct: isCorrect,
          targetId: currentQ.structureId,
          chosenId: clickedStructureId,
        },
      },
    });
  },

  submitOspeSbaqOption: (optionId) => {
    const state = get();
    if (state.mode !== 'ospe' || state.ospe.phase !== 'active') return;
    if (state.ospe.drillMode !== 'pinned-sbaq' || state.ospe.currentFeedback) return;

    const currentQ = state.ospe.questions[state.ospe.currentIndex];
    if (!currentQ) return;

    const isCorrect = optionId === currentQ.structureId;
    const record: OspeAnswerRecord = {
      questionId: currentQ.id,
      structureId: currentQ.structureId,
      correct: isCorrect,
      chosenId: optionId,
      prompt: currentQ.prompt,
      rationale: currentQ.rationale,
    };

    set({
      ospe: {
        ...state.ospe,
        answers: [...state.ospe.answers, record],
        currentFeedback: {
          correct: isCorrect,
          targetId: currentQ.structureId,
          chosenId: optionId,
        },
      },
    });
  },

  nextOspeQuestion: () => {
    const state = get();
    const { ospe } = state;
    if (ospe.phase !== 'active') return;

    const nextIdx = ospe.currentIndex + 1;
    if (nextIdx >= ospe.questions.length) {
      set({
        ospe: {
          ...ospe,
          phase: 'summary',
          endedAtMs: Date.now(),
          currentFeedback: null,
        },
      });
      return;
    }

    const nextQ = ospe.questions[nextIdx];
    const nextStructure = ANATOMY_MAP[nextQ.structureId];
    const presetByFilter: Record<OspeSystemFilter, ViewPresetId> = {
      all: 'full-body',
      skeletal: 'full-body',
      muscular: 'full-body',
      cardiovascular: 'thorax',
      respiratory: 'thorax',
      digestive: 'abdomen',
      urinary: 'abdomen',
      nervous: 'head-brain',
    };
    const isPinned = ospe.drillMode === 'pinned-sbaq';
    const defaultPreset = presetByFilter[ospe.systemFilter] ?? 'full-body';
    const presetCfg = CAMERA_PRESETS[defaultPreset];

    const nextSystems = { ...state.activeSystems };
    if (nextStructure && !nextSystems[nextStructure.system].visible) {
      nextSystems[nextStructure.system] = {
        visible: true,
        opacity: BODY_SYSTEM_MAP[nextStructure.system].defaultOpacity,
      };
    }

    set({
      activeSystems: nextSystems,
      xrayMode: isPinned ? Boolean(nextStructure?.isDeepStructure) : false,
      cameraGoal:
        isPinned && nextStructure
          ? {
              position: nextStructure.cameraPosition,
              target: nextStructure.cameraTarget,
              nonce: ++cameraNonce,
            }
          : {
              position: presetCfg.position,
              target: presetCfg.target,
              nonce: ++cameraNonce,
            },
      ospe: {
        ...ospe,
        currentIndex: nextIdx,
        currentFeedback: null,
        unmappedClickHint: null,
      },
    });
  },

  finishOspeStation: () =>
    set((state) => {
      if (state.ospe.phase !== 'active') return state;
      return {
        ospe: {
          ...state.ospe,
          phase: 'summary',
          endedAtMs: Date.now(),
          currentFeedback: null,
          unmappedClickHint: null,
        },
      };
    }),

  resetOspeToSetup: () =>
    set((state) => ({
      xrayMode: false,
      ospe: {
        ...state.ospe,
        phase: 'setup',
        startedAtMs: null,
        endedAtMs: null,
        questions: [],
        currentIndex: 0,
        answers: [],
        currentFeedback: null,
        unmappedClickHint: null,
      },
    })),

  inspectMissedStructure: (structureId) => {
    const item = ANATOMY_MAP[structureId];
    if (!item) return;

    set((state) => {
      const nextSystems = {
        ...state.activeSystems,
        [item.system]: {
          visible: true,
          opacity: BODY_SYSTEM_MAP[item.system].defaultOpacity,
        },
      };

      return {
        mode: 'explore',
        activeSystems: nextSystems,
        selectedId: item.id,
        selectedBrainNodeId: null,
        isolatedId: null,
        xrayMode: Boolean(item.isDeepStructure),
        rightPanelTab: 'inspector',
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        viewPreset:
          item.region === 'Head & Neck'
            ? 'head-brain'
            : item.region === 'Thorax'
              ? 'thorax'
              : item.region === 'Abdomen'
                ? 'abdomen'
                : 'full-body',
        cameraGoal: {
          position: item.cameraPosition,
          target: item.cameraTarget,
          nonce: ++cameraNonce,
        },
      };
    });
  },

  // High-Detail Brain & Neuro Sub-Layer Actions
  setBrainManifest: (nodes) => set({ brainManifest: nodes }),

  toggleNeuroSubLayer: (id) =>
    set((state) => ({
      neuroSubLayers: {
        ...state.neuroSubLayers,
        [id]: !state.neuroSubLayers[id],
      },
    })),

  setHemisphereFilter: (filter) => set({ hemisphereFilter: filter }),

  setCortexOpacity: (opacity) =>
    set({ cortexOpacity: Math.max(0, Math.min(1, opacity)) }),

  peelCortexPreset: () =>
    set((state) => ({
      activeSystems: {
        ...state.activeSystems,
        nervous: { visible: true, opacity: 1 },
      },
      neuroSubLayers: {
        ...state.neuroSubLayers,
        cortex: true,
        tracts: true,
        deep_nuclei: true,
        ventricles: true,
        arteries: true,
        veins_sinuses: true,
        cranial_nerves: true,
        brainstem_cerebellum: true,
      },
      cortexOpacity: 0.14,
      viewPreset: 'head-brain',
      cameraGoal: {
        position: CAMERA_PRESETS['head-brain'].position,
        target: CAMERA_PRESETS['head-brain'].target,
        nonce: ++cameraNonce,
      },
    })),

  resetNeuroSubLayers: () =>
    set({
      neuroSubLayers: buildInitialNeuroSubLayers(),
      hemisphereFilter: 'both',
      cortexOpacity: 1,
    }),

  selectBrainNode: (nodeId, opts) => {
    if (nodeId === null) {
      set({ selectedBrainNodeId: null });
      return;
    }

    set((state) => {
      const node = state.brainManifest.find((n) => n.id === nodeId);
      const nextSubLayers = { ...state.neuroSubLayers };
      let nextHemisphere = state.hemisphereFilter;
      let nextCortexOpacity = state.cortexOpacity;

      if (node) {
        // Ensure the target node's sub-layer and hemisphere are visible
        if (node.category === 'cortex') nextSubLayers.cortex = true;
        else if (node.category === 'tracts' || node.category === 'white_matter')
          nextSubLayers.tracts = true;
        else if (node.category === 'deep_grey' || node.category === 'diencephalon')
          nextSubLayers.deep_nuclei = true;
        else if (node.category === 'ventricles') nextSubLayers.ventricles = true;
        else if (node.category === 'brainstem' || node.category === 'cerebellum')
          nextSubLayers.brainstem_cerebellum = true;
        else if (node.category === 'arteries') nextSubLayers.arteries = true;
        else if (node.category === 'veins_sinuses') nextSubLayers.veins_sinuses = true;
        else if (node.category === 'cranial_nerves') nextSubLayers.cranial_nerves = true;
        else if (node.category === 'meninges_dura') nextSubLayers.meninges_dura = true;

        if (node.side === 'left' && nextHemisphere === 'right') nextHemisphere = 'both';
        if (node.side === 'right' && nextHemisphere === 'left') nextHemisphere = 'both';

        // If user searches/selects a deep internal brain structure, softly peel cortex so it's visible!
        if (
          node.category === 'tracts' ||
          node.category === 'white_matter' ||
          node.category === 'deep_grey' ||
          node.category === 'diencephalon' ||
          node.category === 'ventricles'
        ) {
          nextCortexOpacity = Math.min(nextCortexOpacity, 0.22);
        }
      }

      const nextGoal =
        opts?.focusPosition && opts?.focusTarget
          ? {
              position: opts.focusPosition,
              target: opts.focusTarget,
              nonce: ++cameraNonce,
            }
          : state.cameraGoal;

      return {
        mode: 'explore',
        activeSystems: {
          ...state.activeSystems,
          nervous: {
            visible: true,
            opacity: state.activeSystems.nervous.opacity < 0.15 ? 1 : state.activeSystems.nervous.opacity,
          },
        },
        neuroSubLayers: nextSubLayers,
        hemisphereFilter: nextHemisphere,
        cortexOpacity: nextCortexOpacity,
        selectedBrainNodeId: nodeId,
        selectedSystemMesh: null,
        selectedId: opts?.matchedCatalogId ?? null,
        isolatedId: null,
        unmappedSelection: null,
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        viewPreset: 'head-brain',
        cameraGoal: nextGoal,
        brainFocusNonce: opts?.requestMeshFocus
          ? ++brainFocusCounter
          : state.brainFocusNonce,
      };
    });
  },

  setHoveredBrainNode: (node) => set({ hoveredBrainNode: node }),

  // Custom 3D Surface Landmark Pinning
  toggleDropPinMode: () =>
    set((state) => ({
      dropPinMode: !state.dropPinMode,
      pendingPinDrop: null,
    })),

  setDropPinMode: (enabled) =>
    set({ dropPinMode: enabled, pendingPinDrop: null }),

  openPendingPinDrop: (position, suggestedLabel) =>
    set({
      pendingPinDrop: { position, suggestedLabel },
    }),

  cancelPendingPinDrop: () => set({ pendingPinDrop: null }),

  saveCustomPin: (label, note) =>
    set((state) => {
      if (!state.pendingPinDrop) return state;
      const nextNum =
        state.customPins.reduce((max, p) => Math.max(max, p.number), 0) + 1;
      const pin: CustomSurfacePin = {
        id: `cpin-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        number: nextNum,
        label: label.trim() || `Landmark #${nextNum}`,
        note: note.trim(),
        position: state.pendingPinDrop.position,
        createdAt: new Date().toISOString(),
      };
      const updated = [...state.customPins, pin];
      persistCustomPins(updated);
      return {
        customPins: updated,
        pendingPinDrop: null,
      };
    }),

  deleteCustomPin: (id) =>
    set((state) => {
      const updated = state.customPins.filter((p) => p.id !== id);
      persistCustomPins(updated);
      return { customPins: updated };
    }),

  importCustomPins: (pins) =>
    set(() => {
      const normalized = pins.map((p, idx) => ({
        id: p.id || `cpin-imp-${Date.now()}-${idx}`,
        number: idx + 1,
        label: String(p.label || `Landmark #${idx + 1}`).slice(0, 120),
        note: String(p.note || '').slice(0, 800),
        position: [
          Number(p.position[0]) || 0,
          Number(p.position[1]) || 0,
          Number(p.position[2]) || 0,
        ] as [number, number, number],
        createdAt: p.createdAt || new Date().toISOString(),
      }));
      persistCustomPins(normalized);
      return { customPins: normalized };
    }),

  clearCustomPins: () => {
    persistCustomPins([]);
    set({ customPins: [] });
  },

  setCreditsModalOpen: (open) => set({ creditsModalOpen: open }),

  // NeuroAtlas-Style Dissection Controls
  toggleFadeOthers: () =>
    set((state) => {
      const hasSelection = Boolean(
        state.selectedId ||
          state.selectedBrainNodeId !== null ||
          state.selectedSystemMesh ||
          state.selectedMeshUuid
      );
      if (!hasSelection && !state.fadeOthersMode) return state;
      return {
        fadeOthersMode: !state.fadeOthersMode,
        isolatedId: !state.fadeOthersMode ? null : state.isolatedId,
      };
    }),

  hideSelectedStructure: () =>
    set((state) => {
      if (state.localModel && state.selectedMeshUuid) {
        return {
          localMeshes: state.localMeshes.map((m) =>
            m.uuid === state.selectedMeshUuid ? { ...m, visible: false } : m
          ),
          selectedMeshUuid: null,
          selectedId: null,
          unmappedSelection: null,
          fadeOthersMode: false,
        };
      }

      let keyToHide: string | null = null;
      if (state.selectedBrainNodeId !== null) {
        keyToHide = `brain:${state.selectedBrainNodeId}`;
      } else if (state.selectedSystemMesh) {
        keyToHide = state.selectedSystemMesh.key;
      } else if (state.selectedId) {
        keyToHide = `catalog:${state.selectedId}`;
      }

      if (!keyToHide) return state;
      const nextHidden = state.hiddenMeshKeys.includes(keyToHide)
        ? state.hiddenMeshKeys
        : [...state.hiddenMeshKeys, keyToHide];

      return {
        hiddenMeshKeys: nextHidden,
        selectedId: null,
        selectedBrainNodeId: null,
        selectedSystemMesh: null,
        isolatedId: null,
        fadeOthersMode: false,
      };
    }),

  showAllDissected: () =>
    set((state) => ({
      hiddenMeshKeys: [],
      fadeOthersMode: false,
      isolatedId: null,
      localMeshes: state.localModel
        ? state.localMeshes.map((m) => ({ ...m, visible: true }))
        : state.localMeshes,
    })),

  // Full-Body Z-Anatomy System Mesh Discovery & Selection
  registerSystemMeshes: (systemId, meshes) =>
    set((state) => ({
      discoveredSystemMeshes: {
        ...state.discoveredSystemMeshes,
        [systemId]: meshes,
      },
    })),

  selectSystemMesh: (mesh, opts) => {
    if (!mesh) {
      set({ selectedSystemMesh: null });
      return;
    }

    set((state) => {
      const sysState = state.activeSystems[mesh.systemId];
      const nextSystems =
        !sysState.visible || sysState.opacity < 0.15
          ? {
              ...state.activeSystems,
              [mesh.systemId]: {
                visible: true,
                opacity:
                  sysState.opacity < 0.15
                    ? BODY_SYSTEM_MAP[mesh.systemId].defaultOpacity
                    : sysState.opacity,
              },
            }
          : state.activeSystems;

      const nextGoal =
        opts?.focusPosition && opts?.focusTarget
          ? {
              position: opts.focusPosition,
              target: opts.focusTarget,
              nonce: ++cameraNonce,
            }
          : state.cameraGoal;

      const catalogItem = mesh.matchedCatalogId ? ANATOMY_MAP[mesh.matchedCatalogId] : null;
      const nextPreset: ViewPresetId =
        catalogItem?.region === 'Head & Neck' || mesh.systemId === 'nervous'
          ? 'head-brain'
          : catalogItem?.region === 'Thorax'
            ? 'thorax'
            : catalogItem?.region === 'Abdomen' || catalogItem?.region === 'Pelvis'
              ? 'abdomen'
              : 'full-body';

      return {
        mode: 'explore',
        activeSystems: nextSystems,
        selectedSystemMesh: mesh,
        selectedBrainNodeId: null,
        selectedId: mesh.matchedCatalogId,
        isolatedId: null,
        unmappedSelection: null,
        leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        rightInspectorOpen: true,
        viewPreset: nextPreset,
        cameraGoal: nextGoal,
        systemMeshFocusNonce: opts?.requestMeshFocus
          ? state.systemMeshFocusNonce + 1
          : state.systemMeshFocusNonce,
      };
    });
  },

  setHoveredSystemMesh: (mesh) => set({ hoveredSystemMesh: mesh }),

  // Guided 3D Tours
  setActiveTourState: (tourId, stopIndex = 0) =>
    set({
      activeTourId: tourId,
      activeTourStopIndex: stopIndex,
    }),

  applyTourSystems: (systemsConfig, neuroConfig) => {
    const prevLocal = get().localModel;
    if (prevLocal?.url) {
      URL.revokeObjectURL(prevLocal.url);
    }

    set((state) => {
      const nextSystems = { ...state.activeSystems };
      for (const sys of BODY_SYSTEMS) {
        const override = systemsConfig[sys.id];
        if (override) {
          nextSystems[sys.id] = {
            visible: override.visible,
            opacity: override.opacity,
          };
        } else {
          nextSystems[sys.id] = {
            ...nextSystems[sys.id],
            visible: false,
          };
        }
      }

      const nextSubLayers = neuroConfig
        ? {
            ...buildInitialNeuroSubLayers(),
            ...neuroConfig.subLayers,
          }
        : state.neuroSubLayers;

      return {
        mode: 'explore',
        localModel: null,
        localMeshes: [],
        activeSystems: nextSystems,
        showMannequin: true,
        isolatedId: null,
        fadeOthersMode: false,
        hiddenMeshKeys: [],
        xrayMode: false,
        neuroSubLayers: nextSubLayers,
        hemisphereFilter: neuroConfig ? neuroConfig.hemisphere : state.hemisphereFilter,
        cortexOpacity: neuroConfig ? neuroConfig.cortexOpacity : state.cortexOpacity,
      };
    });
  },

  // Pluggable Lecture Notes Overlay
  loadDefaultLectureNotes: async () => {
    try {
      const res = await fetch('/data/lecture-notes.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html')) return;
      const raw = await res.json();
      const parsed = parseLectureNotesJson(raw);
      if (parsed.error) return;
      set((state) => ({
        defaultLectureNotes: parsed.notes,
        lectureNotes: mergeLectureNotes(parsed.notes, state.customLectureNotes),
      }));
    } catch {
      // Gracefully keep atlas built-in content if overlay file is absent
    }
  },

  importLectureNotesJson: (rawText, fileName) => {
    let raw: unknown;
    try {
      raw = JSON.parse(rawText);
    } catch {
      return {
        ok: false,
        count: 0,
        error: 'Invalid JSON syntax. Please check the file format and try again.',
      };
    }
    const parsed = parseLectureNotesJson(raw);
    if (parsed.error) {
      return { ok: false, count: 0, error: parsed.error };
    }
    const state = get();
    const nextCustom = mergeLectureNotes(state.customLectureNotes, parsed.notes);
    persistCustomLectureNotes(nextCustom);
    set({
      customLectureNotes: nextCustom,
      lectureNotes: mergeLectureNotes(state.defaultLectureNotes, nextCustom),
      lectureNotesFileName: fileName ?? state.lectureNotesFileName,
    });
    return { ok: true, count: parsed.notes.length };
  },

  resetLectureNotesToDefault: () => {
    persistCustomLectureNotes([]);
    set((state) => ({
      customLectureNotes: [],
      lectureNotes: state.defaultLectureNotes,
      lectureNotesFileName: null,
    }));
  },
}));
