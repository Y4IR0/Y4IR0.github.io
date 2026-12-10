---
title: CMGT Team Project
summary: A semester-long production of a cooperative puzzle game in Unity — five people, eight weeks, one shared build.
date: 2025-06-12
featured: true
role: Gameplay programmer
team: 5 people
duration: 8 weeks
status: Released
tools: [Unity, C#, Blender, Figma, Git]
tags: [Engineering, Design, Study]
cover: ../../assets/projects/cmgt-team-project.svg
links: []
---

## Overview

A cooperative puzzle game for two to four players, built as a school production at Saxion. Two
players see different parts of the same room, so the puzzle only works if they talk to each other.

The brief was deliberately open. We chose a mechanic that forces communication because it made
playtesting meaningful from the first week.

## My role

Gameplay programmer, with a secondary role in systems design. I built the puzzle interaction layer,
the networked state sync, and the in-game hint system that we added after the second playtest.

The most useful thing I did was not code. It was writing the interaction spec that the team used to
decide what a "puzzle element" actually is, so level design and programming stopped inventing
different versions of the same object.

## What I built

- A generic interactable component: triggers, hold states, visual feedback
- Puzzle state machine with server-authoritative progress
- Hint system driven by time-since-progress, not a fixed timer
- Debug overlay for level designers to see puzzle state without asking me

## What went wrong

We spent two of the eight weeks on a networking approach that did not fit the game. The recovery
plan was to cut the second level and reuse its mechanics in the first. It was the right call, but it
came two days later than it should have.

## What I learned

- Playtests are cheaper than opinions, and much cheaper than rewrites.
- A debug view for designers pays for itself within a week.
- Cutting scope is a design decision, not a failure.

## Result

Shipped and presented at the end-of-semester showcase. The hint system tested well enough that we
kept it in the final build instead of removing it for difficulty.
