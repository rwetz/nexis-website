// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

"use client";

import { useEffect, useState } from "react";

type Row = { name: string; fps: number; p95: number; slow: number; n: number };

/**
 * Frame meter for performance checks. Only mounts with `?perf` in the URL.
 * Shows live FPS, then per-section FPS, 95th percentile frame time and the
 * count of frames over 25 ms, keyed by the section under the middle of the
 * screen. Nothing here ships to visitors who do not ask for it.
 */
export function PerfHud() {
  const [on, setOn] = useState(false);
  const [live, setLive] = useState(0);
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    // Read after mount so the static export renders the same HTML everywhere.
    const id = window.setTimeout(() => setOn(new URLSearchParams(window.location.search).has("perf")), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!on) return;
    const per = new Map<string, number[]>();
    let last = performance.now();
    let raf = 0;
    let window1: number[] = [];
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (document.visibilityState === "visible" && dt < 500) {
        const mid = window.innerHeight / 2;
        const section = [...document.querySelectorAll("section")].find((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= mid && r.bottom >= mid;
        });
        const name = section?.id || section?.getAttribute("aria-label") || "other";
        const list = per.get(name) ?? [];
        list.push(dt);
        per.set(name, list);
        window1.push(dt);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const report = window.setInterval(() => {
      if (window1.length) setLive(Math.round(1000 / (window1.reduce((a, b) => a + b, 0) / window1.length)));
      window1 = [];
      setRows(
        [...per].map(([name, a]) => {
          const s = [...a].sort((x, y) => x - y);
          return {
            name,
            n: a.length,
            fps: Math.round(1000 / (a.reduce((x, y) => x + y, 0) / a.length)),
            p95: +s[Math.floor(s.length * 0.95)].toFixed(1),
            slow: a.filter((x) => x > 25).length,
          };
        }),
      );
    }, 500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(report);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] rounded-xl bg-black/80 p-3 font-mono text-[11px] leading-relaxed text-white ring-1 ring-white/15 backdrop-blur">
      <div className="mb-1 text-[13px]">{live} fps</div>
      <table>
        <thead className="text-white/50">
          <tr>
            <th className="pr-3 text-left font-normal">section</th>
            <th className="pr-3 text-right font-normal">fps</th>
            <th className="pr-3 text-right font-normal">p95 ms</th>
            <th className="text-right font-normal">&gt;25 ms</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="max-w-[14rem] truncate pr-3">{r.name}</td>
              <td className="pr-3 text-right">{r.fps}</td>
              <td className="pr-3 text-right">{r.p95}</td>
              <td className="text-right">{r.slow}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
