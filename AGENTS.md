# AGENTS.md

## Project

Clyde Arellano's portfolio: one audience, one site. Astro builds static HTML; Vue 3 powers the interactive islands.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the dev server (port 4321)
- `npm run build` — build to `dist/`
- `npm run preview` — preview the build

## Architecture

- `src/pages/index.astro` — home page; `src/pages/projects/[id].astro` — case studies for featured projects
- `src/layouts/Base.astro` — shared `<head>` (title, description, canonical, Open Graph, Twitter), theme script, header, footer, quick-jump menu
- `src/components/*.astro` — static sections (no JavaScript shipped)
- `src/components/vue/` — `ProjectExplorer.vue` (skills + projects with the skill filter), `FlowDiagram.vue` (explorable workflow diagram), `QuickJump.vue` (⌘K / Ctrl+K menu)
- `src/styles/tokens.css` — Midnight Cobalt tokens, light and dark; `src/styles/base.css` — all other styles
- `src/data/site.json` and `src/content/projects/*.md` — all content
- `wrangler.jsonc` lives in the project root; never put files in `dist/` by hand, the build empties it

## Rules

- No client/technical split, no audience selector, no client-only sections.
- Do not fabricate project outcomes, technical claims, metrics or screenshots.
- Keep Midnight Cobalt as the only palette. Use teal only for decoration (status dot), not text on light backgrounds.
- Motion: colour/border/background transitions up to 150ms, opacity up to 200ms. Nothing scales, follows the cursor or reveals on scroll. The only self-playing motion is the hero request-path diagram (`RequestTrace.astro`): CSS-only, opacity/transform, plays once in under 3s and then rests (keeps it under WCAG 2.2.2's 5-second limit). No animation or transitions under `prefers-reduced-motion`.
- Everything must be readable without JavaScript: interactive parts render a static fallback before hydration (`hydrated` flag) and controls that need JavaScript start `hidden`.
- Keep keyboard access, visible focus, semantic HTML, screen-reader announcements for filter results, and print styles.
- Keep dependencies light; add a package only when the platform can't reasonably do it.
- Run `npm run build` after changes.
