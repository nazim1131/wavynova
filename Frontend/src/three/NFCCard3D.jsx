import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text, useTexture } from "@react-three/drei";
import CardMaterial from "./CardMaterial";

export default function NFCCard3D(props) {
  const groupRef = useRef();

  // Gentle floating and rotation animation
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Rotate slowly on Y axis
    groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.3;
    // Tiny tilt on X axis
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    // Float up and down
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.15;
  });

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {/* ── Main Card Body ─────────────────────────── */}
      <RoundedBox args={[3.375, 2.125, 0.05]} radius={0.1} smoothness={8} dispose={null}>
        <CardMaterial />
      </RoundedBox>

      {/* ── Front Details ────────────────────────────── */}
      <group position={[0, 0, 0.026]} dispose={null}>
        {/* Centered Logo Text */}
        <Text
          position={[0, 0, 0]}
          fontSize={0.28}
          letterSpacing={0.05}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          WavyNova
        </Text>

        {/* Subtle NFC Icon lines matching landing page */}
        <group position={[1.2, -0.65, 0]} dispose={null}>
          {[0.12, 0.2, 0.28].map((size, index) => (
            <mesh key={index} dispose={null}>
              <ringGeometry args={[size, size + 0.015, 32, 1, Math.PI / 4, Math.PI / 2]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.3} side={2} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
