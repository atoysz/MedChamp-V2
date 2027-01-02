import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface NervousSystemProps {
  opacity: number;
  /**
   * When true, the high-detail Z-Anatomy `/models/brain.glb` renders the entire
   * intracranial brain (cortex, tracts, deep nuclei, ventricles, brainstem, cerebellum,
   * arteries, sinuses, cranial nerves); this component renders only the extracranial
   * Spinal Cord & Peripheral Nerve Plexuses so there is zero overlap.
   */
  hasGlbBrain?: boolean;
}

/**
 * Generates an organic gyri/sulci bump texture on an offscreen canvas
 * so every cerebral lobe shows authentic cortical folding relief.
 */
function createCorticalBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#909090';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 42; i++) {
    const startX = (i * 47) % size;
    const startY = (i * 71) % size;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    for (let s = 1; s <= 5; s++) {
      const cx = startX + Math.sin(i * 1.7 + s * 1.3) * 34;
      const cy = startY + s * 18 + Math.cos(i * 0.9 + s) * 14;
      ctx.quadraticCurveTo(cx, cy, cx + Math.cos(i + s) * 22, cy + 12);
    }
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(235, 235, 235, 0.35)';
    ctx.stroke();

    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(35, 35, 35, 0.55)';
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.0, 2.0);
  return tex;
}

function createFoliaBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  for (let y = 0; y < size; y++) {
    const v = Math.floor(128 + 90 * Math.sin((y / size) * Math.PI * 26));
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Sculpts an organic cortical lobe mesh with subtle gyral displacement and flattened medial face.
 */
function createLobeGeometry(
  rx: number,
  ry: number,
  rz: number,
  side: 1 | -1
): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 28, 22);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * rx;
    let y = pos.getY(i) * ry;
    let z = pos.getZ(i) * rz;

    // Flatten medial wall along the longitudinal fissure
    if (side * x < 0) {
      x *= 0.28;
    }

    const fold =
      Math.sin(x * 110 + z * 75) * Math.cos(y * 95 - z * 70) * 0.0018 +
      Math.sin(z * 125 + y * 80) * 0.0012;
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    x += (x / len) * fold;
    y += (y / len) * fold;
    z += (z / len) * fold;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function NervousSystem({ opacity, hasGlbBrain = false }: NervousSystemProps) {
  const regionOpacity = (_regionId?: string) => (hasGlbBrain ? 0 : opacity);

  const corticalBump = useMemo(() => createCorticalBumpTexture(), []);
  const foliaBump = useMemo(() => createFoliaBumpTexture(), []);

  // Sculpted paired cerebral lobes (bilateral left +1 / right -1)
  const frontalGeos = useMemo(
    () => ({
      left: createLobeGeometry(0.044, 0.048, 0.056, 1),
      right: createLobeGeometry(0.044, 0.048, 0.056, -1),
    }),
    []
  );

  const parietalGeos = useMemo(
    () => ({
      left: createLobeGeometry(0.046, 0.044, 0.048, 1),
      right: createLobeGeometry(0.046, 0.044, 0.048, -1),
    }),
    []
  );

  const temporalGeos = useMemo(
    () => ({
      left: createLobeGeometry(0.029, 0.029, 0.054, 1),
      right: createLobeGeometry(0.029, 0.029, 0.054, -1),
    }),
    []
  );

  const occipitalGeos = useMemo(
    () => ({
      left: createLobeGeometry(0.036, 0.036, 0.038, 1),
      right: createLobeGeometry(0.036, 0.036, 0.038, -1),
    }),
    []
  );

  // Corpus Callosum (rostrum -> genu -> body -> splenium)
  const callosumGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0, 0.752, 0.036],
          [0, 0.774, 0.024],
          [0, 0.781, -0.002],
          [0, 0.772, -0.03],
          [0, 0.756, -0.042],
        ],
        0.0085,
        24,
        10
      ),
    []
  );

  // Paired C-shaped Hippocampus + Fornix limbic arcs
  const hippocampusGeos = useMemo(
    () =>
      ([-1, 1] as const).map((side) =>
        buildTubeGeometry(
          [
            [side * 0.028, 0.718, 0.016],
            [side * 0.031, 0.722, -0.012],
            [side * 0.025, 0.742, -0.032],
            [side * 0.012, 0.762, -0.015],
            [side * 0.007, 0.758, 0.012],
            [side * 0.006, 0.736, 0.014],
          ],
          0.0055,
          28,
          10
        )
      ),
    []
  );

  // Paired C-shaped Lateral Ventricles (frontal horn -> body -> atrium -> temporal horn) + occipital horn
  const ventricleGeos = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    for (const side of [-1, 1] as const) {
      // Main C-loop: frontal horn -> body -> temporal horn
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.014, 0.768, 0.042],
            [side * 0.013, 0.774, 0.014],
            [side * 0.018, 0.768, -0.018],
            [side * 0.028, 0.748, -0.032],
            [side * 0.032, 0.728, -0.01],
            [side * 0.026, 0.722, 0.014],
          ],
          0.0062,
          30,
          10
        )
      );
      // Occipital horn spur
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.022, 0.758, -0.026],
            [side * 0.02, 0.75, -0.056],
          ],
          0.0044,
          12,
          8
        )
      );
    }
    return geos;
  }, []);

  // Spinal cord along natural S-curve of vertebral canal (brainstem junction -> L1/L2 conus)
  const spinalCordGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0, 0.672, -0.014],
          [0, 0.625, -0.024],
          [0, 0.56, -0.036],
          [0, 0.48, -0.052],
          [0, 0.37, -0.064],
          [0, 0.25, -0.058],
          [0, 0.14, -0.048],
          [0, 0.095, -0.048],
        ],
        0.0085,
        44,
        12
      ),
    []
  );

  // Cauda equina nerve root filaments
  const caudaGeos = useMemo(() => {
    const offsets = [-0.011, -0.0055, 0, 0.0055, 0.011];
    return offsets.map((ox) =>
      buildTubeGeometry(
        [
          [ox * 0.4, 0.105, -0.048],
          [ox * 0.85, 0.04, -0.052],
          [ox * 1.15, -0.025, -0.055],
          [ox * 0.9, -0.07, -0.05],
        ],
        0.0023,
        18,
        6
      )
    );
  }, []);

  // Peripheral nerve plexuses: Brachial Plexus & Sciatic Nerves
  const plexusGeos = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    for (const side of [-1, 1] as const) {
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.014, 0.545, -0.034],
            [side * 0.085, 0.515, -0.016],
            [side * 0.165, 0.485, -0.006],
            [side * 0.215, 0.44, -0.004],
            [side * 0.23, 0.31, -0.004],
            [side * 0.248, 0.17, 0.006],
            [side * 0.262, 0.02, 0.018],
          ],
          0.0038,
          32,
          8
        )
      );
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.014, 0.51, -0.042],
            [side * 0.09, 0.495, -0.02],
            [side * 0.17, 0.475, -0.008],
            [side * 0.22, 0.37, -0.016],
            [side * 0.242, 0.22, -0.006],
          ],
          0.0028,
          24,
          6
        )
      );
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.016, -0.01, -0.054],
            [side * 0.068, -0.075, -0.045],
            [side * 0.098, -0.22, -0.024],
            [side * 0.095, -0.44, -0.014],
            [side * 0.092, -0.66, -0.016],
            [side * 0.092, -0.79, -0.01],
          ],
          0.0044,
          32,
          8
        )
      );
      geos.push(
        buildTubeGeometry(
          [
            [side * 0.095, -0.43, -0.014],
            [side * 0.118, -0.5, -0.004],
            [side * 0.108, -0.68, 0.01],
          ],
          0.0028,
          18,
          6
        )
      );
    }
    return geos;
  }, []);

  const rootPositions = useMemo(() => {
    const rows: { y: number; z: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const y = 0.56 - t * 0.45;
      const z = -0.042 - Math.sin(t * Math.PI) * 0.018;
      rows.push({ y, z });
    }
    return rows;
  }, []);

  useEffect(() => {
    return () => {
      corticalBump?.dispose();
      foliaBump?.dispose();
      frontalGeos.left.dispose();
      frontalGeos.right.dispose();
      parietalGeos.left.dispose();
      parietalGeos.right.dispose();
      temporalGeos.left.dispose();
      temporalGeos.right.dispose();
      occipitalGeos.left.dispose();
      occipitalGeos.right.dispose();
      callosumGeo.dispose();
      hippocampusGeos.forEach((g) => g.dispose());
      ventricleGeos.forEach((g) => g.dispose());
      spinalCordGeo.dispose();
      caudaGeos.forEach((g) => g.dispose());
      plexusGeos.forEach((g) => g.dispose());
    };
  }, [
    corticalBump,
    foliaBump,
    frontalGeos,
    parietalGeos,
    temporalGeos,
    occipitalGeos,
    callosumGeo,
    hippocampusGeos,
    ventricleGeos,
    spinalCordGeo,
    caudaGeos,
    plexusGeos,
  ]);

  return (
    <group name="system-nervous">
      {/* 1. Frontal Lobe (Anterior bilateral cortical lobes) */}
      <InteractiveStructure
        id="frontal-lobe"
        baseColor="#EABBA4"
        systemOpacity={regionOpacity('frontal-lobe')}
        roughness={0.5}
        emissiveTint="#F59E0B"
        isCorticalShell
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={frontalGeos.left} position={[0.025, 0.785, 0.038]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.0055}
              />
            </mesh>
            <mesh geometry={frontalGeos.right} position={[-0.025, 0.785, 0.038]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.0055}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 2. Parietal Lobe (Superior-posterior bilateral lobes) */}
      <InteractiveStructure
        id="parietal-lobe"
        baseColor="#E3AF97"
        systemOpacity={regionOpacity('parietal-lobe')}
        roughness={0.5}
        emissiveTint="#F59E0B"
        isCorticalShell
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={parietalGeos.left} position={[0.026, 0.806, -0.022]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.0055}
              />
            </mesh>
            <mesh geometry={parietalGeos.right} position={[-0.026, 0.806, -0.022]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.0055}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 3. Temporal Lobe (Inferolateral bilateral lobes below Sylvian fissure) */}
      <InteractiveStructure
        id="temporal-lobe"
        baseColor="#DBA189"
        systemOpacity={regionOpacity('temporal-lobe')}
        roughness={0.52}
        emissiveTint="#F59E0B"
        isCorticalShell
      >
        {({ materialProps }) => (
          <group>
            <mesh
              geometry={temporalGeos.left}
              position={[0.052, 0.738, 0.004]}
              rotation={[0.16, 0, -0.1]}
            >
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.005}
              />
            </mesh>
            <mesh
              geometry={temporalGeos.right}
              position={[-0.052, 0.738, 0.004]}
              rotation={[0.16, 0, 0.1]}
            >
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.005}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 4. Occipital Lobe (Posterior visual pole) */}
      <InteractiveStructure
        id="occipital-lobe"
        baseColor="#D59A84"
        systemOpacity={regionOpacity('occipital-lobe')}
        roughness={0.52}
        emissiveTint="#F59E0B"
        isCorticalShell
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={occipitalGeos.left} position={[0.022, 0.752, -0.068]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.005}
              />
            </mesh>
            <mesh geometry={occipitalGeos.right} position={[-0.022, 0.752, -0.068]}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={corticalBump}
                bumpScale={0.005}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 5. Corpus Callosum, Hippocampus & Lateral Ventricles (only when procedural brain active) */}
      {!hasGlbBrain && (
        <>
          <InteractiveStructure
            id="corpus-callosum"
            baseColor="#FAF0E1"
            systemOpacity={opacity}
            roughness={0.36}
            emissiveTint="#F59E0B"
          >
            {({ materialProps }) => (
              <mesh geometry={callosumGeo} scale={[2.3, 1, 1]}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            )}
          </InteractiveStructure>

          <InteractiveStructure
            id="hippocampus"
            baseColor="#E07A5F"
            systemOpacity={opacity}
            roughness={0.38}
            emissiveTint="#FB7185"
          >
            {({ materialProps }) => (
              <group>
                {hippocampusGeos.map((geo, idx) => (
                  <mesh key={idx} geometry={geo}>
                    <meshStandardMaterial {...materialProps} />
                  </mesh>
                ))}
                <mesh position={[-0.028, 0.718, 0.02]}>
                  <sphereGeometry args={[0.0075, 14, 12]} />
                  <meshStandardMaterial {...materialProps} color="#C85A4B" />
                </mesh>
                <mesh position={[0.028, 0.718, 0.02]}>
                  <sphereGeometry args={[0.0075, 14, 12]} />
                  <meshStandardMaterial {...materialProps} color="#C85A4B" />
                </mesh>
              </group>
            )}
          </InteractiveStructure>

          <InteractiveStructure
            id="lateral-ventricles"
            baseColor="#38BDF8"
            systemOpacity={opacity}
            roughness={0.22}
            emissiveTint="#0EA5E9"
          >
            {({ materialProps }) => (
              <group>
                {ventricleGeos.map((geo, idx) => (
                  <mesh key={idx} geometry={geo}>
                    <meshStandardMaterial {...materialProps} />
                  </mesh>
                ))}
                <mesh position={[0, 0.742, -0.004]} scale={[0.45, 1.15, 1.35]}>
                  <sphereGeometry args={[0.011, 14, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            )}
          </InteractiveStructure>
        </>
      )}

      {/* 8. Cerebellum (Foliated paired hemispheres + vermis) */}
      <InteractiveStructure
        id="cerebellum"
        baseColor="#CF907B"
        systemOpacity={regionOpacity('cerebellum')}
        roughness={0.56}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group position={[0, 0.682, -0.048]}>
            <mesh position={[-0.028, 0, 0]} scale={[1.15, 0.82, 0.95]}>
              <sphereGeometry args={[0.029, 24, 20]} />
              <meshStandardMaterial
                {...materialProps}
                bumpMap={foliaBump}
                bumpScale={0.0045}
              />
            </mesh>
            <mesh position={[0.028, 0, 0]} scale={[1.15, 0.82, 0.95]}>
              <sphereGeometry args={[0.029, 24, 20]} />
              <meshStandardMaterial
                {...materialProps}
                bumpMap={foliaBump}
                bumpScale={0.0045}
              />
            </mesh>
            <mesh position={[0, 0.002, -0.004]} scale={[0.68, 0.88, 1.0]}>
              <sphereGeometry args={[0.024, 18, 14]} />
              <meshStandardMaterial
                {...materialProps}
                bumpMap={foliaBump}
                bumpScale={0.004}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 9. Midbrain (Mesencephalon: Cerebral peduncles + tectal colliculi) */}
      <InteractiveStructure
        id="midbrain"
        baseColor="#F4E2C8"
        systemOpacity={regionOpacity('midbrain')}
        roughness={0.4}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group position={[0, 0.71, -0.012]}>
            <mesh rotation={[0.18, 0, 0]}>
              <cylinderGeometry args={[0.0145, 0.0135, 0.028, 18]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Tectal colliculi (posterior) */}
            <mesh position={[-0.005, 0.004, -0.013]}>
              <sphereGeometry args={[0.005, 12, 10]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh position={[0.005, 0.004, -0.013]}>
              <sphereGeometry args={[0.005, 12, 10]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 10. Pons (Distinct ventral pontine bulge) */}
      <InteractiveStructure
        id="pons"
        baseColor="#EFE0C6"
        systemOpacity={regionOpacity('pons')}
        roughness={0.4}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <mesh position={[0, 0.682, -0.01]} scale={[1.28, 0.92, 1.1]}>
            <sphereGeometry args={[0.0195, 22, 18]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 11. Medulla Oblongata (Pyramids & Olives tapering to foramen magnum) */}
      <InteractiveStructure
        id="medulla"
        baseColor="#EAD6B8"
        systemOpacity={regionOpacity('medulla')}
        roughness={0.4}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <mesh position={[0, 0.642, -0.021]} rotation={[0.16, 0, 0]}>
            <cylinderGeometry args={[0.0135, 0.0095, 0.052, 18]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 12. Spinal Cord, Enlargements, Cauda Equina & Nerve Roots */}
      <InteractiveStructure
        id="spinal-cord"
        baseColor="#F5CA69"
        systemOpacity={opacity}
        roughness={0.38}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={spinalCordGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh position={[0, 0.515, -0.045]} scale={[1.28, 1, 0.9]}>
              <capsuleGeometry args={[0.0105, 0.065, 8, 14]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh position={[0, 0.145, -0.049]} scale={[1.22, 1, 0.9]}>
              <capsuleGeometry args={[0.01, 0.05, 8, 14]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {caudaGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
            {rootPositions.map((r, idx) => (
              <group key={idx} position={[0, r.y, r.z]}>
                <mesh position={[-0.018, -0.004, 0.004]} rotation={[0, 0, 0.38]}>
                  <cylinderGeometry args={[0.0022, 0.002, 0.028, 8]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                <mesh position={[0.018, -0.004, 0.004]} rotation={[0, 0, -0.38]}>
                  <cylinderGeometry args={[0.0022, 0.002, 0.028, 8]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* 13. Peripheral Nerve Plexuses (Brachial & Sciatic) */}
      <InteractiveStructure
        id="brachial-plexus"
        baseColor="#FBBF24"
        systemOpacity={opacity}
        roughness={0.38}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group>
            {plexusGeos.map((geo, idx) => (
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
