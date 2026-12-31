---
layout: ../layouts/Tapaus.astro
title: "Luolamestari"
sivuOtsikko: "Luolamestari: a local AI game master"
lang: en
kuvaus: "A browser-based 3D roleplaying game where a local AI tells the story and runs the world, while fixed game rules keep everything safe and coherent."
faktat:
  - otsikko: "Where it runs"
    arvo: "In a normal browser on your own PC"
  - otsikko: "Privacy"
    arvo: "Everything stays local"
  - otsikko: "Controls"
    arvo: "Mouse, keyboard, or voice"
  - otsikko: "Status"
    arvo: "Active development (Dec 2026)"
---

## What it is

Luolamestari is a 3D roleplaying game played in the browser. It works like a tabletop RPG, except a locally run AI serves as storyteller and game master. Players click to move around, talk to characters, and try any creative idea by typing or speaking into a microphone, for example: *"I kick the barrel down the stairs"*.

## How people use it

- **Easy start:** pick a name, an adventure, a hero, difficulty, and narrator voice. A training yard teaches combat, while a larger bay opens up free exploration.
- **Bring your own hero:** create a new character or import one from a D&D Beyond PDF sheet, a scanned photo, or pasted text. Every extracted value is shown for review so mistakes can be fixed before play begins.
- **Custom stories and growing worlds:** a single idea generates a short adventure in a couple of minutes. A larger open world takes under ten minutes for a small map or 30 to 60 minutes for a big one, and generation can be paused and resumed.
- **Voices and music:** each character has its own voice, the narrator style is selectable, and music adapts automatically to the location and whether a fight is happening.
- **Playing with friends:** room codes let others join. Players who disconnect can return to the same spot, and the host can pause, undo an action, or temporarily pass control of an absent hero.

## How it works: why the AI cannot break the game

<div class="nosto">
  <span class="nosto-otsikko">The AI suggests, the game decides</span>
  <p>Storytelling and game rules stay strictly separated. The AI writes dialogue, narration, and new locations, but only the fixed rule engine is allowed to change health, items, or story state.</p>
</div>

1. **New areas are checked first:** when background AI writes new locations based on what players did and promised, the game verifies each proposal before it appears on the map. New locations cannot solve or break the main quest.
2. **One source of truth:** game state changes happen in one place only, and both players and the AI see the world through the same controlled view.
3. **Graceful fallback:** if the AI model is offline, the game remains playable using buttons, maps, and prewritten text. If speech is offline, players simply type.
4. **Safe saves:** progress saves automatically. If the latest save file is ever damaged, the game automatically resumes from the previous intact save.

## How quality is verified

- **Automated checks:** rules, story format, room handling, and visibility are tested automatically.
- **Weird-action testing:** the game is tried with 50 unusual player actions against a live AI model to see how it handles surprises.
- **Combat balance simulation:** automated runs play through battles with both beginner and skilled player profiles across three difficulty levels.
- **Full browser playthroughs:** the entire story is run from lobby to ending in a real browser.
- **Play logs:** each session logs repeats, slow replies, errors, and player notes so improvements fix real issues.

## Known limits

- Imported spells and traits the game does not yet recognize are clearly listed on the sheet to be handled manually at the table.
- The narrator may occasionally mention scenery props that are not physically placed on the map.
- Multi-machine play across two separate computers has not yet been tested end to end.
