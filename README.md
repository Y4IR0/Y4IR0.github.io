# yairo.dev

Portfolio of Yairo Klarenbeek, game programmer and designer. Built with Astro, deployed to GitHub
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

The top of the home page is a full-width media slot.

- **Image:** `public/media/ocean.jpg` is used when no video exists.
- **Video:** drop a muted, looping clip at `public/media/ocean.mp4` (H.264 MP4, 8 to 15 seconds,
  ideally under 15 MB). It activates automatically on the next build. The image is used as its poster.
- **GIF:** put the file in `public/media/` and change the hero in `src/pages/index.astro` to:
  `<OceanHero videoSrc="/media/ocean.gif" mediaType="image" />`
- `prefers-reduced-motion` pauses the video.
- Component: `src/components/OceanHero.astro`.

## Structure

```
src/
├─ content/
│  ├─ projects/*.md      one file → one card + one project page
│  └─ feed/*.md          one file → one feed row + one entry page + RSS item
├─ data/
│  ├─ site.ts            name, email, socials, location
│  ├─ tags.ts            colour map for tags
│  ├─ projectThemes.ts   itch.io colour themes per project
│  └─ timeline.ts        timeline milestones (typed array)
├─ assets/projects/      project covers and gallery images
├─ components/           Nav, Footer, OceanHero, ProjectGrid, ProjectCard,
│                        FeedRow, TimelineTree, ExploreLinks, Gallery, Seo, Tag
├─ layouts/BaseLayout.astro
├─ pages/                routes, including /resume/
└─ styles/global.css     design tokens + component styles
public/
├─ media/                ocean image and optional video
├─ Yairo_Klarenbeek_CV.pdf
├─ CNAME                 yairo.dev
└─ og.png, favicon.svg, robots.txt
```

## Home page

The home page contains the ocean hero, the project grid, and three large link tiles to Timeline,
Contact and Resume. The feed and About pages still exist at `/feed/` and `/about/`.

## Projects

The home page and `/projects/` share `ProjectGrid.astro`, which renders every project card from
Markdown. There is no tag filter or sorting control.

Cards show the project image, title, summary and coloured tags. Project pages can use the colours of
their itch.io page through `src/data/projectThemes.ts`. The detail card shows Role, Team, Duration and
Date.

## Adding a project

Create `src/content/projects/my-project.md`:

```yaml
---
title: My Project
summary: One sentence for the card.
date: 2026-02-01
# endDate: 2026-03-15   # optional, shows a date range
featured: true
role: Gameplay programmer
team: 4 people
duration: 6 weeks
tools: [Unity, C#]
tags: [Programming, Design, Study]
cover: ../../assets/projects/my-project/cover.png
gallery:
  - ../../assets/projects/my-project/01.png
links:
  - label: itch.io
    url: https://example.itch.io/my-project
---
Markdown body.
```

Only the month is shown on the site, but `date` still needs a full ISO value for sorting. Set the day
to `01`. An optional `endDate` shows a range, as used by FFT Ocean and The Last Witch Trial. An
optional `cardCover` can supply a different crop for the project card. Covers, galleries, project
pages, the sitemap and the feed update automatically.

## Adding a feed entry

Create `src/content/feed/2026-02-my-entry.md`:

```yaml
---
title: "My entry"
date: 2026-02-01
summary: Preview text used on cards and in RSS.
tags: [Devlog]
project: my-project   # optional, links to a project slug
draft: false          # true hides it from the site and RSS
---
Body.
```

Dates are displayed as month and year only. Keep the filename and `date` in the same month.

## Editing the timeline

Edit `src/data/timeline.ts`:

```ts
{
  date: '2026-02-01',
  title: 'Something happened',
  type: 'education' | 'project' | 'career' | 'milestone',
  body: 'One sentence.',
  project: 'my-project',   // optional button to the project page
}
```

The timeline page is an illustrated SVG tree on a light sky background. Newest entries are at the
canopy and the oldest are at the roots. The home page links to it from the timeline tile.

## Resume

`/resume/` embeds `public/Yairo_Klarenbeek_CV.pdf` and offers a download button. Replace that file to
update the resume.

## Design tokens

All colours, fonts and radii live at the top of `src/styles/global.css` in the `@theme` block:

```css
--color-bg: #08080a;
--color-surface: #111113;
--color-fg: #f3f0ec;
--color-accent: #ff6b4a;
--color-sea: #e6b3b0;
--color-sun: #ffc857;
--radius-card: 12px;
```

## Deploy

This project is configured to deploy as a GitHub **user site**, so the repository must be named
`Y4IR0.github.io` to serve the portfolio at the root of `yairo.dev`. A repository with another name
is served under `/<repository>/` instead.

Pushing to `main` triggers `.github/workflows/deploy.yml` (Astro build → GitHub Pages).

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
