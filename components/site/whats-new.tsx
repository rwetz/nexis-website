// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EASE, EASE_OUT } from "@/lib/stage-store";
import { WHATS_NEW, type Card as CardData, type Visual } from "@/lib/whats-new";
import { Eyebrow, Reveal } from "./ui";

const SIZE: Record<CardData["size"], string> = {
  wide: "md:col-span-4",
  tall: "md:col-span-2 md:row-span-2",
  small: "md:col-span-2",
};

function Card({ card, children }: { card: CardData; children?: React.ReactNode }) {
  return (
    <Reveal className={`bezel group ${SIZE[card.size]}`}>
      <a
        href={card.href}
        className="core relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden p-7 outline-none md:p-8"
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="max-w-[16ch] text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{card.title}</h3>
            <span className="shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-dim ring-1 ring-inset ring-white/10">v{card.version}</span>
          </div>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-dim">{card.body}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-soft transition-colors group-hover:text-fg">
            Learn more
            <span aria-hidden className="transition-transform duration-500 ease-fluid group-hover:translate-x-1">→</span>
          </span>
        </div>
        {children}
      </a>
    </Reveal>
  );
}

function Codes({ codes, caption }: { codes: string[]; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % codes.length), 1400);
    return () => window.clearInterval(id);
  }, [inView, codes.length]);
  return (
    <div ref={ref} className="relative mt-8 h-14 overflow-hidden font-mono text-[clamp(1.6rem,3vw,2.4rem)] tracking-tight">
      <motion.div key={i} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: EASE_OUT }} className="text-brand">
        {codes[i]}
      </motion.div>
      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-sm text-faint">{caption}</span>
    </div>
  );
}

function Search({ query: word, result, where }: { query: string; result: string; where: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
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
  }, [inView, word.length]);
  const done = n === word.length;
  return (
    <div ref={ref} className="mt-8 space-y-2">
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
        {result} <span className="text-faint">{where}</span>
      </motion.div>
    </div>
  );
}

function Bars() {
  return (
    <div aria-hidden className="mt-8 flex h-16 items-end gap-1.5">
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
  );
}

function CardVisual({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case "number":
      return (
        <>
          <div aria-hidden className="pointer-events-none absolute -bottom-10 -right-4 select-none">
            <span className="chrome-text block text-[clamp(9rem,22vw,19rem)] font-semibold leading-none tracking-[-0.08em]">
              {visual.value}
            </span>
          </div>
          <div className="h-24" />
        </>
      );
    case "image":
      return (
        <div className="relative -mx-7 -mb-7 mt-8 h-56 flex-1 overflow-hidden md:-mx-8 md:-mb-8 md:h-auto md:min-h-64">
          <picture>
            <source srcSet={`${visual.src}.avif`} type="image/avif" />
            <img
              src={`${visual.src}.webp`}
              alt={visual.alt}
              loading="lazy"
              style={{ objectPosition: visual.position }}
              className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-fluid group-hover:scale-[1.04]"
            />
          </picture>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-raised to-transparent to-40%" />
        </div>
      );
    case "codes":
      return <Codes codes={visual.codes} caption={visual.caption} />;
    case "search":
      return <Search query={visual.query} result={visual.result} where={visual.where} />;
    case "bars":
      return <Bars />;
    default:
      return null;
  }
}

export function WhatsNew() {
  return (
    <section id="new" aria-labelledby="new-title" className="relative z-10 bg-bg px-4 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-14 flex flex-col items-start gap-5 md:mb-20">
          <Eyebrow>{WHATS_NEW.releases.join(" · ")}</Eyebrow>
          <h2 id="new-title" className="text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
            New.
          </h2>
        </Reveal>

        <div className="grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-6 md:gap-6">
          {WHATS_NEW.cards.map((card) => (
            <Card key={card.title} card={card}>
              <CardVisual visual={card.visual} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
