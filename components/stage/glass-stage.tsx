// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { heptagramGeometry } from "./heptagram";
import { stage } from "@/lib/stage-store";
import { WORDMARK_PATH } from "@/lib/wordmark";

const BG = new THREE.Color("#0a0d10");
/** World units per em, and the resulting width of the word. */
const EM = 1.9;
const WORD_WIDTH = 2.688 * EM;
const WORD_Z = -1.6;
const CAMERA_Z = 6;
/** Scene width the word is fitted to on narrow screens. */
const WORD_SPAN = 6.2;

function wordGeometry() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${WORDMARK_PATH}"/></svg>`;
  const shapes = new SVGLoader().parse(svg).paths.flatMap((p) => p.toShapes());
  const geo = new THREE.ShapeGeometry(shapes, 12);
  // SVG is y-down; a half turn about X rights it, and the material is
  // double-sided because that also turns the faces away.
  geo.rotateX(Math.PI);
  geo.scale(EM / 1000, EM / 1000, 1);
  return geo;
}

/** Type behind the glass: the thing the lens has to bend. */
function Backdrop() {
  const row = useRef<THREE.Group>(null);
  const top = useRef<THREE.Mesh>(null);
  const bottom = useRef<THREE.Mesh>(null);
  const placed = useRef(false);
  const word = useMemo(() => wordGeometry(), []);
  useFrame((state, delta) => {
    // The first frame lands exactly; after that everything eases.
    const dt = placed.current ? delta : 10;
    placed.current = true;
    const p = stage.glass;
    // Slide only as far as the frame has room for, so no letter is cut off.
    const fit = Math.min(1, state.viewport.width / WORD_SPAN);
    const visible = (state.viewport.width / fit) * ((CAMERA_Z - WORD_Z * fit) / CAMERA_Z);
    const travel = THREE.MathUtils.clamp((visible - WORD_WIDTH) / 2 - 0.15, 0.2, 2.4);
    if (row.current) row.current.position.x = THREE.MathUtils.damp(row.current.position.x, THREE.MathUtils.lerp(travel, -travel, p), 6, dt);
    // The rules draw in over the first third of the pin, and stay hidden until
    // they have some length: at zero width they read as stray dots.
    const draw = THREE.MathUtils.smoothstep(p, 0, 0.35);
    for (const rule of [top.current, bottom.current]) {
      if (!rule) continue;
      rule.scale.x = THREE.MathUtils.damp(rule.scale.x, Math.max(draw, 0.001), 6, dt);
      rule.visible = rule.scale.x > 0.01;
    }
  });
  return (
    <group position={[0, 0, WORD_Z]}>
      <group ref={row}>
        <mesh geometry={word}>
          <meshBasicMaterial color="#f3f6f7" side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh ref={bottom} visible={false} position={[0, -1.25, -0.2]}>
        <planeGeometry args={[14, 0.02]} />
        <meshBasicMaterial color="#ef8a6a" toneMapped={false} />
      </mesh>
      <mesh ref={top} visible={false} position={[0, 1.25, -0.2]}>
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
  const placed = useRef(false);
  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    const dt = placed.current ? delta : 10;
    placed.current = true;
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
    <mesh ref={mesh} name={MARK} geometry={geometry} scale={0.85}>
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
        background={BG}
      />
    </mesh>
  );
}

const MARK = "glass-mark";

/**
 * Compiles every shader variant off the main thread before the first frame:
 * the transmission material draws its back faces into a buffer and its front
 * faces to the screen, and each is a separate program.
 */
function Precompile({ onDone }: { onDone: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    let live = true;
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    const compile = (side: THREE.Side, into: THREE.WebGLRenderTarget | null) => {
      const mark = scene.getObjectByName(MARK) as THREE.Mesh | undefined;
      const material = mark?.material as THREE.Material | undefined;
      if (material) {
        material.side = side;
        material.needsUpdate = true;
      }
      gl.setRenderTarget(into);
      const done = gl.compileAsync(scene, camera);
      gl.setRenderTarget(null);
      return done;
    };
    compile(THREE.BackSide, target)
      .then(() => (live ? compile(THREE.FrontSide, null) : undefined))
      // A failed warm-up only costs a slower first frame.
      .catch(() => undefined)
      .then(() => {
        target.dispose();
        if (live) onDone();
      });
    return () => {
      live = false;
    };
  }, [gl, scene, camera, onDone]);
  return null;
}

/** Reports once a few real frames are on the canvas. */
function FirstFrames({ onDone }: { onDone: () => void }) {
  const n = useRef(0);
  useFrame(() => {
    n.current += 1;
    if (n.current === 4) onDone();
  });
  return null;
}

/** Shrinks the whole scene on narrow screens so the word and mark still fit. */
function Fit({ children, span }: { children: React.ReactNode; span: number }) {
  const width = useThree((s) => s.viewport.width);
  const fit = Math.min(1, width / span);
  return <group scale={fit}>{children}</group>;
}

/**
 * Mounts ahead of time: compiles, draws a few frames, calls `onReady`, then
 * renders only while `active`. `onReady` must be a stable reference.
 */
export default function GlassStage({ active, onReady }: { active: boolean; onReady: () => void }) {
  const [compiled, setCompiled] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const compileDone = useCallback(() => setCompiled(true), []);
  const framesDone = useCallback(() => {
    setDrawn(true);
    onReady();
  }, [onReady]);
  return (
    <Canvas
      frameloop={compiled && (active || !drawn) ? "always" : "never"}
      // Measure layout size, not the scaled box: the frame grows as it arrives,
      // and tracking that would reallocate the buffers while scrolling.
      resize={{ scroll: false, offsetSize: true }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, CAMERA_Z], fov: 32 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <color attach="background" args={["#0a0d10"]} />
      {/* The word needs the full width; the mark may overhang it on a phone. */}
      <Fit span={WORD_SPAN}>
        <Backdrop />
      </Fit>
      <Fit span={3.4}>
        <GlassMark />
      </Fit>
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[8, 1, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[4, 0, 2]} scale={[0.5, 6, 1]} rotation-y={-Math.PI / 2} />
        {/* Behind the camera: what the front faces mirror, so the edges hold a highlight. */}
        <Lightformer form="rect" intensity={0.35} position={[0, 0, 7]} scale={[16, 12, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={3} position={[0, 2.2, 6]} scale={[14, 0.5, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={2} position={[0, -2, 6]} scale={[14, 0.3, 1]} rotation-y={Math.PI} />
        <Lightformer form="rect" intensity={2.5} position={[-3, 0, 6]} scale={[0.4, 12, 1]} rotation-y={Math.PI} />
      </Environment>
      <Precompile onDone={compileDone} />
      <FirstFrames onDone={framesDone} />
    </Canvas>
  );
}
