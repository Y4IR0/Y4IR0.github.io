# Placeholder content to replace

The real project and bio content is in place. These are the remaining unknowns.

## Hero

- [ ] Add the ocean clip at `public/media/ocean.mp4` (or a GIF, see README). The current
      `public/media/ocean-poster.svg` is a generated placeholder.
- [ ] Replace the poster with a real still frame if you want a specific first image.

## Dates

Only the month is shown on the site. These are estimates and should be corrected:

- [ ] Timeline: 2016 start, 2023 secondary school, 2024 Saxion, Nov 2024 Star™Cooking,
      May 2025 Get Me Out, Nov 2025 Fish Trash, Feb 2026 FFT ocean.
- [ ] Project dates: Star™Cooking (Nov 2024), Get Me Out (May 2025), Fish Trash (Nov 2025),
      FFT ocean (Feb 2026).
- [ ] Feed post months.

## Content

- [ ] FFT ocean write-up: replace the "what's working / what's next" sections with the real
      implementation details (technique, stack, performance numbers, screenshots).
- [ ] Confirm the itch.io links:
      `file-missing.itch.io/fish-trash`, `aaisuchi.itch.io/get-me-out`,
      `aaisuchi.itch.io/starcooking`.
- [ ] Add a GitHub link for the FFT ocean if it is public.
- [ ] Decide whether a LinkedIn URL should be added to `src/data/site.ts` (currently only GitHub
      and itch.io are listed).

## Images

The four project covers in `src/assets/projects/` are generated illustrations, not screenshots.
Replace them with real screenshots or renders (1600×1000 or larger). Keep the filenames or update
`cover:` in each Markdown file.

Add galleries by putting images in `src/assets/projects/<project>/` and listing them under
`gallery:`. The lightbox works automatically.

- [ ] Replace the "Photo coming soon" block on `/about/` and the home page with a real portrait.
- [ ] Regenerate `public/og.png` if the name or role changes.

## Optional next steps

- [ ] `/resume/` is print-ready (Print → Save as PDF). Add a real PDF in `public/` if you prefer a direct download.
- [ ] Add a contact form (Formspree) if mailto is not enough.
- [ ] Add analytics (GoatCounter or Plausible, both cookieless).
- [ ] Rename the default branch `master` → `main` (then update the workflow trigger).
