import { InteractiveStructure } from '../InteractiveStructure';

interface MuscularSystemProps {
  opacity: number;
}

export function MuscularSystem({ opacity }: MuscularSystemProps) {
  const sides: (-1 | 1)[] = [-1, 1];

  return (
    <group name="system-muscular">
      {/* Pectoralis Major & Anterior Chest Wall */}
      <InteractiveStructure
        id="pectoralis-major"
        baseColor="#B84B47"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#EF4444"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <mesh
                key={side}
                position={[side * 0.082, 0.425, 0.082]}
                rotation={[0.06, side * 0.28, -side * 0.1]}
                scale={[1.25, 0.95, 0.42]}
              >
                <sphereGeometry args={[0.068, 22, 16]} />
                <meshStandardMaterial {...materialProps} />
              </mesh>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Deltoid & Upper Limb Musculature */}
      <InteractiveStructure
        id="deltoid-arm-muscles"
        baseColor="#C25550"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#EF4444"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <group key={side}>
                {/* Deltoid cap */}
                <mesh
                  position={[side * 0.205, 0.472, 0.002]}
                  rotation={[0, 0, side * 0.22]}
                  scale={[0.92, 1.28, 0.95]}
                >
                  <sphereGeometry args={[0.052, 20, 16]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Biceps brachii belly */}
                <mesh
                  position={[side * 0.225, 0.345, 0.015]}
                  rotation={[0, 0, side * 0.08]}
                >
                  <capsuleGeometry args={[0.028, 0.135, 10, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Triceps posterior belly */}
                <mesh
                  position={[side * 0.228, 0.35, -0.018]}
                  rotation={[0, 0, side * 0.08]}
                >
                  <capsuleGeometry args={[0.026, 0.145, 10, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Forearm flexor/extensor mass */}
                <mesh
                  position={[side * 0.252, 0.145, 0.012]}
                  rotation={[-0.08, 0, side * 0.06]}
                >
                  <capsuleGeometry args={[0.025, 0.13, 10, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Rectus Abdominis & Obliques */}
      <InteractiveStructure
        id="rectus-abdominis"
        baseColor="#AE4744"
        systemOpacity={opacity}
        roughness={0.6}
        emissiveTint="#EF4444"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <group key={side}>
                {/* Segmented Rectus Abdominis bellies */}
                {[0.255, 0.175, 0.095, 0.015].map((y, idx) => (
                  <mesh
                    key={idx}
                    position={[side * 0.036, y, 0.092 - idx * 0.005]}
                    scale={[0.92, 1.05, 0.42]}
                  >
                    <sphereGeometry args={[0.035, 16, 12]} />
                    <meshStandardMaterial {...materialProps} />
                  </mesh>
                ))}
                {/* External oblique flanks */}
                <mesh
                  position={[side * 0.112, 0.15, 0.032]}
                  rotation={[0, side * 0.45, 0]}
                  scale={[0.55, 1.75, 0.72]}
                >
                  <sphereGeometry args={[0.072, 16, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </InteractiveStructure>

      {/* Quadriceps Femoris & Calf Musculature */}
      <InteractiveStructure
        id="quadriceps-femoris"
        baseColor="#BA4F4B"
        systemOpacity={opacity}
        roughness={0.58}
        emissiveTint="#EF4444"
      >
        {({ materialProps }) => (
          <group>
            {sides.map((side) => (
              <group key={side}>
                {/* Rectus femoris / Anterior quad */}
                <mesh
                  position={[side * 0.104, -0.255, 0.025]}
                  rotation={[0.04, 0, -side * 0.03]}
                >
                  <capsuleGeometry args={[0.042, 0.22, 10, 16]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Vastus lateralis */}
                <mesh
                  position={[side * 0.132, -0.265, 0.004]}
                  rotation={[0, 0, -side * 0.05]}
                >
                  <capsuleGeometry args={[0.034, 0.21, 10, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Hamstrings posterior */}
                <mesh
                  position={[side * 0.102, -0.27, -0.026]}
                  rotation={[0, 0, -side * 0.03]}
                >
                  <capsuleGeometry args={[0.038, 0.22, 10, 14]} />
                  <meshStandardMaterial {...materialProps} />
                </mesh>
                {/* Gastrocnemius calf */}
                <mesh position={[side * 0.094, -0.585, -0.024]}>
                  <capsuleGeometry args={[0.033, 0.145, 10, 14]} />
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
