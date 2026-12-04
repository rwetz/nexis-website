// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import { ATTRIBUTION, SITE } from "@/lib/content";
import { Mark } from "./ui";

const LINKS = [
  { href: SITE.wiki, label: "Wiki" },
  { href: SITE.repo, label: "GitHub" },
  { href: SITE.releases, label: "Releases" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/accessibility/", label: "Accessibility" },
  { href: "/third-party-notices/", label: "Notices" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg px-4 py-12 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm text-dim">
          <Mark className="size-5 text-fg" />
          <span>
            Inspired by{" "}
            <a href={ATTRIBUTION.terax} className="text-soft underline-offset-4 hover:underline">
              Terax
            </a>{" "}
            by{" "}
            <a href={ATTRIBUTION.crynta} className="text-soft underline-offset-4 hover:underline">
              crynta
            </a>
            . Apache-2.0.
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-dim transition-colors duration-500 ease-fluid hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
