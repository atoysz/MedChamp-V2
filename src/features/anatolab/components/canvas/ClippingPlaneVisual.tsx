import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { syncAnatomyClipPlane } from './clippingPlane';

/**
 * Synchronizes the shared THREE.Plane clipping plane with Zustand state and renders
 * a subtle translucent MRI/CT guide frame positioned on the active slice plane
 * (prominent while dragging the slider, ultra-subtle perimeter when settled).
 */
export function ClippingPlaneVisual() {
  const invalidate = useThree((s) => s.invalidate);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const slicerPosition = useAnatoLabStore((s) => s.slicerPosition);
  const slicerFlipped = useAnatoLabStore((s) => s.slicerFlipped);
  const slicerDragging = useAnatoLabStore((s) => s.slicerDragging);
  const isLocalModel = useAnatoLabStore((s) => Boolean(s.localModel));
  const theme = useAnatoLabStore((s) => s.theme);

  const worldCoord = useMemo(
    () => syncAnatomyClipPlane(slicerMode, slicerPosition, slicerFlipped, isLocalModel),
    [slicerMode, slicerPosition, slicerFlipped, isLocalModel]
  );

  useEffect(() => {
    invalidate();
  }, [slicerMode, slicerPosition, slicerFlipped, slicerDragging, isLocalModel, theme, invalidate]);

  // Ensure plane resets cleanly on unmount
  useEffect(() => {
    return () => {
      syncAnatomyClipPlane('off', 0, false, false);
      invalidate();
    };
  }, [invalidate]);

  const borderGeo = useMemo(() => {
    const plane = new THREE.PlaneGeometry(1, 1);
    const edges = new THREE.EdgesGeometry(plane);
    plane.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => borderGeo.dispose();
  }, [borderGeo]);

  if (slicerMode === 'off') return null;

  let position: [number, number, number] = [0, 0, 0];
  let rotation: [number, number, number] = [0, 0, 0];
  let scale: [number, number, number] = [1, 1, 1];

  if (slicerMode === 'axial') {
    position = [0, worldCoord, 0];
    rotation = [-Math.PI / 2, 0, 0];
    scale = isLocalModel ? [1.6, 1.6, 1] : [0.85, 0.65, 1];
  } else if (slicerMode === 'sagittal') {
    position = [worldCoord, isLocalModel ? 0 : 0.02, 0];
    rotation = [0, Math.PI / 2, 0];
    scale = isLocalModel ? [1.6, 1.6, 1] : [0.68, 1.92, 1];
  } else {
    // Coronal
    position = [0, isLocalModel ? 0 : 0.02, worldCoord];
    rotation = [0, 0, 0];
    scale = isLocalModel ? [1.6, 1.6, 1] : [0.86, 1.92, 1];
  }

  const fillOpacity = slicerDragging ? (theme === 'dark' ? 0.16 : 0.14) : 0.03;
  const lineOpacity = slicerDragging ? 0.85 : 0.32;

  return (
    <group
      name="clipping-guide-frame"
      position={position}
      rotation={rotation}
      scale={scale}
      raycast={() => null}
    >
      {/* Translucent MRI/CT slice plane tint */}
      <mesh raycast={() => null}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#4F86E8"
          transparent
          opacity={fillOpacity}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Crisp frame perimeter */}
      <lineSegments geometry={borderGeo} raycast={() => null}>
        <lineBasicMaterial
          color={theme === 'dark' ? '#7BB0FF' : '#4F86E8'}
          transparent
          opacity={lineOpacity}
        />
      </lineSegments>
    </group>
  );
}
