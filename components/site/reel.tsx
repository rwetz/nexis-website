// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { REEL } from "@/lib/content";
import { EASE, EASE_OUT, scrollToY } from "@/lib/stage-store";
import { LoopVideo } from "./ui";

/**
 * Pinned for one screen per clip. Scrolling swaps the clip with a wipe; the
 * active title lights up and the rest recede. The frame never moves, so the
 * eye stays on the product.
 */
export function Reel() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(REEL.length - 1, Math.max(0, Math.floor(v * REEL.length * 0.999)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(top + travel * ((i + 0.5) / REEL.length));
  };
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const clip = REEL[active];

  return (
    <section
      id="reel"
      ref={ref}
      aria-label="Nexis in motion"
      className="relative z-10 bg-bg"
      style={{ height: `${REEL.length * 100 + 40}dvh` }}
    >
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden px-4 md:px-10">
        <div className="mx-auto grid w-full min-w-0 max-w-[1500px] grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2.6fr)] md:gap-14">
          <ol className="flex gap-6 md:flex-col md:gap-3">
            {REEL.map((r, i) => (
              <li key={r.id} className={i === active ? "" : "hidden md:block"}>
                <motion.button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={i === active ? "true" : undefined}
                  className="block origin-left cursor-pointer text-left font-semibold tracking-[-0.05em] text-[clamp(1.5rem,4.2vw,4.25rem)] leading-[0.95] outline-none focus-visible:underline"
                  animate={{ opacity: i === active ? 1 : 0.18, x: i === active ? 0 : -6 }}
                  whileHover={i === active ? undefined : { opacity: 0.55, x: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <span className="mr-3 align-top font-mono text-[0.22em] tracking-normal text-brand">{r.label}</span>
                  {r.title}
                </motion.button>
              </li>
            ))}
            <li aria-hidden className="mt-8 hidden h-px w-40 overflow-hidden bg-white/10 md:block">
              <motion.span className="block h-full bg-fg" style={{ width: bar }} />
            </li>
          </ol>

          <div className="bezel">
            <div className="core relative aspect-video">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={clip.id}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0% 0% 0% round 1.6rem)", scale: 1.08 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0% round 1.6rem)", scale: 1 }}
                  exit={{ opacity: 0.4, scale: 0.97 }}
                  transition={{ duration: 1.1, ease: EASE_OUT }}
                >
                  {clip.portrait ? (
                    <div className="relative size-full bg-[radial-gradient(60%_80%_at_50%_100%,color-mix(in_oklch,var(--violet)_28%,transparent),transparent)]">
                      <LoopVideo
                        src={clip.src}
                        poster={clip.poster}
                        label={`Nexis ${clip.title}`}
                        className="absolute left-1/2 top-[5%] aspect-[880/1070] h-[90%] w-auto -translate-x-1/2 rounded-2xl object-cover shadow-[0_30px_80px_-20px_oklch(0_0_0/0.9)] ring-1 ring-white/10"
                      />
                    </div>
                  ) : (
                    <LoopVideo src={clip.src} poster={clip.poster} label={`Nexis ${clip.title}`} className="size-full object-cover" />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
