// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { heptagramGeometry } from "./heptagram";
import { stage } from "@/lib/stage-store";

const FONT = "/fonts/geist-semibold.ttf";

/** Type behind the glass: the thing the lens has to bend. */
function Backdrop() {
  const row = useRef<THREE.Group>(null);
  const top = useRef<THREE.Mesh>(null);
  const bottom = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    const p = stage.glass;
    if (row.current) row.current.position.x = THREE.MathUtils.damp(row.current.position.x, THREE.MathUtils.lerp(2.4, -2.4, p), 6, dt);
    // The rules draw in from opposite edges over the first third of the pin.
    const draw = THREE.MathUtils.smoothstep(p, 0, 0.35);
    if (top.current) top.current.scale.x = THREE.MathUtils.damp(top.current.scale.x, Math.max(draw, 0.001), 6, dt);
    if (bottom.current) bottom.current.scale.x = THREE.MathUtils.damp(bottom.current.scale.x, Math.max(draw, 0.001), 6, dt);
  });
  return (
    <group position={[0, 0, -1.6]}>
      <group ref={row}>
        <Text font={FONT} fontSize={1.9} letterSpacing={-0.04} color="#f3f6f7" anchorX="center" anchorY="middle">
          NEXIS
        </Text>
      </group>
      <mesh ref={bottom} position={[0, -1.25, -0.2]}>
        <planeGeometry args={[14, 0.02]} />
        <meshBasicMaterial color="#ef8a6a" toneMapped={false} />
      </mesh>
      <mesh ref={top} position={[0, 1.25, -0.2]}>
        <planeGeometry args={[14, 0.02]} />
        <meshBasicMaterial color="#5a32ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function GlassMark() {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => heptagramGeometry(), []);
  const reduce = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const small = useMemo(() => window.matchMedia("(max-width: 767px)").matches, []);
  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const p = reduce ? 0.5 : stage.glass;
    const t = reduce ? 0 : state.clock.elapsedTime;
    // Scroll owns the big moves; time and pointer only add a little life.
    // Stay within about 35 degrees of face-on: edge-on glass shows nothing.
    const turn = (p - 0.5) * 1.2;
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, turn + Math.sin(t * 0.35) * 0.12 + stage.px * 0.3, 4, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, (0.5 - p) * 0.5 - stage.py * 0.2, 4, dt);
    m.rotation.z = THREE.MathUtils.damp(m.rotation.z, (p - 0.5) * 1.8, 4, dt);
    const swell = 0.85 + Math.sin(p * Math.PI) * 0.35;
    m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, swell, 4, dt));
  });
  return (
    <mesh ref={mesh} geometry={geometry} scale={0.85}>
      <MeshTransmissionMaterial
        backside
        samples={small ? 3 : 6}
        resolution={small ? 384 : 768}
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

/** Shrinks the whole scene on narrow screens so the word and mark still fit. */
function Fit({ children, span }: { children: React.ReactNode; span: number }) {
  const width = useThree((s) => s.viewport.width);
  const fit = Math.min(1, width / span);
  return <group scale={fit}>{children}</group>;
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
      {/* The word needs the full width; the mark may overhang it on a phone. */}
      <Fit span={6.2}>
        <Backdrop />
      </Fit>
      <Fit span={3.4}>
        <GlassMark />
      </Fit>
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[8, 1, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
    </Canvas>
  );
}
