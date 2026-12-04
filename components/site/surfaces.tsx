// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SURFACES } from "@/lib/content";
import { Mark } from "./ui";

function Row({ reverse, outline }: { reverse?: boolean; outline?: boolean }) {
  const items = reverse ? [...SURFACES].reverse() : SURFACES;
  const run = (
    <div className="flex shrink-0 items-center">
      {items.map((s) => (
        <span key={s} className="flex items-center">
          <span
            className={`whitespace-nowrap px-[0.35em] text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-none tracking-[-0.06em] ${
              outline ? "text-transparent [-webkit-text-stroke:1px_oklch(1_0_0/0.28)]" : "chrome-text"
            }`}
          >
            {s}
          </span>
          <Mark className={`size-[clamp(1.25rem,2.6vw,2.4rem)] shrink-0 ${outline ? "text-white/15" : "text-brand"}`} />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`flex w-max marquee-track ${reverse ? "[animation-direction:reverse]" : ""}`}>
      {run}
      <div aria-hidden className="flex">{run}</div>
    </div>
  );
}

/** Every surface in the box, as one continuous band of metal. */
export function Surfaces() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 6]);
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section ref={ref} aria-label="What ships in Nexis" className="relative z-10 overflow-hidden bg-bg py-32 md:py-44">
      <h2 className="sr-only">In the box</h2>
      <motion.div style={{ skewY: skew, x }} className="space-y-4">
        <Row />
        <Row reverse outline />
      </motion.div>
    </section>
  );
}
