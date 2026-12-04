// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

/**
 * The "New." section, as data. Each release: edit this file only.
 * See docs/RELEASE.md for the checklist and a card template.
 */

/** What fills the lower half of a card. */
export type Visual =
  | { kind: "number"; value: string }
  | { kind: "image"; src: string; alt: string; position?: string }
  | { kind: "codes"; codes: string[]; caption: string }
  | { kind: "search"; query: string; result: string; where: string }
  | { kind: "bars" }
  | { kind: "none" };

export type Card = {
  /** The release that shipped it, without the "v". */
  version: string;
  title: string;
  /** One plain sentence a first-time visitor understands. */
  body: string;
  /** Where "more" goes: usually a wiki page. */
  href: string;
  /** wide = 4 of 6 columns, tall = 2 columns over 2 rows, small = 2 columns. */
  size: "wide" | "tall" | "small";
  visual: Visual;
};

const WIKI = "https://wiki.nexisdev.org";

export const WHATS_NEW: { releases: string[]; cards: Card[] } = {
  releases: ["1.33", "1.34"],
  cards: [
    {
      version: "1.34",
      title: "36 gradient themes",
      body: "Color schemes sampled from real gradients, each with a light and a dark version.",
      href: `${WIKI}/features/themes/`,
      size: "wide",
      visual: { kind: "number", value: "36" },
    },
    {
      version: "1.33",
      title: "Window glass",
      body: "Turn the sidebar, terminal and panels into frosted glass over a background you choose.",
      href: `${WIKI}/features/themes/#window-glass`,
      size: "tall",
      visual: {
        kind: "image",
        src: "/media/themes",
        alt: "Nexis glass settings: Off, Clear, Regular, Frosted and Tinted",
        position: "62% 50%",
      },
    },
    {
      version: "1.34",
      title: "Errors that say what to do",
      body: "When something fails, Nexis names the problem in plain words, suggests the fix and gives a code you can search.",
      href: `${WIKI}/troubleshooting/error-codes/`,
      size: "small",
      visual: {
        kind: "codes",
        codes: ["NX-FS001", "NX-PTY001", "NX-GIT004", "NX-FS002", "NX-GIT007", "NX-PTY003"],
        caption: "75 codes",
      },
    },
    {
      version: "1.33",
      title: "Search every setting",
      body: "Type what you want to change and jump straight to the switch that does it.",
      href: `${WIKI}/configuration/settings/#search`,
      size: "small",
      visual: { kind: "search", query: "zoom", result: "UI zoom level", where: "Settings · General" },
    },
    {
      version: "1.33",
      title: "Ward, plus a background library",
      body: "A new animated welcome screen, and a gallery of looping backgrounds to download.",
      href: `${WIKI}/features/themes/#backgrounds`,
      size: "wide",
      visual: {
        kind: "image",
        src: "/media/welcome",
        alt: "Nexis welcome screen over a dithered violet background",
        position: "50% 40%",
      },
    },
    {
      version: "1.33",
      title: "Epoch, built in",
      body: "Explore datasets with SQL and compare training runs, in a Nexis window.",
      href: `${WIKI}/ecosystem/epoch/`,
      size: "small",
      visual: { kind: "bars" },
    },
  ],
};
