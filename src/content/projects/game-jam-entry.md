---
title: Game Jam Entry
summary: A 48-hour jam build about a lighthouse that keeps forgetting the shore — one mechanic, one room, no time.
date: 2025-03-08
featured: false
role: Programmer & designer
team: 3 people
duration: 48 hours
status: Released
tools: [Godot, GDScript, Aseprite]
tags: [Game, Design, Jam]
cover: ../../assets/projects/game-jam-entry.svg
links:
  - label: itch.io profile
    url: https://yairo.itch.io/
---

## Overview

Three people, forty-eight hours, one theme we misread on purpose. The result is a small game about
a lighthouse keeper who has to relight the lamp before the coast disappears into fog.

We kept the scope to one room and one verb: rotate the light. Everything else was feedback.

## My role

I did the programming and shared the design work. That meant prototyping the light beam first, then
building the atmosphere around whatever felt good in the first two hours.

## What I built

- Rotating beam with obstacle occlusion
- Fog density tied to the beam state, so the room itself is the HUD
- A short sequence of "almost lost" moments instead of a fail screen
- Web export and itch page setup

## What went wrong

The audio pass was cut in the last three hours. The game still works, but it reads flatter than it
should. If I did the jam again I would budget sound as a first-class task, not a stretch goal.

## What I learned

- In a jam, the first two hours decide whether the game exists.
- Feedback is content. A beam, a sound and a camera shake can be a whole feature.
- A tiny finished build beats an ambitious vertical slice that nobody can play.
