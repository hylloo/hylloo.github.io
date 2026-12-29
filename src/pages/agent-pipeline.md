---
layout: ../layouts/Tapaus.astro
title: "Agent Pipeline"
lang: en
kuvaus: "Multi-agent CI pipeline where AI agents ship code only through deterministic gates, isolated sandboxes, and measured evals."
---

# Agent pipeline where trust is earned by data

**Role:** architected, built, and operate. **Period:** September 2026 onward. **Scale:** 9 active repos, 4,254 PRs (3,860 merged, 3,827 excl. Dependabot), 2,699 automated test files across the 8 main local repos, active 123 days. **Reliability:** 4 reverts across 3,426 merged PRs in the 4 core repos (~0.1% revert rate).

## Problem

I ship multiple production systems as a solo technical lead. Parallel AI agents handle scoped implementation inside isolated containers while I own the architecture, interfaces, deterministic gates, debugging, and every release decision. I needed a pipeline where quality depends on automated measurements and structural boundaries, never on how confident an agent's PR description sounds.

## Principle

When something fails, I do not patch just the single mistake. I find the root cause and fix it as high in the stack as possible so the same class of failure cannot repeat. An instruction in a prompt is the weakest fix; an automated check is stronger; the strongest fix is an environment where the failure is impossible.

## Constraints

- `main` is production: the server deploys `main` automatically every five minutes.
- Data stays on private hardware: primary models run locally ([cluster](/cluster)).
- Agents get no secrets, no push credentials, no merge rights, and no open internet access.

## How it works

<figure class="kaavio">
<svg viewBox="0 0 480 580" role="img" aria-labelledby="pipeline-title">
<title id="pipeline-title">Agent pipeline: task card, isolated agent container, git gateway, reviewer agent, human merge decision, main as production, and daily scheduled full test run. Review can send work back for fixes; failing checks block or revert bad changes.</title>
<defs><marker id="arrow-pipeline" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="40" y="10" width="360" height="56" rx="6"/>
<rect x="40" y="94" width="360" height="56" rx="6"/>
<rect x="40" y="178" width="360" height="56" rx="6"/>
<rect x="40" y="262" width="360" height="56" rx="6"/>
<rect class="oma" x="40" y="346" width="360" height="56" rx="6"/>
<rect x="40" y="430" width="360" height="56" rx="6"/>
<rect x="40" y="514" width="360" height="56" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#arrow-pipeline)">
<path d="M220,66 V92"/><path d="M220,150 V176"/><path d="M220,234 V260"/><path d="M220,318 V344"/><path d="M220,402 V428"/><path d="M220,486 V512"/>
<path class="paluu" d="M400,290 H440 V122 H402"/>
<path class="paluu" d="M400,542 H440 V458 H402"/>
</g>
<g class="otsake">
<text x="56" y="34">Task card</text>
<text x="56" y="118">Isolated agent container</text>
<text x="56" y="202">Git gateway &amp; CI</text>
<text x="56" y="286">Reviewer agent</text>
<text x="56" y="370">Human release decision</text>
<text x="56" y="454">main is production</text>
<text x="56" y="538">Daily full main run</text>
</g>
<g class="selite">
<text x="56" y="54">command-verifiable Done criteria &amp; allowed tools</text>
<text x="56" y="138">no keys, allowlisted egress proxy only</text>
<text x="56" y="222">trusted-base runner executes tests &amp; opens PR</text>
<text x="56" y="306">verdict: approve or revision loop</text>
<text x="56" y="390">I approve merges; agents cannot merge</text>
<text x="56" y="474">server pulls main every 5 minutes</text>
<text x="56" y="558">scheduled prove sweep at 03:15 UTC + bisect</text>
<text class="pysty" transform="translate(458 206) rotate(90)" text-anchor="middle">revision</text>
<text class="pysty" transform="translate(458 500) rotate(90)" text-anchor="middle">revert</text>
</g>
</svg>
</figure>

1. **Task:** a card in Kanban (`6,152` total tasks: `1,405` done, `4,711` archived). Each card specifies machine-checkable "Done when" criteria and the minimal toolset allowed for that task.
2. **Execution:** an agent runs in a locked-down container with no credentials. Outbound traffic passes through an allowlisted egress proxy; runtime installs are disabled.
3. **Gateway & CI:** agents cannot push directly. Changes go through a host-owned git gateway that runs checks and opens PRs. Self-hosted GitHub Actions runners (`prove.yml`, 0 Actions minutes) load the test runner from the **trusted base branch** so a PR cannot weaken its own gate.
4. **Review:** an independent reviewer agent evaluates the diff (with fail-closed cross-model review queued on a separate model family on RTX 5090), and I make the final merge decision.
5. **Post-merge verification:** a daily scheduled GitHub Actions sweep (`03:15 UTC`) verifies the full `main` branch across areas, complemented by dependency-aware CI selection and bisect-based rollback on failure.

## December 2026 hardening

- **Agent symlink/token defense (21 Dec 2026):** during an audit, an agent could point an evidence file (`TODISTEET.md`) symlink toward a git-gateway token and write its own gallery key inside an agent-writable directory. Fixed at the boundary with `O_NOFOLLOW`, `resolve()` path confinement, and moving keys to a host-only directory outside the workspace.
- **System-wide persistence circuit breaker (6 Dec 2026):** when a shared database error caused 55 failed runs across 19 cards in 33 minutes, per-card retry limits did not stop the cascade. Built a global persistence circuit breaker that triggers pause/ESTOP after 5 distinct card failures within 15 minutes, verifies disk and DB write health before resuming, and ships with a dry-run replay harness (`breaker_replay`).
- **AST quality ceilings and KISS cleanup (28 Dec 2026):** to keep the orchestration repo (`gx10-jarjestelma`: 1,572 merged PRs, 893 test files, 42 Ohjaamo plugins, 306 ops scripts) maintainable, added structural AST gates to cap growth, prevent silent exception swallowing, and remove redundant meta-loops.

## Manual QA loops

Some checks take hours or still carry too much noise for every PR, so I run them on demand.

**Monkey swarm (Apinalauma).** A mobile QA harness running parallel sessions against isolated test builds of XRAISE across device profiles (iPhone, Pixel, Galaxy) and user roles. Some sessions tap randomly; others use an LLM to pursue real user goals and stress transitions (rapid double-sends, navigating back mid-stream). Bugs are detected deterministically by code, not by the model: crashes, console errors, broken links, undersized touch targets, accessibility violations, and iOS input zoom. Duplicate root causes are merged into one card with a regression test required on fix.

**Google Lighthouse.** Measures mobile performance, accessibility, and best practices against production builds (including authenticated views). Thresholds: accessibility and best practices at least 90, CLS at most 0.1, performance within 5 points of `main`. Because two consecutive runs varied by −2 and −7 points on identical code, I added a median series mode that records host load before turning hard blocking on.

## Model & harness evaluations

### Agent model comparison (tasks E8 to E14)

Two local models ran the same 7 real coding tasks inside the agent harness (`ops/eval/historia.csv`). Both passed all 7 tasks, yet input token consumption differed by **20.3×**.

| Model & hardware | Passed | Input tokens | Output tokens | Tool calls | Total time |
|---|---:|---:|---:|---:|---:|
| `GLM-5.3-Flash-EXL3` (GX10) | 7 / 7 | 288,718 | 56,651 | 135 | 41 min |
| `Qwen3.8-27B` (RTX 5090) | 7 / 7 | 5,859,077 | 236,150 | 286 | 53 min |

On the harder follow-up task `E15`, `GLM-5.3-Flash-EXL3` scored `0.957` in 332 s while `Qwen3.8-27B` hit the 900 s timeout. Measured data made model routing straightforward.

### Pre-registered documentation ablation (Dec 2026)

To test whether heavy agent instruction docs helped or hurt performance, I ran a pre-registered ablation (`ops/eval/RAPORTTI-dokumentaatio-ablaatio.md`): 18 fresh runs (2 tasks × 3 documentation conditions × 3 repeats) with the pruning rule locked in code before execution.

- **Result:** ceiling effect (medians `10 / 10 / 10` across full, domain-only, and minimal docs).
- **Decision:** reported openly as non-discriminating. No documentation was deleted on the basis of a test without discriminative power.

## Key decisions

**Automerge off, metrics in.** I enabled automerge in October after reviewer approval, saw defects slip through, and turned it off on 15 Nov to fix root causes first. It was replaced by per-repo first-pass merge metrics; review strictness is relaxed only when data warrants it, and agents cannot alter the gate level.

**Ambiguous specs are bugs.** Whenever an agent did the wrong thing because a task description left room to guess, I fixed the contract format for all cards instead of just editing one card. Every "Done when" criterion must be verifiable by command.

**No downloads mid-task.** Models tried fetching packages, fonts, and datasets from the public internet. A prompt rule would not hold, so I fixed the environment: dependencies are pre-cached, tools are scoped per role, and all other egress is blocked.

**Frozen replay suite.** I maintain 42 frozen, real historical Kanban tasks where each ground-truth test fails before the fix and passes after. Harness or prompt changes are measured against history before adoption.

**Evaluate new methods against my own system.** A nightly intake pipeline scans tracked repos and releases, scoring each item (`try`, `watch`, or `skip`) against concrete bottlenecks in my stack. I replaced a €30/month commercial service with a self-hosted tool that handles the job on local hardware.

## Results

| Repository | PRs | Merged | Automated test files |
|---|---:|---:|---:|
| `gx10-jarjestelma` (pipeline & Ohjaamo) | 1,642 | 1,572 | 893 |
| `XRAISE` | 1,231 | 1,079 | 934 |
| `pihla-ovivalitsin` (web) | 473 | 408 | 253 |
| `skorentoCloud` (Sudenkorento) | 420 | 367 | 308 |
| `fruitninja` (Smoothie Simulator) | 198 | 178 | 88 |
| `Bonkkailua` | 116 | 97 | 172 |
| `XRaise-VR-Agent` (integrated into XRAISE) | 83 | 80 | (merged) |
| `pihla-mob` (React Native) | 48 | 38 | 39 |
| `home` (shared rules, skills, `glimmer-mcp`) | 43 | 41 | 12 |
| **Total (Sep to Dec 2026)** | **4,254** | **3,860** | **2,699** |

- ~0.1% revert rate across the 4 core repos (4 reverts out of 3,426 merged PRs)
- Active across 123 days (Aug to Dec 2026; `gx10-jarjestelma` active all 90 of the last 90 days)
- Continuous production operation of XRAISE and Door Visualizer v2.0

## What I learned

Agent reliability is a property of the system, not the model. Most failures came from ambiguous task contracts or overly permissive environments rather than weak reasoning. Structural fixes in the harness and CI pay off permanently across every future run.
