# CLAUDE.md

Follow `AGENTS.md` as the primary project guide.

## Working notes

- Framework: Astro 7 with `@astrojs/vue` for islands.
- Content: `src/data/site.json` and `src/content/projects/*.md` (schema in `src/content.config.ts`).
- Theme preference key: `theme` with `light` or `dark`; `<html>` gets `dark-theme` or `light-theme`.
- Site address: `https://portfolio.clydesavvy.workers.dev` (set in `astro.config.mjs`, `robots.txt` and the preview image).
- Validate changes with `npm run build`.
