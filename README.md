# OKAMICODER — homepage

Editorial developer portfolio for Okami (web & CLI developer, CachyOS): a bilingual
(EN/RU) single page with an interactive terminal, live project demos, a scroll-scrubbed
manifesto, and a skills matrix — three switchable themes, no trackers.

## Stack
  
- React 18 + TypeScript + Vite (base path `/homepage/`)
- GSAP + ScrollTrigger (hero scroll, manifesto word scrub), Lenis (smooth scroll)
- SASS with CSS custom properties for theming
- lucide-react icons, JetBrains Mono / Space Grotesk / Instrument Serif fonts
       
## Commands

```sh
npm ci          # install
npm run dev     # dev server
npm run build   # type-check + production build → dist/
npm run preview # serve the production build locally
```

## Structure

```
.github/workflows/deploy.yml   # GitHub Pages deploy (push to main)
public/assets/                 # static assets — put okami.jpg here
src/components/                # HUD, HeroTerminal, ProjectShowroom, Manifesto, ArsenalMatrix, Footer
src/components/demos/          # NotesDemo, GraphDemo, ColorExtractDemo, AudioDemo
src/context/                   # ThemeContext (3 themes), LanguageContext (EN/RU)
src/data/                      # en.ts / ru.ts — all UI copy, fully translated
src/hooks/                     # useUtcClock, useScrollSpy
src/lib/                       # color, graph (spline), clipboard helpers
src/styles/                    # tokens, themes, reset, animations, main
```

## Themes

`OBSIDIAN` (#0A0B0D / #F2F2F0 / #34D399), `ALABASTER` (#F4F3EF / #111215 / #E11D48),
`CACHY` (#081214 / #E6F4F1 / #2DD4BF). Cycled from the HUD with a circular clip-path
transition; disabled under `prefers-reduced-motion`.

## Portrait asset

The hero portrait expects `public/assets/okami.jpg` (4:5). Until the real photo is
added, the hero shows a 狼 kanji placeholder block instead — add the file and it
renders automatically.
