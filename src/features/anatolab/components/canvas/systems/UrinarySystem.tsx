import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure } from '../InteractiveStructure';
import {
  buildSculptedTubeGeometry,
  createParenchymaBumpTexture,
  getAiOrganTexture,
} from './organTextures';

interface UrinarySystemProps {
  opacity: number;
}

/**
 * Sculpts an authentic bean-shaped retroperitoneal Kidney with smooth convex lateral
 * border, superior/inferior poles, and deeply recessed medial renal hilum.
 */
function createKidneyGeometry(isLeft: boolean): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 30, 22);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 0.023;
    let y = pos.getY(i) * 0.042;
    let z = pos.getZ(i) * 0.0175;

    // Medial direction toward midline: Right kidney hilum faces +X, Left faces -X
    const medialSign = isLeft ? -1 : 1;
    const isMedial = medialSign * x > 0;

    // Gentle kidney bean curvature (convex laterally, concave medially at hilum)
    const hilumBell = Math.exp(-((y / 0.024) ** 2));
    if (isMedial) {
      x *= 0.88 - 0.52 * hilumBell;
    } else {
      x += -medialSign * 0.004 * hilumBell;
    }

    // Slight posterior flattening against psoas / quadratus lumborum
    if (z < 0) z *= 0.85;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts an extraperitoneal Urinary Bladder via LatheGeometry (rounded detrusor dome,
 * tapered anterosuperior apex, and funnel-shaped bladder neck / proximal urethra).
 */
function createBladderGeometry(): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.0005, -0.028), // proximal urethral neck
    new THREE.Vector2(0.0055, -0.024),
    new THREE.Vector2(0.0175, -0.016), // trigone base
    new THREE.Vector2(0.0265, -0.004), // widest body
    new THREE.Vector2(0.0255, 0.009),
    new THREE.Vector2(0.0185, 0.019),  // superior detrusor dome
    new THREE.Vector2(0.0085, 0.024),
    new THREE.Vector2(0.0005, 0.026),  // apex
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.scale(1.12, 0.96, 0.98);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts a golden Suprarenal (Adrenal) Gland cap: pyramidal on the Right, semilunar on the Left.
 */
function createAdrenalGeometry(isLeft: boolean): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 18, 14);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * (isLeft ? 0.0155 : 0.014);
    let y = pos.getY(i) * (isLeft ? 0.011 : 0.0135);
    let z = pos.getZ(i) * 0.0085;

    if (!isLeft && y > 0) {
      // Pyramidal right adrenal peak
      const taper = 1 - (y / 0.0135) * 0.65;
      x *= taper;
      z *= taper;
    } else if (isLeft && y < 0) {
      // Semilunar crescent hugging superomedial left renal pole
      y += 0.004 * Math.exp(-((x / 0.01) ** 2));
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function UrinarySystem({ opacity }: UrinarySystemProps) {
  const renalAlbedo = useMemo(() => getAiOrganTexture('liver', 1.3, 1.3), []);
  const bladderAlbedo = useMemo(() => getAiOrganTexture('serosa', 1.4, 1.4), []);
  const renalBump = useMemo(() => createParenchymaBumpTexture('liver'), []);
  const mucosaBump = useMemo(() => createParenchymaBumpTexture('mucosa'), []);

  const rightKidneyGeo = useMemo(() => createKidneyGeometry(false), []);
  const leftKidneyGeo = useMemo(() => createKidneyGeometry(true), []);
  const rightAdrenalGeo = useMemo(() => createAdrenalGeometry(false), []);
  const leftAdrenalGeo = useMemo(() => createAdrenalGeometry(true), []);
  const bladderGeo = useMemo(() => createBladderGeometry(), []);

  // Right Renal Hilum vessels (V-A-P order anterior -> posterior) meeting Z-Anatomy IVC/Aorta
  const rightRenalVeinGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.046, 0.228, 0.012],
          [-0.030, 0.230, 0.020],
          [-0.015, 0.232, 0.027],
        ],
        () => 0.0046,
        14,
        10,
        true
      ),
    []
  );
  const rightRenalArteryGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.046, 0.233, 0.004],
          [-0.024, 0.238, 0.014],
          [0.004, 0.242, 0.022],
        ],
        () => 0.0036,
        16,
        10,
        true
      ),
    []
  );

  // Left Renal Hilum vessels (longer left renal vein crossing ANTERIOR to aorta — Nutcracker angle!)
  const leftRenalVeinGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.046, 0.244, 0.012],
          [0.024, 0.238, 0.028],
          [0.006, 0.235, 0.036],
          [-0.012, 0.234, 0.031],
        ],
        () => 0.0048,
        18,
        10,
        true
      ),
    []
  );
  const leftRenalArteryGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.046, 0.247, 0.004],
          [0.028, 0.246, 0.015],
          [0.010, 0.245, 0.023],
        ],
        () => 0.0036,
        14,
        10,
        true
      ),
    []
  );

  // Bilateral Ureters tracing all 3 classic renal colic constrictions: UPJ -> Pelvic Brim -> UVJ
  const rightUreterGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.046, 0.228, 0.002], // Renal pelvis -> UPJ (1st constriction)
          [-0.040, 0.190, 0.014], // Descending retroperitoneally on psoas
          [-0.032, 0.132, 0.038], // Crossing common iliac bifurcation / pelvic brim (2nd constriction)
          [-0.034, 0.072, 0.030], // Lateral pelvic wall curve
          [-0.026, 0.026, 0.032], // Curving anteromedially under uterine artery / vas deferens
          [-0.014, 0.008, 0.038], // Posterolateral bladder trigone / UVJ (3rd constriction)
        ],
        (t) => (t < 0.08 ? THREE.MathUtils.lerp(0.0072, 0.0032, t / 0.08) : 0.0031),
        38,
        10,
        true
      ),
    []
  );

  const leftUreterGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.046, 0.246, 0.002], // Renal pelvis -> UPJ (1st constriction)
          [0.040, 0.196, 0.014], // Descending retroperitoneally on psoas
          [0.032, 0.132, 0.038], // Crossing common iliac bifurcation / pelvic brim (2nd constriction)
          [0.034, 0.072, 0.030], // Lateral pelvic wall curve
          [0.026, 0.026, 0.032], // Curving anteromedially
          [0.014, 0.008, 0.038], // Posterolateral bladder trigone / UVJ (3rd constriction)
        ],
        (t) => (t < 0.08 ? THREE.MathUtils.lerp(0.0072, 0.0032, t / 0.08) : 0.0031),
        38,
        10,
        true
      ),
    []
  );

  useEffect(() => {
    return () => {
      renalBump?.dispose();
      mucosaBump?.dispose();
      rightKidneyGeo.dispose();
      leftKidneyGeo.dispose();
      rightAdrenalGeo.dispose();
      leftAdrenalGeo.dispose();
      bladderGeo.dispose();
      rightRenalVeinGeo.dispose();
      rightRenalArteryGeo.dispose();
      leftRenalVeinGeo.dispose();
      leftRenalArteryGeo.dispose();
      rightUreterGeo.dispose();
      leftUreterGeo.dispose();
    };
  }, [
    renalBump,
    mucosaBump,
    rightKidneyGeo,
    leftKidneyGeo,
    rightAdrenalGeo,
    leftAdrenalGeo,
    bladderGeo,
    rightRenalVeinGeo,
    rightRenalArteryGeo,
    leftRenalVeinGeo,
    leftRenalArteryGeo,
    rightUreterGeo,
    leftUreterGeo,
  ]);

  return (
    <group name="system-urinary">
      {/* 1. Right Kidney (slightly lower than left due to liver) + Right Adrenal + Renal Hilum */}
      <InteractiveStructure
        id="right-kidney"
        baseColor="#F2BCA8"
        systemOpacity={opacity}
        roughness={0.28}
        metalness={0.05}
        emissiveTint="#FB923C"
        idleEmissive="#441A10"
        idleEmissiveIntensity={0.22}
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <group position={[-0.058, 0.228, 0.004]} rotation={[0.06, -0.24, -0.14]}>
              <mesh geometry={rightKidneyGeo}>
                <meshStandardMaterial
                  {...materialProps}
                  map={renalAlbedo}
                  bumpMap={renalBump}
                  bumpScale={0.0014}
                />
              </mesh>
              {/* Pyramidal Golden Right Adrenal Gland */}
              <mesh
                geometry={rightAdrenalGeo}
                position={[0.006, 0.043, 0.002]}
                rotation={[0, 0, -0.22]}
              >
                <meshStandardMaterial {...materialProps} color="#E6BE6A" roughness={0.42} />
              </mesh>
              {/* Posterior Renal Pelvis Funnel (V-A-P order) */}
              <mesh position={[0.015, -0.002, -0.005]} rotation={[0, 0, -0.55]}>
                <coneGeometry args={[0.0082, 0.016, 12]} />
                <meshStandardMaterial {...materialProps} color="#E2C4A0" roughness={0.36} />
              </mesh>
            </group>
            {/* Right Renal Hilum Vessels (V-A-P) */}
            <mesh geometry={rightRenalVeinGeo}>
              <meshStandardMaterial {...materialProps} color="#1E52B4" roughness={0.26} />
            </mesh>
            <mesh geometry={rightRenalArteryGeo}>
              <meshStandardMaterial {...materialProps} color="#CC2028" roughness={0.24} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 2. Left Kidney (slightly higher) + Left Adrenal + Longer Left Renal Vein */}
      <InteractiveStructure
        id="left-kidney"
        baseColor="#F5C0AE"
        systemOpacity={opacity}
        roughness={0.28}
        metalness={0.05}
        emissiveTint="#FB923C"
        idleEmissive="#441A10"
        idleEmissiveIntensity={0.22}
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <group position={[0.058, 0.246, 0.004]} rotation={[0.06, 0.24, 0.14]}>
              <mesh geometry={leftKidneyGeo}>
                <meshStandardMaterial
                  {...materialProps}
                  map={renalAlbedo}
                  bumpMap={renalBump}
                  bumpScale={0.0014}
                />
              </mesh>
              {/* Semilunar Golden Left Adrenal Gland */}
              <mesh
                geometry={leftAdrenalGeo}
                position={[-0.006, 0.042, 0.002]}
                rotation={[0, 0, 0.26]}
              >
                <meshStandardMaterial {...materialProps} color="#E6BE6A" roughness={0.42} />
              </mesh>
              {/* Posterior Renal Pelvis Funnel (V-A-P order) */}
              <mesh position={[-0.015, -0.002, -0.005]} rotation={[0, 0, 0.55]}>
                <coneGeometry args={[0.0082, 0.016, 12]} />
                <meshStandardMaterial {...materialProps} color="#E2C4A0" roughness={0.36} />
              </mesh>
            </group>
            {/* Left Renal Hilum Vessels */}
            <mesh geometry={leftRenalVeinGeo}>
              <meshStandardMaterial {...materialProps} color="#1E52B4" roughness={0.26} />
            </mesh>
            <mesh geometry={leftRenalArteryGeo}>
              <meshStandardMaterial {...materialProps} color="#CC2028" roughness={0.24} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 3. Bilateral Ureters (Retroperitoneal -> Pelvic Brim -> Bladder Trigone) */}
      <InteractiveStructure
        id="ureters"
        baseColor="#E0C3A0"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F59E0B"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={rightUreterGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftUreterGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 4. Urinary Bladder (Extraperitoneal pelvic reservoir directly behind pubic symphysis) */}
      <InteractiveStructure
        id="urinary-bladder"
        baseColor="#E6B6A4"
        systemOpacity={opacity}
        roughness={0.3}
        metalness={0.04}
        emissiveTint="#FB923C"
        doubleSided
      >
        {({ materialProps }) => (
          <group position={[0, 0.006, 0.048]} rotation={[0.16, 0, 0]}>
            <mesh geometry={bladderGeo}>
              <meshStandardMaterial
                {...materialProps}
                map={bladderAlbedo}
                bumpMap={mucosaBump}
                bumpScale={0.0016}
              />
            </mesh>
            {/* Median umbilical ligament (urachus remnant) ascending anteriorly from apex */}
            <mesh position={[0, 0.032, 0.006]} rotation={[0.35, 0, 0]}>
              <cylinderGeometry args={[0.0018, 0.0032, 0.018, 8]} />
              <meshStandardMaterial {...materialProps} color="#E2C8B8" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
