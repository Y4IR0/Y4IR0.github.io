---
title: "FFT ocean: the first pass"
date: 2026-02-01
summary: I started building a real-time ocean from the Philips spectrum and an FFT. Here is what is working, and what I am still improving.
tags: [Shaders, Devlog]
project: fft-ocean
draft: false
---

I wanted an ocean that behaves like water instead of a scrolling normal map. The wave surface is
generated from the Philips spectrum, then brought back into the spatial domain with an FFT.

## What is working

The simulation produces a moving surface with small ripples and long swells. I can tune the wind and
scale parameters and see the result immediately.

Beyond the surface, the water reacts to objects in the scene. Foam builds around disturbances, objects
float with buoyancy, and boats leave wakes behind them.

## What is next

- Lighting that responds to the actual wave normals
- Performance at higher grid resolutions
- A proper capture so the project page shows the result

I am keeping the scope tight. The goal for this pass is one convincing shot, not a full ocean
framework.
