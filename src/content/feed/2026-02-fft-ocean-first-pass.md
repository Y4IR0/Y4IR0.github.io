---
title: "FFT ocean: the first pass"
date: 2026-02-01
summary: I started building a real-time ocean from an FFT wave spectrum. Here is what is working, and what I still need to fix.
tags: [Shaders, Devlog]
project: fft-ocean
draft: false
---

I wanted an ocean that behaves like water instead of a scrolling normal map. That means generating
the wave surface from a spectrum in the frequency domain, bringing it back to the spatial domain, and
using that result to drive the surface.

## What is working

The base simulation runs and produces a moving surface at different wave scales. I can tune the wind
and scale parameters and see the result immediately, which makes the iteration loop much faster than
rebuilding a hand-authored water shader every time.

The nice part is that the same simulation holds up from a low camera angle and from above. It reads
as one body of water instead of a flat plane with a texture on it.

## What is next

- Lighting that responds to the actual wave normals
- Foam where the surface gets steep
- Performance at higher grid resolutions
- A proper capture so the project page shows the difference

I am keeping the scope tight. The goal for this pass is one convincing shot, not a full ocean
framework.
