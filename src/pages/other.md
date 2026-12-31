---
layout: ../layouts/Tapaus.astro
title: "Smart-wall Games & Other Work"
sivuOtsikko: "Smart-wall games and other work"
lang: en
kuvaus: "WallArcade's five smart-wall games in one menu, Smoothie Simulator, a local AI PC game experiment, and a live CS2 map selection tool."
faktat:
  - otsikko: "WallArcade"
    arvo: "5 games in one menu"
  - otsikko: "Smoothie Simulator"
    arvo: "917 automated tests"
  - otsikko: "PC game experiment"
    arvo: "97 merged changes, 172 test files"
  - otsikko: "Local AI RPG"
    arvo: "Luolamestari has its own page"
    href: "/luolamestari"
---

## Five smart-wall games in one menu (WallArcade)

A local school needed active games for its 5-meter interactive wall, but commercial options were too expensive. I built **WallArcade**, putting five distinct games inside one shared menu with zero extra setup:

1. **Wall Hockey (air hockey):** solo against the computer or two-player matches across the wall.
2. **Wall Climb:** two-handed climbing to outrun rising lava, playable solo, co-op (2–3), or race (2–3). One hand carries only half weight, and golden holds let players push off with both hands together.
3. **Castle Defence:** six maps with escalating waves playable solo, co-op (2–3), or versus (2). Wave 5 unlocks the next map, and a final storm keeps rounds under five minutes. Every map is automatically checked to ensure every tower reaches the path and every approach is defendable.
4. **Drawing Wall:** solo or co-op (2–3) with ten tools, coloring pages, a custom gradient color picker, undo, and replay. The drawing layer sits transparently above the coloring page so erasing and switching pages never interfere.
5. **Wall Beat (rhythm wall):** designed purely for dragging hands, because the wall tracks drags much better than taps. Playable solo, co-op, or versus. Includes ten openly licensed electro and future bass tracks plus ten classic melodies played with real sampled instruments.

Alongside WallArcade sits the standalone flagship game **Smoothie Simulator** (fruit slicing with daily and all-time high scores, guarded by 917 automated tests).

## Built to survive a real school wall

Real wall sensors drop hands every few seconds and reassign new IDs when they return. Buttons placed near the floor also proved unreachable during classroom testing.

- **Drop recovery:** a shared hand-tracking layer stitches short sensor drops back together, and Wall Climb keeps a briefly lost hand gripping so players do not fall due to sensor glitches.
- **Faulty-sensor testing:** every game is tested automatically with realistic noisy input where hands vanish, reappear with new IDs, lag behind, and create ghost touches.
- **No-rebuild tuning:** hold times, sensitivity, and calibration live in a settings file. Nothing clickable is placed in the bottom 17% of the wall.
- **Dynamic music:** climbing, castle defense, and drawing adapt music intensity across three layers (base, action, peak), dropping back to the calm base layer when paused.
- **Classroom rollout:** tested live in a school room and taught to 13 students plus the school's tech support.

## PC game: can local AI build a game end to end? (Bonkkailua)

An experiment to see whether locally run AI helpers can build a playable 3D PC game when I supply only the concept, core direction, and tools connected to the game engine and 3D modeling software.

**Result:** rough at first, now working (97 accepted changes and 172 test files). The testing helpers created here carried over into my other projects. Currently paused while larger projects take priority.

## CS2 map selection analyzer

In competitive Counter-Strike 2, teams take turns removing maps before a match. I built a tool that compares an opponent's strong and weak maps against our team and suggests the smartest ban order live during selection.

The same principle applies everywhere: **decisions from real data, not gut feeling.**
