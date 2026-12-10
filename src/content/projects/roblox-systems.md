---
title: Roblox Systems
summary: Combat, progression and a shop system built for a live Roblox experience — designed to stay readable after a hundred updates.
date: 2025-11-18
featured: true
role: Gameplay programmer & systems designer
team: 3 people
duration: Ongoing
status: Live
tools: [Roblox Studio, Luau, Rojo]
tags: [Engineering, Game, Systems]
cover: ../../assets/projects/roblox-systems.svg
links: []
---

## Overview

A live Roblox experience where players fight through short runs, spend what they earn, and come
back for one more attempt. The interesting problem was never the combat itself — it was keeping
combat, progression and the shop from turning into three separate games with three separate sets of
numbers.

I own the systems layer: the combat loop, the reward curve, the inventory and the shop that ties them
together.

## My role

I worked with a builder and a second scripter. My job was to make the mechanics legible to players and
survivable for us: data-driven tuning, one source of truth for item stats, and a shop that could get
new entries without touching UI code.

Concretely:

- Combat state machine with hit windows, cancels and cooldowns
- Reward and drop tables driven by one configuration module
- Inventory, currency and purchase validation on the server
- Small admin panel for tuning values without a redeploy

## What I built

The first version had every number hardcoded in three places. That lasted about a week. The rewrite
moved all tuning into a single module with typed entries, and the shop became a view over that data
instead of its own system. Adding an item is now one entry, not a scavenger hunt.

The second fix was server authority. Anything that touches currency or ownership is validated on the
server, and the client only predicts the visual response. It made the code less convenient to write
and much easier to trust.

## What I learned

- A shop is an economy first and a UI second. Build the numbers before the buttons.
- If a designer needs a programmer to add an item, the tool is not finished.
- Live projects punish clever shortcuts faster than prototypes do.

## Next

The next pass is about feedback: clearer hit response, better sound hooks, and a proper telemetry
pass so balance changes come from data instead of arguments.
