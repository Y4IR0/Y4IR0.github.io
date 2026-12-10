---
title: A shop is an economy, not a UI
date: 2025-12-02
summary: The shop screen was easy. Making the numbers behind it survive contact with players was the actual work.
tags: [Systems, Devlog]
project: roblox-systems
draft: false
---

I spent the first pass building a shop screen: grid, item cards, currency display, purchase button.
It looked finished. It was not, because every item price and stat existed in three different places
and none of them agreed.

## The rewrite

The fix was to stop treating the shop as a screen and start treating it as a view over data:

- One item definition: id, price, stats, tags, unlock rule
- One price curve, evaluated at runtime
- One purchase function, server-authoritative

The UI now asks for a list and renders it. Adding an item is one object. Changing the price curve is
one function. Nothing in the interface knows what a sword is.

## What it taught me

A shop looks like UI work, but it is economy work. If the numbers are not centralized and testable,
the screen is just a very confident lie.

Next step is a simple simulation: given the current drop rates and prices, how long does a player
take to afford the third tier? If I cannot answer that with a script, the economy is not designed yet.
