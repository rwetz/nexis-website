// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { heptagramGeometry } from "./heptagram";
import { stage } from "@/lib/stage-store";

const FONT = "/fonts/geist-semibold.ttf";

/** Type behind the glass: the thing the lens has to bend. */
function Backdrop() {
  const row = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (row.current) row.current.position.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.6;
  });
  return (
    <group position={[0, 0, -1.6]}>
      <group ref={row}>
        <Text font={FONT} fontSize={1.9} letterSpacing={-0.04} color="#f3f6f7" anchorX="center" anchorY="middle">
          NEXIS
        </Text>
      </group>
      <mesh position={[0, -1.25, -0.2]}>
        <planeGeometry args={[14, 0.02]} />
        <meshBasicMaterial color="#ef8a6a" toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.25, -0.2]}>
        <planeGeometry args={[14, 0.02]} />
        <meshBasicMaterial color="#5a32ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function GlassMark() {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => heptagramGeometry(), []);
  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : state.clock.elapsedTime;
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, Math.sin(t * 0.35) * 0.7 + stage.px * 0.4, 3, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, Math.cos(t * 0.3) * 0.2 - stage.py * 0.25, 3, dt);
    if (t) m.rotation.z += dt * 0.08;
  });
  return (
    <mesh ref={mesh} geometry={geometry} scale={1.15}>
      <MeshTransmissionMaterial
        backside
        samples={6}
        resolution={768}
        thickness={0.35}
        roughness={0.015}
        ior={1.3}
        chromaticAberration={0.015}
        anisotropicBlur={0.05}
        distortion={0.55}
        distortionScale={0.4}
        temporalDistortion={0.18}
        clearcoat={1}
        envMapIntensity={1.6}
        color="#ffffff"
        background={new THREE.Color("#0a0d10")}
      />
    </mesh>
  );
}

export default function GlassStage({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 32 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <color attach="background" args={["#0a0d10"]} />
      <Backdrop />
      <GlassMark />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[8, 1, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
    </Canvas>
  );
}
