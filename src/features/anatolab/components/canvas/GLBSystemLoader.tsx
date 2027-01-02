import { Component, type ErrorInfo, type ReactNode, useEffect, useMemo, useRef } from 'react';
import { useThree, type ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { BODY_SYSTEM_MAP, type BodySystemId } from '../../data/systemsRegistry';
import { formatMeshDisplayName, matchMeshToCatalog } from '../../data/meshMatcher';
import { resolveOriginalMeshName } from '../../data/zAnatomyParser';
import { useAnatoLabStore, type LocalMeshNode } from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES, isPointClipped } from './clippingPlane';
import { toLiteMaterial } from './liteMaterial';

const DRACO_DECODER_PATH = '/draco/';

/**
 * Loads `/models/manifest.json` cleanly (200 OK, zero 404 console noise) to detect
 * any real .glb models placed in `public/models/` for 1-for-1 body system swaps.
 */
export function useGlbManifestLoader() {
  const setAvailableGlbSystems = useAnatoLabStore((s) => s.setAvailableGlbSystems);

  useEffect(() => {
    let cancelled = false;
    fetch('/models/manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { models?: Record<string, string> } | null) => {
        if (cancelled || !data?.models) return;
        const valid: Partial<Record<BodySystemId, string>> = {};
        for (const [key, value] of Object.entries(data.models)) {
          if (key in BODY_SYSTEM_MAP && typeof value === 'string' && value.trim().length > 0) {
            valid[key as BodySystemId] = value.trim();
          }
        }
        setAvailableGlbSystems(valid);
      })
      .catch(() => {
        // Manifest absent or unreachable — seamlessly keep starter assemblies
      });

    return () => {
      cancelled = true;
    };
  }, [setAvailableGlbSystems]);
}

interface BoundaryProps {
  fallback: ReactNode;
  resetKey: string;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

/**
 * Per-model Error Boundary so a missing or malformed .glb seamlessly falls back
 * to the starter procedural assembly (or clean local error message) with zero crashes.
 */
export class GLBErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: BoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('AnatoLab GLB fallback triggered:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Maps a 3D world-space hit point on a unified brain `.glb` mesh (centered near y=0.745)
 * to the corresponding MBBS CNS anatomical region in `anatomyCatalog.ts`.
 */
function inferBrainRegionFromPoint(
  point: THREE.Vector3,
  anchor: [number, number, number]
): string {
  const dx = point.x - anchor[0];
  const dy = point.y - anchor[1];
  const dz = point.z - anchor[2];

  // Inferior-posterior -> Cerebellum
  if (dy < -0.025 && dz < -0.015) return 'cerebellum';

  // Inferior-central -> Brainstem subdivisions (Medulla / Pons / Midbrain)
  if (dy < -0.032 && Math.abs(dx) < 0.03) {
    if (dy < -0.068) return 'medulla';
    if (dy < -0.045) return 'pons';
    return 'midbrain';
  }

  // Lateral-inferior -> Temporal Lobe
  if (Math.abs(dx) > 0.04 && dy < 0.015 && dz > -0.045 && dz < 0.048) {
    return 'temporal-lobe';
  }

  // Posterior pole -> Occipital Lobe
  if (dz < -0.042) return 'occipital-lobe';

  // Anterior -> Frontal Lobe
  if (dz > 0.012) return 'frontal-lobe';

  // Superior-mid/posterior -> Parietal Lobe
  return 'parietal-lobe';
}

interface MeshMetadata {
  uuid: string;
  rawName: string;
  displayName: string;
  matchedStructureId: string | null;
  originalMaterials: THREE.Material[];
  clonedMaterials: THREE.Material[];
}

export interface GLBSystemLoaderProps {
  url: string;
  mode: 'system' | 'local';
  systemId?: BodySystemId;
  opacity: number;
  targetSize?: number;
  /** World-space center to align the normalized bounding box to (e.g. [0, 0.745, 0] for Head/Brain) */
  anchorOffset?: [number, number, number];
  offset?: [number, number, number];
  scale?: [number, number, number];
}

/**
 * Pluggable real `.glb` / `.gltf` loader for both:
 * 1) Body-system drop-in replacements from `public/models/<system>.glb`, and
 * 2) Local drag-and-drop / file-picked `.glb` previews (Z-Anatomy, BodyParts3D, NIH 3D).
 *
 * Auto-centers & normalizes bounding scale, aligns cleanly inside the target anatomical region,
 * clones materials for independent hover/select highlighting, opacity fading, X-Ray mode, and
 * real-time MRI/CT clipping planes, and maps mesh names or spatial brain hits to `anatomyCatalog.ts`.
 */
export function GLBSystemLoader({
  url,
  mode,
  systemId,
  opacity,
  targetSize = 1.48,
  anchorOffset = [0, 0, 0],
  offset,
  scale,
}: GLBSystemLoaderProps) {
  const gltf = useGLTF(url, DRACO_DECODER_PATH);
  const invalidate = useThree((s) => s.invalidate);
  const groupRef = useRef<THREE.Group>(null);

  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const appMode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const selectedMeshUuid = useAnatoLabStore((s) => s.selectedMeshUuid);
  const hoveredMeshUuid = useAnatoLabStore((s) => s.hoveredMeshUuid);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const localMeshes = useAnatoLabStore((s) => s.localMeshes);

  const setLocalMeshes = useAnatoLabStore((s) => s.setLocalMeshes);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const submitOspeFindClick = useAnatoLabStore((s) => s.submitOspeFindClick);
  const selectGlbMesh = useAnatoLabStore((s) => s.selectGlbMesh);
  const openPendingPinDrop = useAnatoLabStore((s) => s.openPendingPinDrop);
  const setHoveredId = useAnatoLabStore((s) => s.setHoveredId);
  const setHoveredMesh = useAnatoLabStore((s) => s.setHoveredMesh);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);

  // Clone scene once per loaded GLTF, auto-center & normalize scale, and prepare cloned materials
  const prepared = useMemo(() => {
    const root = gltf.scene.clone(true);
    const metaByUuid = new Map<string, MeshMetadata>();
    const discovered: LocalMeshNode[] = [];
    let meshIdx = 0;

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      meshIdx += 1;

      const rawName = resolveOriginalMeshName(obj) || `Mesh_${meshIdx}`;
      const displayName = formatMeshDisplayName(rawName, meshIdx);
      const matchedStructureId = matchMeshToCatalog(rawName, systemId);

      const origList = Array.isArray(obj.material) ? obj.material : [obj.material];
      const clonedList = origList.map((m) => (liteMode ? toLiteMaterial(m) : m.clone()));
      obj.material = Array.isArray(obj.material) ? clonedList : clonedList[0];

      obj.userData.anatolabMeshUuid = obj.uuid;
      obj.userData.anatolabRawName = rawName;
      obj.userData.anatolabDisplayName = displayName;
      obj.userData.anatolabMatchedId = matchedStructureId;

      metaByUuid.set(obj.uuid, {
        uuid: obj.uuid,
        rawName,
        displayName,
        matchedStructureId,
        originalMaterials: origList,
        clonedMaterials: clonedList,
      });

      discovered.push({
        uuid: obj.uuid,
        rawName,
        displayName,
        matchedStructureId,
        visible: true,
      });
    });

    // Auto-center and normalize scale via Box3, then align to anchorOffset
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
    const normScale = targetSize / maxDim;

    return {
      root,
      metaByUuid,
      discovered,
      isUnifiedSingleMesh: discovered.length === 1 && !discovered[0].matchedStructureId,
      normScale,
      alignedPosition: [
        anchorOffset[0] - center.x * normScale,
        anchorOffset[1] - center.y * normScale,
        anchorOffset[2] - center.z * normScale,
      ] as [number, number, number],
    };
  }, [gltf.scene, systemId, targetSize, anchorOffset, liteMode]);

  // Register discovered sub-meshes & auto-fit camera when previewing a local .glb
  useEffect(() => {
    if (mode !== 'local') return;
    setLocalMeshes(prepared.discovered);
    flyCameraTo([0, 0.24, 2.25], [0, 0, 0]);
  }, [mode, prepared.discovered, setLocalMeshes, flyCameraTo]);

  // Cleanup cloned materials & clear Drei GLTF cache for blob URLs on unmount
  useEffect(() => {
    invalidate();
    return () => {
      prepared.metaByUuid.forEach((meta) => {
        meta.clonedMaterials.forEach((mat) => mat.dispose());
      });
      if (url.startsWith('blob:')) {
        useGLTF.clear(url);
      }
    };
  }, [prepared, url, invalidate]);

  // Sync per-mesh visibility, opacity, X-Ray, deep-structure fade, hover/select highlight, and clipping planes
  useEffect(() => {
    const clipPlanes = slicerMode !== 'off' ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES;
    const isSlicing = slicerMode !== 'off';
    const localVisMap =
      mode === 'local'
        ? new Map(localMeshes.map((m) => [m.uuid, m.visible]))
        : null;

    const isOspeActive = appMode === 'ospe' && ospe.phase === 'active';
    const currentOspeQ = isOspeActive ? ospe.questions[ospe.currentIndex] : null;
    const activeDeepTarget = isOspeActive
      ? ospe.currentFeedback?.targetId ??
        (ospe.drillMode === 'pinned-sbaq' ? currentOspeQ?.structureId ?? null : null)
      : selectedId ?? hoveredId;

    const isDeepCnsFocused = Boolean(
      systemId === 'nervous' &&
        activeDeepTarget &&
        ANATOMY_MAP[activeDeepTarget]?.isDeepStructure
    );

    const isIsolatedAway = Boolean(
      mode === 'system' &&
        isolatedId &&
        ANATOMY_MAP[isolatedId]?.system !== systemId
    );

    const isIsolatedDeepOrSpine = Boolean(
      mode === 'system' &&
        systemId === 'nervous' &&
        isolatedId &&
        (ANATOMY_MAP[isolatedId]?.isDeepStructure ||
          isolatedId === 'spinal-cord' ||
          isolatedId === 'brachial-plexus')
    );

    prepared.root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const meta = prepared.metaByUuid.get(obj.uuid);
      if (!meta) return;

      const meshVisible = localVisMap ? (localVisMap.get(obj.uuid) ?? true) : true;
      const isSelected =
        selectedMeshUuid === obj.uuid ||
        (Boolean(selectedId) && meta.matchedStructureId === selectedId);
      const isHovered = hoveredMeshUuid === obj.uuid;

      let effectiveOpacity = opacity;
      if (isIsolatedAway || isIsolatedDeepOrSpine) {
        effectiveOpacity = 0;
      } else {
        if (xrayMode && !isSelected) {
          effectiveOpacity = Math.min(effectiveOpacity, 0.24);
        }
        if (isDeepCnsFocused && prepared.isUnifiedSingleMesh) {
          effectiveOpacity = Math.min(effectiveOpacity, 0.2);
        }
        if ((isSelected || isHovered) && !isDeepCnsFocused) {
          effectiveOpacity = Math.max(effectiveOpacity, Math.min(1, opacity + 0.12));
        }
      }

      obj.visible = meshVisible && effectiveOpacity > 0.01;
      const isTransparent = effectiveOpacity < 0.99;

      for (const mat of meta.clonedMaterials) {
        mat.transparent = isTransparent;
        mat.opacity = effectiveOpacity;
        mat.depthWrite = !isTransparent;
        mat.clippingPlanes = clipPlanes;
        mat.clipShadows = isSlicing;
        mat.side = isSlicing ? THREE.DoubleSide : THREE.FrontSide;

        if ('emissive' in mat && mat.emissive instanceof THREE.Color) {
          if (isSelected && !prepared.isUnifiedSingleMesh) {
            mat.emissive.set('#4F86E8');
            if ('emissiveIntensity' in mat) {
              (mat as THREE.MeshStandardMaterial).emissiveIntensity = 0.42;
            }
          } else if (isHovered && !isDeepCnsFocused) {
            mat.emissive.set('#60A5FA');
            if ('emissiveIntensity' in mat) {
              (mat as THREE.MeshStandardMaterial).emissiveIntensity =
                prepared.isUnifiedSingleMesh ? 0.14 : 0.3;
            }
          } else {
            mat.emissive.set('#000000');
            if ('emissiveIntensity' in mat) {
              (mat as THREE.MeshStandardMaterial).emissiveIntensity = 0;
            }
          }
        }
        mat.needsUpdate = true;
      }
    });
    invalidate();
  }, [
    prepared,
    mode,
    systemId,
    opacity,
    xrayMode,
    slicerMode,
    appMode,
    ospe,
    selectedId,
    hoveredId,
    isolatedId,
    selectedMeshUuid,
    hoveredMeshUuid,
    localMeshes,
    invalidate,
  ]);

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (mode !== 'system' || systemId !== 'nervous' || !prepared.isUnifiedSingleMesh) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    const inferredId = inferBrainRegionFromPoint(e.point, anchorOffset);
    if (state.hoveredId !== inferredId) {
      setHoveredId(inferredId);
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!(e.object instanceof THREE.Mesh)) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    const meta = prepared.metaByUuid.get(e.object.uuid);
    if (!meta) return;

    if (mode === 'system' && systemId === 'nervous' && prepared.isUnifiedSingleMesh) {
      const inferredId = inferBrainRegionFromPoint(e.point, anchorOffset);
      setHoveredId(inferredId);
      setHoveredMesh(meta.uuid, null);
    } else {
      setHoveredMesh(meta.uuid, meta.displayName);
    }

    if (typeof document !== 'undefined') {
      document.body.style.cursor = state.dropPinMode ? 'crosshair' : 'pointer';
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!(e.object instanceof THREE.Mesh)) return;
    e.stopPropagation();
    if (mode === 'system' && systemId === 'nervous' && prepared.isUnifiedSingleMesh) {
      setHoveredId(null);
    }
    if (useAnatoLabStore.getState().hoveredMeshUuid === e.object.uuid) {
      setHoveredMesh(null, null);
    }
    if (typeof document !== 'undefined') {
      document.body.style.cursor = 'auto';
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!(e.object instanceof THREE.Mesh)) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    if (e.delta > 5) return;
    const meta = prepared.metaByUuid.get(e.object.uuid);
    if (!meta) return;

    if (state.dropPinMode) {
      openPendingPinDrop([e.point.x, e.point.y, e.point.z], meta.displayName);
      return;
    }

    // Unified high-detail Nervous/Brain GLB -> map clicked 3D surface point to CNS anatomical region
    if (mode === 'system' && systemId === 'nervous' && prepared.isUnifiedSingleMesh) {
      const inferredId = inferBrainRegionFromPoint(e.point, anchorOffset);
      const state = useAnatoLabStore.getState();
      if (state.mode === 'ospe' && state.ospe.phase === 'active') {
        if (state.ospe.drillMode === 'find-3d') {
          submitOspeFindClick(inferredId);
        }
        return;
      }
      selectStructure(inferredId);
      return;
    }

    // Named sub-mesh (either multi-part system GLB or Local .glb preview)
    const meshBox = new THREE.Box3().setFromObject(e.object);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    meshBox.getCenter(center);
    meshBox.getSize(size);
    const dist = Math.max(0.42, Math.max(size.x, size.y, size.z) * 2.2);

    selectGlbMesh({
      uuid: meta.uuid,
      rawName: meta.rawName,
      displayName: meta.displayName,
      matchedStructureId: meta.matchedStructureId,
      source: mode === 'local' ? 'local-glb' : 'system-glb',
      systemId,
      focusTarget: [center.x, center.y, center.z],
      focusPosition: [center.x + dist * 0.42, center.y + dist * 0.22, center.z + dist],
    });
  };

  const finalPosition: [number, number, number] = offset ?? prepared.alignedPosition;
  const finalScale: [number, number, number] = scale ?? [
    prepared.normScale,
    prepared.normScale,
    prepared.normScale,
  ];

  return (
    <group
      ref={groupRef}
      name={mode === 'local' ? 'local-glb-preview' : `system-glb-${systemId}`}
      position={finalPosition}
      scale={finalScale}
      onPointerMove={handlePointerMove}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <primitive object={prepared.root} />
    </group>
  );
}
