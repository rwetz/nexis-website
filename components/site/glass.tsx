// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { stage } from "@/lib/stage-store";

const GlassStage = dynamic(() => import("@/components/stage/glass-stage"), { ssr: false });

/**
 * The mark again, now as liquid glass. The section pins for a few screens and
 * scroll scrubs the scene: the mark turns a half revolution and swells while
 * the type slides through it, so the refraction is always moving with the
 * reader instead of on a timer.
 */
export function Glass() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { margin: "600px 0px" });
  const visible = useInView(ref);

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
    <section ref={ref} aria-label="The Nexis mark in liquid glass" className="relative z-10 h-[260dvh] bg-bg">
      <div className="sticky top-0 h-[100dvh]">
        <motion.div style={{ scale, borderRadius: radius }} className="relative size-full overflow-hidden">
          {near && <GlassStage active={visible} />}
        </motion.div>
      </div>
    </section>
  );
}
