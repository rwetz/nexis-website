// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import Link from "next/link";
import { Mark } from "./ui";

export function SitePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="flex justify-center px-4 pt-6">
        <nav aria-label="Site" className="flex items-center gap-4 rounded-full bg-white/[0.04] p-1.5 pl-4 ring-1 ring-inset ring-white/10">
          <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <Mark className="size-5" />
            Nexis
          </Link>
          <Link href="/" className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg">Home</Link>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-5 py-20 text-soft sm:px-8">
        <h1 className="mb-12 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-fg">{title}</h1>
        <div className="space-y-5 leading-relaxed [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-fg [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </main>
    </>
  );
}
