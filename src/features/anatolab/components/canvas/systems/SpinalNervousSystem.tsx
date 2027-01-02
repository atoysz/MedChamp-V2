import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure } from '../InteractiveStructure';
import { buildSculptedTubeGeometry } from './organTextures';

interface SpinalNervousSystemProps {
  opacity: number;
}

/**
 * Exact vertebral canal centerline measured from Z-Anatomy's `skeletal.glb` (C1 -> L1/L2)
 * so the golden spinal cord tracks cleanly inside the cervical, thoracic, and upper lumbar
 * vertebral foramina and terminates precisely at the L1/L2 conus medullaris (`y = 0.214`).
 */
const VERTEBRAL_CANAL_POINTS: [number, number, number][] = [
  [0, 0.672, -0.011], // Foramen magnum / Atlas (C1) — seamless junction with brain.glb medulla
  [0, 0.634, -0.016], // C3
  [0, 0.608, -0.019], // C5 (Cervical enlargement peak)
  [0, 0.580, -0.028], // C7
  [0, 0.556, -0.024], // T1–T2
  [0, 0.506, -0.042], // T4
  [0, 0.454, -0.050], // T6 (Thoracic kyphosis apex)
  [0, 0.394, -0.046], // T8
  [0, 0.334, -0.032], // T10
  [0, 0.269, -0.016], // T12 (Lumbosacral enlargement)
  [0, 0.232, -0.017], // L1
  [0, 0.212, -0.016], // L1/L2 Conus Medullaris termination tip
];

export function SpinalNervousSystem({ opacity }: SpinalNervousSystemProps) {
  // 1. Golden Spinal Cord with Cervical (C4–T1) & Lumbosacral (T10–L1) Enlargements + Conus Medullaris
  const spinalCordGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        VERTEBRAL_CANAL_POINTS,
        (t, theta) => {
          // Base radius ~6.2 mm, widening at cervical (t ≈ 0.16) & lumbar (t ≈ 0.84) enlargements,
          // then tapering smoothly to the pointed Conus Medullaris at L1/L2 (t > 0.90)
          const cervicalBulge = 0.0024 * Math.exp(-(((t - 0.16) / 0.085) ** 2));
          const lumbarBulge = 0.002 * Math.exp(-(((t - 0.84) / 0.075) ** 2));
          const conusTaper = t > 0.89 ? Math.max(0.18, 1 - ((t - 0.89) / 0.11) * 0.82) : 1;
          const base = (0.0064 + cervicalBulge + lumbarBulge) * conusTaper;
          // Slightly wider mediolaterally than anteroposteriorly
          return base * (1 + 0.14 * Math.cos(theta * 2));
        },
        72,
        14,
        true
      ),
    []
  );

  // Cauda Equina (9 cascading lumbosacral nerve root filaments + central filum terminale)
  const caudaGeos = useMemo(() => {
    const offsets = [-0.011, -0.008, -0.005, -0.0025, 0, 0.0025, 0.005, 0.008, 0.011];
    return offsets.map((ox, idx) => {
      const isFilum = ox === 0;
      const depthShift = (idx % 2 === 0 ? 0.002 : -0.002);
      const endY = isFilum ? 0.006 : 0.028 + Math.abs(ox) * 3.8;
      return buildSculptedTubeGeometry(
        [
          [ox * 0.35, 0.222, -0.016],
          [ox * 0.72, 0.172, -0.014 + depthShift],
          [ox * 0.96, 0.128, -0.017 + depthShift],
          [ox * 1.08, 0.086, -0.026 + depthShift],
          [ox * 0.85, endY, -0.038],
        ],
        (t) => THREE.MathUtils.lerp(isFilum ? 0.0018 : 0.0022, 0.0012, t),
        24,
        8,
        true
      );
    });
  }, []);

  // Paired segmental spinal nerve root positions along vertebral canal (C3 -> L4)
  const rootLevels = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      VERTEBRAL_CANAL_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
    );
    const levels: { pos: [number, number, number]; spread: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const t = 0.07 + (i / 17) * 0.88;
      const pt = curve.getPointAt(t);
      levels.push({
        pos: [pt.x, pt.y, pt.z],
        spread: t < 0.22 ? 0.024 : 0.02,
      });
    }
    return levels;
  }, []);

  // 2. Brachial Plexus (C5–T1 roots -> trunks under clavicle -> cords in axilla -> Median, Ulnar, Radial & Axillary trunks)
  const brachialGeos = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    for (const side of [-1, 1] as const) {
      // C5–C6 Upper Trunk -> Axillary / Musculocutaneous / Lateral Cord -> Median Nerve along Humerus & Forearm
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.010, 0.606, -0.019], // C5 root
            [side * 0.044, 0.568, -0.008], // Upper trunk between scalenes
            [side * 0.092, 0.530, 0.002],  // Posterior to clavicle
            [side * 0.148, 0.496, -0.006], // Lateral cord in axilla
            [side * 0.178, 0.440, -0.006], // Medial to humerus (Median nerve)
            [side * 0.194, 0.320, -0.002], // Distal arm -> cubital fossa
            [side * 0.214, 0.206, 0.008],  // Anterior forearm
            [side * 0.236, 0.068, 0.022],  // Wrist / Carpal tunnel
          ],
          (t) => THREE.MathUtils.lerp(0.0036, 0.0024, t),
          36,
          10,
          true
        )
      );

      // C7 Middle Trunk -> Posterior Cord -> Radial Nerve spiraling posteriorly around Humerus shaft
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.010, 0.584, -0.025], // C7 root
            [side * 0.052, 0.556, -0.014], // Middle trunk
            [side * 0.104, 0.522, -0.006], // Posterior division under clavicle
            [side * 0.158, 0.486, -0.018], // Posterior cord
            [side * 0.196, 0.422, -0.032], // Spiral (radial) groove posterior to humerus
            [side * 0.218, 0.312, -0.022], // Lateral epicondyle / radial tunnel
            [side * 0.238, 0.184, 0.002],  // Posterior interosseous / superficial radial
            [side * 0.252, 0.088, 0.016],
          ],
          (t) => THREE.MathUtils.lerp(0.0034, 0.0021, t),
          34,
          10,
          true
        )
      );

      // C8–T1 Lower Trunk -> Medial Cord -> Ulnar Nerve (medial epicondyle "funny bone" -> Guyon canal)
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.010, 0.562, -0.024], // C8–T1 root
            [side * 0.056, 0.542, -0.012], // Lower trunk over 1st rib
            [side * 0.112, 0.514, -0.004], // Medial cord
            [side * 0.162, 0.476, -0.010],
            [side * 0.180, 0.352, -0.018], // Medial arm
            [side * 0.188, 0.232, -0.024], // Behind medial epicondyle of humerus
            [side * 0.208, 0.130, -0.006], // Medial forearm
            [side * 0.224, 0.058, 0.014],  // Wrist / Guyon canal
          ],
          (t) => THREE.MathUtils.lerp(0.0032, 0.002, t),
          32,
          10,
          true
        )
      );

      // Axillary Nerve wrapping surgical neck of Humerus
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.156, 0.490, -0.014],
            [side * 0.190, 0.492, -0.028],
            [side * 0.214, 0.486, -0.014],
          ],
          () => 0.0024,
          14,
          8,
          true
        )
      );
    }
    return geos;
  }, []);

  // 3. Sciatic Nerve & Lumbosacral Plexus (L4–S3 -> Greater Sciatic Notch -> Posterior Femur -> Tibial & Common Fibular)
  const sciaticGeos = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    for (const side of [-1, 1] as const) {
      // L4–L5 Lumbosacral trunk joining S1–S3 -> Main Sciatic Nerve -> Tibial Nerve behind Tibia
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.012, 0.138, -0.016], // L4–L5 root
            [side * 0.032, 0.072, -0.022], // Anterior to sacral ala
            [side * 0.058, 0.012, -0.036], // Exiting greater sciatic foramen below piriformis
            [side * 0.076, -0.068, -0.042], // Deep gluteal region
            [side * 0.078, -0.215, -0.036], // Posterior to Z-Anatomy Femur shaft
            [side * 0.076, -0.378, -0.034], // Apex of popliteal fossa (bifurcation)
            [side * 0.076, -0.520, -0.038], // Tibial nerve posterior compartment
            [side * 0.074, -0.680, -0.036],
            [side * 0.066, -0.788, -0.024], // Tarsal tunnel behind medial malleolus
          ],
          (t) =>
            t < 0.56
              ? THREE.MathUtils.lerp(0.0046, 0.0052, Math.sin(t * Math.PI))
              : THREE.MathUtils.lerp(0.0042, 0.0024, (t - 0.56) / 0.44),
          46,
          12,
          true
        )
      );

      // S1–S2 Sacral roots merging cleanly into Sciatic origin
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.012, 0.068, -0.034],
            [side * 0.038, 0.040, -0.034],
            [side * 0.058, 0.012, -0.036],
          ],
          () => 0.0032,
          12,
          8,
          true
        )
      );

      // Common Fibular (Peroneal) Nerve wrapping laterally around Fibular Neck -> Anterolateral leg
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.076, -0.376, -0.034], // Popliteal bifurcation
            [side * 0.098, -0.445, -0.026],
            [side * 0.106, -0.478, -0.014], // Superficial around fibular neck (foot drop zone!)
            [side * 0.102, -0.585, -0.002], // Lateral / anterior compartment
            [side * 0.088, -0.745, 0.008],  // Dorsum of ankle / foot
          ],
          (t) => THREE.MathUtils.lerp(0.0034, 0.002, t),
          24,
          10,
          true
        )
      );

      // Femoral Nerve (L2–L4) descending anteriorly into femoral triangle
      geos.push(
        buildSculptedTubeGeometry(
          [
            [side * 0.014, 0.186, -0.014],
            [side * 0.048, 0.108, 0.008],
            [side * 0.068, 0.018, 0.032], // Lateral in femoral triangle (NAVEL)
            [side * 0.076, -0.145, 0.028], // Anterior thigh / quadriceps branches
          ],
          (t) => THREE.MathUtils.lerp(0.003, 0.002, t),
          22,
          8,
          true
        )
      );
    }
    return geos;
  }, []);

  useEffect(() => {
    return () => {
      spinalCordGeo.dispose();
      caudaGeos.forEach((g) => g.dispose());
      brachialGeos.forEach((g) => g.dispose());
      sciaticGeos.forEach((g) => g.dispose());
    };
  }, [spinalCordGeo, caudaGeos, brachialGeos, sciaticGeos]);

  return (
    <group name="system-spinal-nervous">
      {/* 1. Golden Glowing Spinal Cord, Conus Medullaris (L1/L2), Cauda Equina & Segmental Roots */}
      <InteractiveStructure
        id="spinal-cord"
        baseColor="#F7C95C"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#F59E0B"
        idleEmissive="#D97706"
        idleEmissiveIntensity={0.22}
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={spinalCordGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {caudaGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
            {/* Paired Segmental Spinal Nerve Roots & Dorsal Root Ganglia (DRG) */}
            {rootLevels.map((lvl, idx) => (
              <group key={idx} position={lvl.pos}>
                {([-1, 1] as const).map((side) => (
                  <group key={side}>
                    <mesh
                      position={[side * (lvl.spread * 0.6), -0.004, 0.003]}
                      rotation={[0, 0, -side * 0.42]}
                    >
                      <cylinderGeometry args={[0.0017, 0.0015, lvl.spread, 7]} />
                      <meshStandardMaterial {...materialProps} />
                    </mesh>
                    {/* Dorsal Root Ganglion ovoid bead */}
                    <mesh
                      position={[side * lvl.spread, -0.007, 0.005]}
                      scale={[1.25, 0.78, 0.78]}
                    >
                      <sphereGeometry args={[0.0028, 8, 8]} />
                      <meshStandardMaterial {...materialProps} color="#FDE08B" />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* 2. Brachial Plexus & Upper Limb Nerve Trunks (C5–T1) */}
      <InteractiveStructure
        id="brachial-plexus"
        baseColor="#FBBF24"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F59E0B"
        idleEmissive="#B45309"
        idleEmissiveIntensity={0.18}
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            {brachialGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* 3. Sciatic Nerve & Lumbosacral Plexus (L4–S3) */}
      <InteractiveStructure
        id="sciatic-nerve"
        baseColor="#F8C038"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F59E0B"
        idleEmissive="#B45309"
        idleEmissiveIntensity={0.18}
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            {sciaticGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
