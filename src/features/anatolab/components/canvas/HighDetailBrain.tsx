import { useEffect, useMemo, useRef } from 'react';
import { useThree, type ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  RAW_CAT_TO_SUBLAYER,
  type BrainManifestFile,
  type RawBrainCategory,
} from '../../data/brainManifest';
import { BODY_SYSTEM_MAP, type BodySystemId } from '../../data/systemsRegistry';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { matchMeshToCatalog } from '../../data/meshMatcher';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES, isPointClipped } from './clippingPlane';
import { Z_ANATOMY_WORLD_OFFSET, Z_ANATOMY_WORLD_SCALE } from './FullBodyGLBLoader';
import { toLiteMaterial } from './liteMaterial';

const BRAIN_GLB_URL = '/models/brain.glb';
const DRACO_DECODER_PATH = '/draco/';

/**
 * Fetches `/models/manifest.json` (437 Z-Anatomy TA2 brain structures + optional system GLB map)
 * once on mount, avoiding duplicate network downloads.
 */
export function useBrainManifestLoader() {
  const setBrainManifest = useAnatoLabStore((s) => s.setBrainManifest);
  const setAvailableGlbSystems = useAnatoLabStore((s) => s.setAvailableGlbSystems);

  useEffect(() => {
    let cancelled = false;
    fetch('/models/manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: (BrainManifestFile & { models?: Record<string, string> }) | null) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.nodes)) {
          setBrainManifest(data.nodes);
        }
        if (data.models && typeof data.models === 'object') {
          const valid: Partial<Record<BodySystemId, string>> = {};
          for (const [key, value] of Object.entries(data.models)) {
            if (key in BODY_SYSTEM_MAP && typeof value === 'string' && value.trim().length > 0) {
              valid[key as BodySystemId] = value.trim();
            }
          }
          setAvailableGlbSystems(valid);
        }
      })
      .catch(() => {
        // Manifest absent — keep graceful fallback
      });
    return () => {
      cancelled = true;
    };
  }, [setBrainManifest, setAvailableGlbSystems]);
}

interface BrainMeshMeta {
  uuid: string;
  bxId: number;
  bxCat: RawBrainCategory;
  bxLabel: string;
  bxSide: 'left' | 'right' | 'median';
  bxRegion: string;
  matchedCatalogId: string | null;
  clonedMaterials: THREE.Material[];
  baseOpacity: number;
  baseEmissiveHex: string;
  baseEmissiveIntensity: number;
  hasPriorityHighlight: boolean;
}

function readNodeExtras(obj: THREE.Object3D): Record<string, unknown> {
  if (obj.userData && 'bx_id' in obj.userData) return obj.userData;
  if (obj.parent?.userData && 'bx_id' in obj.parent.userData) return obj.parent.userData;
  return obj.userData ?? {};
}

function normalizeCategory(raw: unknown): RawBrainCategory {
  const s = String(raw ?? 'cortex') as RawBrainCategory;
  return s in RAW_CAT_TO_SUBLAYER ? s : 'cortex';
}

function normalizeSide(raw: unknown): 'left' | 'right' | 'median' {
  if (raw === 'left' || raw === 'right') return raw;
  return 'median';
}

interface HighDetailBrainProps {
  visible?: boolean;
  opacity: number;
}

/**
 * Draco-compressed medical-grade Z-Anatomy Brain Loader (`/models/brain.glb` + `/draco/`).
 * Renders all 437 anatomical meshes (gyri, sulci, white-matter tracts, deep nuclei,
 * ventricles, Circle of Willis arteries, dural venous sinuses, cranial nerves I–XII, meninges)
 * aligned 1:1 inside the Full-Body Mannequin cranial vault.
 */
export function HighDetailBrain({ visible = true, opacity }: HighDetailBrainProps) {
  const gltf = useGLTF(BRAIN_GLB_URL, DRACO_DECODER_PATH);
  const invalidate = useThree((s) => s.invalidate);
  const groupRef = useRef<THREE.Group>(null);
  const prevHoveredBxIdRef = useRef<number | null>(null);

  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const appMode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);

  const neuroSubLayers = useAnatoLabStore((s) => s.neuroSubLayers);
  const hemisphereFilter = useAnatoLabStore((s) => s.hemisphereFilter);
  const cortexOpacity = useAnatoLabStore((s) => s.cortexOpacity);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const hoveredBrainNode = useAnatoLabStore((s) => s.hoveredBrainNode);
  const brainFocusNonce = useAnatoLabStore((s) => s.brainFocusNonce);

  const selectBrainNode = useAnatoLabStore((s) => s.selectBrainNode);
  const setHoveredBrainNode = useAnatoLabStore((s) => s.setHoveredBrainNode);
  const submitOspeFindClick = useAnatoLabStore((s) => s.submitOspeFindClick);
  const setOspeUnmappedClickHint = useAnatoLabStore((s) => s.setOspeUnmappedClickHint);
  const openPendingPinDrop = useAnatoLabStore((s) => s.openPendingPinDrop);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);

  // Clone scene once, index all 437 meshes by uuid & bx_id, and compute cortex-centered cranial alignment
  const prepared = useMemo(() => {
    const root = gltf.scene.clone(true);
    const metaByUuid = new Map<string, BrainMeshMeta>();
    const meshByBxId = new Map<number, THREE.Mesh>();
    let fallbackIdx = 10000;

    root.updateMatrixWorld(true);

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;

      const extras = readNodeExtras(obj);
      const bxId =
        typeof extras.bx_id === 'number' ? extras.bx_id : ++fallbackIdx;
      const bxCat = normalizeCategory(extras.bx_cat);
      const bxLabel =
        typeof extras.bx_label === 'string' && extras.bx_label.trim()
          ? extras.bx_label.trim()
          : obj.name || `Structure ${bxId}`;
      const bxSide = normalizeSide(extras.bx_side);
      const bxRegion =
        typeof extras.bx_region === 'string' && extras.bx_region.trim()
          ? extras.bx_region.trim()
          : bxCat;

      // Match to our MBBS catalog for rich clinical lesions / OSPE scoring
      const matchedCatalogId =
        matchMeshToCatalog(bxLabel, 'nervous') ??
        matchMeshToCatalog(bxRegion, 'nervous') ??
        (bxCat === 'ventricles'
          ? 'lateral-ventricles'
          : bxCat === 'cerebellum'
            ? 'cerebellum'
            : bxCat === 'brainstem'
              ? 'pons'
              : null);

      const origList = Array.isArray(obj.material) ? obj.material : [obj.material];
      const clonedList = origList.map((m) => {
        const cloned = liteMode ? toLiteMaterial(m) : m.clone();
        if (cloned instanceof THREE.MeshStandardMaterial) {
          // Medical wet-tissue PBR polish per neuroanatomical tissue class
          if (bxCat === 'arteries') {
            cloned.roughness = 0.24;
            cloned.metalness = 0.06;
            cloned.envMapIntensity = 1.3;
          } else if (bxCat === 'veins_sinuses') {
            cloned.roughness = 0.28;
            cloned.metalness = 0.06;
            cloned.envMapIntensity = 1.25;
          } else if (bxCat === 'ventricles') {
            cloned.roughness = 0.16;
            cloned.metalness = 0.08;
            cloned.envMapIntensity = 1.4;
          } else if (bxCat === 'cortex' || bxCat === 'cerebellum' || bxCat === 'brainstem') {
            cloned.roughness = 0.36;
            cloned.metalness = 0.03;
            cloned.envMapIntensity = 1.15;
          } else if (bxCat === 'tracts' || bxCat === 'white_matter') {
            cloned.roughness = 0.32;
            cloned.metalness = 0.04;
            cloned.envMapIntensity = 1.1;
          } else if (bxCat === 'cranial_nerves') {
            cloned.roughness = 0.34;
            cloned.metalness = 0.04;
            cloned.envMapIntensity = 1.15;
          } else if (bxCat === 'meninges_dura') {
            cloned.roughness = 0.42;
            cloned.metalness = 0.02;
          }
        }
        return cloned;
      });
      obj.material = Array.isArray(obj.material) ? clonedList : clonedList[0];

      // Preserve glTF extras cleanly on mesh.userData
      obj.userData.bx_id = bxId;
      obj.userData.bx_cat = bxCat;
      obj.userData.bx_label = bxLabel;
      obj.userData.bx_side = bxSide;
      obj.userData.bx_region = bxRegion;

      metaByUuid.set(obj.uuid, {
        uuid: obj.uuid,
        bxId,
        bxCat,
        bxLabel,
        bxSide,
        bxRegion,
        matchedCatalogId,
        clonedMaterials: clonedList,
        baseOpacity: 1,
        baseEmissiveHex: '#000000',
        baseEmissiveIntensity: 0,
        hasPriorityHighlight: false,
      });
      meshByBxId.set(bxId, obj);
    });

    // Register in shared Z-Anatomy full-body coordinate frame so brain & all body systems align seamlessly
    const brainScale = Z_ANATOMY_WORLD_SCALE;
    const alignedPosition: [number, number, number] = Z_ANATOMY_WORLD_OFFSET;

    return {
      root,
      metaByUuid,
      meshByBxId,
      brainScale,
      alignedPosition,
    };
  }, [gltf.scene, liteMode]);

  // Clean up cloned materials on unmount and request frame on prepared change
  useEffect(() => {
    invalidate();
    return () => {
      prepared.metaByUuid.forEach((meta) => {
        meta.clonedMaterials.forEach((m) => m.dispose());
      });
    };
  }, [prepared, invalidate]);

  // Fly camera to exact mesh bounding box when triggered from Top Search Bar (`brainFocusNonce`)
  useEffect(() => {
    if (brainFocusNonce === 0 || selectedBrainNodeId === null) return;
    const mesh = prepared.meshByBxId.get(selectedBrainNodeId);
    if (!mesh || !groupRef.current) return;

    groupRef.current.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mesh);
    if (box.isEmpty()) return;

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const radius = Math.max(size.x, size.y, size.z, 0.03);
    const dist = THREE.MathUtils.clamp(radius * 2.8, 0.16, 0.48);

    const meta = prepared.metaByUuid.get(mesh.uuid);
    const sideSign = meta?.bxSide === 'right' ? -1 : 1;

    flyCameraTo(
      [center.x + sideSign * dist * 0.65, center.y + dist * 0.25, center.z + dist * 0.85],
      [center.x, center.y, center.z]
    );
  }, [brainFocusNonce, selectedBrainNodeId, prepared, flyCameraTo]);

  // Synchronize visibility, sub-layers, hemisphere filter, cortex peel, Fade Others, Hide Selected, X-Ray, OSPE & Clipping Plane
  // (Hover state is handled separately in O(1) below to prevent 437-mesh traversals on pointer move)
  useEffect(() => {
    const clipPlanes = slicerMode !== 'off' ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES;
    const isSlicing = slicerMode !== 'off';
    const hiddenSet = new Set(hiddenMeshKeys);

    const isOspeActive = appMode === 'ospe' && ospe.phase === 'active';
    const currentOspeQ = isOspeActive ? ospe.questions[ospe.currentIndex] : null;
    const ospeFeedback = isOspeActive ? ospe.currentFeedback : null;

    const hasAnyFadeTarget =
      !isOspeActive &&
      fadeOthersMode &&
      Boolean(selectedBrainNodeId !== null || selectedId || selectedSystemMesh);

    // Check if user selected a deep catalog CNS structure (e.g., via AI Tutor or Related Chip)
    const activeCatalogDeep = Boolean(
      (selectedId && ANATOMY_MAP[selectedId]?.isDeepStructure) ||
        (isOspeActive &&
          currentOspeQ &&
          ospe.drillMode === 'pinned-sbaq' &&
          ANATOMY_MAP[currentOspeQ.structureId]?.isDeepStructure)
    );

    const isIsolatedBrainPrefix = Boolean(isolatedId && isolatedId.startsWith('brain:'));
    const isIsolatedSysMeshPrefix = Boolean(isolatedId && isolatedId.startsWith('sysmesh:'));

    const isIsolatedExternal = Boolean(
      !isOspeActive &&
        isolatedId &&
        (isIsolatedSysMeshPrefix ||
          (!isIsolatedBrainPrefix && ANATOMY_MAP[isolatedId]?.system !== 'nervous'))
    );

    const isIsolatedSpineOrPlexus = Boolean(
      !isOspeActive &&
        !isIsolatedBrainPrefix &&
        !isIsolatedSysMeshPrefix &&
        (isolatedId === 'spinal-cord' || isolatedId === 'brachial-plexus')
    );

    const currentHoveredId = useAnatoLabStore.getState().hoveredBrainNode?.id ?? null;

    prepared.root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const meta = prepared.metaByUuid.get(obj.uuid);
      if (!meta) return;

      const subLayerId = RAW_CAT_TO_SUBLAYER[meta.bxCat];
      const subLayerVisible = neuroSubLayers[subLayerId] ?? true;

      // Hemisphere filter (always keep median structures visible)
      const sideVisible =
        hemisphereFilter === 'both' ||
        meta.bxSide === 'median' ||
        meta.bxSide === hemisphereFilter;

      const isSelectedExact = !isOspeActive && selectedBrainNodeId === meta.bxId;
      const isSelectedCatalog =
        !isOspeActive &&
        selectedBrainNodeId === null &&
        Boolean(selectedId) &&
        meta.matchedCatalogId === selectedId;

      const isOspeCorrect = Boolean(
        ospeFeedback && meta.matchedCatalogId === ospeFeedback.targetId
      );
      const isOspeWrong = Boolean(
        ospeFeedback &&
          !ospeFeedback.correct &&
          meta.matchedCatalogId === ospeFeedback.chosenId &&
          meta.matchedCatalogId !== ospeFeedback.targetId
      );
      const isOspePinned = Boolean(
        isOspeActive &&
          ospe.drillMode === 'pinned-sbaq' &&
          !ospeFeedback &&
          currentOspeQ &&
          meta.matchedCatalogId === currentOspeQ.structureId
      );

      const isHiddenByDissection =
        hiddenSet.has(`brain:${meta.bxId}`) ||
        (Boolean(meta.matchedCatalogId) && hiddenSet.has(`catalog:${meta.matchedCatalogId}`));

      // Isolate Selected support (exact brain node key, system mesh key, or catalog id)
      const hiddenByIsolate =
        isIsolatedExternal ||
        isIsolatedSpineOrPlexus ||
        Boolean(
          !isOspeActive &&
            isolatedId &&
            (isIsolatedBrainPrefix
              ? isolatedId !== `brain:${meta.bxId}`
              : meta.matchedCatalogId !== isolatedId && !isSelectedExact)
        );

      let effOpacity = visible ? opacity : 0;

      if (!visible || !subLayerVisible || !sideVisible || hiddenByIsolate || isHiddenByDissection) {
        effOpacity = 0;
      } else if (hasAnyFadeTarget) {
        effOpacity = isSelectedExact || isSelectedCatalog ? 1 : 0.15;
      } else {
        // Apply Cortex Opacity peel slider
        if (meta.bxCat === 'cortex') {
          effOpacity *= cortexOpacity;
          if (activeCatalogDeep && !isSelectedExact && !isSelectedCatalog) {
            effOpacity = Math.min(effOpacity, 0.16);
          }
        }

        // Apply global X-Ray mode
        if (
          xrayMode &&
          !isSelectedExact &&
          !isSelectedCatalog &&
          !isOspeCorrect &&
          !isOspePinned
        ) {
          effOpacity = Math.min(effOpacity, 0.22);
        }

        // Pop highlighted/selected mesh slightly
        if (isSelectedExact || isOspeCorrect || isOspeWrong || isOspePinned) {
          effOpacity = Math.max(effOpacity, Math.min(1, opacity + 0.15));
        }
      }

      let baseEmissiveHex = '#000000';
      let baseEmissiveIntensity = 0;
      let hasPriorityHighlight = false;

      if (isOspeCorrect) {
        baseEmissiveHex = '#10B981';
        baseEmissiveIntensity = 0.65;
        hasPriorityHighlight = true;
      } else if (isOspeWrong) {
        baseEmissiveHex = '#EF4444';
        baseEmissiveIntensity = 0.65;
        hasPriorityHighlight = true;
      } else if (isOspePinned) {
        baseEmissiveHex = '#4F86E8';
        baseEmissiveIntensity = 0.55;
        hasPriorityHighlight = true;
      } else if (isSelectedExact) {
        baseEmissiveHex = '#4F86E8';
        baseEmissiveIntensity = 0.52;
        hasPriorityHighlight = true;
      } else if (isSelectedCatalog) {
        baseEmissiveHex = '#F59E0B';
        baseEmissiveIntensity = 0.36;
        hasPriorityHighlight = true;
      }

      meta.baseOpacity = effOpacity;
      meta.baseEmissiveHex = baseEmissiveHex;
      meta.baseEmissiveIntensity = baseEmissiveIntensity;
      meta.hasPriorityHighlight = hasPriorityHighlight;

      const isHovered = currentHoveredId === meta.bxId && effOpacity > 0.01;
      const finalOpacity = isHovered ? Math.max(effOpacity, Math.min(1, opacity + 0.15)) : effOpacity;

      obj.visible = finalOpacity > 0.01;
      const isTransparent = finalOpacity < 0.99;
      const nextSide = isSlicing ? THREE.DoubleSide : THREE.FrontSide;

      for (const mat of meta.clonedMaterials) {
        const shaderKeyChanged =
          mat.transparent !== isTransparent ||
          mat.side !== nextSide ||
          (mat.clippingPlanes?.length ?? 0) !== clipPlanes.length;

        mat.transparent = isTransparent;
        mat.opacity = finalOpacity;
        mat.depthWrite = !isTransparent;
        mat.clippingPlanes = clipPlanes;
        mat.clipShadows = isSlicing;
        mat.side = nextSide;

        if ('emissive' in mat && mat.emissive instanceof THREE.Color) {
          const std = mat as THREE.MeshStandardMaterial;
          if (isHovered && !hasPriorityHighlight) {
            std.emissive.set('#60A5FA');
            std.emissiveIntensity = 0.38;
          } else {
            std.emissive.set(baseEmissiveHex);
            std.emissiveIntensity = baseEmissiveIntensity;
          }
        }

        if (shaderKeyChanged) {
          mat.needsUpdate = true;
        }
      }
    });
    invalidate();
  }, [
    prepared,
    visible,
    opacity,
    neuroSubLayers,
    hemisphereFilter,
    cortexOpacity,
    xrayMode,
    slicerMode,
    appMode,
    ospe,
    selectedId,
    isolatedId,
    fadeOthersMode,
    hiddenMeshKeys,
    selectedSystemMesh,
    selectedBrainNodeId,
    invalidate,
  ]);

  // O(1) hover emissive update: mutates only the previously hovered and newly hovered mesh
  useEffect(() => {
    const applyHover = (bxId: number | null, hovering: boolean) => {
      if (bxId === null) return;
      const mesh = prepared.meshByBxId.get(bxId);
      if (!mesh) return;
      const meta = prepared.metaByUuid.get(mesh.uuid);
      if (!meta || meta.baseOpacity <= 0.01) return;

      const targetOpacity = hovering
        ? Math.max(meta.baseOpacity, Math.min(1, opacity + 0.15))
        : meta.baseOpacity;
      const isTransparent = targetOpacity < 0.99;

      for (const mat of meta.clonedMaterials) {
        const transpChanged = mat.transparent !== isTransparent;
        mat.transparent = isTransparent;
        mat.opacity = targetOpacity;
        mat.depthWrite = !isTransparent;
        if ('emissive' in mat && mat.emissive instanceof THREE.Color) {
          const std = mat as THREE.MeshStandardMaterial;
          if (hovering && !meta.hasPriorityHighlight) {
            std.emissive.set('#60A5FA');
            std.emissiveIntensity = 0.38;
          } else {
            std.emissive.set(meta.baseEmissiveHex);
            std.emissiveIntensity = meta.baseEmissiveIntensity;
          }
        }
        if (transpChanged) {
          mat.needsUpdate = true;
        }
      }
    };

    const nextId = hoveredBrainNode?.id ?? null;
    if (prevHoveredBxIdRef.current !== nextId) {
      applyHover(prevHoveredBxIdRef.current, false);
      applyHover(nextId, true);
      prevHoveredBxIdRef.current = nextId;
      invalidate();
    }
  }, [hoveredBrainNode, prepared, opacity, invalidate]);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!visible || !(e.object instanceof THREE.Mesh) || !e.object.visible) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    const meta = prepared.metaByUuid.get(e.object.uuid);
    if (!meta) return;

    setHoveredBrainNode({
      id: meta.bxId,
      label: meta.bxLabel,
      side: meta.bxSide,
      category: meta.bxCat,
      region: meta.bxRegion,
    });

    if (typeof document !== 'undefined') {
      document.body.style.cursor = state.dropPinMode ? 'crosshair' : 'pointer';
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!(e.object instanceof THREE.Mesh)) return;
    e.stopPropagation();
    const meta = prepared.metaByUuid.get(e.object.uuid);
    if (meta && useAnatoLabStore.getState().hoveredBrainNode?.id === meta.bxId) {
      setHoveredBrainNode(null);
    }
    if (typeof document !== 'undefined') {
      document.body.style.cursor = 'auto';
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!visible || !(e.object instanceof THREE.Mesh) || !e.object.visible) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    if (e.delta > 5) return;
    const meta = prepared.metaByUuid.get(e.object.uuid);
    if (!meta) return;

    // 1. Drop Pin Mode: place custom numbered landmark at exact raycast hit point
    if (state.dropPinMode) {
      openPendingPinDrop(
        [e.point.x, e.point.y, e.point.z],
        meta.bxLabel
      );
      return;
    }

    // 2. Active OSPE Exam Mode
    if (state.mode === 'ospe' && state.ospe.phase === 'active') {
      if (state.ospe.drillMode === 'find-3d') {
        if (meta.matchedCatalogId) {
          submitOspeFindClick(meta.matchedCatalogId);
        } else {
          setOspeUnmappedClickHint(
            `"${meta.bxLabel}" isn't a tested MBBS catalog landmark — click a major lobe, brainstem, or organ region.`
          );
        }
      }
      return;
    }

    // 3. Explore Mode: smoothly focus camera on exact clicked mesh's bounding box
    const meshBox = new THREE.Box3().setFromObject(e.object);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    meshBox.getCenter(center);
    meshBox.getSize(size);
    const radius = Math.max(size.x, size.y, size.z, 0.03);
    const dist = THREE.MathUtils.clamp(radius * 2.8, 0.16, 0.48);
    const sideSign = meta.bxSide === 'right' ? -1 : 1;

    selectBrainNode(meta.bxId, {
      matchedCatalogId: meta.matchedCatalogId,
      focusTarget: [center.x, center.y, center.z],
      focusPosition: [
        center.x + sideSign * dist * 0.65,
        center.y + dist * 0.25,
        center.z + dist * 0.85,
      ],
    });
  };

  return (
    <group
      ref={groupRef}
      name="high-detail-z-anatomy-brain"
      visible={visible}
      position={prepared.alignedPosition}
      scale={[prepared.brainScale, prepared.brainScale, prepared.brainScale]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <primitive object={prepared.root} />
    </group>
  );
}
