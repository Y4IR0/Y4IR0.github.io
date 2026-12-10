---
title: Engine Tooling
summary: A small editor toolchain that turns content setup from a programmer task into a designer task.
date: 2026-01-14
featured: false
role: Tools programmer
team: Solo
duration: In progress
status: Prototype
tools: [C#, Unity Editor, TypeScript]
tags: [Engineering, Tooling]
cover: ../../assets/projects/engine-tooling.svg
links: []
---

## Overview

A collection of editor tools for a personal project: an asset registry, a prefab validator and a
build report that tells you what broke before the build does.

The goal is simple. I want to add content without opening a code editor, and I want to find out that
something is wrong in five seconds instead of five minutes into a build.

## My role

Everything: scope, design and implementation. This is the project where I allow myself to over-engineer
in public and write down what survives.

## What I built

- **Asset registry** — one place that knows which IDs exist and what references them
- **Validator** — checks prefabs for missing references, duplicate IDs and broken layers
- **Build report** — a readable summary of what changed and what failed, written to disk
- **Schema export** — generates TypeScript types so runtime and editor agree

## Current state

The validator and registry are usable. The build report is rough and the schema export only covers
half the data model. I am deliberately not adding a UI until the command-line version is stable.

## What I learned

- Tooling is a product. If it is not discoverable, it does not exist.
- A tool that explains its own failure is worth more than one that is fast.
- Writing the docs first keeps the tool from becoming a pile of preferences.

## Next

Finish schema coverage, add a preset system for common setups, and measure how long a full
validation takes on the real project instead of a test scene.
