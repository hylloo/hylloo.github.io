---
layout: ../layouts/Tapaus.astro
title: "Smart-wall Games & Other Work"
sivuOtsikko: "Smart-wall games and other work"
lang: en
kuvaus: "Five interactive games built for a school's smart wall, a local AI PC game experiment, and a live CS2 map selection tool."
faktat:
  - otsikko: "Smart-wall games"
    arvo: "5-game collection"
  - otsikko: "Fruit game tests"
    arvo: "917 automated tests"
  - otsikko: "PC game experiment"
    arvo: "97 merged changes, 172 test files"
  - otsikko: "Local AI RPG"
    arvo: "Luolamestari has its own page"
    href: "/luolamestari"
---

## Five games for a school smart wall

A local school needed active games for its 5-meter interactive wall, but commercial options were too expensive. As a research assistant in a wellbeing project at LUT University, I built a game collection and am now expanding it to **five different games**:

1. **Smoothie Simulator (fruit game):** players slice falling fruit across the wall while dodging bombs. Difficulty adapts to skill, daily and all-time high scores are displayed separately, and 917 automated tests guard the game logic.
2. **Drawing Wall (Hohtobong):** one-finger drawing on the giant touch wall with eight colors, adjustable brush sizes, undo and redo, and saving finished artwork as images onto a USB stick.
3. **Castle Defense (Linnapuolustus):** an active tower-defense game with 20 waves and 5 tower types. Automated balance simulations prove that towers alone cannot win: players must actively move and tap across the wall.
4. **WallArcade (in progress):** a fast-paced puck game supporting both solo practice and two-player matches on the same touch setup.
5. **Fifth smart-wall game (in development):** expanding the wall lineup to five games sharing the same touch handling and easy startup/exit flow for school staff.

**Fixing touch latency.** The vendor's software added noticeable lag and mainly tracked flat palms rather than fingertips. I built custom input handling and tested roughly 50 ways to cut delay by predicting motion.

**Real-world testing.** I debugged sensor updates and cabling issues on limited time inside an active classroom, and taught 13 students plus the school's tech support how to use the games. Every game shares the same simple exit gesture (holding a finger in the top-right corner) and returns to the menu automatically when idle.

## PC game: can local AI build a game end to end? (Bonkkailua)

An experiment to see whether locally run AI helpers can build a playable 3D PC game when I supply only the concept, core direction, and tools connected to the game engine and 3D modeling software.

**Result:** rough at first, now working (97 accepted changes and 172 test files). The testing helpers created here carried over into my other projects. Currently paused while larger projects take priority.

## CS2 map selection analyzer

In competitive Counter-Strike 2, teams take turns removing maps before a match. I built a tool that compares an opponent's strong and weak maps against our team and suggests the smartest ban order live during selection.

The same principle applies everywhere: **decisions from real data, not gut feeling.**
