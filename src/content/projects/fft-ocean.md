---
title: FFT Ocean
summary: A real-time ocean shader with realistic and performant wave simulations.
date: 2026-10-01
endDate: 2027-01-31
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

A real-time ocean shader that generates its waves with the Philips spectrum and an FFT. The spectrum
describes the wave energy, and the FFT turns it into a moving surface with small ripples and long
swells instead of a hand-authored normal map.

This is my current technical showcase and the project I'm actively working on.

## What it does

- **Realistic waves** generated from the Philips spectrum and FFT
- **Interactivity** so the water reacts to objects in the scene
- **Foam** around disturbances and breaking waves
- **Buoyancy** so objects float and follow the surface
- **Boat wakes** left behind by moving boats

## What's next

- Lighting that responds to the actual wave normals
- Performance work at higher grid resolutions
- A proper capture so the project page shows the result

## Why this project

Shader and simulation work is the part of game development I want to get much better at. This
project is deliberately technical, small in scope, and visible: a good counterweight to the team
projects where most of the work is hidden in systems.
