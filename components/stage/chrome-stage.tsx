// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { heptagramGeometry } from "./heptagram";
import { createLiquidChrome, type LiquidUniforms } from "./liquid-chrome";
import { stage } from "@/lib/stage-store";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Reduced motion: the mark holds still and the light stops orbiting. */
const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Studio lights that slowly orbit inside the env map, so reflections drift. */
function Studio() {
  const rig = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (rig.current && !still()) rig.current.rotation.y += dt * 0.18;
  });
  return (
    <>
      <color attach="background" args={["#05070a"]} />
      <group ref={rig}>
        <Lightformer form="rect" intensity={5} position={[0, 5, -2]} scale={[12, 1.2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} position={[-5, 0.5, -1]} scale={[0.6, 9, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} position={[5, -0.5, -1]} scale={[0.6, 9, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2.4} position={[0, 0, -6]} scale={4} />
        <Lightformer form="rect" color="#ef8a6a" intensity={2.2} position={[-3, -3, 3]} scale={[4, 1.2, 1]} />
        <Lightformer form="rect" color="#5a32ff" intensity={3.2} position={[3.5, 2, 3]} scale={[3, 1.5, 1]} />
        {/* Behind the camera: what the flat faces actually mirror. */}
        <Lightformer form="rect" intensity={0.28} position={[0, 0, 7]} scale={[16, 12, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={4} position={[0, 1.6, 6]} scale={[14, 0.35, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={2.5} position={[0, -0.9, 6]} scale={[14, 0.18, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={3} position={[-2.2, 0, 6]} scale={[0.25, 12, 1]} rotation-y={Math.PI} />
      </group>
    </>
  );
}

function Heptagram() {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => heptagramGeometry(), []);
  const material = useMemo(() => createLiquidChrome().material, []);
  const ripple = useRef(0);
  const lastPulse = useRef(0);
  const placed = useRef(false);

  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = still() ? 0 : state.clock.elapsedTime;

    if (stage.pulse !== lastPulse.current) {
      lastPulse.current = stage.pulse;
      ripple.current = 1;
    }
    ripple.current = Math.max(0, ripple.current - dt * 0.55);

    const intro = smooth(clamp01(stage.intro));
    const hero = clamp01(stage.hero);
    const outro = smooth(clamp01(stage.outro));

    // Welcome: dead centre. Hero: lifts into an emblem over the wordmark.
    let x = 0;
    let y = lerp(0, 0.62, intro);
    let s = lerp(1, 0.44, intro);
    let spin = intro * Math.PI * 2;

    // Leaving the hero: the mark climbs out of frame, turning as it goes.
    y += hero * hero * 2.4;
    spin += hero * Math.PI * 1.25;

    // The closing section calls it back to centre stage.
    if (outro > 0) {
      x = 0;
      y = lerp(y, 0.6, outro);
      s = lerp(s, 0.46, outro);
      spin = lerp(spin, Math.PI * 2 * 2, outro);
    }

    const idleY = Math.sin(t * 0.45) * 0.32 + stage.px * 0.35;
    const idleX = Math.cos(t * 0.37) * 0.12 - stage.py * 0.22;

    m.position.x = THREE.MathUtils.damp(m.position.x, x, 6, dt);
    m.position.y = THREE.MathUtils.damp(m.position.y, y + Math.sin(t * 0.8) * 0.03, 6, dt);
    // Portrait phones see a narrow slice of the scene; keep the mark inside it.
    const fit = Math.min(1, state.viewport.width / 3.1);
    // First frame lands exactly; after that everything eases.
    const sc = placed.current ? THREE.MathUtils.damp(m.scale.x, s * fit, 6, dt) : s * fit;
    placed.current = true;
    m.scale.setScalar(sc);
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, spin + idleY, 4, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, idleX, 4, dt);

    const liquid = (m.material as THREE.Material).userData.liquid as LiquidUniforms;
    liquid.uTime.value = t;
    liquid.uAmp.value = 0.1 + ripple.current * 0.55;
  });

  return <mesh ref={mesh} geometry={geometry} material={material} />;
}

export default function ChromeStage({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 30 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <Heptagram />
      <Environment resolution={256} frames={Infinity}>
        <Studio />
      </Environment>
    </Canvas>
  );
}
