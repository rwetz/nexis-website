// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

/**
 * Mutable state shared between the DOM and the WebGL stage. Written from
 * scroll and pointer handlers, read every frame inside useFrame, so it never
 * goes through React state and never causes a re-render.
 */
export const stage = {
  /** 0 on the welcome screen, eased to 1 once the hero has taken over. */
  intro: 0,
  /** 0..1 across the hero section; drives the heptagram's exit. */
  hero: 0,
  /** 0..1 across the closing section; brings the heptagram back. */
  outro: 0,
  /** Pointer in normalised device coordinates. */
  px: 0,
  py: 0,
  /** Bumped on each intro trigger; spikes the liquid ripple. */
  pulse: 0,
  /** 0..1 across the pinned glass section; scrubs the glass mark. */
  glass: 0,
};

/** Smooth-scrolls through Lenis when it is running, natively otherwise. */
let scroller: ((y: number) => void) | null = null;
export function setScroller(fn: ((y: number) => void) | null) {
  scroller = fn;
}
export function scrollToY(y: number) {
  if (scroller) scroller(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}

export const EASE = [0.32, 0.72, 0, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
