# yairo.dev

Portfolio of Yairo Klarenbeek — game engineer and designer. Built with Astro, deployed to GitHub
Pages, served at `https://yairo.dev`.

## Commands

```bash
npm install        # or: npm.cmd install (PowerShell execution policy)
npm run dev        # local dev server at http://localhost:4321
npm run build      # static build to dist/
npm run preview    # preview the production build
npm run check      # Astro + TypeScript checks
```

> On Windows PowerShell, `npm` scripts may be blocked. Either run `npm.cmd ...` or once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Structure

```
src/
├─ content/
│  ├─ projects/*.md      one file → one card + one project page
│  └─ feed/*.md          one file → one feed row + one entry page + RSS item
├─ data/
│  ├─ site.ts            name, email, socials, location
│  └─ timeline.ts        timeline milestones (typed array)
├─ assets/projects/      project cover/gallery images
├─ components/           Nav, Footer, ProjectCard, FeedRow, Timeline, Gallery, Seo
├─ layouts/BaseLayout.astro
├─ pages/                routes
└─ styles/global.css     design tokens + base styles
public/                  CNAME, favicon, og.png, robots.txt
```

## Adding a project

Create `src/content/projects/my-project.md`:

```yaml
---
title: My Project
summary: One sentence for the card.
date: 2026-02-01
featured: true
role: Gameplay programmer
team: 4 people
duration: 6 weeks
status: In progress
tools: [Unity, C#]
tags: [Engineering, Game]
cover: ../../assets/projects/my-project/cover.png
gallery:
  - ../../assets/projects/my-project/01.png
links:
  - label: itch.io
    url: https://example.itch.io/my-project
---
Markdown body.
```

Cards, project pages, the sitemap and the RSS feed update automatically. `featured: true` puts a
project first on the home page and the projects index. Unknown fields fail the build, so typos are
caught early.

## Adding a feed entry

Create `src/content/feed/2026-02-01-my-entry.md`:

```yaml
---
title: My entry
date: 2026-02-01
summary: Preview text used on cards and in RSS.
tags: [Devlog]
project: my-project   # optional, links to a project slug
draft: false          # true hides it from the site and RSS
---
Body.
```

## Editing the timeline

Edit `src/data/timeline.ts`. Each item:

```ts
{
  date: '2026-02-01',
  title: 'Something happened',
  type: 'education' | 'project' | 'career' | 'milestone',
  body: 'One or two sentences.',
  meta: 'Optional mono label',
}
```

## Design tokens

All colors and fonts live at the top of `src/styles/global.css` in the `@theme` block. Changing the
accent is a one-line edit (`--color-signal`). Components use those tokens plus utility classes, so a
redesign does not require touching content or routes.

## Deploy

Pushing to `master` triggers `.github/workflows/deploy.yml` (Astro build → GitHub Pages).

One-time repository setup:

1. GitHub → repository → **Settings → Pages**.
2. **Source: GitHub Actions**.
3. **Custom domain: `yairo.dev`** → Save.
4. Wait for the DNS check, then enable **Enforce HTTPS**.

`public/CNAME` already contains `yairo.dev`, and `astro.config.mjs` sets `site` to
`https://yairo.dev`.

## DNS (Namecheap)

The domain is registered through Namecheap and currently points to Netlify. In
**Domain List → Manage → Advanced DNS**, replace the Netlify records with:

| Type  | Host | Value                    |
| ----- | ---- | ------------------------ |
| A     | @    | 185.199.108.153          |
| A     | @    | 185.199.109.153          |
| A     | @    | 185.199.110.153          |
| A     | @    | 185.199.111.153          |
| AAAA  | @    | 2606:50c0:8000:153::153  |
| AAAA  | @    | 2606:50c0:8000:154::153  |
| AAAA  | @    | 2606:50c0:8000:155::153  |
| AAAA  | @    | 2606:50c0:8000:156::153  |
| CNAME | www  | y4ir0.github.io          |

Leave the MX (email) records alone. Propagation can take from minutes up to a few hours.
