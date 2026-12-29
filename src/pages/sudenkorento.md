---
layout: ../layouts/Tapaus.astro
title: "Sudenkorento"
lang: en
kuvaus: "Privacy-first workplace load and recovery AI platform with GDPR/AI Act governance, employer isolation, local GX10 inference, and walk-forward validation."
---

# Sudenkorento: privacy-first workplace recovery AI

**Role:** Technical Lead for architecture, regulatory engineering, data pipelines, and AI routing. **Scale:** 420 PRs (367 merged), 308 automated test files. **Status:** preparing for a 10 to 15 participant pilot (January 2027).

## Problem

A wellbeing company wanted to help employees understand their workplace load and recovery using Polar wearable data and an AI assistant. Because employee health data falls under both GDPR special-category rules and Finland's Act on the Protection of Privacy in Working Life (759/2004), sending raw daily physiological measurements to third-party cloud LLM APIs or exposing individual data to managers was unacceptable.

## Regulatory & privacy architecture (ADR-0005)

- **Legal basis & documentation:** explicit, voluntary consent (`GDPR Art. 6(1)(a) + 9(2)(a)`), DPIA draft (Art. 35), record of processing activities (Art. 30), and EU AI Act literacy and transparency labeling (Art. 4 & 50) prepared before pilot launch.
- **Technical employer isolation:** managers and administrators cannot view identifiable individual health or load data. Export and admin APIs enforce role and consent boundaries covered by automated tests using synthetic user matrices.
- **Local-only health processing:** all raw health data processing, physiological analysis, and background memory condensation run strictly on private GX10 hardware. Users can choose a cloud chat model only with a branded, aggregated summary; raw daily measurement rows never leave local servers.
- **Commercial license gate:** only commercially permissive models and datasets (Apache-2.0, MIT, CC-BY-4.0) are allowed. Non-commercial research weights and datasets are explicitly excluded.

## System architecture

- **Web & edge layer:** Next.js 16 + React 19 served on Cloudflare Workers via `vinext`, using D1 (data), R2 (uploads), KV (rate limits), and Better Auth with admin-provisioned pilot accounts (no self-registration or automatic guest access).
- **Wearable integration:** Polar AccessLink sync with explicit consent state verification and API error isolation.
- **Dual-route AI routing:** contract-tested router enforces the boundary between local GX10 endpoints and optional cloud summaries, ensuring background memory and profile updates always remain local regardless of the user's chat model selector.
- **Release safety:** Biome checks, strict TypeScript typechecking, production Worker builds, and unit/contract tests (`308` test files) run on every PR.

## Statistical analysis & anti-leakage validation

Instead of letting an LLM guess recovery trends from raw JSON dumps, a dedicated Python analysis engine computes structured insights on pseudonymized daily rows:

- **Personal rolling baselines:** 28-day and 60-day rolling windows using robust statistics (median, MAD, IQR, and smallest worthwhile change `SWC = 0.2 × robust scale`).
- **Wear-time coverage masks:** days require at least 80% coverage for a module's required metrics. Missing data stays explicitly `missing` and is never silently coerced to zero.
- **Day reliability classification:** flagged artifact days are excluded from baselines while remaining visible on timelines so excluded days are never confused with missing data.
- **Walk-forward validation without leakage:** a dry-run harness (`relax_adapter.py`, tested on deterministic synthetic data matching the CC-BY-4.0 RELAX schema) verifies feature cutoffs (features strictly from day `D−1` or earlier), purge gaps between train and test folds, and an unopened 14-day lockbox reserved strictly for final pilot evaluation.

## Beyond code

Alongside architecture and engineering, I own stakeholder alignment for the project: scoping milestones, hardware decisions, pilot readiness criteria, regulatory prerequisites, and clear handoff expectations between the company and technical delivery.

## What I learned

In regulated domains, privacy and compliance cannot be bolted on as a policy PDF at launch. Employer isolation, consent state matrices, license gates, and anti-leakage validation belong directly in the codebase and automated test suite.
