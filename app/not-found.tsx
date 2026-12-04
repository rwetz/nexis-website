// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import Link from "next/link";
import { Mark } from "@/components/site/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-8 px-5 text-center">
      <Mark className="size-16 text-fg" />
      <h1 className="chrome-text text-[clamp(5rem,16vw,12rem)] font-semibold leading-none tracking-[-0.07em]">404</h1>
      <div className="flex gap-3 text-sm font-medium">
        <Link href="/" className="rounded-full bg-fg px-5 py-3 text-bg">Home</Link>
        <a href="https://wiki.nexisdev.org" className="rounded-full px-5 py-3 ring-1 ring-inset ring-white/15">Wiki</a>
      </div>
    </main>
  );
}
