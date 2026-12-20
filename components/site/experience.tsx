// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { animate, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { stage, EASE, setScroller } from "@/lib/stage-store";
import { useNexisGithub } from "@/lib/use-nexis-github";
import { Nav } from "./nav";
import { Hero } from "./hero";
import { Reel } from "./reel";
import { Surfaces } from "./surfaces";
import { WhatsNew } from "./whats-new";
import { Numbers } from "./numbers";
import { Glass } from "./glass";
import { Outro } from "./outro";
import { Footer } from "./footer";
import { PerfHud } from "./perf-hud";

const ChromeStage = dynamic(() => import("@/components/stage/chrome-stage"), { ssr: false });

const ENTER_KEYS = new Set(["Enter", " ", "ArrowDown", "PageDown", "End"]);

export function Experience() {
  const [entered, setEntered] = useState(false);
  const [stageActive, setStageActive] = useState(true);
  const lenis = useRef<Lenis | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const outroRef = useRef<HTMLElement>(null);
  const gh = useNexisGithub();

  // Smooth scroll, held still while the welcome screen is up.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      stage.intro = 1;
      setEntered(true);
      return;
    }
    window.scrollTo(0, 0);
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    lenis.current = l;
    setScroller((y) => l.scrollTo(y, { duration: 1.4 }));
    l.stop();
    let raf = requestAnimationFrame(function loop(time) {
      l.raf(time);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      setScroller(null);
      l.destroy();
    };
  }, []);

  const enter = useCallback(() => {
    if (entered) return;
    setEntered(true);
    stage.pulse += 1;
    animate(stage.intro, 1, {
      duration: 1.9,
      ease: EASE,
      onUpdate: (v) => {
        stage.intro = v;
      },
    });
    window.setTimeout(() => lenis.current?.start(), 1100);
  }, [entered]);

  // Any intent to move on, from any input, opens the site.
  useEffect(() => {
    if (entered) return;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 4) enter();
    };
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY - (e.touches[0]?.clientY ?? 0) > 24) enter();
    };
    const onKey = (e: KeyboardEvent) => {
      if (ENTER_KEYS.has(e.key)) {
        e.preventDefault();
        enter();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [entered, enter]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      stage.px = (e.clientX / window.innerWidth) * 2 - 1;
      stage.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Feed scroll progress to the stage, and stop rendering it while hidden.
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: outroP } = useScroll({ target: outroRef, offset: ["start end", "center center"] });
  useMotionValueEvent(heroP, "change", (v) => {
    stage.hero = v;
    setStageActive(v < 0.999 || stage.outro > 0.001);
  });
  useMotionValueEvent(outroP, "change", (v) => {
    stage.outro = v;
    setStageActive(stage.hero < 0.999 || v > 0.001);
  });
  const glow = useTransform(heroP, [0, 0.8], [1, 0]);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="grain" aria-hidden />

      {/* Hero light, behind the metal. Opens from the mark outward. */}
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-0" style={{ opacity: glow }}>
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ clipPath: entered ? "circle(150% at 50% 42%)" : "circle(0% at 50% 42%)" }}
          transition={{ duration: 2.2, ease: EASE }}
          style={{
            background:
              "radial-gradient(60% 55% at 50% 110%, color-mix(in oklch, var(--violet) 55%, transparent), transparent 70%), radial-gradient(35% 30% at 18% 8%, color-mix(in oklch, var(--brand) 16%, transparent), transparent 70%), radial-gradient(40% 35% at 85% 20%, color-mix(in oklch, var(--glacier) 10%, transparent), transparent 70%)",
          }}
        />
      </motion.div>

      <div aria-hidden className="pointer-events-none fixed inset-0 z-[1]">
        <ChromeStage active={stageActive} />
      </div>

      {/* The welcome screen: nothing but the mark. Any click, scroll or key opens it. */}
      {!entered && (
        <button
          type="button"
          onClick={enter}
          aria-label="Enter"
          className="fixed inset-0 z-40 cursor-pointer bg-transparent"
        >
          <motion.span
            aria-hidden
            className="absolute bottom-10 left-1/2 block h-12 w-px -translate-x-1/2 overflow-hidden bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1.2 }}
          >
            <motion.span
              className="block h-1/2 w-px bg-fg"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: EASE }}
            />
          </motion.span>
        </button>
      )}

      <Nav visible={entered} version={gh.version} />
      <PerfHud />

      <main id="main-content" tabIndex={-1} className="relative z-10">
        <Hero ref={heroRef} entered={entered} version={gh.version} />
        <Reel />
        <Surfaces />
        <WhatsNew />
        <Numbers />
        <Glass preload={entered} />
        <Outro ref={outroRef} version={gh.version} />
      </main>
      <Footer />
    </>
  );
}
