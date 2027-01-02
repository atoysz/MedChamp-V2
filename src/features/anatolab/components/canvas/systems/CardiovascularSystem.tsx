import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface CardiovascularSystemProps {
  opacity: number;
}

export function CardiovascularSystem({ opacity }: CardiovascularSystemProps) {
  const heartRef = useRef<THREE.Group>(null);

  // Subtle physiological heartbeat (~72 BPM) via direct ref mutation — zero React setState
  useFrame((state) => {
    if (!heartRef.current) return;
    const t = state.clock.elapsedTime * 1.2 * Math.PI * 2;
    const systole = Math.pow(Math.max(0, Math.sin(t)), 8) * 0.028;
    const dicrotic = Math.pow(Math.max(0, Math.sin(t - 0.9)), 12) * 0.012;
    const s = 1 + systole + dicrotic;
    heartRef.current.scale.set(s, s, s);
  });

  // Aorta: Ascending -> Arch -> Descending Thoracic -> Abdominal -> Common Iliac bifurcation
  const aortaMainGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0.016, 0.355, 0.036],
          [0.005, 0.415, 0.032],
          [0.004, 0.448, 0.014],
          [0.018, 0.444, -0.016],
          [0.018, 0.385, -0.035],
          [0.012, 0.25, -0.036],
          [0.008, 0.11, -0.034],
          [0.006, 0.015, -0.03],
        ],
        0.0135,
        48,
        12
      ),
    []
  );

  // Superior branches of Aortic Arch (Brachiocephalic, Left Common Carotid, Left Subclavian)
  const archBranchGeos = useMemo(
    () => [
      // Brachiocephalic -> Right Carotid/Subclavian
      buildTubeGeometry(
        [
          [-0.004, 0.445, 0.018],
          [-0.022, 0.505, 0.012],
          [-0.026, 0.62, 0.005],
        ],
        0.0062,
        18,
        8
      ),
      buildTubeGeometry(
        [
          [-0.022, 0.505, 0.012],
          [-0.095, 0.51, 0.004],
          [-0.195, 0.475, -0.002],
        ],
        0.0052,
        18,
        8
      ),
      // Left Common Carotid
      buildTubeGeometry(
        [
          [0.01, 0.448, 0.008],
          [0.022, 0.52, 0.006],
          [0.026, 0.62, 0.005],
        ],
        0.0058,
        18,
        8
      ),
      // Left Subclavian
      buildTubeGeometry(
        [
          [0.02, 0.442, -0.005],
          [0.09, 0.505, -0.004],
          [0.195, 0.475, -0.002],
        ],
        0.0054,
        18,
        8
      ),
      // Right & Left Common Iliac -> Femoral arteries
      buildTubeGeometry(
        [
          [0.006, 0.015, -0.03],
          [-0.048, -0.055, -0.012],
          [-0.088, -0.15, 0.014],
          [-0.092, -0.34, 0.012],
        ],
        0.0075,
        24,
        8
      ),
      buildTubeGeometry(
        [
          [0.006, 0.015, -0.03],
          [0.054, -0.055, -0.012],
          [0.088, -0.15, 0.014],
          [0.092, -0.34, 0.012],
        ],
        0.0075,
        24,
        8
      ),
    ],
    []
  );

  // Vena Cava (SVC + IVC + Brachiocephalic & Iliac veins)
  const venaCavaGeos = useMemo(
    () => [
      // SVC -> Right Atrium
      buildTubeGeometry(
        [
          [-0.032, 0.48, 0.018],
          [-0.026, 0.425, 0.022],
          [-0.018, 0.365, 0.025],
        ],
        0.0115,
        16,
        10
      ),
      // Left Brachiocephalic vein crossing to SVC
      buildTubeGeometry(
        [
          [0.042, 0.51, 0.016],
          [0.0, 0.495, 0.022],
          [-0.032, 0.48, 0.018],
        ],
        0.0065,
        14,
        8
      ),
      // IVC ascending right of aorta
      buildTubeGeometry(
        [
          [-0.018, 0.32, 0.008],
          [-0.024, 0.22, -0.018],
          [-0.022, 0.09, -0.028],
          [-0.018, 0.005, -0.028],
        ],
        0.0125,
        24,
        10
      ),
      // Bilateral Iliac veins
      buildTubeGeometry(
        [
          [-0.018, 0.005, -0.028],
          [-0.062, -0.065, -0.01],
          [-0.082, -0.22, 0.008],
        ],
        0.0072,
        16,
        8
      ),
      buildTubeGeometry(
        [
          [-0.018, 0.005, -0.028],
          [0.046, -0.065, -0.01],
          [0.082, -0.22, 0.008],
        ],
        0.0072,
        16,
        8
      ),
    ],
    []
  );

  // Anterior interventricular coronary artery accent
  const ladGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0.015, 0.36, 0.064],
          [0.026, 0.335, 0.072],
          [0.042, 0.305, 0.074],
          [0.052, 0.285, 0.068],
        ],
        0.0022,
        14,
        6
      ),
    []
  );

  useEffect(() => {
    return () => {
      aortaMainGeo.dispose();
      archBranchGeos.forEach((g) => g.dispose());
      venaCavaGeos.forEach((g) => g.dispose());
      ladGeo.dispose();
    };
  }, [aortaMainGeo, archBranchGeos, venaCavaGeos, ladGeo]);

  return (
    <group name="system-cardiovascular">
      {/* Heart (Four-chambered muscular pump tilted to left apex) */}
      <InteractiveStructure
        id="heart"
        baseColor="#B91C1C"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#EF4444"
      >
        {({ materialProps }) => (
          <group ref={heartRef} position={[0.024, 0.33, 0.036]}>
            {/* Main ventricular cone tilted inferolaterally to anatomical left (+X) */}
            <mesh rotation={[0.22, 0.15, -0.52]} scale={[0.92, 1.18, 0.85]}>
              <sphereGeometry args={[0.044, 24, 20]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Left ventricular apex */}
            <mesh position={[0.024, -0.032, 0.02]} rotation={[0.3, 0, -0.58]}>
              <coneGeometry args={[0.028, 0.048, 18]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Right Atrium */}
            <mesh position={[-0.03, 0.018, -0.002]} scale={[0.9, 1.05, 0.9]}>
              <sphereGeometry args={[0.026, 18, 14]} />
              <meshStandardMaterial {...materialProps} color="#991B1B" />
            </mesh>
            {/* Left Atrium (posterior superior) */}
            <mesh position={[0.012, 0.024, -0.022]} scale={[1.1, 0.9, 0.85]}>
              <sphereGeometry args={[0.024, 18, 14]} />
              <meshStandardMaterial {...materialProps} color="#991B1B" />
            </mesh>
            {/* Pulmonary trunk */}
            <mesh position={[0.005, 0.044, 0.016]} rotation={[-0.35, 0, 0.32]}>
              <cylinderGeometry args={[0.012, 0.013, 0.055, 14]} />
              <meshStandardMaterial {...materialProps} color="#3B6CB7" />
            </mesh>
            {/* LAD Coronary artery */}
            <mesh geometry={ladGeo} position={[-0.024, -0.33, -0.036]}>
              <meshStandardMaterial {...materialProps} color="#EF4444" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Aorta & Arterial Tree */}
      <InteractiveStructure
        id="aorta"
        baseColor="#DC2626"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#F87171"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={aortaMainGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {archBranchGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Superior & Inferior Vena Cava */}
      <InteractiveStructure
        id="vena-cava"
        baseColor="#2563EB"
        systemOpacity={opacity}
        roughness={0.38}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {venaCavaGeos.map((geo, idx) => (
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
