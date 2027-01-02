import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface SkeletalSystemProps {
  opacity: number;
}

export function SkeletalSystem({ opacity }: SkeletalSystemProps) {
  // 10 pairs of curved ribs wrapping from thoracic spine to anterior costal margin
  const ribGeos = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const yBack = 0.505 - t * 0.255;
      const yFront = yBack - 0.025 - (i > 6 ? (i - 6) * 0.01 : 0);
      const width = 0.095 + Math.sin(t * Math.PI * 0.85 + 0.2) * 0.058;
      const depthFront = i < 7 ? 0.092 : 0.08 - (i - 6) * 0.022;
      const xEnd = i < 7 ? 0.022 : 0.048 + (i - 6) * 0.018;

      for (const side of [-1, 1] as const) {
        geos.push(
          buildTubeGeometry(
            [
              [side * 0.018, yBack, -0.062],
              [side * (width * 0.86), yBack - 0.008, -0.048],
              [side * width, yBack - 0.02, 0.008],
              [side * (width * 0.72), yFront, depthFront * 0.88],
              [side * xEnd, yFront + 0.004, depthFront],
            ],
            0.0052,
            20,
            8
          )
        );
      }
    }
    return geos;
  }, []);

  // Clavicles
  const clavicleGeos = useMemo(
    () =>
      ([-1, 1] as const).map((side) =>
        buildTubeGeometry(
          [
            [side * 0.018, 0.525, 0.078],
            [side * 0.09, 0.532, 0.068],
            [side * 0.165, 0.52, 0.028],
            [side * 0.205, 0.515, 0.002],
          ],
          0.0075,
          16,
          8
        )
      ),
    []
  );

  // Vertebrae along natural cervical-thoracic-lumbar S-curve
  const vertebrae = useMemo(() => {
    const list: { y: number; z: number; r: number; h: number }[] = [];
    for (let i = 0; i < 22; i++) {
      const t = i / 21;
      const y = 0.595 - t * 0.585;
      const z =
        t < 0.22
          ? -0.032 - t * 0.05 // Cervical lordosis
          : t < 0.72
            ? -0.044 - Math.sin(((t - 0.22) / 0.5) * Math.PI) * 0.022 // Thoracic kyphosis
            : -0.046 + Math.sin(((t - 0.72) / 0.28) * Math.PI) * 0.01; // Lumbar lordosis
      const r = 0.014 + t * 0.012;
      const h = 0.017 + t * 0.007;
      list.push({ y, z, r, h });
    }
    return list;
  }, []);

  useEffect(() => {
    return () => {
      ribGeos.forEach((g) => g.dispose());
      clavicleGeos.forEach((g) => g.dispose());
    };
  }, [ribGeos, clavicleGeos]);

  const sides: (-1 | 1)[] = [-1, 1];

  return (
    <group name="system-skeletal">
      {/* Cranium & Mandible */}
      <InteractiveStructure
        id="cranium"
        baseColor="#EAE3D5"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {/* Neurocranium vault */}
            <mesh position={[0, 0.765, -0.004]} scale={[0.88, 0.98, 1.06]}>
              <sphereGeometry args={[0.092, 28, 22]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Facial / Maxillary skeleton */}
            <mesh position={[0, 0.695, 0.056]} scale={[0.82, 0.9, 0.65]}>
              <boxGeometry args={[0.105, 0.075, 0.068]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Orbital rim sockets (subtle recessed darkening) */}
            {sides.map((s) => (
              <mesh key={s} position={[s * 0.028, 0.722, 0.078]} scale={[1.15, 0.85, 0.5]}>
                <sphereGeometry args={[0.017, 14, 12]} />
                <meshStandardMaterial
                  {...materialProps}
                  color="#9E9689"
                />
              </mesh>
            ))}
            {/* Mandible */}
            <mesh position={[0, 0.645, 0.048]} scale={[0.92, 0.68, 0.85]}>
              <torusGeometry args={[0.042, 0.012, 10, 20, Math.PI]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Vertebral Column & Sacrum */}
      <InteractiveStructure
        id="vertebral-column"
        baseColor="#E5DDD0"
        systemOpacity={opacity}
        roughness={0.56}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {vertebrae.map((v, idx) => (
              <group key={idx} position={[0, v.y, v.z]}>
                {/* Vertebral body */}
                <mesh>
                  <cylinderGeometry args={[v.r, v.r * 1.03, v.h, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Spinous process */}
                <mesh position={[0, -0.004, -v.r - 0.01]} rotation={[0.45, 0, 0]}>
                  <boxGeometry args={[0.008, 0.009, 0.024]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
            {/* Sacrum */}
            <mesh position={[0, -0.042, -0.056]} rotation={[0.25, 0, 0]}>
              <coneGeometry args={[0.046, 0.095, 6]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Thoracic Cage: Sternum & Ribs */}
      <InteractiveStructure
        id="thoracic-cage"
        baseColor="#EDE6DA"
        systemOpacity={opacity}
        roughness={0.54}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {/* Manubrium */}
            <mesh position={[0, 0.502, 0.088]} rotation={[-0.14, 0, 0]}>
              <boxGeometry args={[0.046, 0.042, 0.014]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Sternal body */}
            <mesh position={[0, 0.415, 0.095]} rotation={[-0.04, 0, 0]}>
              <boxGeometry args={[0.03, 0.13, 0.012]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Xiphoid process */}
            <mesh position={[0, 0.338, 0.092]}>
              <coneGeometry args={[0.011, 0.026, 6]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* 10 pairs of ribs */}
            {ribGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Pelvic Girdle */}
      <InteractiveStructure
        id="pelvic-girdle"
        baseColor="#E4DCCE"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <group key={side}>
                {/* Iliac wing */}
                <mesh
                  position={[side * 0.095, -0.015, -0.012]}
                  rotation={[0.2, side * 0.45, -side * 0.36]}
                  scale={[1.0, 1.15, 0.35]}
                >
                  <sphereGeometry args={[0.068, 18, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Ischium / Acetabular ring */}
                <mesh
                  position={[side * 0.075, -0.092, 0.01]}
                  rotation={[0.2, side * 0.3, 0]}
                >
                  <torusGeometry args={[0.032, 0.012, 10, 18]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
            {/* Pubic symphysis bridge */}
            <mesh position={[0, -0.088, 0.056]}>
              <boxGeometry args={[0.095, 0.022, 0.018]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Upper Limb Skeleton */}
      <InteractiveStructure
        id="upper-limb-bones"
        baseColor="#EAE3D5"
        systemOpacity={opacity}
        roughness={0.55}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {clavicleGeos.map((geo, idx) => (
              <mesh key={idx} geometry={geo}>
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
            {sides.map((side) => (
              <group key={side}>
                {/* Scapula */}
                <mesh
                  position={[side * 0.115, 0.435, -0.072]}
                  rotation={[0.12, -side * 0.25, side * 0.12]}
                  scale={[0.85, 1.35, 0.18]}
                >
                  <coneGeometry args={[0.052, 0.085, 4]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Humeral head */}
                <mesh position={[side * 0.205, 0.492, 0]}>
                  <sphereGeometry args={[0.022, 14, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Humerus shaft */}
                <mesh position={[side * 0.222, 0.355, 0]} rotation={[0, 0, side * 0.08]}>
                  <cylinderGeometry args={[0.013, 0.011, 0.27, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Radius (lateral) */}
                <mesh
                  position={[side * 0.255, 0.105, 0.016]}
                  rotation={[-0.08, 0, side * 0.06]}
                >
                  <cylinderGeometry args={[0.0085, 0.0095, 0.23, 10]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Ulna (medial) */}
                <mesh
                  position={[side * 0.236, 0.105, 0.008]}
                  rotation={[-0.08, 0, side * 0.06]}
                >
                  <cylinderGeometry args={[0.0095, 0.0075, 0.24, 10]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Carpal / Hand skeleton */}
                <mesh
                  position={[side * 0.265, -0.058, 0.028]}
                  rotation={[0, 0, side * 0.06]}
                >
                  <boxGeometry args={[0.036, 0.072, 0.014]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Lower Limb Skeleton */}
      <InteractiveStructure
        id="lower-limb-bones"
        baseColor="#E8E1D3"
        systemOpacity={opacity}
        roughness={0.55}
        emissiveTint="#60A5FA"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <group key={side}>
                {/* Femoral head */}
                <mesh position={[side * 0.098, -0.09, 0.002]}>
                  <sphereGeometry args={[0.024, 16, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Femoral neck */}
                <mesh
                  position={[side * 0.114, -0.108, 0]}
                  rotation={[0, 0, -side * 0.72]}
                >
                  <cylinderGeometry args={[0.013, 0.015, 0.044, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Femur shaft */}
                <mesh
                  position={[side * 0.108, -0.285, 0.004]}
                  rotation={[0, 0, -side * 0.07]}
                >
                  <cylinderGeometry args={[0.018, 0.016, 0.34, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Femoral condyles + Patella */}
                <mesh position={[side * 0.096, -0.452, 0.006]} scale={[1.3, 0.85, 1.0]}>
                  <sphereGeometry args={[0.023, 14, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                <mesh position={[side * 0.096, -0.448, 0.035]} scale={[0.9, 1.1, 0.45]}>
                  <sphereGeometry args={[0.016, 12, 10]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Tibia (medial weight-bearing) */}
                <mesh position={[side * 0.088, -0.642, 0.004]}>
                  <cylinderGeometry args={[0.016, 0.013, 0.35, 12]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Fibula (lateral slender) */}
                <mesh position={[side * 0.114, -0.648, -0.006]}>
                  <cylinderGeometry args={[0.0065, 0.006, 0.33, 10]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Tarsal / Foot block */}
                <mesh position={[side * 0.092, -0.842, 0.038]}>
                  <boxGeometry args={[0.044, 0.024, 0.105]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
