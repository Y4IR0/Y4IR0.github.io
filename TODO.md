# Placeholder content to replace

The site is fully wired. These are the parts that are plausible-but-invented and should be replaced
with real information before sharing the link widely.

## Hero

- [ ] Add the ocean clip at `public/media/ocean.mp4` (or a GIF, see README). The current
      `public/media/ocean-poster.svg` is a generated placeholder.
- [ ] Replace the poster with a real still frame if you want a specific first image.

## Content

- [ ] `src/data/timeline.ts` — confirm/replace every date. Currently approximate:
      2018 Roblox start, 2021 shipping experiences, 2023 secondary school, 2024 Saxion,
      2025 first team project/jam, 2026 portfolio rebuild.
- [ ] `src/content/projects/roblox-systems.md` — real project name, scope, links, images.
- [ ] `src/content/projects/cmgt-team-project.md` — real project name, team, outcome, links.
- [ ] `src/content/projects/game-jam-entry.md` — real jam name, date, itch.io URL.
- [ ] `src/content/projects/engine-tooling.md` — keep only if it reflects the real tool.
- [ ] `src/content/feed/*.md` — four seeded devlog entries; rewrite in your own voice or delete.
- [ ] `src/data/site.ts` — confirm email, LinkedIn URL, itch.io URL.
- [ ] `src/pages/about.astro` — replace the "Photo coming soon" gradient block with a real photo
      and adjust the bio to your actual experience.

## Images

The four project covers in `src/assets/projects/` are generated illustrations, not real
screenshots. Replace them with screenshots or renders (1600×1000 or larger, PNG/JPG). Keep the same
filenames or update `cover:` in each Markdown file.

Add project galleries by putting images in `src/assets/projects/<project>/` and listing them under
`gallery:`. The lightbox works automatically.

Recommended: a portrait photo at 800×1000 (4:5), and `public/og.png` regenerated if the name or role
changes.

## Optional next steps

- [ ] Add a CV PDF in `public/` and a download button on `/about/`.
- [ ] Add a contact form (Formspree) if mailto is not enough.
- [ ] Add analytics (GoatCounter or Plausible, both cookieless).
- [ ] Rename the default branch `master` → `main` (then update the workflow trigger).
