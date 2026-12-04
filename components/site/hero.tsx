// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { forwardRef, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE } from "@/lib/content";
import { EASE_OUT } from "@/lib/stage-store";
import { LoopVideo, Pill } from "./ui";

const WORDS = SITE.tagline.split(" ");

export const Hero = forwardRef<HTMLElement, { entered: boolean; version: string }>(function Hero(
  { entered, version },
  ref,
) {
  const show = (delay: number) => ({
    initial: false as const,
    animate: entered ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(14px)" },
    transition: { duration: 1.3, delay: entered ? delay : 0, ease: EASE_OUT },
  });

  return (
    <>
      <section ref={ref} aria-labelledby="hero-title" className="relative flex min-h-[100dvh] flex-col items-center justify-end px-4 pb-[12dvh] text-center">
        <motion.h1
          id="hero-title"
          {...show(0.55)}
          className="chrome-text select-none text-[clamp(5.5rem,21vw,17rem)] font-semibold leading-[0.82] tracking-[-0.07em]"
        >
          Nexis
        </motion.h1>

        <p className="mt-6 flex flex-wrap justify-center gap-x-[0.28em] overflow-hidden text-[clamp(1.25rem,2.6vw,2rem)] font-medium tracking-tight text-soft">
          {WORDS.map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={false}
                animate={{ y: entered ? "0%" : "110%" }}
                transition={{ duration: 1.1, delay: entered ? 0.85 + i * 0.07 : 0, ease: EASE_OUT }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </p>

        <motion.div {...show(1.15)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Pill href={SITE.latest} external>
            Download {version}
          </Pill>
          <Pill href={SITE.repo} tone="glass" external>
            GitHub
          </Pill>
        </motion.div>
      </section>
      <Screen />
    </>
  );
});

/** The app itself, tipped back on a desk, settling flat as it rises into view. */
function Screen() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const shine = useTransform(scrollYProgress, [0, 1], [0.0, 0.6]);

  return (
    <section aria-label="Nexis welcome screen" className="relative z-10 px-4 pb-32 [perspective:1600px] md:px-10">
      <motion.div ref={ref} style={{ rotateX, scale, y, transformOrigin: "50% 100%" }} className="mx-auto max-w-[1400px] will-change-transform">
        <div className="bezel">
          <div className="core relative aspect-video">
            <LoopVideo src="/media/welcome.mp4" poster="/media/welcome" label="Nexis welcome screen, default theme" className="absolute inset-0 size-full object-cover" />
            <motion.div
              aria-hidden
              style={{ opacity: shine }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,oklch(1_0_0/0.09)_48%,transparent_60%)]"
            />
          </div>
        </div>
        <div aria-hidden className="mx-auto mt-[-1px] h-24 w-[70%] bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklch,var(--violet)_45%,transparent),transparent)] blur-2xl" />
      </motion.div>
    </section>
  );
}
