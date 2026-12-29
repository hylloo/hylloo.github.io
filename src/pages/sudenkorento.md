---
layout: ../layouts/Tapaus.astro
title: "Sudenkorento"
sivuOtsikko: "Sudenkorento: privacy-first workplace recovery AI"
lang: en
kuvaus: "Workplace load and recovery platform combining Polar wearable data, GDPR and AI Act governance, strict employer isolation, local GX10 processing, and anti-leakage validation."
faktat:
  - otsikko: "Role"
    arvo: "Technical Lead (architecture and compliance)"
  - otsikko: "Scale"
    arvo: "367 merged PRs, 308 test files"
  - otsikko: "Health-data compute"
    arvo: "Strictly local GX10 cluster"
  - otsikko: "Status"
    arvo: "Preparing 10 to 15 person pilot (Jan 2027)"
---

## Problem

A wellbeing company wanted to help employees understand their workplace load and recovery using Polar wearable data and an AI coaching assistant. Because employee health data falls under both GDPR special-category rules and Finland's Act on the Protection of Privacy in Working Life, sending raw daily physiological measurements to third-party cloud LLM APIs or exposing individual data to managers was unacceptable.

## Regulatory and privacy architecture

<div class="nosto">
  <span class="nosto-otsikko">Compliance enforced in code, not just policy PDFs</span>
  <p>Employer isolation, consent gating, local-only health processing, and commercial license rules are encoded directly into the routing layer and verified by automated contract tests on every pull request.</p>
</div>

- **Legal basis and governance:** explicit voluntary consent under GDPR Articles 6 and 9, DPIA draft, record of processing activities, and EU AI Act literacy and transparency labeling (Articles 4 and 50) prepared before pilot launch.
- **Technical employer isolation:** managers and administrators cannot view identifiable individual health or load data. Export and admin APIs enforce role and consent boundaries covered by automated synthetic user matrices.
- **Local-only health processing:** raw health data processing, physiological analysis, and background memory condensation run strictly on private GX10 hardware. Users who pick a cloud chat model only send a branded, aggregated summary, never raw daily measurement rows.
- **Commercial license gate:** only commercially permissive models and datasets (Apache-2.0, MIT, CC-BY-4.0) are permitted. Non-commercial research weights and datasets are explicitly excluded.

## System architecture

- **Web and edge layer:** Next.js 16 and React 19 served on Cloudflare Workers with D1 database, R2 uploads, KV rate limits, and admin-provisioned pilot accounts (no self-signup or guest access).
- **Wearable integration:** Polar AccessLink sync with explicit consent verification and isolated API failure handling.
- **Contract-tested dual routing:** enforces the hard boundary between local GX10 inference and optional cloud summaries so background memory and profile updates always remain local regardless of the user's chat model selector.
- **Release safety:** formatting checks, strict TypeScript typechecking, production Worker builds, and 308 automated test files run on every pull request.

## Statistical analysis and anti-leakage validation

Instead of letting an LLM guess recovery trends from raw JSON dumps, a dedicated Python analysis engine computes structured insights from pseudonymized daily rows:

- **Personal rolling baselines:** 28-day and 60-day rolling windows using robust statistics (median, median absolute deviation, interquartile range, and smallest worthwhile change derived from robust spread).
- **Wear-time coverage masks:** days require at least 80% coverage for a module's required metrics. Missing data stays explicitly missing and is never silently coerced to zero.
- **Day reliability classification:** flagged artifact days are excluded from baselines while staying visible on timelines so excluded days are never confused with missing data.
- **Walk-forward validation without leakage:** a dry-run harness tested on deterministic synthetic data matching the CC-BY-4.0 RELAX schema verifies strict temporal cutoffs (features from the previous day or earlier only), purge gaps between train and test folds, and an unopened 14-day lockbox reserved for final pilot evaluation.

## Beyond code

Alongside architecture and engineering, I own stakeholder alignment for the project: scoping milestones, hardware decisions, pilot readiness criteria, regulatory prerequisites, and clear handoff expectations between the company and technical delivery.

## What I learned

In regulated domains, privacy and compliance belong inside the architecture and test suite. Employer isolation, consent state matrices, license gates, and anti-leakage validation turn legal requirements into verifiable invariants.
