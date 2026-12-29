---
layout: ../layouts/Tapaus.astro
title: "XRAISE"
sivuOtsikko: "XRAISE: AI career coach for young adults"
lang: en
kuvaus: "Live AI career coaching platform with offline safety classification, code-enforced attribution rules, and deterministic fact verification."
faktat:
  - otsikko: "Role"
    arvo: "Technical Lead, LUT University"
  - otsikko: "Scale"
    arvo: "1,079 merged PRs, 934 test files"
  - otsikko: "Primary inference"
    arvo: "On-prem cluster, cloud fallback"
  - otsikko: "Live service"
    arvo: "tyopaja.xraise.fi"
    href: "https://tyopaja.xraise.fi"
---

## Problem

XRAISE (EU-funded, 2026 to 2028) coaches young adults aged 18 to 29 in South Karelia toward employment or education using AI and XR. The project needed a Finnish-language workshop app where a participant holds a guided AI conversation about their strengths and a human coach receives a structured foundation for follow-up. AI prepares the session rather than replacing the coach.

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISE coaching path: five stages from identifying strengths to choosing next steps, with coach support available throughout." /></a>
<figcaption>Five-stage coaching path from self-discovery to next steps. Participants can invite a human coach into the conversation at any stage.</figcaption>
</figure>

## Constraints

- **Vulnerable users:** crisis signals must trigger a deterministic safety path even when the model server is down.
- **Unreliable LLMs:** models can ignore instructions, fabricate facts, or return malformed structured data.
- **Data sovereignty:** primary inference runs on private hardware; cloud APIs serve strictly as fallback behind a circuit breaker.
- **Continuous production:** the live service deploys automatically from the main branch.

## How it works

**Coaching path.** Five stages guide the participant from discovering strengths to planning, acting, and selecting next steps. A Future Card aggregates outputs into a shareable journey report.

**Tools grounded in the user.** CV builder, cover letter assistant, interview simulator, business-idea sparring, entrance-exam preparation, and career exploration. Every tool pulls strictly from the participant's own answers and decisions, paired with a curated toolbox of evaluated AI tools.

**Coach dashboard.** Coaches review each participant's path, artifacts, and tool usage to prepare human coaching sessions alongside open job listings.

**Group workshops.** Facilitators open live sessions; participants join on their phones via QR code, ending with a summary and feedback survey.

**Custom bots and WebXR interview.** Coaches assemble new bots from validated templates, preview them, and share a link. The WebXR virtual interview module (80 merged PRs) is now integrated directly into the main repository.

**On-prem speech.** Voice messages are transcribed locally so audio never leaves private infrastructure.

<div class="galleria">
<figure>
<a href="/kuvat/xraise-sparraus.webp"><img src="/kuvat/xraise-sparraus.webp" width="1600" height="900" alt="Business-idea sparring: AI declines to guess numbers, laws, or links and points the user to official Finnish sources." /></a>
<figcaption>Business-idea sparring. When asked for figures, laws, or links, the assistant refuses to invent them and routes to official sources.</figcaption>
</figure>
<figure>
<a href="/kuvat/xraise-cv.webp"><img src="/kuvat/xraise-cv.webp" width="1600" height="842" alt="CV builder with guided questions on the left and live preview on the right." /></a>
<figcaption>CV builder. Names and addresses are stripped before any text leaves the device.</figcaption>
</figure>
</div>

## Architecture and guardrails

<div class="nosto">
  <span class="nosto-otsikko">Why prompts are never treated as guarantees</span>
  <p>Every safety-critical rule in XRAISE lives in deterministic TypeScript code and automated tests, not solely in system prompts. The language model proposes text inside strict state, schema, and attribution boundaries.</p>
</div>

- **Stack and storage:** Next.js 16, React 19, TypeScript, Tailwind, Zod, and Vitest (934 test files spanning unit, script, and Playwright end-to-end tests). Workshop definitions are versioned in git; sessions and custom bots persist as JSON files on mounted volumes with no external database.
- **Deterministic flow engine:** code controls question budgets and stage transitions; sessions pin their workshop version at start so edits never break in-progress conversations.
- **Offline safety classifier:** every message passes through a deterministic local classifier before any LLM call. It uses neither the model nor the network and returns the exact same fixed crisis response even during a full model outage.
- **Code-enforced attribution rule:** phrases like "you mentioned" are enforced in code to apply only to statements the user actually made in the current session; profile-derived insights must explicitly cite their source.
- **Deterministic fact verification:** an offline evaluator compares generated claims against user-supplied inputs and strictly separates **experience**, **aspiration**, and **job requirement** so CV and coaching tools never fabricate employers, degrees, or years of experience.
- **Schema validation and circuit breaker:** structured outputs are validated against strict schemas, repaired safely when possible, or failed closed. Local inference goes first, with cloud fallback behind a circuit breaker.
- **Security and operations:** documented architectural decision records (15 total) cover fail-closed admin authentication (HMAC cookie plus guard returning HTTP 503 if secrets are missing), hardened PDF uploads, and automated backup and restore workflows. Deployed in Docker behind Cloudflare Tunnel via the [agent pipeline](/agent-pipeline).

## Results

- Validated in real sessions: a Parikkala pilot (4 × 2 h) and a workshop for 36 employment-services professionals (2 h)
- Speech pipeline tested in noisy environments and Savonian dialect at a 10-person table speaking simultaneously
- Installable PWA verified on Android (including real OnePlus Nord device testing) and iOS
- 1,079 merged PRs and 934 automated test files guarding every release

## What I learned

When users may be vulnerable, treat the language model as an untrusted dependency. Keep critical routing, state transitions, attribution checks, and safety responses deterministic in code, and design graceful failure modes before tuning prompts.
