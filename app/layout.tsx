// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SITE } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexisdev.org"),
  title: "Nexis",
  description: SITE.description,
  openGraph: {
    title: "Nexis",
    description: SITE.tagline,
    images: [{ url: "/media/welcome.webp", width: 1920, height: 1080 }],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0d10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <noscript>
          <style>{"main [style*='opacity:0']{opacity:1!important;filter:none!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
