---
title: Shop and encyclopedia as data
date: 2025-12-01
summary: In Fish Trash the shop and encyclopedia both run on scriptable objects. One source of truth made both screens easier to polish.
tags: [Systems, UI]
project: fish-trash
draft: false
---

The shop and the encyclopedia in Fish Trash look like two different features, but they are the same
problem: a lot of entries, arranged in categories, that designers need to change without touching
code.

## One source of truth

Both screens read from scriptable objects. The shop uses them for item data, price and category; the
encyclopedia uses them for entries. The UI is only a view: it asks for the current category and
renders whatever comes back.

That structure made it cheap to add categories, try different wireframe layouts, and keep the visual
polish consistent. It also meant a content change never turned into a programming task.

## What I would keep

- Data separated from the screen, even for small projects
- A category list that is data, not hardcoded tabs
- Layout variants tested on the real data, not placeholder text

The next time I build something like this I would add a validation pass that catches missing
references before the screen opens. That was the one class of bug that kept slipping through.
