---
title: Rebuilding this portfolio as a static site
date: 2026-01-14
summary: The old site was a theme I fought with. This one is a small Astro project I actually understand, deployed for free on GitHub Pages.
tags: [Meta, Astro]
draft: false
---

The previous portfolio was built on a template I inherited and never fully understood. Every change
meant digging through layers of someone else's SCSS, and every deploy meant hoping the server agreed
with me.

This version is deliberately boring in the right places: Markdown for projects, one content schema,
static output, and a deploy that runs on every push.

## What changed

- Projects and feed entries are Markdown files, not database rows or CMS entries.
- Cards, detail pages, RSS and the sitemap are generated from the same content.
- Hosting is GitHub Pages, so there is no server to patch.
- The design is a token file and a handful of components. I can change the entire look without
  rewriting pages.

## What I kept

The timeline. It is the part people actually read, because it explains the path instead of listing
skills. It is still a plain data file, which is exactly how it should be.

## Next

Real project images, a proper portrait, and write-ups for the older work that currently only exists
in old folders and memory.
