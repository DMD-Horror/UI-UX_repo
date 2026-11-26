<div align="center">
  <img src="public/assets/icon.png" width="96" height="96" alt="KramaIsland Logo" />

  <h1>KramaIsland — Web Landing Page</h1>

  <p>
    <strong>Official web landing page for <a href="https://github.com/Seavik2142/KramaIsland">KramaIsland</a> — a native, 120 fps Dynamic Island for macOS.</strong><br />
    Built with an architectural dot-matrix grid, spring choreography, View Transition theme wipes, interactive macOS previews, and synthesized tactile Web Audio.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 19.3" />
    <img src="https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 7.0" />
    <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8.3" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3" />
    <img src="https://img.shields.io/badge/Motion-14.14-0055FF?style=flat-square" alt="Motion 14.14" />
    <img src="https://img.shields.io/badge/Oxlint-1.90-18181B?style=flat-square" alt="Oxlint" />
    <a href="https://github.com/Seavik2142/KramaIsland/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-00A544?style=flat-square" alt="MIT License" /></a>
  </p>

  <p>
    <a href="https://github.com/Seavik2142/KramaIsland/raw/main/dist/KramaIsland.dmg"><strong>Download KramaIsland.dmg (v1.4.0)</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Seavik2142/KramaIsland">macOS App Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Seavik2142/KramaIsland/releases">Releases</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Seavik2142/KramaIsland/issues">Report an Issue</a>
  </p>
</div>

---

## Overview

This repository houses the interactive marketing and documentation landing page for **[KramaIsland](https://github.com/Seavik2142/KramaIsland)** (`v1.4.0`), a pure-Swift macOS Dynamic Island experience supporting media playback, CoreAudio volume HUD replacement, custom `Rows × Columns` window tiling, notification takeover, boot-session clipboard history, and a Raycast-style `⌥ Space` launcher.

The web interface combines a crisp Swiss architectural layout (`1024px` vertical rails over a `12px` radial dot-matrix canvas) with physics-based micro-interactions, real-time interactive product simulations, and zero external audio asset dependencies.

---

## Key Highlights

| Area | Details |
|---|---|
| **Architectural UI System** | Centered `1024px` paper sheet framed by continuous `1px` vertical rails, `12px` outer dot-matrix canvas, `45°` diagonal hatched section bands, tactile glossy-bevel buttons, and dotted-leader specification rows. |
| **Editorial 5-Font Pairing** | `Geist` for headings/UI, `Instrument Serif` italic hero accent, `Geist Mono` tabular specifications, `Caveat` handwritten right-gutter margin annotations, and `Pixelify Sans` architectural footer typography. |
| **Motion & Spring Physics** | Built with `motion/react` (`<MotionConfig reducedMotion="user">`): `TextSwap` rotating capability pill, `ShimmeringText` highlight sweep, spring `layoutId` tab indicators, scroll-triggered stagger reveals, `pathLength`-drawn margin arrows, and scroll-direction aware `ScrollToTop`. |
| **Interactive Product Previews** | Live macOS Notch stage switching between all 6 real app states (`Shade`, `Hover Readout`, `Launcher`, `Notifications`, `Live Activity`, `Compact Ears`) with animated audio equalizer bars, plus an interactive `1–4 × 1–4` project snap grid preview with `0 / 6 / 12 pt` gaps. |
| **Cursor-Reactive Visuals** | Real-time fluid cursor-ripple `<canvas>` ASCII character ocean, 3D spring cursor-tilting KramaIsland icon, `SpotlightCell` radial hover sheen on feature/privacy grids, and a cursor-spotlight + diagonal-hatch pixel footer wordmark. |
| **Theme Transition & Audio** | Circular View Transition wipe (`document.startViewTransition`) expanding from the click origin (`D` global shortcut) and a Web Audio API tactile sound engine (`soft`, `metal`, `confirm`, `tick`) with an instant footer mute switch. |

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript 7](https://www.typescriptlang.org/)
- **Bundler:** [Vite 8](https://vite.dev/) (`@vitejs/plugin-react`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + custom CSS tokens (`--paper`, `--surface`, `--line`, `--edge`, `--rule`, `--ink`, `--expo-out`)
- **Animations:** [Motion (`motion/react`)](https://motion.dev/) + CSS View Transitions API
- **Icons:** [Lucide React](https://lucide.dev/) + custom animated SVG icons (`DarkSideIcon`, `AnimatedVolumeIcon`)
- **Linting:** [Oxlint](https://oxc.rs/) (zero warnings, zero errors)

---

## Project Structure

```text
.
├── index.html                                # Font imports (Geist, Instrument Serif, Caveat, Pixelify Sans) & metadata
├── public/
│   └── assets/                               # Official KramaIsland screenshots & app icons
│       ├── icon.png                          # macOS app icon
│       ├── favicon.png                       # Browser favicon
│       ├── shade.png                         # Shade control center screenshot
│       ├── hover.png                         # 120 fps hover readout screenshot
│       ├── launcher.png                      # ⌥ Space launcher screenshot
│       ├── banner.png                        # Notification banner takeover screenshot
│       ├── activity.png                      # AirPods / Live Activity HUD screenshot
│       └── compact.png                       # Compact notch ears screenshot
└── src/
    ├── main.tsx                              # Application entrypoint
    ├── App.tsx                               # Main landing page layout, sections, theme/hotkey handlers & footer
    ├── index.css                             # Light/Dark CSS tokens, dot-matrix canvas, hatched bands & View Transitions
    ├── data/
    │   └── kramaData.ts                      # KramaIsland metadata, DMG/GitHub links, code snippets, shortcuts & FAQs
    ├── lib/
    │   └── sound.ts                          # Multi-layered Web Audio tactile synthesizer (soft, metal, confirm, tick)
    └── components/
        ├── HeroNotchFrame.tsx                # Interactive macOS notch stage, equalizer bars & state crossfades
        ├── AsciiOcean.tsx                    # Interactive cursor-ripple <canvas> ASCII wave field
        ├── ProjectGridPreview.tsx            # Interactive 1–4 × 1–4 snap layout & gap simulator
        └── motion/
            ├── motionConfig.ts               # Shared spring & easing constants
            ├── MotionPrimitives.tsx          # Reveal, TextSwap, ShimmeringText, CursorTiltIcon, ScrollToTop & FAQ
            ├── SpotlightCell.tsx             # Cursor-tracking radial sheen wrapper for hairline grid cells
            └── AnimatedWordmark.tsx          # Cursor-spotlight + blueprint hatch + spring-press footer wordmark
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (or `22+` / `26+`)
- **npm** `10+`

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/DMD-Horror/UI-UX_repo.git
cd UI-UX_repo

# Install dependencies
npm install

# Start the Vite development server with HMR
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the local Vite development server (`http://localhost:5173`). |
| `npm run build` | Runs TypeScript project checks (`tsc -b`) and builds the production bundle into `dist/`. |
| `npm run preview` | Serves the production build from `dist/` locally for verification. |
| `npm run lint` | Runs `oxlint` across all TypeScript and TSX source files. |

---

## Interactive Shortcuts & Details

- Press **`D`** anywhere on the page (outside text fields) to trigger the circular View Transition Light/Dark mode wipe.
- Move your cursor across the **ASCII Ocean** to generate live blue-crested wave ripples.
- Move your cursor over the **One Notch · Every Mac workflow** icon or the giant **KramaIsland** footer wordmark — and click either for a tactile spring press and mechanical click sound.
- Toggle **Sound (`On` / `Off`)**, **Theme (`Light` / `Dark`)**, or cycle **Notch Preview** states directly from the footer controls.

---

## Customization

All KramaIsland version metadata, DMG/GitHub links, install commands, keyboard shortcuts, changelog entries, and FAQs live in a single data module:

- Edit [`src/data/kramaData.ts`](src/data/kramaData.ts) to update release versions (`APP_META.version`), download URLs (`LINKS`), screenshots (`SHOWCASE_STATES`), or CLI snippets (`CODE_TABS`).
- Edit [`src/index.css`](src/index.css) to customize Light/Dark design tokens (`--paper`, `--surface`, `--brand-blue`, `--rule`).

---

## Deployment

`npm run build` outputs a static single-page bundle to `dist/` ready for any static host:

- **Vercel / Netlify / Cloudflare Pages:** Connect the repository with build command `npm run build` and output directory `dist`.
- **GitHub Pages:** Set `base: '/UI-UX_repo/'` (or your repo slug) in `vite.config.ts` and publish `dist/` via GitHub Actions.

---

## Credits & License

- **macOS Application:** [KramaIsland](https://github.com/Seavik2142/KramaIsland) created and maintained by **Mao Seavik** ([@Seavik2142](https://github.com/Seavik2142)).
- **License:** Released under the [MIT License](https://github.com/Seavik2142/KramaIsland/blob/main/LICENSE).
