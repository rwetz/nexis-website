// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { forwardRef } from "react";
import { SITE } from "@/lib/content";
import { Pill, Reveal } from "./ui";

/** Transparent on purpose: the chrome mark returns behind this section. */
export const Outro = forwardRef<HTMLElement, { version: string }>(function Outro({ version }, ref) {
  return (
    <section
      ref={ref}
      aria-labelledby="outro-title"
      className="relative flex min-h-[130dvh] flex-col items-center justify-end px-4 pb-24 text-center"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(55%_60%_at_50%_100%,color-mix(in_oklch,var(--violet)_38%,transparent),transparent_75%)]" />
      <Reveal>
        <h2 id="outro-title" className="text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
          One window.
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-3">
        <Pill href={SITE.latest} external>
          Download {version}
        </Pill>
        <Pill href={SITE.wiki} tone="glass" external>
          Docs
        </Pill>
      </Reveal>
      <Reveal delay={0.25}>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">Windows · macOS · Linux</p>
      </Reveal>
    </section>
  );
});
