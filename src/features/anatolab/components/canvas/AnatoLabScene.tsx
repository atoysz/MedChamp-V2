import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { BODY_SYSTEMS, type BodySystemId } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { CameraRig } from './CameraRig';
import { BodyMannequin } from './BodyMannequin';
import { GLBErrorBoundary, GLBSystemLoader } from './GLBSystemLoader';
import { FullBodyGLBLoader } from './FullBodyGLBLoader';
import { HighDetailBrain, useBrainManifestLoader } from './HighDetailBrain';
import { PIN_PROJECTION_REGISTRY, PinProjector } from './pinProjection';
import { ClippingPlaneVisual } from './ClippingPlaneVisual';
import { registerSceneInvalidator, scheduleSceneInvalidate } from './sceneInvalidate';
import { disposeOrganTextureSingletons } from './systems/organTextures';
import { NervousSystem } from './systems/NervousSystem';
import { SpinalNervousSystem } from './systems/SpinalNervousSystem';
import { SkeletalSystem } from './systems/SkeletalSystem';
import { MuscularSystem } from './systems/MuscularSystem';
import { CardiovascularSystem } from './systems/CardiovascularSystem';
import { RespiratorySystem } from './systems/RespiratorySystem';
import { DigestiveSystem } from './systems/DigestiveSystem';
import { UrinarySystem } from './systems/UrinarySystem';

function ProceduralSystemSwitch({
  systemId,
  opacity,
}: {
  systemId: BodySystemId;
  opacity: number;
}) {
  switch (systemId) {
    case 'nervous':
      return <NervousSystem opacity={opacity} />;
    case 'skeletal':
      return <SkeletalSystem opacity={opacity} />;
    case 'muscular':
      return <MuscularSystem opacity={opacity} />;
    case 'cardiovascular':
      return <CardiovascularSystem opacity={opacity} />;
    case 'respiratory':
      return <RespiratorySystem opacity={opacity} />;
    case 'digestive':
      return <DigestiveSystem opacity={opacity} />;
    case 'urinary':
      return <UrinarySystem opacity={opacity} />;
  }
}

function LocalModelErrorFallback() {
  const exitLocalModel = useAnatoLabStore((s) => s.exitLocalModel);

  return (
    <Html center>
      <div className="anatolab-glass w-72 rounded-2xl p-4 text-center">
        <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
          Unable to parse 3D model
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Ensure the file is a valid binary `.glb` or self-contained `.gltf` mesh.
        </p>
        <button
          type="button"
          onClick={exitLocalModel}
          className="mt-3 rounded-xl bg-[#4F86E8] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#3B73D9]"
        >
          Return to Full-Body Atlas
        </button>
      </div>
    </Html>
  );
}

const KNOWN_GLB_URLS = [
  '/models/brain.glb',
  '/models/skeletal.glb',
  '/models/muscular.glb',
  '/models/cardiovascular.glb',
  '/models/nervous.glb',
];

function WebGLCleanupOnUnmount() {
  const { gl, scene } = useThree((s) => ({ gl: s.gl, scene: s.scene }));

  useEffect(() => {
    return () => {
      PIN_PROJECTION_REGISTRY.clear();
      registerSceneInvalidator(null);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'auto';
      }

      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry && !disposedGeos.has(obj.geometry)) {
            disposedGeos.add(obj.geometry);
            obj.geometry.dispose();
          }
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            if (mat && !disposedMats.has(mat)) {
              disposedMats.add(mat);
              mat.dispose();
            }
          }
        }
      });

      disposeOrganTextureSingletons();

      const dynamicUrls = Object.values(useAnatoLabStore.getState().availableGlbSystems).filter(
        (u): u is string => typeof u === 'string' && u.length > 0
      );
      const urlsToClear = new Set([...KNOWN_GLB_URLS, ...dynamicUrls]);
      urlsToClear.forEach((url) => {
        try {
          useGLTF.clear(url);
        } catch {
          // Ignore if URL was never cached
        }
      });

      try {
        gl.renderLists.dispose();
      } catch {
        // Non-fatal during context teardown
      }
    };
  }, [gl, scene]);

  return null;
}

function SceneInvalidator() {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    registerSceneInvalidator(invalidate);
    invalidate();
    const unsub = useAnatoLabStore.subscribe(() => {
      scheduleSceneInvalidate();
    });
    return () => {
      unsub();
      registerSceneInvalidator(null);
    };
  }, [invalidate]);

  return null;
}

function AnatomyStageContent() {
  const activeSystems = useAnatoLabStore((s) => s.activeSystems);
  const availableGlbSystems = useAnatoLabStore((s) => s.availableGlbSystems);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const localModelOpacity = useAnatoLabStore((s) => s.localModelOpacity);
  const theme = useAnatoLabStore((s) => s.theme);
  const liteMode = useAnatoLabStore((s) => s.liteMode);

  // Lazy-mount each body system on first enable, then keep GLBs mounted so toggling layers is instant (0ms)
  const [mountedSystems, setMountedSystems] = useState<Partial<Record<BodySystemId, boolean>>>(() => {
    const initial: Partial<Record<BodySystemId, boolean>> = {};
    for (const sys of BODY_SYSTEMS) {
      if (activeSystems[sys.id]?.visible) {
        initial[sys.id] = true;
      }
    }
    return initial;
  });

  useEffect(() => {
    setMountedSystems((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const sys of BODY_SYSTEMS) {
        if (activeSystems[sys.id]?.visible && !next[sys.id]) {
          next[sys.id] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [activeSystems]);

  const isDark = theme === 'dark';

  return (
    <>
      <SceneInvalidator />
      <WebGLCleanupOnUnmount />

      {liteMode ? (
        /* Lightweight 2-light studio rig for Lite Mode (no IBL Environment or shadows) */
        <>
          <hemisphereLight
            args={[
              isDark ? '#CFE0FF' : '#FFFFFF',
              isDark ? '#1A2B4C' : '#CBD5E1',
              isDark ? 0.95 : 1.08,
            ]}
          />
          <directionalLight
            position={[2.2, 3.0, 2.8]}
            intensity={isDark ? 1.5 : 1.35}
            color="#FFFDF8"
          />
        </>
      ) : (
        /* Medical-atlas studio three-point + rim lighting */
        <>
          <ambientLight intensity={isDark ? 0.42 : 0.62} />
          <hemisphereLight
            args={[
              isDark ? '#A5C7FF' : '#FFFFFF',
              isDark ? '#0B162C' : '#D4E1F5',
              isDark ? 0.52 : 0.62,
            ]}
          />
          <directionalLight
            position={[2.4, 3.2, 2.8]}
            intensity={isDark ? 1.55 : 1.32}
            color="#FFFBF2"
          />
          <directionalLight
            position={[-2.6, 1.5, -2.0]}
            intensity={isDark ? 0.92 : 0.55}
            color={isDark ? '#78B4FF' : '#C7DCFF'}
          />
          <directionalLight
            position={[0.4, -1.8, 2.2]}
            intensity={isDark ? 0.34 : 0.24}
            color="#FFE4D6"
          />
          <pointLight
            position={[0, 1.05, 1.35]}
            intensity={isDark ? 0.52 : 0.30}
            color="#FFFFFF"
          />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={isDark ? 1.8 : 2.2}
              position={[0, 4, 2.2]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[6, 4, 1]}
              color="#FFFFFF"
            />
            <Lightformer
              form="ring"
              intensity={isDark ? 1.65 : 1.15}
              position={[-4, 1.6, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={5}
              color={isDark ? '#78B4FF' : '#DBEAFE'}
            />
            <Lightformer
              form="rect"
              intensity={isDark ? 1.15 : 1.35}
              position={[4, 1.2, 2.2]}
              rotation={[0, -Math.PI / 2.5, 0]}
              scale={[4, 4, 1]}
              color="#FFF3E4"
            />
            <Lightformer
              form="circle"
              intensity={isDark ? 0.9 : 0.8}
              position={[0.8, 0.5, 3.5]}
              scale={2.2}
              color="#FFFFFF"
            />
          </Environment>
        </>
      )}

      {/* Mode A: Instant Local .glb Model Previewer */}
      {localModel ? (
        <GLBErrorBoundary
          resetKey={localModel.url}
          fallback={<LocalModelErrorFallback />}
        >
          <Suspense
            fallback={
              <Html center>
                <div className="anatolab-glass flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-100">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#4F86E8]" />
                  Parsing {localModel.fileName}...
                </div>
              </Html>
            }
          >
            <GLBSystemLoader
              url={localModel.url}
              mode="local"
              opacity={localModelOpacity}
              targetSize={1.5}
            />
          </Suspense>
        </GLBErrorBoundary>
      ) : (
        <>
          {/* Mode B: Full-Body Modular Atlas */}
          <BodyMannequin />

          <group name="anatomy-body-systems">
            {BODY_SYSTEMS.map((sys) => {
              const layer = activeSystems[sys.id];
              const isVisible = Boolean(layer?.visible);
              const isMounted = Boolean(mountedSystems[sys.id] || isVisible);
              if (!isMounted) return null;

              // High-Detail Draco-compressed Z-Anatomy Brain for Nervous / CNS
              if (sys.id === 'nervous') {
                return (
                  <GLBErrorBoundary
                    key={sys.id}
                    resetKey="z-anatomy-brain"
                    fallback={
                      isVisible ? (
                        <ProceduralSystemSwitch systemId="nervous" opacity={layer.opacity} />
                      ) : null
                    }
                  >
                    <Suspense
                      fallback={
                        isVisible ? (
                          <ProceduralSystemSwitch systemId="nervous" opacity={layer.opacity} />
                        ) : null
                      }
                    >
                      <HighDetailBrain visible={isVisible} opacity={layer.opacity} />
                      {isVisible && <SpinalNervousSystem opacity={layer.opacity} />}
                    </Suspense>
                  </GLBErrorBoundary>
                );
              }

              const glbPath =
                availableGlbSystems[sys.id] ??
                sys.glbPath ??
                (sys.modelSource.type === 'glb' ? sys.modelSource.glbUrl : undefined);

              return (
                <FullBodyGLBLoader
                  key={sys.id}
                  systemId={sys.id}
                  glbPath={glbPath}
                  visible={isVisible}
                  opacity={layer.opacity}
                  fallback={
                    <ProceduralSystemSwitch systemId={sys.id} opacity={layer.opacity} />
                  }
                />
              );
            })}
          </group>
        </>
      )}

      {/* Single-pass 3D-to-2D projector for z-10 DOM pin overlays */}
      <PinProjector />

      {/* Real-time MRI/CT Anatomical Cross-Section Slicer Plane & Guide */}
      <ClippingPlaneVisual />

      {/* Soft grounded studio shadow (disabled in Lite Mode for low-spec GPUs) */}
      {!liteMode && (
        <ContactShadows
          position={[0, -0.88, 0]}
          opacity={isDark ? 0.45 : 0.24}
          scale={2.4}
          blur={2.4}
          far={1.4}
          resolution={256}
          color={isDark ? '#020617' : '#334155'}
        />
      )}

      {/* Subtle anatomical floor reference ring */}
      <mesh position={[0, -0.878, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
        <ringGeometry args={[0.38, 0.392, 64]} />
        <meshBasicMaterial
          color={isDark ? '#4F86E8' : '#94A3B8'}
          transparent
          opacity={isDark ? 0.25 : 0.22}
          depthWrite={false}
        />
      </mesh>

      <CameraRig />
    </>
  );
}

export interface AnatoLabSceneProps {
  isActive?: boolean;
  onWebGLContextLost?: () => void;
}

export function AnatoLabScene({
  isActive = true,
  onWebGLContextLost,
}: AnatoLabSceneProps = {}) {
  useBrainManifestLoader();
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const contextLostCleanupRef = useRef<(() => void) | null>(null);
  const activeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const onWebGLContextLostRef = useRef(onWebGLContextLost);
  const isUnmountingRef = useRef(false);

  useEffect(() => {
    onWebGLContextLostRef.current = onWebGLContextLost;
  }, [onWebGLContextLost]);

  // Mark unmounting and clear activeCanvasRef so intentional R3F teardown
  // (including in-place Lite Mode remounts and Lite Mode tab leave) never
  // triggers a false-positive "3D graphics context paused" alert.
  useEffect(() => {
    isUnmountingRef.current = false;
    return () => {
      isUnmountingRef.current = true;
      activeCanvasRef.current = null;
      contextLostCleanupRef.current?.();
      contextLostCleanupRef.current = null;
    };
  }, []);

  // Also suppress context loss from the outgoing Canvas when Lite Mode key remounts it
  useEffect(() => {
    activeCanvasRef.current = null;
    contextLostCleanupRef.current?.();
    contextLostCleanupRef.current = null;
  }, [liteMode]);

  // Re-sync viewport dimensions and invalidate frame when unhiding a kept-alive Canvas
  useEffect(() => {
    if (!isActive || typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
      scheduleSceneInvalidate();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isActive]);

  return (
    <div className="anatolab-canvas-wrap touch-none relative h-full w-full">
      <WebGLErrorBoundary>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <div className="anatolab-glass flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4F86E8]" />
                Loading 3D Anatomy Stage...
              </div>
            </div>
          }
        >
          <Canvas
            key={liteMode ? 'anatolab-canvas-lite' : 'anatolab-canvas-full'}
            frameloop="demand"
            dpr={liteMode ? [1, 1.25] : [1, 2]}
            shadows={!liteMode}
            camera={{ position: [0, 0.06, 3.12], fov: 38, near: 0.05, far: 25 }}
            gl={{
              antialias: !liteMode,
              alpha: true,
              powerPreference: liteMode ? 'low-power' : 'high-performance',
              localClippingEnabled: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.06,
            }}
            onCreated={({ gl }) => {
              gl.localClippingEnabled = true;
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.06;

              contextLostCleanupRef.current?.();
              const canvas = gl.domElement;
              activeCanvasRef.current = canvas;
              let pendingTimer: number | null = null;
              const handleContextLost = (event: Event) => {
                if (isUnmountingRef.current || activeCanvasRef.current !== canvas) {
                  return;
                }
                event.preventDefault();
                // Defer to the next macrotask: R3F calls forceContextLoss() synchronously
                // during React unmount (before parent cleanup runs). Only real GPU losses
                // leave the same canvas mounted and connected after teardown settles.
                if (pendingTimer !== null) {
                  window.clearTimeout(pendingTimer);
                }
                pendingTimer = window.setTimeout(() => {
                  pendingTimer = null;
                  if (
                    isUnmountingRef.current ||
                    activeCanvasRef.current !== canvas ||
                    !canvas.isConnected
                  ) {
                    return;
                  }
                  onWebGLContextLostRef.current?.();
                }, 50);
              };
              canvas.addEventListener('webglcontextlost', handleContextLost, false);
              contextLostCleanupRef.current = () => {
                if (pendingTimer !== null) {
                  window.clearTimeout(pendingTimer);
                  pendingTimer = null;
                }
                canvas.removeEventListener('webglcontextlost', handleContextLost, false);
              };
            }}
            onPointerMissed={() => {
              const state = useAnatoLabStore.getState();
              if (
                (state.selectedId ||
                  state.selectedBrainNodeId !== null ||
                  state.selectedSystemMesh ||
                  state.unmappedSelection) &&
                !state.isolatedId &&
                !state.dropPinMode
              ) {
                selectStructure(null);
              }
            }}
          >
            <AnatomyStageContent />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
