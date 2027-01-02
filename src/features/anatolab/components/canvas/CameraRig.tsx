import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

// Preserve camera pose across Lite Mode Canvas remounts
let savedCameraPose: {
  position: [number, number, number];
  target: [number, number, number];
} | null = null;

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, invalidate } = useThree();

  const cameraGoal = useAnatoLabStore((s) => s.cameraGoal);
  const clearCameraGoal = useAnatoLabStore((s) => s.clearCameraGoal);

  // Refs mutated inside useFrame — never call React setState inside useFrame
  const isAnimatingRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3());
  const goalTargetRef = useRef(new THREE.Vector3());

  // Restore saved pose on mount (e.g., after toggling Lite Mode) when no cameraGoal is active
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (savedCameraPose && !useAnatoLabStore.getState().cameraGoal) {
      camera.position.set(...savedCameraPose.position);
      controls.target.set(...savedCameraPose.target);
      controls.update();
      invalidate();
    }
  }, [camera, invalidate]);

  useEffect(() => {
    if (!cameraGoal) {
      isAnimatingRef.current = false;
      return;
    }
    goalPosRef.current.set(...cameraGoal.position);
    goalTargetRef.current.set(...cameraGoal.target);
    isAnimatingRef.current = true;
    invalidate();
  }, [cameraGoal, invalidate]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls || !isAnimatingRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-clampedDelta * 6.5);
    camera.position.lerp(goalPosRef.current, alpha);
    controls.target.lerp(goalTargetRef.current, alpha);

    const posDist = camera.position.distanceTo(goalPosRef.current);
    const tgtDist = controls.target.distanceTo(goalTargetRef.current);

    if (posDist < 0.004 && tgtDist < 0.004) {
      camera.position.copy(goalPosRef.current);
      controls.target.copy(goalTargetRef.current);
      isAnimatingRef.current = false;
      controls.update();
      savedCameraPose = {
        position: [camera.position.x, camera.position.y, camera.position.z],
        target: [controls.target.x, controls.target.y, controls.target.z],
      };
      return;
    }

    controls.update();
    savedCameraPose = {
      position: [camera.position.x, camera.position.y, camera.position.z],
      target: [controls.target.x, controls.target.y, controls.target.z],
    };
    invalidate();
  });

  const handleControlStart = () => {
    if (isAnimatingRef.current) {
      isAnimatingRef.current = false;
      clearCameraGoal();
    }
  };

  const handleControlChange = () => {
    const controls = controlsRef.current;
    if (controls) {
      savedCameraPose = {
        position: [camera.position.x, camera.position.y, camera.position.z],
        target: [controls.target.x, controls.target.y, controls.target.z],
      };
    }
    invalidate();
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      rotateSpeed={0.85}
      zoomSpeed={0.95}
      panSpeed={0.8}
      minDistance={0.28}
      maxDistance={4.2}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI - 0.12}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      target={[0, 0.04, 0]}
      onStart={handleControlStart}
      onChange={handleControlChange}
    />
  );
}
