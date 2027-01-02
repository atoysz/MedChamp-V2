import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure } from '../InteractiveStructure';
import {
  buildSculptedTubeGeometry,
  createParenchymaBumpTexture,
  getAiOrganTexture,
} from './organTextures';

interface RespiratorySystemProps {
  opacity: number;
}

type LungLobeKind =
  | 'right-superior'
  | 'right-middle'
  | 'right-inferior'
  | 'left-superior'
  | 'left-inferior';

/**
 * Computes the outer anatomical lung silhouette boundary at a normalized local coordinate
 * `(sx, sy, sz)` where `y ∈ [-0.098, +0.104]` corresponds to world `y ∈ [0.354, 0.556]`
 * inside Z-Anatomy's real ribcage (`Rib 1..10`) while clearing the heart at `[+0.023, 0.419, 0.037]`.
 */
function applyLungOuterContour(
  x: number,
  y: number,
  z: number,
  isLeft: boolean
): [number, number, number] {
  // Normalized vertical progress: 0 at base (-0.098), 1 at apex (+0.104)
  const h = THREE.MathUtils.clamp((y + 0.098) / 0.202, 0, 1);

  // Taper smoothly toward cervical apex above Rib 1
  const apexTaperX = 1 - Math.pow(h, 1.85) * 0.58;
  const apexTaperZ = 1 - Math.pow(h, 1.7) * 0.52;
  let ox = x * apexTaperX;
  let oz = z * apexTaperZ;
  let oy = y;

  // Slightly flatter medial mediastinal surface
  const isMedial = isLeft ? ox < 0 : ox > 0;
  if (isMedial) {
    ox *= 0.62;
  }

  // Posterior paravertebral fullness & anterior taper toward sternal border
  if (oz < 0) {
    oz *= 1.06;
  } else {
    oz *= 0.94;
  }

  // Distinct Cardiac Notch + Lingula sculpting on Left Lung anteromedial border
  if (isLeft && ox < 0.012 && oy < 0.028 && oy > -0.088 && oz > -0.014) {
    const yFactor = Math.sin(
      THREE.MathUtils.clamp((oy + 0.088) / 0.116, 0, 1) * Math.PI
    );
    const zFactor = THREE.MathUtils.clamp((oz + 0.014) / 0.068, 0, 1);
    const medialFactor = THREE.MathUtils.clamp((0.012 - ox) / 0.044, 0, 1);
    // Carve smooth concavity hugging Z-Anatomy's left ventricle & apex
    ox += 0.028 * yFactor * zFactor * medialFactor;
  }

  // Concave diaphragmatic base hugging thoracic diaphragm domes
  if (oy < -0.052) {
    const r2 = ox * ox + oz * oz;
    const domeLift = Math.max(0, 0.024 - r2 * 8.2);
    const baseBlend = THREE.MathUtils.clamp((-0.052 - oy) / 0.046, 0, 1);
    oy += domeLift * baseBlend;
  }

  return [ox, oy, oz];
}

/**
 * Sculpts a watertight anatomical pulmonary lobe bounded strictly by the real
 * Oblique Fissure (`y = -0.010 - 0.86 * z`) and Horizontal Fissure (`y = +0.010`, Right only),
 * leaving a crisp 2.5 mm anatomical fissure groove between adjacent lobes.
 */
function createLungLobeGeometry(lobe: LungLobeKind): THREE.BufferGeometry {
  const isLeft = lobe.startsWith('left');
  const geo = new THREE.SphereGeometry(1, 36, 26);
  const pos = geo.attributes.position;

  const HALF_X = isLeft ? 0.044 : 0.047;
  const HALF_Z = 0.058;
  const Y_MIN = -0.098;
  const Y_MAX = 0.104;
  const GAP = 0.0008;

  const yOblique = (z: number) => -0.01 - 0.86 * z;
  const yHoriz = 0.012;

  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i);
    const uy = pos.getY(i);
    const uz = pos.getZ(i);

    // Map unit-sphere coordinates into the exact analytical sub-volume of each lobe
    let z = uz * HALF_Z;
    let yMinLocal = Y_MIN;
    let yMaxLocal = Y_MAX;

    if (lobe === 'right-superior') {
      // Spans full Z posteriorly, bounded inferiorly by max(Horizontal, Oblique) fissure
      const ob = yOblique(z);
      yMinLocal = Math.max(ob, yHoriz) + GAP;
      yMaxLocal = Y_MAX;
    } else if (lobe === 'right-middle') {
      // Anterior-inferior wedge strictly between Horizontal (above) and Oblique (below/posterior)
      // Oblique intersects yHoriz at z = (-0.01 - 0.012)/0.86 ≈ -0.0255
      const zMin = -0.022;
      const zMax = HALF_Z;
      z = THREE.MathUtils.lerp(zMin, zMax, (uz + 1) * 0.5);
      const ob = yOblique(z);
      yMinLocal = Math.max(Y_MIN, ob + GAP);
      yMaxLocal = yHoriz - GAP;
    } else if (lobe === 'right-inferior' || lobe === 'left-inferior') {
      // Broad posterior-inferior lobe below the Oblique Fissure
      const ob = yOblique(z);
      yMinLocal = Y_MIN;
      yMaxLocal = Math.min(Y_MAX - 0.018, ob - GAP);
    } else if (lobe === 'left-superior') {
      // Full superior/anterior left lobe above Oblique Fissure (includes Cardiac Notch & Lingula)
      const ob = yOblique(z);
      yMinLocal = Math.max(Y_MIN, ob + GAP);
      yMaxLocal = Y_MAX;
    }

    // Clamp inverted intervals near narrow fissure knife-edges
    const safeMin = Math.min(yMinLocal, yMaxLocal - 0.002);
    const safeMax = Math.max(yMaxLocal, safeMin + 0.002);

    // Rounded vertical cross-section across the lobe's height band
    const yMid = (safeMin + safeMax) * 0.5;
    const yHalf = (safeMax - safeMin) * 0.5;
    const y = yMid + uy * yHalf;

    // Preserve elliptical lung cross-section in X relative to overall lung envelope at (y, z)
    const yNorm = THREE.MathUtils.clamp((y - (Y_MIN + Y_MAX) * 0.5) / ((Y_MAX - Y_MIN) * 0.5), -0.98, 0.98);
    const zNorm = THREE.MathUtils.clamp(z / HALF_Z, -0.98, 0.98);
    const envelopeX = Math.sqrt(Math.max(0.06, 1 - 0.55 * yNorm * yNorm - 0.55 * zNorm * zNorm));
    // Softly pinch edges right near the fissure planes for crisp realistic anatomical grooves
    const edgeRound = Math.sqrt(Math.max(0.24, 1 - uy * uy * 0.16));
    const x = ux * HALF_X * envelopeX * edgeRound;

    const [ox, oy, oz] = applyLungOuterContour(x, y, z, isLeft);
    pos.setXYZ(i, ox, oy, oz);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts the dome-shaped Thoracic Diaphragm as a continuous 3D double-dome shell
 * spanning the inferior thoracic aperture (`y ≈ 0.295 .. 0.366`) with right dome
 * higher over the liver, left dome slightly lower, and central pericardial depression.
 */
function createDiaphragmDomeGeometry(): THREE.BufferGeometry {
  const radialSegs = 40;
  const ringSegs = 16;
  const thickness = 0.0065;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const evalSurface = (r: number, theta: number, isBottom: boolean): [number, number, number] => {
    const rx = 0.118;
    const rz = 0.076;
    const x = r * rx * Math.cos(theta);
    const z = r * rz * Math.sin(theta) + 0.016;

    // Two smooth Gaussian hemidiaphragm domes (Right higher at x=-0.056, Left at x=+0.058)
    const dRight = ((x + 0.056) / 0.068) ** 2 + ((z - 0.014) / 0.064) ** 2;
    const dLeft = ((x - 0.058) / 0.068) ** 2 + ((z - 0.014) / 0.064) ** 2;
    const rightDome = 0.062 * Math.exp(-dRight * 1.15);
    const leftDome = 0.050 * Math.exp(-dLeft * 1.15);
    const centralBridge = 0.036 * Math.exp(-((x / 0.055) ** 2 + ((z - 0.024) / 0.048) ** 2));

    // Posterior costophrenic sulcus dips lower than anterior sternal attachment
    const postSlope = z < 0.016 ? (z - 0.016) * 0.26 : 0;
    const rimDrop = -0.026 * r * r;

    let y = 0.312 + Math.max(rightDome, leftDome, centralBridge) + postSlope + rimDrop;
    if (isBottom) y -= thickness;
    return [x, y, z];
  };

  // Top surface vertices (0 .. topCount-1), then Bottom surface vertices
  const stride = radialSegs + 1;
  const layerVerts = (ringSegs + 1) * stride;

  for (let layer = 0; layer < 2; layer++) {
    const isBottom = layer === 1;
    for (let i = 0; i <= ringSegs; i++) {
      const r = i / ringSegs;
      for (let j = 0; j <= radialSegs; j++) {
        const u = j / radialSegs;
        const theta = u * Math.PI * 2;
        const [x, y, z] = evalSurface(r, theta, isBottom);
        positions.push(x, y, z);
        uvs.push(u * 2, r);
      }
    }
  }

  for (let i = 0; i < ringSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      // Top face
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);

      // Bottom face (reversed winding)
      const ba = layerVerts + a;
      const bb = layerVerts + b;
      const bc = layerVerts + c;
      const bd = layerVerts + d;
      indices.push(ba, bb, bd);
      indices.push(bb, bc, bd);
    }
  }

  // Stitch outer perimeter rim cleanly
  const outerTop = ringSegs * stride;
  const outerBot = layerVerts + outerTop;
  for (let j = 0; j < radialSegs; j++) {
    const t0 = outerTop + j;
    const t1 = outerTop + j + 1;
    const b0 = outerBot + j;
    const b1 = outerBot + j + 1;
    indices.push(t0, b0, t1);
    indices.push(t1, b0, b1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function RespiratorySystem({ opacity }: RespiratorySystemProps) {
  const lungAlbedo = useMemo(() => getAiOrganTexture('lung', 1.6, 1.6), []);
  const lungBump = useMemo(() => createParenchymaBumpTexture('lung'), []);
  const muscleBump = useMemo(() => createParenchymaBumpTexture('muscle'), []);

  // 5 distinct clickable pulmonary lobes aligned inside Z-Anatomy Ribcage
  const rSupGeo = useMemo(() => createLungLobeGeometry('right-superior'), []);
  const rMidGeo = useMemo(() => createLungLobeGeometry('right-middle'), []);
  const rInfGeo = useMemo(() => createLungLobeGeometry('right-inferior'), []);
  const lSupGeo = useMemo(() => createLungLobeGeometry('left-superior'), []);
  const lInfGeo = useMemo(() => createLungLobeGeometry('left-inferior'), []);
  const diaphragmGeo = useMemo(() => createDiaphragmDomeGeometry(), []);

  // Trachea curving gently back from C6 cricoid (y=0.588, z=0.024) to Carina at T4/T5 (y=0.480, z=0.012)
  const tracheaTubeGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0, 0.592, 0.024],
          [0, 0.556, 0.021],
          [0, 0.518, 0.017],
          [0, 0.480, 0.012],
        ],
        () => 0.0094,
        24,
        16,
        false
      ),
    []
  );

  // Right Main Bronchus (shorter, wider, steeper ~25° — foreign body aspiration pathway)
  const rightBronchusGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.002, 0.481, 0.012],
          [-0.020, 0.464, 0.009],
          [-0.042, 0.448, 0.006],
          [-0.056, 0.436, 0.004],
        ],
        (t) => THREE.MathUtils.lerp(0.0076, 0.0062, t),
        18,
        12,
        false
      ),
    []
  );

  // Right lobar bronchial spurs (eparterial superior lobar + bronchus intermedius)
  const rightUpperSpurGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.036, 0.453, 0.007],
          [-0.054, 0.468, 0.006],
          [-0.068, 0.478, 0.005],
        ],
        (t) => THREE.MathUtils.lerp(0.005, 0.0034, t),
        12,
        10,
        true
      ),
    []
  );

  const rightLowerSpurGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.048, 0.442, 0.005],
          [-0.064, 0.418, 0.002],
          [-0.072, 0.396, -0.004],
        ],
        (t) => THREE.MathUtils.lerp(0.0052, 0.0034, t),
        12,
        10,
        true
      ),
    []
  );

  // Left Main Bronchus (longer, narrower, more horizontal ~45° passing beneath aortic arch)
  const leftBronchusGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.002, 0.481, 0.012],
          [0.028, 0.469, 0.009],
          [0.054, 0.454, 0.005],
          [0.068, 0.442, 0.002],
        ],
        (t) => THREE.MathUtils.lerp(0.0064, 0.0052, t),
        20,
        12,
        false
      ),
    []
  );

  const leftUpperSpurGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.056, 0.452, 0.005],
          [0.072, 0.468, 0.006],
        ],
        (t) => THREE.MathUtils.lerp(0.0046, 0.0032, t),
        10,
        10,
        true
      ),
    []
  );

  const leftLowerSpurGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.062, 0.446, 0.004],
          [0.074, 0.416, -0.004],
        ],
        (t) => THREE.MathUtils.lerp(0.0046, 0.0032, t),
        10,
        10,
        true
      ),
    []
  );

  // Diaphragmatic muscular crura anchoring posteriorly onto L1–L3
  const rightCrusGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.014, 0.326, 0.002],
          [-0.012, 0.285, -0.001],
          [-0.008, 0.232, 0.004],
        ],
        (t) => THREE.MathUtils.lerp(0.0075, 0.004, t),
        16,
        10,
        true
      ),
    []
  );

  const leftCrusGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.014, 0.322, 0.002],
          [0.012, 0.285, -0.001],
          [0.008, 0.246, 0.004],
        ],
        (t) => THREE.MathUtils.lerp(0.0068, 0.0038, t),
        16,
        10,
        true
      ),
    []
  );

  // Bilateral pulmonary hilar vascular stubs (pulmonary artery + pulmonary veins at medial hilum)
  const rightHilumArteryGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.014, 0.452, 0.024],
          [-0.036, 0.450, 0.020],
          [-0.056, 0.448, 0.015],
        ],
        () => 0.0064,
        12,
        10,
        true
      ),
    []
  );
  const leftHilumArteryGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.018, 0.458, 0.024],
          [0.040, 0.460, 0.018],
          [0.060, 0.458, 0.012],
        ],
        () => 0.0062,
        12,
        10,
        true
      ),
    []
  );
  const rightHilumVeinGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.016, 0.432, 0.022],
          [-0.038, 0.430, 0.018],
          [-0.056, 0.428, 0.012],
        ],
        () => 0.0052,
        12,
        10,
        true
      ),
    []
  );
  const leftHilumVeinGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.022, 0.434, 0.022],
          [0.044, 0.432, 0.018],
          [0.062, 0.430, 0.012],
        ],
        () => 0.0052,
        12,
        10,
        true
      ),
    []
  );

  // 15 C-shaped hyaline cartilage tracheal rings (open posteriorly for trachealis muscle)
  const trachealRings = useMemo(() => {
    const rings: { y: number; z: number }[] = [];
    for (let i = 0; i < 15; i++) {
      const t = i / 14;
      rings.push({
        y: THREE.MathUtils.lerp(0.583, 0.487, t),
        z: THREE.MathUtils.lerp(0.0235, 0.0128, t),
      });
    }
    return rings;
  }, []);

  useEffect(() => {
    return () => {
      lungBump?.dispose();
      muscleBump?.dispose();
      rSupGeo.dispose();
      rMidGeo.dispose();
      rInfGeo.dispose();
      lSupGeo.dispose();
      lInfGeo.dispose();
      diaphragmGeo.dispose();
      tracheaTubeGeo.dispose();
      rightBronchusGeo.dispose();
      rightUpperSpurGeo.dispose();
      rightLowerSpurGeo.dispose();
      leftBronchusGeo.dispose();
      leftUpperSpurGeo.dispose();
      leftLowerSpurGeo.dispose();
      rightCrusGeo.dispose();
      leftCrusGeo.dispose();
      rightHilumArteryGeo.dispose();
      leftHilumArteryGeo.dispose();
      rightHilumVeinGeo.dispose();
      leftHilumVeinGeo.dispose();
    };
  }, [
    lungBump,
    muscleBump,
    rSupGeo,
    rMidGeo,
    rInfGeo,
    lSupGeo,
    lInfGeo,
    diaphragmGeo,
    tracheaTubeGeo,
    rightBronchusGeo,
    rightUpperSpurGeo,
    rightLowerSpurGeo,
    leftBronchusGeo,
    leftUpperSpurGeo,
    leftLowerSpurGeo,
    rightCrusGeo,
    leftCrusGeo,
    rightHilumArteryGeo,
    leftHilumArteryGeo,
    rightHilumVeinGeo,
    leftHilumVeinGeo,
  ]);

  return (
    <group name="system-respiratory">
      {/* 1. Larynx, Trachea (with C-rings), Carina & Primary Bronchi */}
      <InteractiveStructure
        id="trachea-bronchi"
        baseColor="#D8C4B6"
        systemOpacity={opacity}
        roughness={0.44}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            {/* Larynx: Thyroid Cartilage shield (laryngeal prominence anteriorly) */}
            <mesh position={[0, 0.612, 0.027]} scale={[1.18, 0.92, 1.05]}>
              <cylinderGeometry args={[0.0135, 0.012, 0.024, 18]} />
              <meshStandardMaterial {...materialProps} color="#E6D8CC" />
            </mesh>
            {/* Laryngeal prominence (Adam's apple anterior ridge) */}
            <mesh position={[0, 0.616, 0.038]} rotation={[0.18, 0, 0]} scale={[0.55, 1.05, 0.72]}>
              <coneGeometry args={[0.008, 0.016, 8]} />
              <meshStandardMaterial {...materialProps} color="#EDE2D8" />
            </mesh>
            {/* Cricoid Cartilage signet ring (C6 landmark) */}
            <mesh position={[0, 0.594, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.0112, 0.0032, 10, 20]} />
              <meshStandardMaterial {...materialProps} color="#EFE5DC" />
            </mesh>

            {/* Fibromuscular Tracheal Tube */}
            <mesh geometry={tracheaTubeGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* C-Shaped Hyaline Cartilage Rings (open posteriorly facing oesophagus) */}
            {trachealRings.map((ring, idx) => (
              <mesh
                key={idx}
                position={[0, ring.y, ring.z]}
                rotation={[Math.PI / 2, 0, -Math.PI * 0.28]}
              >
                <torusGeometry args={[0.0102, 0.0019, 8, 20, Math.PI * 1.56]} />
                <meshStandardMaterial {...materialProps} color="#D2E0E9" roughness={0.28} />
              </mesh>
            ))}

            {/* Tracheal Carina bifurcation saddle (T4/T5 sternal angle) */}
            <mesh position={[0, 0.480, 0.012]} scale={[1.3, 0.85, 0.95]}>
              <sphereGeometry args={[0.0092, 16, 12]} />
              <meshStandardMaterial {...materialProps} color="#E8DBD0" />
            </mesh>

            {/* Right Main Bronchus (shorter, wider, steeper) + Lobar Branches */}
            <mesh geometry={rightBronchusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={rightUpperSpurGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={rightLowerSpurGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* Left Main Bronchus (longer, narrower, more horizontal) + Lobar Branches */}
            <mesh geometry={leftBronchusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftUpperSpurGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftLowerSpurGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* Bilateral Pulmonary Hilar Vessels (RALS: Right Artery Anterior, Left Artery Superior) */}
            <mesh geometry={rightHilumArteryGeo}>
              <meshStandardMaterial {...materialProps} color="#4C5096" roughness={0.26} />
            </mesh>
            <mesh geometry={leftHilumArteryGeo}>
              <meshStandardMaterial {...materialProps} color="#4C5096" roughness={0.26} />
            </mesh>
            <mesh geometry={rightHilumVeinGeo}>
              <meshStandardMaterial {...materialProps} color="#D12834" roughness={0.24} />
            </mesh>
            <mesh geometry={leftHilumVeinGeo}>
              <meshStandardMaterial {...materialProps} color="#D12834" roughness={0.24} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 2. Right Lung — Superior Lobe (AI polygonal secondary lobule parenchyma + moist visceral pleura) */}
      <InteractiveStructure
        id="right-lung-superior"
        baseColor="#F6E0E4"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={rSupGeo}
            position={[-0.072, 0.452, 0.012]}
          >
            <meshStandardMaterial
              {...materialProps}
              map={lungAlbedo}
              bumpMap={lungBump}
              bumpScale={0.002}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 3. Right Lung — Middle Lobe (between Horizontal & Oblique Fissures) */}
      <InteractiveStructure
        id="right-lung-middle"
        baseColor="#EDD2D8"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={rMidGeo}
            position={[-0.072, 0.452, 0.012]}
          >
            <meshStandardMaterial
              {...materialProps}
              map={lungAlbedo}
              bumpMap={lungBump}
              bumpScale={0.002}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 4. Right Lung — Inferior Lobe */}
      <InteractiveStructure
        id="right-lung-inferior"
        baseColor="#E4C6CE"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={rInfGeo}
            position={[-0.072, 0.452, 0.012]}
          >
            <meshStandardMaterial
              {...materialProps}
              map={lungAlbedo}
              bumpMap={lungBump}
              bumpScale={0.0022}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 5. Left Lung — Superior Lobe (with sculpted Cardiac Notch & Lingula) */}
      <InteractiveStructure
        id="left-lung-superior"
        baseColor="#F3DCE1"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={lSupGeo}
            position={[0.074, 0.452, 0.012]}
          >
            <meshStandardMaterial
              {...materialProps}
              map={lungAlbedo}
              bumpMap={lungBump}
              bumpScale={0.002}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 6. Left Lung — Inferior Lobe */}
      <InteractiveStructure
        id="left-lung-inferior"
        baseColor="#E3C4CC"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={lInfGeo}
            position={[0.074, 0.452, 0.012]}
          >
            <meshStandardMaterial
              {...materialProps}
              map={lungAlbedo}
              bumpMap={lungBump}
              bumpScale={0.0022}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 7. Thoracic Diaphragm (Double dome + pearly central tendon + crura) */}
      <InteractiveStructure
        id="diaphragm"
        baseColor="#BD686D"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={diaphragmGeo}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={muscleBump}
                bumpScale={0.0018}
              />
            </mesh>
            {/* Pearly trefoil central tendon directly beneath pericardium */}
            <mesh position={[0.004, 0.354, 0.032]} scale={[1.3, 0.16, 0.92]}>
              <sphereGeometry args={[0.036, 20, 14]} />
              <meshStandardMaterial {...materialProps} color="#E6D5CF" roughness={0.42} />
            </mesh>
            {/* Posterior Right & Left Muscular Crura */}
            <mesh geometry={rightCrusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftCrusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
