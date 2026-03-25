import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, PresentationControls } from "@react-three/drei";
import { Suspense } from "react";
import NFCCard3D from "./NFCCard3D";

export default function CardScene() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          {/* ── Studio Lighting ───────────────────── */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          {/* Subtle accent light */}
          <pointLight position={[-4, -2, 4]} intensity={0.8} color="#6d5ff5" />
          <pointLight position={[4, 2, 4]} intensity={0.4} color="#a78bfa" />

          {/* ── Environment for Reflections ────────── */}
          <Environment preset="city" />

          {/* ── Interactive Controls & Card ────────── */}
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <NFCCard3D />
          </PresentationControls>

          {/* ── Soft Shadows below the card ────────── */}
          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
