// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { forwardRef, useEffect, useRef } from "react";
import { motion, useInView, type HTMLMotionProps } from "framer-motion";
import { HEPTAGRAM_PATH } from "@/lib/mark";
import { EASE_OUT } from "@/lib/stage-store";

export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 1024 1024" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={HEPTAGRAM_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Heavy fade-up out of a blur, once, as it enters the viewport. */
export function Reveal({ delay = 0, y = 48, className, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE_OUT }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

/** Island button: a pill with its arrow nested in its own circle. */
export function Pill({
  href,
  children,
  tone = "light",
  external,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "glass" | "brand";
  external?: boolean;
  className?: string;
}) {
  const tones = {
    light: "bg-fg text-bg",
    brand: "bg-brand text-brand-ink",
    glass: "bg-white/[0.06] text-fg ring-1 ring-inset ring-white/10 backdrop-blur-xl",
  } as const;
  const inner = {
    light: "bg-bg/10",
    brand: "bg-brand-ink/10",
    glass: "bg-white/10",
  } as const;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-medium tracking-tight transition-transform duration-500 ease-fluid active:scale-[0.98] ${tones[tone]} ${className}`}
    >
      {children}
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-500 ease-fluid group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:scale-105 ${inner[tone]}`}>
        <Arrow className="size-4" />
      </span>
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-dim ring-1 ring-inset ring-white/10">
      {children}
    </span>
  );
}

/**
 * Muted autoplay loop that only plays while it is on screen (and, when
 * `playing` is passed, only while that is true). Never downloads until near.
 */
export const LoopVideo = forwardRef<HTMLVideoElement, {
  src: string;
  poster: string;
  label: string;
  playing?: boolean;
  className?: string;
}>(function LoopVideo({ src, poster, label, playing = true, className }, outer) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });

  useEffect(() => {
    if (typeof outer === "function") outer(ref.current);
    else if (outer) outer.current = ref.current;
  }, [outer]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && playing && !reduce) {
      if (v.preload !== "auto") v.preload = "auto";
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, playing]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={`${poster}.webp`}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
});
