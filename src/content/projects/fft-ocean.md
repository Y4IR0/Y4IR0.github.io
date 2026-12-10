---
title: FFT Ocean
summary: A real-time ocean surface driven by a Fast Fourier Transform wave spectrum. My current technical showcase, still in progress.
date: 2026-02-01
featured: true
role: Solo developer
team: Solo
duration: Ongoing
status: In progress
tools: [Unity, C#, HLSL]
tags: [Programming, Shaders, Technical]
cover: ../../assets/projects/fft-ocean/cover.jpg
links: []
---

## Overview

A real-time ocean built from an FFT wave spectrum instead of a hand-authored water shader. The goal
is water that behaves like water at different scales: small ripples, long swells, and light that
responds to the surface instead of a scrolling normal map.

This is my current technical showcase and the project I'm actively working on.

## What's working

- The base simulation runs and produces a moving wave surface from the spectrum
- Wave scale and wind parameters can be tuned without rebuilding the scene
- The surface holds up when the camera moves between close-up and wide shots

## What's next

- Lighting and foam that read correctly from a low camera angle
- Performance work at higher grid resolutions
- A proper before/after capture so the difference is visible on the project page

## Why this project

Shader and simulation work is the part of game development I want to get much better at. This
project is deliberately technical, small in scope, and visible: a good counterweight to the team
projects where most of the work is hidden in systems.
