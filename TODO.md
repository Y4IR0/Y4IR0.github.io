# Placeholder content to replace

The site is fully wired. These are the parts that are plausible-but-invented and should be replaced
with real information before sharing the link widely.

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
- [ ] `src/pages/about.astro` — replace the "Portrait pending" block with a real photo and adjust
      the bio to your actual experience.

## Images

Replace the generated SVG covers in `src/assets/projects/` with real screenshots or renders
(1600×1000 or larger, PNG/JPG). Keep the same filenames or update `cover:` in each Markdown file.

Add project galleries by adding images to `src/assets/projects/<project>/` and listing them under
`gallery:` in the frontmatter. The lightbox works automatically.

Recommended: a portrait photo at 800×1000 (4:5) and a `cv.pdf` in `public/` if you want the CV
download button later.

## Optional next steps

- [ ] Add a real CV and a download button on `/about/`.
- [ ] Add a contact form (Formspree) if mailto is not enough.
- [ ] Add analytics (GoatCounter or Plausible, both cookieless).
- [ ] Replace `public/og.png` if the name/role changes.
- [ ] Rename the default branch `master` → `main` (then update the workflow trigger).
