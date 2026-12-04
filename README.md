<p align="center">
  <img src="assets/logo.png" width="128" alt="Nexis logo: the heptagram mark on a dark tile">
</p>

<h1 align="center">Nexis website</h1>

<p align="center">
  The showcase site for <a href="https://github.com/rwetz/Nexis">Nexis</a>, live at <a href="https://nexisdev.org">nexisdev.org</a>.
</p>

<p align="center">
  <a href="https://github.com/rwetz/nexis-website/actions/workflows/deploy.yml"><img src="https://github.com/rwetz/nexis-website/actions/workflows/deploy.yml/badge.svg" alt="Deploy"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-F2A93B?labelColor=18181B" alt="License: MIT"></a>
</p>

![The hero: a liquid chrome heptagram above the chrome Nexis wordmark, with Download and GitHub buttons](docs/main.png)

A single scrolling page built around one object. It opens on a dark screen with a
liquid chrome heptagram; any click, scroll or key spins it up into the hero. From
there the page runs through real 60 fps footage of Nexis, a metal marquee of
everything in the box, what is new in 1.33 and 1.34, and the mark again in
liquid glass, before the chrome returns for the close.

## Features

| Section | What it does |
|---|---|
| Welcome | Full-screen liquid chrome heptagram (WebGL). Ripples on entry, then lifts into the hero |
| Hero | Chrome wordmark, live latest release from the GitHub API, app frame that tilts flat on scroll |
| Reel | Pinned for four screens: Terminal, Editor, Agent, Glass. Clips wipe in as you scroll |
| Surfaces | Two counter-scrolling marquees, skewed by scroll velocity |
| New | Bento of 1.33 and 1.34 headlines with live details (error code ticker, settings search) |
| Numbers | Count-up stats |
| Glass | The mark as liquid glass refracting 3D type, in its own lazily mounted canvas |
| Close | The chrome mark returns behind the download call |

Colours are the Nexis default dark theme without the rainbow accent: slate surfaces,
frost text, coral brand, violet from the default welcome background.

## Keys

| Keys | |
|---|---|
| <kbd>Enter</kbd> <kbd>Space</kbd> <kbd>↓</kbd> <kbd>PgDn</kbd> | Leave the welcome screen |
| <kbd>Esc</kbd> | Close the mobile menu |

## Install

Nothing to install to view it: open [nexisdev.org](https://nexisdev.org).

From source (Node 20+):

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm run start    # serve ./out
npm run lint
```

## Configuration

| Path | Purpose |
|---|---|
| `lib/content.ts` | Copy, links, reel order, marquee, numbers |
| `lib/stage-store.ts` | Shared scroll and pointer state read by the WebGL stage each frame |
| `components/stage/` | Heptagram extrusion, liquid chrome shader, chrome and glass canvases |
| `components/site/` | Page sections |
| `public/media/` | Footage (1920x1080, 60 fps H.264) and AVIF/WebP posters |
| `public/CNAME` | Custom domain |

### Footage

Every clip is real Nexis v1.34.0 on the default theme, captured at 60 fps from a
4K display with ffmpeg `ddagrab` and NVENC, then downscaled with Lanczos:

```bash
ffmpeg -f lavfi -i "ddagrab=framerate=60:offset_x=X:offset_y=Y:video_size=WxH,hwdownload,format=bgra"   -c:v hevc_nvenc -preset p1 -rc constqp -qp 14 raw.mp4
ffmpeg -i raw.mp4 -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -r 60   -c:v libx264 -preset slow -crf 21 -movflags +faststart out.mp4
```

Respect `prefers-reduced-motion`: the welcome screen is skipped, videos stay on
their posters and the marquee stops.

## Development

Static export (`output: "export"`) deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to
`main`. The WebGL stages are client-only dynamic imports, so three.js (about 1 MB)
loads after the page is interactive and never blocks the HTML.

| Task | Where |
|---|---|
| Update for a release | [`docs/RELEASE.md`](docs/RELEASE.md): version, the "New." cards in `lib/whats-new.ts`, numbers |
| Check frame rate | Open the site with `?perf` for a live FPS meter per section |

## License

Site code is [MIT](LICENSE). Third-party work is listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Nexis itself is Apache-2.0, inspired
by [Terax](https://github.com/crynta/terax-ai) by crynta.

---

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/heptagram-white.svg">
    <img src="docs/brand/heptagram-black.svg" alt="heptagram" width="48">
  </picture>
</p>
