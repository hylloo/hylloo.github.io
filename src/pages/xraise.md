---
layout: ../layouts/Tapaus.astro
title: "XRAISE"
lang: en
kuvaus: "Live AI career coach for young adults with offline safety classification, code-enforced attribution rules, and deterministic fact-checking."
---

# XRAISE: AI career coach for young adults

**Role:** Technical Lead in the EU-funded XRAISE project at LUT University. I specified, built with AI agents, and operate the production service. **Period:** September 2026 onward. **Scale:** 1,231 PRs (1,079 merged), 934 automated test files. **Live:** [tyopaja.xraise.fi](https://tyopaja.xraise.fi)

## Problem

XRAISE (2026 to 2028) coaches young adults aged 18 to 29 in South Karelia toward employment or education using AI and XR. The project needed a Finnish-language workshop app where a participant holds a guided AI conversation about their strengths and a human coach receives a structured foundation for follow-up. AI prepares the session rather than replacing the coach.

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISE coaching path: five stages from identifying strengths to choosing next steps, with coach support available throughout." /></a>
<figcaption>Five-stage coaching path from self-discovery to next steps. Participants can bring a human coach into the conversation at any stage.</figcaption>
</figure>

## Constraints

- **Vulnerable users:** crisis signals must trigger a deterministic safety path even when the model server is down.
- **Unreliable LLMs:** models can ignore instructions, fabricate facts, or return malformed JSON.
- **Data sovereignty:** primary inference runs on private hardware; cloud APIs serve strictly as fallback behind a circuit breaker.
- **Continuous production:** the live server deploys automatically from `main`.

## How it works

**Coaching path.** Five stages guide the participant from discovering strengths to planning, acting, and selecting next steps. A Future Card aggregates stage outputs into a shareable journey report.

**Tools grounded in the user.** CV builder, cover letter assistant, interview simulator, business-idea sparring, entrance-exam preparation, and career exploration. Every tool pulls strictly from the participant's own answers and decisions, paired with a curated toolbox of evaluated AI tools.

**Coach dashboard.** Coaches review each participant's path, artifacts, and tool usage to prepare human coaching sessions, alongside open job listings.

**Group workshops.** Facilitators open live sessions; participants join by phone via QR code, culminating in a session summary and feedback survey.

**Custom bots & WebXR interview.** Coaches assemble new bots from validated templates, preview them, and share a link. The WebXR virtual interview module (`XRaise-VR-Agent`, 80 merged PRs) is now integrated into the main repository.

**On-prem speech.** Voice messages are transcribed locally so audio never leaves private infrastructure.

<div class="galleria">
<figure>
<a href="/kuvat/xraise-sparraus.webp"><img src="/kuvat/xraise-sparraus.webp" width="1600" height="900" loading="lazy" alt="Business-idea sparring: AI declines to guess numbers, laws, or links and points the user to official Finnish sources." /></a>
<figcaption>Business-idea sparring. When asked for figures, laws, or links, the assistant refuses to invent them and routes to official sources.</figcaption>
</figure>
<figure>
<a href="/kuvat/xraise-cv.webp"><img src="/kuvat/xraise-cv.webp" width="1600" height="842" loading="lazy" alt="CV builder with guided questions on the left and live preview on the right." /></a>
<figcaption>CV builder. Names and addresses are stripped before any text leaves the device.</figcaption>
</figure>
</div>

## Architecture & guardrails

**Stack.** Next.js 16, React 19, TypeScript, Tailwind, Zod, and Vitest (934 test files covering unit, script, and Playwright e2e checks). Workshop definitions are versioned in git; sessions and custom bots persist as JSON files on mounted volumes with no external database.

**Code controls the flow, the model supplies the text.** A deterministic engine decides question budgets and stage transitions; the LLM proposes text inside strict boundaries. Sessions pin their workshop version at start so edits never break in-progress conversations.

**Offline safety before the model.** Every message runs through a deterministic offline classifier (`src/safety/pipeline.ts`) before any LLM call. It uses neither the model nor the network, returning an identical fixed crisis response even during complete model outages.

**Code-enforced attribution rule (Nov 2026).** Prompts alone cannot guarantee truthful phrasing, so `src/domain/attribuutio.ts` enforces attribution in code: phrases like "you mentioned" are restricted to statements the user actually made in the current session, while profile-derived insights explicitly cite their origin.

**Deterministic fact-verification eval (`src/ai/eval-package.faktat.ts`).** A zero-network evaluator checks generated claims against user-supplied inputs and strictly separates three categories so CV and coaching tools never fabricate employers, degrees, or years of experience: **experience**, **aspiration**, and **job requirement**.

**Schema validation & circuit breaker.** Structured LLM outputs are validated against Zod schemas, repaired safely when possible, or failed closed. Local inference goes first; cloud fallback is protected by a circuit breaker so failing nodes are never flooded.

**Hardened uploads & backups.** Documented ADRs (0001 to 0015) cover fail-closed admin authentication (HMAC cookie + guard, HTTP 503 if secrets are missing), hardened PDF uploads, and automated backup/restore procedures.

**Deployment.** Docker behind Cloudflare Tunnel, auto-updated from `main`, tested on self-hosted CI runners via the [agent pipeline](/agent-pipeline).

## Results

- Validated in real sessions: pilot in Parikkala (4 × 2 h) and a workshop for 36 employment-services professionals (2 h)
- Speech pipeline tested in noisy environments and Savonian dialect across a 10-person table speaking simultaneously
- Installable PWA verified on Android (including real OnePlus Nord device testing) and iOS
- 1,079 merged PRs and 934 automated test files guarding every release

## What I learned

When users may be vulnerable, treat the language model as an untrusted dependency. Keep critical routing, state transitions, attribution checks, and safety responses deterministic in code, and design graceful failure modes before tuning prompts.
