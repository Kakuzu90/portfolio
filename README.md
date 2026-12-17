# Clyde Arellano — portfolio

A single-page portfolio built with Astro, with Vue for the interactive parts. Every page is pre-rendered to static HTML and served from Cloudflare Workers static assets.

## Pages

- `/` — home: hero, skills, projects, experience, about, contact
- `/projects/<id>/` — a case study for each featured project
- `/404` — not-found page
- `/dev` and `/client` (the old views) redirect to `/` via `public/_redirects`

## Development

```bash
npm install
npm run dev
```

Build and preview the production site:

```bash
npm run build
npm run preview
```

Deploy with Wrangler from this folder (it reads `wrangler.jsonc` and uploads `dist/`):

```bash
npx wrangler deploy
```

## Content

- `src/data/site.json` — name, role, pitch, availability, about, grouped skills, experience, contact
- `src/content/projects/*.md` — one file per project. The front matter holds `name`, `role`, `summary`, `stack`, `featured`, `order` and an optional `flow` (the workflow diagram steps). The Markdown body is the case study for featured projects, and the short description for the others.

Skills that appear in a project's `stack` become filter buttons on the home page.

## Link previews

`public/og-image.png` (1200×630) is the preview image for every page. After deploying a change to it, refresh the cached preview with Facebook's Sharing Debugger.
