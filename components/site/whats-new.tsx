// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EASE, EASE_OUT } from "@/lib/stage-store";
import { Eyebrow, Reveal } from "./ui";

function Card({
  tag,
  title,
  className = "",
  children,
}: {
  tag: string;
  title: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className={`bezel group ${className}`}>
      <div className="core relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden p-7 md:p-8">
        <div className="relative z-10 flex items-start justify-between gap-4">
          <h3 className="max-w-[16ch] text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{title}</h3>
          <span className="shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-dim ring-1 ring-inset ring-white/10">v{tag}</span>
        </div>
        {children}
      </div>
    </Reveal>
  );
}

const CODES = ["NX-FS001", "NX-PTY001", "NX-GIT004", "NX-FS002", "NX-GIT007", "NX-PTY003"];

function Codes() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % CODES.length), 1400);
    return () => window.clearInterval(id);
  }, [inView]);
  return (
    <div ref={ref} className="relative mt-10 h-14 overflow-hidden font-mono text-[clamp(1.6rem,3vw,2.4rem)] tracking-tight">
      <motion.div key={i} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: EASE_OUT }} className="text-brand">
        {CODES[i]}
      </motion.div>
      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-sm text-faint">75 / 18</span>
    </div>
  );
}

function Search() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const word = "zoom";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let k = 0;
    const id = window.setInterval(() => {
      k += 1;
      setN(Math.min(k, word.length));
      if (k >= word.length) window.clearInterval(id);
    }, 160);
    return () => window.clearInterval(id);
  }, [inView]);
  const done = n === word.length;
  return (
    <div ref={ref} className="mt-10 space-y-2">
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-inset ring-white/10">
        <svg viewBox="0 0 16 16" className="size-4 text-faint" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
          <circle cx="7" cy="7" r="4.5" />
          <path d="m10.5 10.5 3 3" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-sm">
          {word.slice(0, n)}
          <span className="ml-px inline-block h-4 w-px translate-y-0.5 animate-pulse bg-brand" />
        </span>
      </div>
      <motion.div
        initial={false}
        animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="rounded-2xl bg-white/[0.07] px-4 py-3 text-sm"
      >
        UI zoom level <span className="text-faint">Settings · General</span>
      </motion.div>
    </div>
  );
}

export function WhatsNew() {
  return (
    <section id="new" aria-labelledby="new-title" className="relative z-10 bg-bg px-4 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-14 flex flex-col items-start gap-5 md:mb-20">
          <Eyebrow>1.33 · 1.34</Eyebrow>
          <h2 id="new-title" className="text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
            New.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6">
          <Card tag="1.34" title="36 gradient themes" className="md:col-span-4">
            <div aria-hidden className="pointer-events-none absolute -bottom-10 -right-4 select-none">
              <span className="chrome-text block text-[clamp(9rem,22vw,19rem)] font-semibold leading-none tracking-[-0.08em]">36</span>
            </div>
            <div className="h-24" />
          </Card>

          <Card tag="1.33" title="Window glass" className="md:col-span-2 md:row-span-2">
            <div className="relative -mx-7 -mb-7 mt-8 flex-1 overflow-hidden md:-mx-8 md:-mb-8">
              <picture>
                <source srcSet="/media/themes.avif" type="image/avif" />
                <img
                  src="/media/themes.webp"
                  alt="Nexis glass settings: Off, Clear, Regular, Frosted and Tinted"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-[62%_50%] transition-transform duration-[1.4s] ease-fluid group-hover:scale-[1.04]"
                />
              </picture>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-raised via-transparent to-raised/40" />
            </div>
          </Card>

          <Card tag="1.34" title="Errors that say what to do" className="md:col-span-2">
            <Codes />
          </Card>

          <Card tag="1.33" title="Search every setting" className="md:col-span-2">
            <Search />
          </Card>

          <Card tag="1.33" title="Ward, plus a background library" className="md:col-span-4">
            <div className="relative -mx-7 -mb-7 mt-8 h-56 overflow-hidden md:-mx-8 md:-mb-8 md:h-64">
              <picture>
                <source srcSet="/media/welcome.avif" type="image/avif" />
                <img
                  src="/media/welcome.webp"
                  alt="Nexis welcome screen over a dithered violet background"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-[50%_40%] transition-transform duration-[1.4s] ease-fluid group-hover:scale-[1.04]"
                />
              </picture>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-raised to-transparent to-40%" />
            </div>
          </Card>

          <Card tag="1.33" title="Epoch, built in" className="md:col-span-2">
            <div aria-hidden className="mt-10 flex h-16 items-end gap-1.5">
              {[18, 30, 26, 44, 38, 56, 50, 70, 64, 88, 80, 100].map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t-[3px] bg-gradient-to-t from-white/10 to-white/60"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.05, ease: EASE_OUT }}
                  style={{ height: `${h}%`, transformOrigin: "50% 100%" }}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
