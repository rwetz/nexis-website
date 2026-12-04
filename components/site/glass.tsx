// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const GlassStage = dynamic(() => import("@/components/stage/glass-stage"), { ssr: false });

/** The mark again, now as liquid glass, bending the type behind it. */
export function Glass() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { margin: "400px 0px" });
  const visible = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.82, 1, 0.94]);
  const radius = useTransform(scrollYProgress, [0, 0.45], ["4rem", "0rem"]);

  return (
    <section ref={ref} aria-label="The Nexis mark in liquid glass" className="relative z-10 bg-bg">
      <motion.div style={{ scale, borderRadius: radius }} className="relative h-[100dvh] overflow-hidden">
        {near && <GlassStage active={visible} />}
        <span className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-faint">
          {"{7/2}"}
        </span>
      </motion.div>
    </section>
  );
}
