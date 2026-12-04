// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

export const SITE = {
  name: "Nexis",
  tagline: "Everything in one window.",
  description:
    "Nexis is an open-source, AI-native terminal and developer environment. Terminal, editor, agent, Git, local ML and SVG tools in one window. No telemetry. Your own keys or local models.",
  repo: "https://github.com/rwetz/Nexis",
  releases: "https://github.com/rwetz/Nexis/releases",
  latest: "https://github.com/rwetz/Nexis/releases/latest",
  wiki: "https://wiki.nexisdev.org",
  fallbackVersion: "v1.34.0",
} as const;

export const ATTRIBUTION = {
  terax: "https://github.com/crynta/terax-ai",
  crynta: "https://github.com/crynta",
} as const;

export type Reel = {
  id: string;
  label: string;
  title: string;
  src: string;
  poster: string;
  portrait?: boolean;
};

/** The pinned reel, in scroll order. Every clip is real Nexis v1.34.0 footage at 60 fps. */
export const REEL: Reel[] = [
  { id: "terminal", label: "01", title: "Terminal", src: "/media/terminal.mp4", poster: "/media/terminal" },
  { id: "editor", label: "02", title: "Editor", src: "/media/editor.mp4", poster: "/media/editor" },
  { id: "agent", label: "03", title: "Agent", src: "/media/agent.mp4", poster: "/media/agent", portrait: true },
  { id: "themes", label: "04", title: "Glass", src: "/media/themes.mp4", poster: "/media/themes" },
];

/** The marquee: every surface that ships in the box. */
export const SURFACES = [
  "Terminal",
  "Editor",
  "Agent",
  "Git",
  "Debugger",
  "LSP",
  "Notebooks",
  "SSH",
  "Containers",
  "Web Workbench",
  "Vellum",
  "Quill",
  "Synapse",
  "Pulse",
  "Epoch",
  "Atlas",
  "Portal",
] as const;

export const NUMBERS = [
  { value: 10, prefix: "<", suffix: " MB", label: "Install" },
  { value: 0, prefix: "", suffix: "", label: "Telemetry" },
  { value: 14, prefix: "", suffix: "", label: "AI providers" },
  { value: 3, prefix: "", suffix: "", label: "Platforms" },
] as const;
