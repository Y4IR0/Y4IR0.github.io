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

> On Windows PowerShell, `npm` scripts may be blocked. Run `npm.cmd ...` or once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## The ocean hero

The top of the home page is a full-width video slot with a generated poster fallback.

- **Video:** drop a muted, looping clip at `public/media/ocean.mp4` (H.264 MP4, 8–15 seconds,
  ideally under ~15 MB). It activates automatically on the next build — no code change.
- **GIF:** put the file in `public/media/` and change the hero in `src/pages/index.astro` to:
  `<OceanHero videoSrc="/media/ocean.gif" mediaType="image" />`
- **Fallback:** `public/media/ocean-poster.svg` is shown whenever no video exists. Replace it with a
  still frame if you want a specific first image.
- `prefers-reduced-motion` pauses the video automatically.
- Component: `src/components/OceanHero.astro`.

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
├─ components/           Nav, Footer, OceanHero, ProjectExplorer, ProjectCard,
│                        FeedRow, Timeline, Gallery, Seo
├─ layouts/BaseLayout.astro
├─ pages/                routes
└─ styles/global.css     design tokens + component styles
public/
├─ media/                hero video + poster
├─ CNAME                 yairo.dev
└─ og.png, favicon.svg, robots.txt
```

## Projects and filtering

The projects section on the home page and `/projects/` share `ProjectExplorer.astro`:

- tag chips narrow the list (multiple tags = must match all selected tags)
- **Newest / Oldest** reorders the cards
- the result count and empty state update live
- everything is client-side, so the page stays static

Cards are generated from Markdown — picture, title, description, tags. No manual card list.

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

Cards, project pages, the sitemap and the feed update automatically. Unknown fields fail the build,
so typos are caught early. `featured` is still supported in content, but the explorer sorts by date.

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

Edit `src/data/timeline.ts`:

```ts
{
  date: '2026-02-01',
  title: 'Something happened',
  type: 'education' | 'project' | 'career' | 'milestone',
  body: 'One or two sentences.',
  meta: 'Optional label',
}
```

## Design tokens

All colors, fonts and radii live at the top of `src/styles/global.css` in the `@theme` block:

```css
--color-bg: #f7f1e6;      /* sand */
--color-surface: #fffcf5;
--color-fg: #103038;      /* deep ocean */
--color-accent: #ff6b4a;  /* coral */
--color-sea: #1c736f;
--color-sun: #ffc857;
```

Changing the accent or swapping the display font is a small edit — components use the tokens, not
hard-coded colors.

## Deploy

Pushing to `master` triggers `.github/workflows/deploy.yml` (Astro build → GitHub Pages).

One-time repository setup:

1. GitHub → repository → **Settings → Pages**.
2. **Source: GitHub Actions**.
3. **Custom domain: `yairo.dev`** → Save.
4. Wait for the DNS check, then enable **Enforce HTTPS**.

`public/CNAME` contains `yairo.dev`, and `astro.config.mjs` sets `site` to `https://yairo.dev`.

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
