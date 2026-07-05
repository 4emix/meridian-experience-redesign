# MERIDIAN — From Flat Line to Form

An immersive web experience for **Meridian Yapı** (İzmir, est. 2006) — architecture, engineering & construction on the Aegean coast.

## Identity — 38°N / 27°E

Themed on the brand's own name: meridians, navigation, precision.

- **Palette:** porcelain/ivory field `#f4f2eb`, midnight-petrol ink `#0e3a3f`, single copper accent `#b87333`.
- **Signature motif:** meridian tick rules with °N/°E mono annotations (İzmir's real coordinates) threaded through every section header; a fixed right-edge survey rail reads page scroll as degrees traversed (0°–360°).
- **Type:** Newsreader (display serif, italic emphasis) + Figtree (grotesque) + IBM Plex Mono (annotations), loaded via `next/font` with `latin-ext` for Turkish glyphs.

## The experience

- Scroll-scrubbed hero: the plan orbits from 2D drawing into a 3D isometric model as you scroll (`components/intro/VideoScrubHero.tsx`; a pure Three.js variant lives in `ScrollPlanHero.tsx`).
- Premium scrolling site below: studio, stats, expertise, pinned horizontal projects, process, and contact. EN/TR i18n via `lib/i18n.tsx`.

## Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · Framer Motion · Three.js.

## Develop

```bash
npm install
npm run dev   # http://localhost:3008
```

## Deploy

Zero-config on **Vercel** — import the repo and deploy. Build: `next build`.

Imagery and the hero orbit video were generated with Higgsfield.
