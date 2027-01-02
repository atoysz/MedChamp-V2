import { type ReactNode, useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES, isPointClipped } from './clippingPlane';

interface StructureRenderProps {
  materialProps: {
    color: string;
    emissive: string;
    emissiveIntensity: number;
    transparent: boolean;
    opacity: number;
    depthWrite: boolean;
    roughness: number;
    metalness: number;
    clippingPlanes: THREE.Plane[];
    clipShadows: boolean;
    side: THREE.Side;
  };
  isSelected: boolean;
  isHovered: boolean;
  effectiveOpacity: number;
}

interface InteractiveStructureProps {
  id: string;
  baseColor: string;
  systemOpacity: number;
  roughness?: number;
  metalness?: number;
  emissiveTint?: string;
  /** Subtle ambient emissive color when idle (e.g., golden spinal cord glow) */
  idleEmissive?: string;
  idleEmissiveIntensity?: number;
  /** Render DoubleSide at all times so cutaway slices & sculpted interiors render cleanly */
  doubleSided?: boolean;
  /** If true, this outer cortical layer softly fades when a deep CNS structure is selected */
  isCorticalShell?: boolean;
  children: (props: StructureRenderProps) => ReactNode;
}

/**
 * Wraps any anatomical structure group/mesh to provide consistent hover glow,
 * click-to-focus selection, 0%-100% virtual dissection fade, X-Ray translucency,
 * Isolate Selected behavior, real-time MRI/CT cross-section clipping,
 * and OSPE Spotter instant green/red 3D feedback.
 */
export function InteractiveStructure({
  id,
  baseColor,
  systemOpacity,
  roughness = 0.45,
  metalness = 0.04,
  emissiveTint = '#4F86E8',
  idleEmissive = '#000000',
  idleEmissiveIntensity = 0,
  doubleSided = false,
  isCorticalShell = false,
  children,
}: InteractiveStructureProps) {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const submitOspeFindClick = useAnatoLabStore((s) => s.submitOspeFindClick);
  const openPendingPinDrop = useAnatoLabStore((s) => s.openPendingPinDrop);
  const setHoveredId = useAnatoLabStore((s) => s.setHoveredId);

  const isOspeActive = mode === 'ospe' && ospe.phase === 'active';
  const currentOspeQ = isOspeActive ? ospe.questions[ospe.currentIndex] : null;
  const feedback = isOspeActive ? ospe.currentFeedback : null;

  const isOspeCorrectGlow = Boolean(feedback && feedback.targetId === id);
  const isOspeWrongGlow = Boolean(
    feedback && !feedback.correct && feedback.chosenId === id && feedback.targetId !== id
  );
  const isOspePinnedTarget = Boolean(
    isOspeActive &&
      ospe.drillMode === 'pinned-sbaq' &&
      !feedback &&
      currentOspeQ?.structureId === id
  );

  const isSelected = !isOspeActive && selectedId === id;
  const isHovered = hoveredId === id;
  const isIsolatedOther = !isOspeActive && isolatedId !== null && isolatedId !== id;
  const isHiddenByDissection = !isOspeActive && hiddenMeshKeys.includes(`catalog:${id}`);
  const hasAnyFadeTarget =
    !isOspeActive &&
    fadeOthersMode &&
    Boolean(selectedId || selectedBrainNodeId !== null || selectedSystemMesh);
  const isSlicing = slicerMode !== 'off';

  const activeDeepId = isOspeActive
    ? feedback?.targetId ??
      (ospe.drillMode === 'pinned-sbaq' ? currentOspeQ?.structureId ?? null : null)
    : selectedId ?? hoveredId;

  const isDeepTargetActive = Boolean(
    activeDeepId && ANATOMY_MAP[activeDeepId]?.isDeepStructure
  );

  const effectiveOpacity = useMemo(() => {
    if (isIsolatedOther || isHiddenByDissection) return 0;
    if (systemOpacity <= 0.01) return 0;

    if (hasAnyFadeTarget) {
      return isSelected ? 1 : 0.15;
    }

    let op = systemOpacity;
    if (xrayMode && !isSelected && !isOspeCorrectGlow && !isOspePinnedTarget) {
      op = Math.min(op, 0.22);
    }
    if (
      isCorticalShell &&
      isDeepTargetActive &&
      !isSelected &&
      !isOspeCorrectGlow &&
      !isOspePinnedTarget
    ) {
      op = Math.min(op, 0.18);
    }
    if (isHovered || isSelected || isOspeCorrectGlow || isOspeWrongGlow || isOspePinnedTarget) {
      op = Math.max(op, Math.min(1, systemOpacity + 0.18));
    }
    return op;
  }, [
    isIsolatedOther,
    isHiddenByDissection,
    hasAnyFadeTarget,
    systemOpacity,
    xrayMode,
    isCorticalShell,
    isDeepTargetActive,
    isSelected,
    isHovered,
    isOspeCorrectGlow,
    isOspeWrongGlow,
    isOspePinnedTarget,
  ]);

  if (effectiveOpacity <= 0.01) {
    return null;
  }

  const isTransparent = effectiveOpacity < 0.99;

  let emissive = idleEmissive;
  let emissiveIntensity = idleEmissiveIntensity;

  if (isOspeCorrectGlow) {
    emissive = '#10B981';
    emissiveIntensity = 0.62;
  } else if (isOspeWrongGlow) {
    emissive = '#EF4444';
    emissiveIntensity = 0.62;
  } else if (isOspePinnedTarget) {
    emissive = '#4F86E8';
    emissiveIntensity = 0.48;
  } else if (isSelected) {
    emissive = emissiveTint;
    emissiveIntensity = Math.max(0.42, idleEmissiveIntensity + 0.28);
  } else if (isHovered) {
    emissive = '#60A5FA';
    emissiveIntensity = Math.max(0.32, idleEmissiveIntensity + 0.2);
  }

  const materialProps = {
    color: baseColor,
    emissive,
    emissiveIntensity,
    transparent: isTransparent,
    opacity: effectiveOpacity,
    depthWrite: !isTransparent,
    roughness,
    metalness,
    clippingPlanes: isSlicing ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES,
    clipShadows: isSlicing,
    side: (isSlicing || doubleSided ? THREE.DoubleSide : THREE.FrontSide) as THREE.Side,
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    setHoveredId(id);
    if (typeof document !== 'undefined') {
      document.body.style.cursor = state.dropPinMode ? 'crosshair' : 'pointer';
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (useAnatoLabStore.getState().hoveredId === id) {
      setHoveredId(null);
    }
    if (typeof document !== 'undefined') {
      document.body.style.cursor = 'auto';
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    if (e.delta > 5) return;
    if (state.dropPinMode) {
      openPendingPinDrop(
        [e.point.x, e.point.y, e.point.z],
        ANATOMY_MAP[id]?.name ?? id
      );
      return;
    }
    if (state.mode === 'ospe' && state.ospe.phase === 'active') {
      if (state.ospe.drillMode === 'find-3d') {
        submitOspeFindClick(id);
      }
      return;
    }
    selectStructure(id);
  };

  return (
    <group
      name={id}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children({
        materialProps,
        isSelected,
        isHovered,
        effectiveOpacity,
      })}
    </group>
  );
}

/**
 * Helper to create a smooth 3D tube geometry along an anatomical path.
 */
export function buildTubeGeometry(
  points: [number, number, number][],
  radius: number,
  tubularSegments = 32,
  radialSegments = 10
): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
}
