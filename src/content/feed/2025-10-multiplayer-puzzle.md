---
title: Making a mobile puzzle game multiplayer
date: 2025-10-01
summary: For Get Me Out we added multiplayer because it sounded fun. It also became the project where Git finally clicked.
tags: [Programming, Devlog]
project: get-me-out
draft: false
---

Get Me Out was supposed to be a small mobile puzzle game. We added multiplayer because it sounded
more interesting, which is a very good reason to do something in a student project and a very bad
reason to do it a week before a deadline.

## What changed

Two engineers working in the same project meant the puzzle work had to be split cleanly. I took
several puzzles, the tile-based movement, the enemy guard and a large part of the UI. The other
engineer took the remaining puzzles and the networking side.

The shared parts were the risky bits: puzzle state, input, and anything that both of us wanted to
touch at the same time.

## What it taught me

Before this project I used Git like a save button. During it, I learned to branch, merge and resolve
conflicts without losing a day. That is the point where Git stopped being scary.

The other lesson was about scope. Multiplayer was worth it, but it had to be designed into the
puzzle flow from the start, not bolted on after the single-player version worked.
