// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/content";
import { EASE, EASE_OUT } from "@/lib/stage-store";
import { Mark } from "./ui";

const LINKS = [
  { href: "#reel", label: "Reel" },
  { href: "#new", label: "New" },
  { href: SITE.wiki, label: "Wiki" },
  { href: SITE.repo, label: "GitHub" },
];

export function Nav({ visible, version }: { visible: boolean; version: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-5 z-50 flex justify-center px-4"
        initial={false}
        animate={visible ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: -24, filter: "blur(8px)" }}
        transition={{ duration: 1.1, delay: visible ? 0.9 : 0, ease: EASE_OUT }}
        style={{ pointerEvents: visible ? "auto" : "none" }}
      >
        <nav
          aria-label="Site"
          className="flex w-max items-center gap-1 rounded-full bg-[oklch(0.185_0.006_226/0.55)] p-1.5 pl-4 shadow-[inset_0_1px_0_oklch(1_0_0/0.08),0_20px_60px_-20px_oklch(0_0_0/0.8)] ring-1 ring-inset ring-white/10 backdrop-blur-2xl"
        >
          <a href="#main-content" className="mr-3 flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <Mark className="size-5" />
            Nexis
          </a>
          <ul className="hidden items-center md:flex">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="rounded-full px-3.5 py-2 text-[14px] text-dim transition-colors duration-500 ease-fluid hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={SITE.latest}
            target="_blank"
            rel="noreferrer"
            className="ml-1 hidden rounded-full bg-fg px-4 py-2 text-[14px] font-medium text-bg transition-transform duration-500 ease-fluid active:scale-[0.97] sm:block"
          >
            {version}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="relative ml-1 grid size-10 place-items-center rounded-full bg-white/5 md:hidden"
          >
            <span
              className={`absolute h-px w-4 bg-fg transition-transform duration-500 ease-fluid ${open ? "rotate-45" : "-translate-y-[3px]"}`}
            />
            <span
              className={`absolute h-px w-4 bg-fg transition-transform duration-500 ease-fluid ${open ? "-rotate-45" : "translate-y-[3px]"}`}
            />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[45] flex flex-col justify-center bg-[oklch(0.148_0.004_228.8/0.82)] px-8 backdrop-blur-3xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <ul className="space-y-2">
              {[...LINKS, { href: SITE.latest, label: `Download ${version}` }].map((l, i) => (
                <li key={l.label} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="block text-5xl font-semibold tracking-tighter"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.08 + i * 0.05, ease: EASE_OUT }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
