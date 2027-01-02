import * as THREE from 'three';

export type SlicerMode = 'off' | 'axial' | 'sagittal' | 'coronal';

/**
 * Shared THREE.Plane mutated in-place for silky-smooth 60-120fps MRI/CT slicing
 * across all procedural and GLB anatomical materials without recompiling shaders.
 */
export const ANATOMY_CLIP_PLANE = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
export const ACTIVE_CLIP_PLANES: THREE.Plane[] = [ANATOMY_CLIP_PLANE];
export const EMPTY_CLIP_PLANES: THREE.Plane[] = [];

export interface AxisRange {
  min: number;
  max: number;
  label: string;
}

export const FULL_BODY_SLICE_RANGES: Record<Exclude<SlicerMode, 'off'>, AxisRange> = {
  axial: { min: -0.9, max: 0.92, label: 'Axial (Transverse)' },
  sagittal: { min: -0.34, max: 0.34, label: 'Sagittal (Left–Right)' },
  coronal: { min: -0.22, max: 0.22, label: 'Coronal (Ant–Post)' },
};

export const LOCAL_MODEL_SLICE_RANGES: Record<Exclude<SlicerMode, 'off'>, AxisRange> = {
  axial: { min: -0.82, max: 0.82, label: 'Axial (Transverse)' },
  sagittal: { min: -0.82, max: 0.82, label: 'Sagittal (Left–Right)' },
  coronal: { min: -0.82, max: 0.82, label: 'Coronal (Ant–Post)' },
};

/**
 * Converts normalized slider value (-1..+1) into world coordinate along the active axis.
 */
export function getSliceWorldCoord(
  mode: Exclude<SlicerMode, 'off'>,
  normalizedPos: number,
  isLocalModel: boolean
): number {
  const ranges = isLocalModel ? LOCAL_MODEL_SLICE_RANGES : FULL_BODY_SLICE_RANGES;
  const { min, max } = ranges[mode];
  const t = (THREE.MathUtils.clamp(normalizedPos, -1, 1) + 1) * 0.5;
  return THREE.MathUtils.lerp(min, max, t);
}

/**
 * Updates the shared THREE.Plane normal & constant in-place.
 * Three.js keeps points where (normal · p + constant >= 0).
 */
export function syncAnatomyClipPlane(
  mode: SlicerMode,
  normalizedPos: number,
  flipped: boolean,
  isLocalModel: boolean
): number {
  if (mode === 'off') {
    ANATOMY_CLIP_PLANE.normal.set(0, -1, 0);
    ANATOMY_CLIP_PLANE.constant = 100;
    return 0;
  }

  const coord = getSliceWorldCoord(mode, normalizedPos, isLocalModel);
  const sign = flipped ? 1 : -1;

  if (mode === 'axial') {
    // Default (unflipped): clips superior portion, revealing inferior cross-section looking down
    ANATOMY_CLIP_PLANE.normal.set(0, sign, 0);
    ANATOMY_CLIP_PLANE.constant = -sign * coord;
  } else if (mode === 'sagittal') {
    ANATOMY_CLIP_PLANE.normal.set(sign, 0, 0);
    ANATOMY_CLIP_PLANE.constant = -sign * coord;
  } else {
    // Coronal: default clips anterior portion so you look into the body anteriorly
    ANATOMY_CLIP_PLANE.normal.set(0, 0, sign);
    ANATOMY_CLIP_PLANE.constant = -sign * coord;
  }

  return coord;
}

/**
 * Returns true if a 3D world-space hit point lies on the clipped (invisible) side
 * of the active MRI/CT cutaway plane so raycasters ignore invisible cut-away halves.
 */
export function isPointClipped(
  point: THREE.Vector3 | [number, number, number],
  slicerMode: SlicerMode
): boolean {
  if (slicerMode === 'off') return false;
  if (Array.isArray(point)) {
    return (
      ANATOMY_CLIP_PLANE.normal.x * point[0] +
        ANATOMY_CLIP_PLANE.normal.y * point[1] +
        ANATOMY_CLIP_PLANE.normal.z * point[2] +
        ANATOMY_CLIP_PLANE.constant <
      -0.0005
    );
  }
  return ANATOMY_CLIP_PLANE.distanceToPoint(point) < -0.0005;
}

/**
 * Returns a helpful MBBS anatomical level label for Full-Body Axial slicing.
 */
export function getAnatomicalSliceLevel(
  mode: Exclude<SlicerMode, 'off'>,
  worldCoord: number,
  isLocalModel: boolean
): string {
  if (isLocalModel) {
    return `${worldCoord >= 0 ? '+' : ''}${(worldCoord * 100).toFixed(0)}%`;
  }

  if (mode === 'axial') {
    if (worldCoord > 0.68) return 'Cranial / Brain';
    if (worldCoord > 0.54) return 'Cervical (C1–C7)';
    if (worldCoord > 0.38) return 'Upper Thorax (T1–T5)';
    if (worldCoord > 0.23) return 'Lower Thorax (T6–T12)';
    if (worldCoord > 0.04) return 'Abdomen (L1–L4)';
    if (worldCoord > -0.14) return 'Pelvis / Sacrum';
    if (worldCoord > -0.5) return 'Thigh / Knee';
    return 'Leg / Foot';
  }

  if (mode === 'sagittal') {
    if (Math.abs(worldCoord) < 0.025) return 'Mid-Sagittal';
    return worldCoord > 0 ? 'Left Parasagittal' : 'Right Parasagittal';
  }

  if (Math.abs(worldCoord) < 0.02) return 'Mid-Coronal';
  return worldCoord > 0 ? 'Anterior Coronal' : 'Posterior Coronal';
}
