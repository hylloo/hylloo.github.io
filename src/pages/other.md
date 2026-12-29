---
layout: ../layouts/Tapaus.astro
title: "Other Work"
sivuOtsikko: "Other work"
lang: en
kuvaus: "Interactive smart-wall exergames, an autonomous local-AI PC game experiment, and a CS2 map veto analyzer."
faktat:
  - otsikko: "Projects"
    arvo: "3 focused engineering builds"
  - otsikko: "Smart-wall tests"
    arvo: "917 Unity EditMode tests"
  - otsikko: "Game-agent tests"
    arvo: "172 automated test files"
  - otsikko: "Note"
    arvo: "Sudenkorento moved to own page"
    href: "/sudenkorento"
---

## Interactive smart-wall exergames (Smoothie Simulator / WallArcade)

A school needed movement-based exergames for its 5-meter interactive wall, but commercial licenses were too expensive. As a Research Assistant in LUT University's wellbeing metaverse project, I built a suite of games including Smoothie Simulator (fruit slicing), castle defense, painting, and ball games, running on a custom macOS wall build (178 merged PRs, 88 test files, 917 Unity EditMode tests).

**Solving input latency.** The vendor's touch middleware introduced noticeable lag. I analyzed the input path and built a custom input handler (including managed OSC input on arm64), then tested roughly 50 latency-compensation algorithms: predicting motion ahead of touch events and isolating fingertip taps on hardware built to detect palms.

**Field reality and teaching.** Along the way I debugged sensor firmware updates, HDMI bandwidth limits, and undocumented hardware quirks in a live classroom with limited test slots. I organized and taught game usage to 13 young participants and the school's digital support staff, adapting the plan on the fly when schedules changed.

## Autonomous local-AI PC game (Bonkkailua)

An experiment testing whether a locally hosted AI agent can build a playable Unity PC game end to end when given only the concept, core guardrails, and MCP tool connections to Unity and Blender (97 merged PRs, 172 test files). It also stress-tested whether my Kanban task pipeline generalized beyond web engineering.

**Result:** rough at first, now working. Reliable Unity and Blender automation required dedicated test tooling and playbooks that transferred directly back to other repositories. Currently paused while XRAISE, Sudenkorento, and cluster work take priority.

## CS2 map veto analyzer

In competitive Counter-Strike 2, teams alternate banning maps before a match. I built a tool that analyzes an opponent's strong and weak maps relative to your own roster and recommends an optimal veto sequence, updating live mid-veto for ESEA league and tournament matches where opponent data is available.

Same principle as everything else: decisions from data, not gut feel.
