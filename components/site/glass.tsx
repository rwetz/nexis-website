// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { stage } from "@/lib/stage-store";

const loadStage = () => import("@/components/stage/glass-stage");
const GlassStage = dynamic(loadStage, { ssr: false });

/**
 * The mark again, now as liquid glass. The section pins for a few screens and
 * scroll scrubs the scene: the mark turns a half revolution and swells while
 * the type slides through it, so the refraction is always moving with the
 * reader instead of on a timer.
 *
 * The scene is fetched when the browser goes idle after the intro, built about
 * three screens ahead, and then kept: off screen it pauses rather than
 * unmounting. A still of the opening frame covers for it until it has drawn.
 */
export function Glass({ preload }: { preload: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { margin: "300% 0px", once: true });
  const visible = useInView(ref);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!preload) return;
    const run = () => void loadStage().catch(() => undefined);
    // Safari has no requestIdleCallback; wait out the intro instead.
    if (typeof window.requestIdleCallback !== "function") {
      const id = window.setTimeout(run, 2500);
      return () => window.clearTimeout(id);
    }
    const id = window.requestIdleCallback(run, { timeout: 4000 });
    return () => window.cancelIdleCallback(id);
  }, [preload]);

  // Pinned travel: 0 when the section top meets the viewport top, 1 when it lets go.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    stage.glass = v;
  });

  // The frame eases in from a rounded card as it arrives, before the pin.
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(arrive, [0, 1], [0.86, 1]);
  const radius = useTransform(arrive, [0, 1], ["3rem", "0rem"]);

  return (
    <section ref={ref} aria-label="The Nexis mark in liquid glass" className="relative z-10 h-[260lvh] bg-bg">
      {/* lvh, not dvh: a phone's address bar must not resize the canvas mid-scroll. */}
      <div className="sticky top-0 h-[100lvh]">
        <motion.div style={{ scale, borderRadius: radius }} className="relative size-full overflow-hidden bg-[#0a0d10]">
          {/* The scene scales by width on portrait screens, so that still is square. */}
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/media/glass-square.webp" />
            <img src="/media/glass.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" />
          </picture>
          <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
            {near && <GlassStage active={visible} onReady={onReady} />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
