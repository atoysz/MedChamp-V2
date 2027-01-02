import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface ProjectedPinEntry {
  el: HTMLDivElement;
  position: [number, number, number];
  /** Clamp X slightly inside viewport edges so wide pills never clip on mobile */
  clampXMargin?: number;
}

/**
 * Lightweight module-level registry of DOM pin overlays projected by a single R3F useFrame loop.
 * Avoids mounting dozens of separate drei <Html> ReactDOM.createRoot() portals (preventing React 19
 * removeChild unmount errors and guaranteeing pins stay strictly below UI drawers at z-10).
 */
export const PIN_PROJECTION_REGISTRY = new Map<string, ProjectedPinEntry>();

const _projVec = new THREE.Vector3();

export function PinProjector() {
  useFrame(({ camera, size }) => {
    if (PIN_PROJECTION_REGISTRY.size === 0) return;

    const halfW = size.width * 0.5;
    const halfH = size.height * 0.5;

    PIN_PROJECTION_REGISTRY.forEach((entry) => {
      const { el, position, clampXMargin } = entry;
      _projVec.set(position[0], position[1], position[2]).project(camera);

      // Hide pins behind the camera or outside depth clip
      if (_projVec.z > 1 || _projVec.z < -1) {
        if (el.style.visibility !== 'hidden') {
          el.style.visibility = 'hidden';
        }
        return;
      }

      let x = (_projVec.x * halfW) + halfW;
      const y = (-_projVec.y * halfH) + halfH;

      // Keep offscreen pins hidden when well outside viewport
      if (x < -120 || x > size.width + 120 || y < -80 || y > size.height + 80) {
        if (el.style.visibility !== 'hidden') {
          el.style.visibility = 'hidden';
        }
        return;
      }

      if (clampXMargin && size.width > clampXMargin * 2) {
        x = Math.max(clampXMargin, Math.min(size.width - clampXMargin, x));
      }

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (el.style.visibility !== 'visible') {
        el.style.visibility = 'visible';
      }
    });
  });

  return null;
}
