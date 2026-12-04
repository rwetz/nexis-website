// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { NUMBERS } from "@/lib/content";
import { EASE_OUT } from "@/lib/stage-store";
import { Reveal } from "./ui";

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || to === 0) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE_OUT, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v}
    </span>
  );
}

export function Numbers() {
  return (
    <section aria-label="Nexis by the numbers" className="relative z-10 border-y border-line bg-bg px-4 py-24 md:px-10 md:py-32">
      <dl className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-14 md:grid-cols-4">
        {NUMBERS.map((n, i) => (
          <Reveal key={n.label} delay={i * 0.08} className="flex flex-col-reverse gap-3 border-l border-line pl-6">
            <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">{n.label}</dt>
            <dd className="text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-none tracking-[-0.06em]">
              {n.prefix && <span className="text-dim">{n.prefix}</span>}
              <Count to={n.value} />
              {n.suffix && <span className="text-[0.4em] tracking-tight text-dim">{n.suffix}</span>}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
