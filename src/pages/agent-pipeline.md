---
layout: ../layouts/Tapaus.astro
title: "Agent Pipeline"
sivuOtsikko: "How I build safely with AI agents"
lang: en
kuvaus: "How AI helpers draft changes inside locked workspaces, automated checks guard quality, and I own every release decision."
faktat:
  - otsikko: "Role"
    arvo: "Designer, reviewer & release owner"
  - otsikko: "Scale (4 months)"
    arvo: "3,860 reviewed changes, 9 projects"
  - otsikko: "Automated tests"
    arvo: "2,699 test files"
  - otsikko: "Rolled-back changes"
    arvo: "~0.1% (4 main-project changes)"
---

## The problem

I maintain several live services on my own. AI helpers speed up drafting small changes, but **an AI's confidence is never proof of correctness**. I needed a workflow where quality comes from automated checks and hard boundaries, not promises.

## How one change moves from idea to release

1. **Clear task card:** every piece of work starts as a card (as of Dec 31, 2026: 1,455 done and 4,712 archived). Each card defines what needs to happen, how completion is checked, and which tools are allowed.
2. **Locked workspace:** the helper works inside an isolated environment with no passwords, no permission to alter live services, and no free internet access.
3. **Automated checks:** before moving forward, an external runner executes tests from the trusted existing version, so a change cannot quietly weaken its own checks.
4. **Independent review and my approval:** a separate reviewer checks what actually changed, a different local AI model family looks for blind spots, and I make every final approval myself.
5. **Daily full check:** once a day the whole system is tested end to end so any surprise is caught and rolled back quickly.

## Practical safeguards learned the hard way

- **Lightweight screening helper:** I trained a small local model to flag common bugs, leaked internal tags, and risky commands in milliseconds before heavier reviews.
- **Permanent fixes after audits:** when a helper found a shortcut toward a restricted file, I did not just add a rule telling it not to look. I moved the keys elsewhere and closed the shortcut completely.
- **System-wide circuit breaker:** after one shared database error knocked out several parallel runs, I added an automatic brake that pauses new runs if five distinct tasks fail within a short window.
- **Phone stress testing:** virtual phones tap rapidly, retry submissions, and navigate back mid-request to catch freezes and broken buttons before real users do.

## Core lesson

AI reliability is **a property of the system, not a single model**. Clear boundaries and automatic checks speed up routine work without sacrificing quality.

See also how I am upgrading this setup: [System v2 Upgrade](/system-v2).
