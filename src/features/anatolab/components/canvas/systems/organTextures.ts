import * as THREE from 'three';
import { scheduleSceneInvalidate } from '../sceneInvalidate';

/**
 * Deterministic pseudo-random helper for repeatable organic textures.
 */
function seededNoise(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// ==================== AI-Generated Medical PBR Albedo Textures ====================

const AI_TEXTURE_PATHS = {
  lung: '/textures/lung-parenchyma.jpg',
  liver: '/textures/liver-capsule.jpg',
  serosa: '/textures/viscera-serosa.jpg',
} as const;

export type AiOrganTextureKind = keyof typeof AI_TEXTURE_PATHS;

const aiTextureCache = new Map<string, THREE.Texture>();
let sharedTextureLoader: THREE.TextureLoader | null = null;

/**
 * Loads an AI-generated 512x512 medical-atlas PBR albedo texture from `public/textures/`
 * using `MirroredRepeatWrapping` for seamless UV tiling and sRGB color accuracy.
 * Cached as a singleton per `(kind, repeatX, repeatY)` so each JPEG downloads only once.
 */
export function getAiOrganTexture(
  kind: AiOrganTextureKind,
  repeatX = 1.5,
  repeatY = 1.5
): THREE.Texture | null {
  if (typeof window === 'undefined') return null;
  const cacheKey = `${kind}:${repeatX}:${repeatY}`;
  const existing = aiTextureCache.get(cacheKey);
  if (existing) return existing;

  if (!sharedTextureLoader) {
    sharedTextureLoader = new THREE.TextureLoader();
  }

  const tex = sharedTextureLoader.load(AI_TEXTURE_PATHS[kind], () => {
    scheduleSceneInvalidate();
  });
  tex.wrapS = THREE.MirroredRepeatWrapping;
  tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  aiTextureCache.set(cacheKey, tex);
  return tex;
}

// ==================== Singleton Procedural Tissue PBR Maps (Z-Anatomy GLBs) ====================

let boneBumpSingleton: THREE.CanvasTexture | null = null;
let vascularBumpSingleton: THREE.CanvasTexture | null = null;
let muscleMapsSingleton: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } | null = null;

/**
 * Fine cortical bone micro-grain & subtle longitudinal osteon bump map for `skeletal.glb`.
 */
export function getCorticalBoneBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  if (boneBumpSingleton) return boneBumpSingleton;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Subtle longitudinal cortical bone striations
  for (let i = 0; i < 160; i++) {
    const x = seededNoise(i * 3.7) * size;
    const w = 1 + seededNoise(i * 5.3) * 2.5;
    const v = Math.floor(110 + seededNoise(i * 9.1) * 42);
    ctx.fillStyle = `rgba(${v},${v},${v},0.22)`;
    ctx.fillRect(x, 0, w, size);
  }
  // Fine porous micro-grain
  for (let i = 0; i < 320; i++) {
    const x = seededNoise(i * 11.3) * size;
    const y = seededNoise(i * 17.9 + 5) * size;
    const r = 1 + seededNoise(i * 23.1) * 2.2;
    const dark = seededNoise(i * 7.7) > 0.5;
    ctx.fillStyle = dark ? 'rgba(65,65,65,0.22)' : 'rgba(195,195,195,0.18)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.MirroredRepeatWrapping;
  tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.repeat.set(3, 3);
  boneBumpSingleton = tex;
  return tex;
}

/**
 * Subtle organic wet-serosal micro-grain bump map for `cardiovascular.glb` myocardium & vessels.
 */
export function getVascularSerosaBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  if (vascularBumpSingleton) return vascularBumpSingleton;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 95; i++) {
    const x = seededNoise(i * 4.1) * size;
    const y = seededNoise(i * 8.3) * size;
    const r = 8 + seededNoise(i * 12.7) * 18;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, 'rgba(170,170,170,0.16)');
    grad.addColorStop(1, 'rgba(95,95,95,0.14)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.MirroredRepeatWrapping;
  tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.repeat.set(2.5, 2.5);
  vascularBumpSingleton = tex;
  return tex;
}

/**
 * High-detail 512x512 striated skeletal muscle fascicle color + bump texture pair for `muscular.glb`.
 */
export function getStriatedMuscleTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} | null {
  if (typeof document === 'undefined') return null;
  if (muscleMapsSingleton) return muscleMapsSingleton;

  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (!cCtx || !bCtx) return null;

  // Base rich anatomical crimson muscle belly
  cCtx.fillStyle = '#B84644';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7A7A7A';
  bCtx.fillRect(0, 0, size, size);

  // Broad muscle fascicle bands
  for (let i = 0; i < 140; i++) {
    const x = (i / 140) * size + (seededNoise(i * 2.3) - 0.5) * 4;
    const width = 2.5 + seededNoise(i * 6.7) * 4.5;
    const shade = seededNoise(i * 9.3);
    const r = Math.floor(152 + shade * 46);
    const g = Math.floor(46 + shade * 28);
    const b = Math.floor(46 + shade * 26);

    cCtx.strokeStyle = `rgba(${r},${g},${b},0.65)`;
    cCtx.lineWidth = width;
    cCtx.beginPath();
    cCtx.moveTo(x, 0);
    cCtx.bezierCurveTo(
      x + (seededNoise(i * 13.1) - 0.5) * 14,
      size * 0.33,
      x + (seededNoise(i * 19.7) - 0.5) * 14,
      size * 0.66,
      x,
      size
    );
    cCtx.stroke();

    const bv = Math.floor(110 + shade * 105);
    bCtx.strokeStyle = `rgba(${bv},${bv},${bv},0.72)`;
    bCtx.lineWidth = width * 0.85;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(
      x + (seededNoise(i * 13.1) - 0.5) * 14,
      size * 0.33,
      x + (seededNoise(i * 19.7) - 0.5) * 14,
      size * 0.66,
      x,
      size
    );
    bCtx.stroke();
  }

  // Fine pale silvery-pink perimysium connective striations
  for (let i = 0; i < 85; i++) {
    const x = seededNoise(i * 15.7 + 3) * size;
    cCtx.strokeStyle = 'rgba(232,188,182,0.34)';
    cCtx.lineWidth = 0.8 + seededNoise(i * 4.9) * 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, 0);
    cCtx.bezierCurveTo(
      x + (seededNoise(i * 21.3) - 0.5) * 18,
      size * 0.35,
      x + (seededNoise(i * 27.1) - 0.5) * 18,
      size * 0.7,
      x,
      size
    );
    cCtx.stroke();

    bCtx.strokeStyle = 'rgba(42,42,42,0.5)';
    bCtx.lineWidth = 1.0;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(
      x + (seededNoise(i * 21.3) - 0.5) * 18,
      size * 0.35,
      x + (seededNoise(i * 27.1) - 0.5) * 18,
      size * 0.7,
      x,
      size
    );
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.MirroredRepeatWrapping;
  map.wrapT = THREE.MirroredRepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.MirroredRepeatWrapping;
  bumpMap.wrapT = THREE.MirroredRepeatWrapping;
  bumpMap.repeat.set(3, 3);

  muscleMapsSingleton = { map, bumpMap };
  return muscleMapsSingleton;
}

/**
 * Subtle organic parenchymal bump/roughness map (lung lobules, hepatic capsule,
 * renal cortex, splenic surface) so procedural organs have tactile medical-atlas realism.
 */
export function createParenchymaBumpTexture(
  variant: 'lung' | 'liver' | 'pancreas' | 'mucosa' | 'muscle' = 'lung'
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#848484';
  ctx.fillRect(0, 0, size, size);

  if (variant === 'lung') {
    // Polygonal secondary pulmonary lobule marbling
    for (let i = 0; i < 85; i++) {
      const cx = seededNoise(i * 3.1) * size;
      const cy = seededNoise(i * 7.3 + 11) * size;
      const r = 10 + seededNoise(i * 13.7) * 18;
      const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
      grad.addColorStop(0, 'rgba(225,225,225,0.28)');
      grad.addColorStop(0.78, 'rgba(155,155,155,0.14)');
      grad.addColorStop(1, 'rgba(55,55,55,0.34)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'pancreas') {
    // Cobblestone lobular acinar texture
    for (let i = 0; i < 190; i++) {
      const cx = seededNoise(i * 5.7) * size;
      const cy = seededNoise(i * 9.3 + 4) * size;
      const rx = 5 + seededNoise(i * 11.1) * 7;
      const ry = 4 + seededNoise(i * 17.3) * 6;
      const grad = ctx.createRadialGradient(cx - 1, cy - 1, 1, cx, cy, Math.max(rx, ry));
      grad.addColorStop(0, 'rgba(248,248,248,0.58)');
      grad.addColorStop(0.75, 'rgba(150,150,150,0.25)');
      grad.addColorStop(1, 'rgba(30,30,30,0.65)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, seededNoise(i * 2.3) * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'muscle') {
    // Radial diaphragmatic / fibromuscular striation
    for (let y = 0; y < size; y += 3) {
      const v = Math.floor(115 + 48 * Math.sin((y / size) * Math.PI * 34));
      ctx.fillStyle = `rgba(${v},${v},${v},0.48)`;
      ctx.fillRect(0, y, size, 2);
    }
  } else if (variant === 'mucosa') {
    // Soft organic longitudinal vascular/serosal undulation
    for (let i = 0; i < 48; i++) {
      const x = seededNoise(i * 4.3) * size;
      const y = seededNoise(i * 8.9) * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + (seededNoise(i * 15) - 0.5) * 65,
        y + 28,
        x + (seededNoise(i * 21) - 0.5) * 55,
        y + 56
      );
      ctx.lineWidth = 6 + seededNoise(i * 19) * 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(210,210,210,0.22)';
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(55,55,55,0.26)';
      ctx.stroke();
    }
  } else {
    // Smooth glistening hepatic/renal/splenic capsule micro-grain
    for (let i = 0; i < 110; i++) {
      const cx = seededNoise(i * 2.7) * size;
      const cy = seededNoise(i * 6.1) * size;
      const r = 8 + seededNoise(i * 9.7) * 18;
      const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
      grad.addColorStop(0, 'rgba(185,185,185,0.16)');
      grad.addColorStop(1, 'rgba(95,95,95,0.12)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(variant === 'pancreas' ? 2.5 : 1.8, variant === 'pancreas' ? 2.5 : 1.8);
  return tex;
}

/**
 * Builds a smooth, closed organic tube geometry with customizable radius along
 * both curve progress `t ∈ [0, 1]` and cross-sectional angle `theta ∈ [0, 2π]`.
 * Ideal for J-shaped stomach, haustrated colon, pancreas, tapering spinal cord
 * with cervical/lumbar enlargements, and bulbous ducts.
 */
export function buildSculptedTubeGeometry(
  points: [number, number, number][],
  radiusFn: (t: number, theta: number) => number,
  tubularSegments = 56,
  radialSegments = 16,
  capEnds = true
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    'catmullrom',
    0.5
  );

  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, P);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Smooth cap taper at extreme ends if capEnds is true
    let capFactor = 1;
    if (capEnds) {
      if (i === 0 || i === tubularSegments) capFactor = 0.001;
      else if (i === 1 || i === tubularSegments - 1) capFactor = 0.72;
    }

    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);
      const r = Math.max(0.0002, radiusFn(t, theta) * capFactor);

      v.x = P.x + r * (cos * N.x + sin * B.x);
      v.y = P.y + r * (cos * N.y + sin * B.y);
      v.z = P.z + r * (cos * N.z + sin * B.z);

      positions.push(v.x, v.y, v.z);
      uvs.push(u, t * 4);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Disposes all singleton procedural and AI-loaded organ textures so GPU memory
 * is immediately freed when unmounting /anatolab, and fresh textures re-bind
 * cleanly if the user navigates back later.
 */
export function disposeOrganTextureSingletons(): void {
  aiTextureCache.forEach((tex) => tex.dispose());
  aiTextureCache.clear();
  sharedTextureLoader = null;

  if (boneBumpSingleton) {
    boneBumpSingleton.dispose();
    boneBumpSingleton = null;
  }
  if (vascularBumpSingleton) {
    vascularBumpSingleton.dispose();
    vascularBumpSingleton = null;
  }
  if (muscleMapsSingleton) {
    muscleMapsSingleton.map.dispose();
    muscleMapsSingleton.bumpMap.dispose();
    muscleMapsSingleton = null;
  }
}
