import { type ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useThree, type ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { BodySystemId } from '../../data/systemsRegistry';
import { parseZAnatomyMeshName, resolveOriginalMeshName } from '../../data/zAnatomyParser';
import { matchMeshToCatalog } from '../../data/meshMatcher';
import {
  useAnatoLabStore,
  type DiscoveredSystemMesh,
} from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES, isPointClipped } from './clippingPlane';
import { GLBErrorBoundary } from './GLBSystemLoader';
import { toLiteMaterial } from './liteMaterial';
import {
  getCorticalBoneBumpTexture,
  getStriatedMuscleTextures,
  getVascularSerosaBumpTexture,
} from './systems/organTextures';

const DRACO_DECODER_PATH = '/draco/';

/**
 * Shared Z-Anatomy Full-Body Coordinate Frame:
 * Z-Anatomy models stand upright (+Y up, +Z anterior, +X anatomical left) with feet at Y = 0
 * and brain cortex center at Y ≈ 1.6407. Translating by [0, -0.872, 0.012] at scale 1.0 places
 * feet directly on our Y = -0.878 studio floor and aligns Skeletal, Muscular, Cardiovascular,
 * Respiratory, Digestive, Urinary, and Nervous/Brain systems with sub-millimeter registration.
 */
export const Z_ANATOMY_WORLD_OFFSET: [number, number, number] = [0, -0.872, 0.012];
export const Z_ANATOMY_WORLD_SCALE = 1.0;

// Module-level probe cache: pre-seed bundled Z-Anatomy full-body GLBs so they load immediately with zero HEAD probes
const glbProbeCache = new Map<string, boolean>([
  ['/models/skeletal.glb', true],
  ['/models/muscular.glb', true],
  ['/models/cardiovascular.glb', true],
]);

async function checkGlbExists(glbPath: string): Promise<boolean> {
  if (glbProbeCache.has(glbPath)) {
    return glbProbeCache.get(glbPath)!;
  }

  try {
    const res = await fetch(glbPath, { method: 'HEAD', cache: 'no-cache' });
    const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
    const contentLength = Number(res.headers.get('content-length') ?? '0');

    // Guard against Vite/Nginx SPA HTML fallback returning 200 text/html for missing files
    const isValidBinary =
      res.ok &&
      !contentType.includes('text/html') &&
      !contentType.includes('text/plain') &&
      (contentLength === 0 || contentLength > 512);

    glbProbeCache.set(glbPath, isValidBinary);
    return isValidBinary;
  } catch {
    glbProbeCache.set(glbPath, false);
    return false;
  }
}

/**
 * Returns the original unsanitized glTF node name preserved by Three.js GLTFLoader
 * (`obj.userData.name`), falling back to `obj.name`. GLTFLoader strips dots from
 * `obj.name` (turning "Cranium.j" into "Craniumj" and "Humerus.r" into "Humerusr"),
 * so reading `userData.name` is essential for Z-Anatomy suffix detection & parsing.
 */
function getOriginalNodeName(obj: THREE.Object3D | null): string {
  if (!obj) return '';
  if (typeof obj.userData?.name === 'string' && obj.userData.name.trim()) {
    return obj.userData.name.trim();
  }
  return (obj.name || '').trim();
}

/**
 * Detects Z-Anatomy Unity helper gizmos (Cross Section planes, "Take a picture" rig,
 * .j/.i horizontal leader-line & label markers, and .o/.e origin-insertion decal patches)
 * so only clean anatomical geometry renders.
 */
function isZAnatomyHelperMesh(obj: THREE.Object3D, systemId?: BodySystemId): boolean {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    const n = getOriginalNodeName(curr);
    if (
      /^Cross[\s_]*Section/i.test(n) ||
      /^Take[\s_]*a[\s_]*picture/i.test(n) ||
      /\.(j|i)$/i.test(n) ||
      /\.[oe]\d*[lr]$/i.test(n)
    ) {
      return true;
    }
    // Hide opaque superficial investing fascia envelopes in muscular.glb so striated muscles
    // (Pectoralis Major, Deltoid, Biceps, Quads) render clearly without white sheath flaps.
    // Preserves real muscles like "Tensor fasciae latae" and posterior "thoracolumbar fascia".
    if (
      systemId === 'muscular' &&
      /\bfascia\b/i.test(n) &&
      !/thoracolumbar/i.test(n)
    ) {
      return true;
    }
    curr = curr.parent;
  }
  return false;
}

/**
 * Applies medical-atlas tissue-differentiated PBR shading, specular sheen, and micro-grain
 * textures to FBX2glTF Z-Anatomy meshes (differentiating bone vs cartilage vs teeth enamel,
 * myocardium vs systemic arteries vs pulmonary trunk vs veins, and striated muscle vs tendons).
 */
function applyAnatomicalTint(
  mat: THREE.Material,
  systemId: BodySystemId,
  rawName: string
): void {
  if (!('color' in mat) || !(mat.color instanceof THREE.Color)) return;
  const c = mat.color;
  const std = mat instanceof THREE.MeshStandardMaterial ? mat : null;
  const isNeutral =
    Math.abs(c.r - c.g) < 0.08 && Math.abs(c.g - c.b) < 0.08 && Math.abs(c.r - c.b) < 0.08;

  const lower = rawName.toLowerCase();

  if (systemId === 'skeletal') {
    if (/(tooth|teeth|incisor|canine|premolar|molar)/i.test(lower)) {
      c.set('#F7F4EC');
      if (std) {
        std.roughness = 0.16;
        std.metalness = 0.04;
        std.envMapIntensity = 1.45;
      }
    } else if (/(cartilage|xiphoid)/i.test(lower)) {
      c.set('#C4D3DE');
      if (std) {
        std.roughness = 0.3;
        std.metalness = 0.03;
        std.envMapIntensity = 1.25;
      }
    } else if (/(disc|symphysis|menisc|labrum)/i.test(lower)) {
      c.set('#B4C2CC');
      if (std) {
        std.roughness = 0.42;
        std.metalness = 0.02;
      }
    } else if (/(ligament|membrane|capsule|bursa)/i.test(lower)) {
      c.set('#DDD5C5');
      if (std) {
        std.roughness = 0.5;
        std.metalness = 0.02;
      }
    } else {
      if (isNeutral) c.set('#EDE3D0');
      if (std) {
        std.roughness = 0.46;
        std.metalness = 0.02;
        std.envMapIntensity = 1.08;
        const boneBump = getCorticalBoneBumpTexture();
        if (boneBump && !std.bumpMap) {
          std.bumpMap = boneBump;
          std.bumpScale = 0.0008;
        }
      }
    }
  } else if (systemId === 'cardiovascular') {
    const vascBump = getVascularSerosaBumpTexture();
    if (/(valve|cusp|chordae|annulus|trigone)/i.test(lower)) {
      c.set('#E6D9CE');
      if (std) {
        std.roughness = 0.28;
        std.metalness = 0.04;
        std.envMapIntensity = 1.25;
      }
    } else if (/(pericard|fat|adipose)/i.test(lower)) {
      c.set('#D8B67A');
      if (std) {
        std.roughness = 0.38;
        std.metalness = 0.03;
      }
    } else if (/(pulmonary\s*vein)/i.test(lower)) {
      // Pulmonary veins carry oxygenated blood back to the left atrium -> oxygenated crimson
      c.set('#D12834');
      if (std) {
        std.roughness = 0.24;
        std.metalness = 0.06;
        std.envMapIntensity = 1.35;
        if (vascBump && !std.bumpMap) {
          std.bumpMap = vascBump;
          std.bumpScale = 0.0005;
        }
      }
    } else if (/(portal\s*vein|hepatic\s*portal)/i.test(lower)) {
      c.set('#6E3FA0');
      if (std) {
        std.roughness = 0.26;
        std.metalness = 0.05;
        std.envMapIntensity = 1.3;
      }
    } else if (/(pulmonary\s*(trunk|artery))/i.test(lower)) {
      c.set('#4C5096');
      if (std) {
        std.roughness = 0.26;
        std.metalness = 0.05;
        std.envMapIntensity = 1.3;
        if (vascBump && !std.bumpMap) {
          std.bumpMap = vascBump;
          std.bumpScale = 0.0005;
        }
      }
    } else if (/(vein|vena|venous|sinus|jugular|saphenous|azygos|plexus|cava)/i.test(lower)) {
      c.set('#1E52B4');
      if (std) {
        std.roughness = 0.26;
        std.metalness = 0.05;
        std.envMapIntensity = 1.35;
        if (vascBump && !std.bumpMap) {
          std.bumpMap = vascBump;
          std.bumpScale = 0.0005;
        }
      }
    } else if (/(heart|atrium|ventricle|auricle|myocard)/i.test(lower)) {
      c.set('#9E1A24');
      if (std) {
        std.roughness = 0.24;
        std.metalness = 0.06;
        std.envMapIntensity = 1.42;
        if (vascBump && !std.bumpMap) {
          std.bumpMap = vascBump;
          std.bumpScale = 0.0008;
        }
      }
    } else {
      if (isNeutral) c.set('#CC2028');
      if (std) {
        std.roughness = 0.24;
        std.metalness = 0.06;
        std.envMapIntensity = 1.35;
        if (vascBump && !std.bumpMap) {
          std.bumpMap = vascBump;
          std.bumpScale = 0.0005;
        }
      }
    }
  } else if (systemId === 'muscular') {
    if (
      /(fascia|tendon|sheath|bursa|aponeurosis|ligament|retinaculum|linea\s*alba|septum|raphe)/i.test(
        lower
      )
    ) {
      c.set('#E3DCD0');
      if (std) {
        std.roughness = 0.3;
        std.metalness = 0.05;
        std.envMapIntensity = 1.25;
      }
    } else {
      const muscleMaps = getStriatedMuscleTextures();
      if (std && muscleMaps && !std.map) {
        c.set('#E6C4C0'); // Neutral-warm tint multiplied with rich crimson striated fiber map
        std.map = muscleMaps.map;
        std.bumpMap = muscleMaps.bumpMap;
        std.bumpScale = 0.0016;
        std.roughness = 0.44;
        std.metalness = 0.04;
        std.envMapIntensity = 1.15;
      } else {
        if (isNeutral) c.set('#A83A38');
        if (std) std.roughness = 0.48;
      }
    }
  } else if (systemId === 'respiratory') {
    if (isNeutral) c.set(/trachea|bronch|larynx|cartilage/i.test(lower) ? '#D8C7B8' : '#E598A8');
  } else if (systemId === 'digestive') {
    if (isNeutral)
      c.set(
        /liver|hepar/i.test(lower) ? '#8E4332' : /gallbladder/i.test(lower) ? '#4F7F4E' : '#CC886D'
      );
  } else if (systemId === 'urinary') {
    if (isNeutral) c.set(/ureter|bladder/i.test(lower) ? '#D2A77D' : '#8A4436');
  }
}

interface MeshRecord {
  key: string;
  mesh: THREE.Mesh;
  info: DiscoveredSystemMesh;
  clonedMaterials: THREE.Material[];
  hasNegativeScale: boolean;
  baseOpacity: number;
  baseEmissiveHex: string;
  baseEmissiveIntensity: number;
  hasPriorityHighlight: boolean;
}

interface FullBodyGLBModelProps {
  systemId: BodySystemId;
  glbPath: string;
  visible?: boolean;
  opacity: number;
}

function FullBodyGLBModel({ systemId, glbPath, visible = true, opacity }: FullBodyGLBModelProps) {
  const gltf = useGLTF(glbPath, DRACO_DECODER_PATH);
  const invalidate = useThree((s) => s.invalidate);
  const groupRef = useRef<THREE.Group>(null);
  const prevHoveredKeyRef = useRef<string | null>(null);

  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const appMode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const hoveredSystemMesh = useAnatoLabStore((s) => s.hoveredSystemMesh);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const systemMeshFocusNonce = useAnatoLabStore((s) => s.systemMeshFocusNonce);

  const registerSystemMeshes = useAnatoLabStore((s) => s.registerSystemMeshes);
  const selectSystemMesh = useAnatoLabStore((s) => s.selectSystemMesh);
  const setHoveredSystemMesh = useAnatoLabStore((s) => s.setHoveredSystemMesh);
  const submitOspeFindClick = useAnatoLabStore((s) => s.submitOspeFindClick);
  const setOspeUnmappedClickHint = useAnatoLabStore((s) => s.setOspeUnmappedClickHint);
  const openPendingPinDrop = useAnatoLabStore((s) => s.openPendingPinDrop);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);

  // Clone scene, parse all Z-Anatomy mesh names, and compute shared anatomical frame registration
  const prepared = useMemo(() => {
    const root = gltf.scene.clone(true);
    const recordsByUuid = new Map<string, MeshRecord>();
    const recordsByKey = new Map<string, MeshRecord[]>();
    const seenKeys = new Set<string>();
    const discovered: DiscoveredSystemMesh[] = [];

    let idx = 0;
    root.updateMatrixWorld(true);
    const realAnatomyBox = new THREE.Box3();

    root.traverse((obj) => {
      // Hide Z-Anatomy Unity leader lines / line gizmos / helper meshes
      if (
        obj instanceof THREE.Line ||
        obj instanceof THREE.LineSegments ||
        obj instanceof THREE.Points
      ) {
        obj.visible = false;
        return;
      }

      if (!(obj instanceof THREE.Mesh)) return;

      // Hide non-anatomical Z-Anatomy Unity gizmos, label anchors, decal patches & superficial fascia sheets
      if (isZAnatomyHelperMesh(obj, systemId)) {
        obj.visible = false;
        return;
      }

      idx += 1;

      const extras =
        obj.userData && 'bx_label' in obj.userData
          ? obj.userData
          : obj.parent?.userData && 'bx_label' in obj.parent.userData
            ? obj.parent.userData
            : {};

      const rawName =
        (typeof extras.bx_label === 'string' && extras.bx_label) ||
        resolveOriginalMeshName(obj) ||
        `${systemId}_mesh_${idx}`;

      const parsed = parseZAnatomyMeshName(rawName, idx);
      const matchedCatalogId = matchMeshToCatalog(parsed.label, systemId);
      const hasOwnName = typeof obj.userData?.name === 'string' && obj.userData.name.trim().length > 0;
      const groupId = hasOwnName ? obj.uuid : (obj.parent?.uuid ?? obj.uuid);
      const key = `glb:${systemId}:${groupId}:${rawName}`;

      const origList = Array.isArray(obj.material) ? obj.material : [obj.material];
      const clonedList = origList.map((m) => {
        const cloned = liteMode ? toLiteMaterial(m) : m.clone();
        applyAnatomicalTint(cloned, systemId, rawName);
        return cloned;
      });
      obj.material = Array.isArray(obj.material) ? clonedList : clonedList[0];

      const hasNegativeScale = obj.matrixWorld.determinant() < 0;
      const meshBox = new THREE.Box3().setFromObject(obj);
      if (!meshBox.isEmpty()) {
        realAnatomyBox.union(meshBox);
      }

      const info: DiscoveredSystemMesh = {
        key,
        systemId,
        rawName,
        label: parsed.label,
        baseName: parsed.baseName,
        side: parsed.side,
        matchedCatalogId,
      };

      const record: MeshRecord = {
        key,
        mesh: obj,
        info,
        clonedMaterials: clonedList,
        hasNegativeScale,
        baseOpacity: 1,
        baseEmissiveHex: '#000000',
        baseEmissiveIntensity: 0,
        hasPriorityHighlight: false,
      };

      recordsByUuid.set(obj.uuid, record);
      const siblings = recordsByKey.get(key);
      if (siblings) {
        siblings.push(record);
      } else {
        recordsByKey.set(key, [record]);
      }
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        discovered.push(info);
      }
    });

    // Align into shared Z-Anatomy full-body coordinate frame (upright, feet at Y=0 -> world Y=-0.872)
    const box = realAnatomyBox.isEmpty()
      ? new THREE.Box3().setFromObject(root)
      : realAnatomyBox;
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Detect standard Z-Anatomy meter coordinates (feet near 0, standing up to ~1.75m)
    const isZAnatomyMeterFrame =
      box.min.y >= -0.25 && box.max.y <= 2.2 && box.max.y >= 0.45;

    let position: [number, number, number] = Z_ANATOMY_WORLD_OFFSET;
    let scale = Z_ANATOMY_WORLD_SCALE;

    if (!isZAnatomyMeterFrame && !box.isEmpty()) {
      const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
      scale = 1.65 / maxDim;
      position = [
        -center.x * scale,
        -box.min.y * scale - 0.872,
        -center.z * scale + 0.012,
      ];
    }

    return {
      root,
      recordsByUuid,
      recordsByKey,
      discovered,
      position,
      scale,
    };
  }, [gltf.scene, systemId, liteMode]);

  // Publish discovered bones/muscles/vessels to store for Top Search & AI Tutor
  useEffect(() => {
    registerSystemMeshes(systemId, prepared.discovered);
    invalidate();
  }, [systemId, prepared.discovered, registerSystemMeshes, invalidate]);

  // Clean up cloned materials on unmount
  useEffect(() => {
    return () => {
      prepared.recordsByUuid.forEach((rec) => {
        rec.clonedMaterials.forEach((m) => m.dispose());
      });
    };
  }, [prepared]);

  // Smoothly fly camera to exact mesh bounding box when selected via Top Search
  useEffect(() => {
    if (systemMeshFocusNonce === 0 || !selectedSystemMesh) return;
    if (selectedSystemMesh.systemId !== systemId) return;

    const recs = prepared.recordsByKey.get(selectedSystemMesh.key);
    if (!recs || recs.length === 0 || !groupRef.current) return;

    groupRef.current.updateMatrixWorld(true);
    const box = new THREE.Box3();
    for (const r of recs) {
      box.expandByObject(r.mesh);
    }
    if (box.isEmpty()) return;

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const radius = Math.max(size.x, size.y, size.z, 0.06);
    const dist = THREE.MathUtils.clamp(radius * 2.6, 0.3, 1.15);
    const sideSign = recs[0].info.side === 'right' ? -1 : 1;

    flyCameraTo(
      [center.x + sideSign * dist * 0.5, center.y + dist * 0.2, center.z + dist * 0.9],
      [center.x, center.y, center.z]
    );
  }, [systemMeshFocusNonce, selectedSystemMesh, systemId, prepared, flyCameraTo]);

  // Synchronize Fade Others, Hide Selected, X-Ray, Isolate, OSPE & Cutaway Slicer
  // (Hover emissive updates are handled in O(1) below to prevent full-system traversals on pointer move)
  useEffect(() => {
    const clipPlanes = slicerMode !== 'off' ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES;
    const isSlicing = slicerMode !== 'off';
    const hiddenSet = new Set(hiddenMeshKeys);

    const isOspeActive = appMode === 'ospe' && ospe.phase === 'active';
    const currentOspeQ = isOspeActive ? ospe.questions[ospe.currentIndex] : null;
    const ospeFeedback = isOspeActive ? ospe.currentFeedback : null;

    const hasAnyFadeTarget =
      fadeOthersMode &&
      Boolean(selectedSystemMesh || selectedId || selectedBrainNodeId !== null);

    const currentHoveredKey = useAnatoLabStore.getState().hoveredSystemMesh?.key ?? null;

    prepared.recordsByUuid.forEach((rec) => {
      const { mesh, info, clonedMaterials } = rec;

      const isHidden =
        !visible ||
        hiddenSet.has(info.key) ||
        (Boolean(info.matchedCatalogId) && hiddenSet.has(`catalog:${info.matchedCatalogId}`));

      const isSelectedExact = !isOspeActive && selectedSystemMesh?.key === info.key;
      const isSelectedCatalog =
        !isOspeActive &&
        !selectedSystemMesh &&
        selectedBrainNodeId === null &&
        Boolean(selectedId) &&
        info.matchedCatalogId === selectedId;
      const isSelected = isSelectedExact || isSelectedCatalog;

      const isOspeCorrect = Boolean(
        ospeFeedback && info.matchedCatalogId === ospeFeedback.targetId
      );
      const isOspeWrong = Boolean(
        ospeFeedback &&
          !ospeFeedback.correct &&
          info.matchedCatalogId === ospeFeedback.chosenId &&
          info.matchedCatalogId !== ospeFeedback.targetId
      );
      const isOspePinned = Boolean(
        isOspeActive &&
          ospe.drillMode === 'pinned-sbaq' &&
          !ospeFeedback &&
          currentOspeQ &&
          info.matchedCatalogId === currentOspeQ.structureId
      );

      const isIsolatedOther = Boolean(
        !isOspeActive &&
          isolatedId &&
          (isolatedId.startsWith('sysmesh:')
            ? isolatedId !== `sysmesh:${info.key}`
            : isolatedId.startsWith('brain:')
              ? true
              : info.matchedCatalogId !== isolatedId && !isSelectedExact)
      );

      let effOpacity = opacity;
      if (isHidden || isIsolatedOther) {
        effOpacity = 0;
      } else if (hasAnyFadeTarget) {
        effOpacity = isSelected ? 1 : 0.15;
      } else {
        if (xrayMode && !isSelected && !isOspeCorrect && !isOspePinned) {
          effOpacity = Math.min(effOpacity, 0.22);
        }
        if (isSelected || isOspeCorrect || isOspeWrong || isOspePinned) {
          effOpacity = Math.max(effOpacity, Math.min(1, opacity + 0.16));
        }
      }

      let baseEmissiveHex = '#000000';
      let baseEmissiveIntensity = 0;
      let hasPriorityHighlight = false;

      if (isOspeCorrect) {
        baseEmissiveHex = '#10B981';
        baseEmissiveIntensity = 0.62;
        hasPriorityHighlight = true;
      } else if (isOspeWrong) {
        baseEmissiveHex = '#EF4444';
        baseEmissiveIntensity = 0.62;
        hasPriorityHighlight = true;
      } else if (isOspePinned) {
        baseEmissiveHex = '#4F86E8';
        baseEmissiveIntensity = 0.48;
        hasPriorityHighlight = true;
      } else if (isSelected) {
        baseEmissiveHex = '#4F86E8';
        baseEmissiveIntensity = 0.48;
        hasPriorityHighlight = true;
      }

      rec.baseOpacity = effOpacity;
      rec.baseEmissiveHex = baseEmissiveHex;
      rec.baseEmissiveIntensity = baseEmissiveIntensity;
      rec.hasPriorityHighlight = hasPriorityHighlight;

      const isHovered = currentHoveredKey === info.key && effOpacity > 0.01;
      const finalOpacity = isHovered ? Math.max(effOpacity, Math.min(1, opacity + 0.16)) : effOpacity;

      mesh.visible = finalOpacity > 0.01;
      const isTransparent = finalOpacity < 0.99;
      // DoubleSide ensures mirrored bilateral Z-Anatomy meshes (negative scale determinant) & cutaway slices never appear inside-out
      const nextSide = isSlicing || rec.hasNegativeScale ? THREE.DoubleSide : THREE.FrontSide;

      for (const mat of clonedMaterials) {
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
            std.emissiveIntensity = 0.32;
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
    fadeOthersMode,
    hiddenMeshKeys,
    xrayMode,
    slicerMode,
    appMode,
    ospe,
    selectedId,
    selectedBrainNodeId,
    selectedSystemMesh,
    isolatedId,
    invalidate,
  ]);

  // O(1) hover emissive update: touches only the previously hovered and newly hovered mesh
  useEffect(() => {
    const applyHover = (meshKey: string | null, hovering: boolean) => {
      if (!meshKey) return;
      const recs = prepared.recordsByKey.get(meshKey);
      if (!recs || recs.length === 0) return;

      for (const rec of recs) {
        if (rec.baseOpacity <= 0.01) continue;

        const targetOpacity = hovering
          ? Math.max(rec.baseOpacity, Math.min(1, opacity + 0.16))
          : rec.baseOpacity;
        const isTransparent = targetOpacity < 0.99;

        for (const mat of rec.clonedMaterials) {
          const transpChanged = mat.transparent !== isTransparent;
          mat.transparent = isTransparent;
          mat.opacity = targetOpacity;
          mat.depthWrite = !isTransparent;
          if ('emissive' in mat && mat.emissive instanceof THREE.Color) {
            const std = mat as THREE.MeshStandardMaterial;
            if (hovering && !rec.hasPriorityHighlight) {
              std.emissive.set('#60A5FA');
              std.emissiveIntensity = 0.32;
            } else {
              std.emissive.set(rec.baseEmissiveHex);
              std.emissiveIntensity = rec.baseEmissiveIntensity;
            }
          }
          if (transpChanged) {
            mat.needsUpdate = true;
          }
        }
      }
    };

    const nextKey = hoveredSystemMesh?.systemId === systemId ? hoveredSystemMesh.key : null;
    if (prevHoveredKeyRef.current !== nextKey) {
      applyHover(prevHoveredKeyRef.current, false);
      applyHover(nextKey, true);
      prevHoveredKeyRef.current = nextKey;
      invalidate();
    }
  }, [hoveredSystemMesh, systemId, prepared, opacity, invalidate]);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!visible || !(e.object instanceof THREE.Mesh) || !e.object.visible) return;
    const state = useAnatoLabStore.getState();
    if (isPointClipped(e.point, state.slicerMode)) return;
    e.stopPropagation();
    const rec = prepared.recordsByUuid.get(e.object.uuid);
    if (!rec) return;
    setHoveredSystemMesh(rec.info);
    if (typeof document !== 'undefined') {
      document.body.style.cursor = state.dropPinMode ? 'crosshair' : 'pointer';
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!(e.object instanceof THREE.Mesh)) return;
    e.stopPropagation();
    const rec = prepared.recordsByUuid.get(e.object.uuid);
    if (rec && useAnatoLabStore.getState().hoveredSystemMesh?.key === rec.info.key) {
      setHoveredSystemMesh(null);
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
    const rec = prepared.recordsByUuid.get(e.object.uuid);
    if (!rec) return;

    // 1. Drop Pin Mode
    if (state.dropPinMode) {
      openPendingPinDrop([e.point.x, e.point.y, e.point.z], rec.info.label);
      return;
    }

    // 2. Active OSPE Find-It-in-3D
    if (state.mode === 'ospe' && state.ospe.phase === 'active') {
      if (state.ospe.drillMode === 'find-3d') {
        if (rec.info.matchedCatalogId) {
          submitOspeFindClick(rec.info.matchedCatalogId);
        } else {
          setOspeUnmappedClickHint(
            `"${rec.info.label}" isn't a tested MBBS catalog landmark — try clicking a major organ, vessel, or region.`
          );
        }
      }
      return;
    }

    // 3. Explore Mode -> Focus camera smoothly on all sibling primitives of clicked bone/muscle/vessel
    const siblings = prepared.recordsByKey.get(rec.key) ?? [rec];
    const meshBox = new THREE.Box3();
    for (const s of siblings) {
      meshBox.expandByObject(s.mesh);
    }
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    meshBox.getCenter(center);
    meshBox.getSize(size);
    const radius = Math.max(size.x, size.y, size.z, 0.06);
    const dist = THREE.MathUtils.clamp(radius * 2.6, 0.3, 1.15);
    const sideSign = rec.info.side === 'right' ? -1 : 1;

    selectSystemMesh(rec.info, {
      focusTarget: [center.x, center.y, center.z],
      focusPosition: [
        center.x + sideSign * dist * 0.5,
        center.y + dist * 0.2,
        center.z + dist * 0.9,
      ],
    });
  };

  return (
    <group
      ref={groupRef}
      name={`fullbody-glb-${systemId}`}
      visible={visible}
      position={prepared.position}
      scale={[prepared.scale, prepared.scale, prepared.scale]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <primitive object={prepared.root} />
    </group>
  );
}

export interface FullBodyGLBLoaderProps {
  systemId: BodySystemId;
  glbPath?: string;
  visible?: boolean;
  opacity: number;
  fallback: ReactNode;
}

/**
 * Unified Full-Body Z-Anatomy `.glb` Loader.
 * Lazily checks via HEAD whether `/models/<system>.glb` exists in `public/models/`.
 * If present, loads it with Draco decoding (`/draco/`) inside `<Suspense>` + Error Boundary;
 * otherwise seamlessly renders the built-in 3D starter assembly with zero crashes.
 */
export function FullBodyGLBLoader({
  systemId,
  glbPath,
  visible = true,
  opacity,
  fallback,
}: FullBodyGLBLoaderProps) {
  const [status, setStatus] = useState<'checking' | 'ready' | 'fallback'>(() => {
    if (!glbPath) return 'fallback';
    const cached = glbProbeCache.get(glbPath);
    if (cached === true) return 'ready';
    if (cached === false) return 'fallback';
    return 'checking';
  });

  useEffect(() => {
    if (!glbPath) {
      setStatus('fallback');
      return;
    }

    const cached = glbProbeCache.get(glbPath);
    if (cached !== undefined) {
      setStatus(cached ? 'ready' : 'fallback');
      return;
    }

    let cancelled = false;
    checkGlbExists(glbPath).then((exists) => {
      if (!cancelled) {
        setStatus(exists ? 'ready' : 'fallback');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [glbPath]);

  if (status !== 'ready' || !glbPath) {
    return visible ? <>{fallback}</> : null;
  }

  return (
    <GLBErrorBoundary resetKey={glbPath} fallback={visible ? fallback : null}>
      <Suspense fallback={visible ? fallback : null}>
        <FullBodyGLBModel systemId={systemId} glbPath={glbPath} visible={visible} opacity={opacity} />
      </Suspense>
    </GLBErrorBoundary>
  );
}
