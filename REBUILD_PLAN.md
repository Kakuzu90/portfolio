# Portfolio rebuild plan

Written 16 December 2026. Status: phases 0 and 3–7 built on the `rebuild` branch; phase 1 content is drafted from existing wording and awaits review.

## 1. Goal

Rebuild the portfolio from scratch (content, design and layout) as one site that shows Clyde's skills, projects and experience to any visitor.

Decisions already made:

- **One portfolio.** No client/technical split, no selector page, no view switch.
- **Interactive, but calm.** Interactions help visitors explore the work. No cursor effects, parallax, scroll reveals, typing effects or autoplay.
- **Honest content.** No invented results, screenshots or claims.

## 2. Decisions still open

Each has a default. The build follows the default unless you change it.

| # | Decision | Default |
|---|---|---|
| 1 | Framework | Astro, with Vue for the interactive parts (see section 6) |
| 2 | Visual style | Refined Swiss/editorial layout, Midnight Cobalt colours kept, monospaced labels for technical details |
| 3 | Featured projects | Teacher Document Review, FETCH ME, Academic Document Repository |
| 4 | Availability line | Keep one line: "Open to full-time roles and freelance projects" |
| 5 | Site address | `https://portfolio.clydesavvy.workers.dev/` (from your latest commit) |
| 6 | Old addresses | `/dev` and `/client` redirect to `/` |

## 3. Site structure

```
/                      Home (single scrolling page)
/projects/<id>/        One case study page per featured project
/404                   Not-found page
```

Home page sections, in order:

1. **Hero**: name, role, one-line pitch, availability line, buttons for résumé, GitHub and email.
2. **Skills**: three groups (Daily, Comfortable, Have shipped with). Selecting a skill filters the projects.
3. **Featured projects**: three projects, each with a summary, your role, the stack, an explorable architecture diagram and a link to the case study.
4. **Other projects**: the remaining three as a compact list.
5. **Experience**: timeline of three roles; each expands for detail.
6. **About**: one short paragraph.
7. **Contact**: email with a copy button, LinkedIn, GitHub.

Every page has: a header with section links, the light/dark toggle, the quick-jump menu (⌘K / Ctrl+K), a skip link and a footer with the last-updated date.

## 4. Content

### What changes

- Replace the single `data.json` with:
  - `src/data/site.json`: name, role, pitch, availability, about, skills (grouped), experience, contact.
  - `src/content/projects/<id>.md`: one Markdown file per project.
- Merge each project's client and technical text into one description. Drop `clientSummary`, `clientProblem`, `clientSolution`, `benefit`, `features` as separate fields.
- Delete the `client` section (services, process, client hero text).

### Project file format

```markdown
---
name: Teacher Document Review System
role: System Designer and Backend Developer
summary: A central workspace for submitting, reviewing, revising and approving educational documents.
stack: [Laravel, MySQL]
featured: true
order: 1
flow:
  - label: Submission
    note: <what you built at this step>
  - label: Reviewer feedback
    note: <...>
---

## Problem
## Approach
## What I built
## Outcome
```

`flow` drives the architecture diagram. `stack` drives the skill filter.

### What I need from you

1. For each featured project: the real engineering notes per workflow step (two or three sentences each), and any outcome you can state truthfully.
2. The year or period of each project.
3. Skill grouping: which skills are daily, which are comfortable, which you have only shipped with once or twice.
4. One concrete achievement per job, if you have one you can share.
5. Confirmation of the six defaults in section 2.

Where you have nothing to add, the site keeps the current wording.

## 5. Design

- **Layout:** single column, about 960px wide, ruled section dividers, numbered section labels in monospace.
- **Colour:** the existing Midnight Cobalt tokens (light and dark), carried over from `style.css`. They already passed the contrast work.
- **Type:** IBM Plex Sans for text, JetBrains Mono for labels and stack names. Fonts are self-hosted so the page doesn't wait on Google Fonts.
- **Projects:** rows and panels with a diagram each. No image placeholders.
- **Removed:** the loading screen and the page-to-page transition. Static pages appear at once, so neither is needed.

### Motion rules

- Allowed: colour, border and background changes up to 150ms; opacity fades up to 200ms.
- Not allowed: anything that moves, scales, follows the cursor, or plays on scroll or on its own.
- With reduced motion turned on in the visitor's system: no transitions at all.

## 6. Technical setup

**Astro** builds every page into finished HTML, so search engines and link previews read the real content, and each case study gets its own address and preview card. Vue stays for the two parts that hold state.

| Part | Built with |
|---|---|
| Pages, layout, sections | Astro components (no JavaScript sent to the browser) |
| Skill filter and project list | Vue component, rendered to HTML at build time, made interactive in the browser |
| Quick-jump menu | Vue component, loaded when the browser is idle |
| Theme toggle, copy-email button, diagram step selection | Small plain scripts |
| Experience expand/collapse | Built-in `<details>` element, no script |
| Hosting | Cloudflare Workers static assets, `wrangler.jsonc` in the project root |

Kept from the current site: the `theme` setting in the browser, the script that applies the theme before the page paints, the print styles and the accessibility work.

Fallback if you prefer not to change framework: keep Vue and Vite and add `vite-ssg` to produce static pages. Smaller change, fewer features (no content collections).

### Folder layout

```
clyde/
  astro.config.mjs
  wrangler.jsonc
  public/            favicon, resume.pdf, og-image.png, _redirects
  src/
    content/projects/*.md
    data/site.json
    layouts/Base.astro
    components/      Header, Hero, Skills, ProjectRow, FlowDiagram, Timeline, Contact, Footer
    components/vue/  ProjectExplorer.vue, QuickJump.vue
    pages/           index.astro, projects/[id].astro, 404.astro
    styles/          tokens.css, base.css
```

## 7. Interactions

| Interaction | Behaviour | Without JavaScript |
|---|---|---|
| Skill filter | Select a skill; matching projects stay bright, others dim. "All" resets. | All projects shown |
| Architecture diagram | Select a step to read its note | All notes shown as a numbered list |
| Quick-jump menu | ⌘K / Ctrl+K opens a list: sections, projects, copy email, résumé, theme | Header links still work |
| Copy email | Copies the address, shows "Copied" for two seconds | Normal email link |
| Experience entries | Expand and collapse | Works (native element) |
| Theme toggle | Light/dark, remembered | Follows the system setting |

All controls are real buttons with visible focus outlines, and filter results are announced to screen readers.

## 8. Build phases

Each phase ends with something you can look at and approve.

**Phase 0: Prepare**
- Create a `rebuild` branch. `master` stays live and untouched until the end.
- Move `dist/wrangler.jsonc` to the project root and fix its assets path. (Today a build deletes it.)
- Check that the installed Node version is one Astro supports.

**Phase 1: Content**
- You send the items in section 4.
- I draft `site.json` and the six project files and you review the wording.
- Done when: every sentence on the site is one you've approved.

**Phase 2: Design preview**
- A static mock of the home page and one case study, in light and dark, desktop and mobile.
- Done when: you approve the look before any real build starts.

**Phase 3: Foundation**
- Scaffold Astro, carry over the colour and type tokens, build the base layout, header, footer and theme toggle.
- Add the shared `<head>`: title, description, Open Graph and Twitter tags per page.
- Done when: an empty styled page builds and deploys to a preview address.

**Phase 4: Home page**
- Build the seven sections from the content files.
- Done when: the home page is complete and readable with JavaScript turned off.

**Phase 5: Interactions**
- Skill filter, diagrams, quick-jump menu, copy email.
- Done when: each works by mouse, keyboard and screen reader, and follows the motion rules.

**Phase 6: Case study pages**
- `/projects/<id>/` for the three featured projects, with next/previous links.

**Phase 7: Link previews and search**
- A real 1200×630 `og-image.png` with your logo and name. (The current tags point at `favicon.png` but declare 1200×630, so previews may crop badly or be skipped.)
- `og:url` and canonical address per page, sitemap, `robots.txt`, 404 page.
- Redirect `/dev` and `/client` to `/`.

**Phase 8: Checks**
- `npm run build` passes.
- Keyboard-only pass, contrast check in both themes, reduced-motion check, no-JavaScript check.
- Mobile, tablet and desktop widths; print layout.
- Lighthouse run for performance, accessibility and SEO.

**Phase 9: Launch and clean up**
- Merge `rebuild` into `master` and deploy.
- Refresh the preview in Facebook's Sharing Debugger so Messenger shows the new card.
- Delete the old Vue app files, and rewrite `README.md`, `AGENTS.md` and `CLAUDE.md` to describe the new site.

## 9. Not included

- Blog or writing section
- Contact form with a backend
- Analytics
- A content management system
- Project screenshots (can be added later if you have real ones)

Any of these can be a follow-up once the rebuild is live.
