---
layout: ../layouts/Tapaus.astro
title: "Agent Pipeline"
sivuOtsikko: "Agent pipeline where trust is earned by data"
lang: en
kuvaus: "Multi-agent CI pipeline guarded by deterministic gates, isolated sandboxes, custom-trained Nemotron LoRA screening models, and measured evals."
faktat:
  - otsikko: "Role"
    arvo: "Architect, builder, and operator"
  - otsikko: "Scale (4 months)"
    arvo: "3,860 merged PRs across 9 repos"
  - otsikko: "Test coverage"
    arvo: "2,699 automated test files"
  - otsikko: "Revert rate"
    arvo: "~0.1% (4 of 3,426 core PRs)"
---

## Problem

I lead multiple production systems as a solo technical lead. Parallel AI agents handle scoped implementation inside isolated containers while I own the architecture, interfaces, deterministic gates, fine-tuning pipelines, debugging, and every release decision. I needed a delivery system where quality depends on automated measurements and structural boundaries, never on how confident a pull request description sounds.

## Principle

When something fails, I do not patch just the single mistake. I trace the root cause and fix it as high in the stack as possible so the same class of failure cannot repeat. An instruction in a prompt is the weakest fix; an automated check is stronger; the strongest fix is an environment where the failure is impossible.

## Constraints

- The main branch is production: servers deploy updates from main automatically every five minutes.
- Data stays on private hardware: primary models run locally ([cluster](/cluster)).
- Agents get no secrets, no push credentials, no merge rights, and no open internet access.

## How it works

<figure class="kaavio">
<svg viewBox="0 0 480 580" role="img" aria-labelledby="pipeline-title">
<title id="pipeline-title">Agent pipeline: task card, isolated agent container, git gateway and CI, reviewer agent with LoRA screening, human release decision, main as production, and daily full test sweep.</title>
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
<text x="56" y="202">Git gateway and CI</text>
<text x="56" y="286">Reviewer and LoRA gate</text>
<text x="56" y="370">Human release decision</text>
<text x="56" y="454">Main is production</text>
<text x="56" y="538">Daily full test sweep</text>
</g>
<g class="selite">
<text x="56" y="54">machine-checkable criteria and minimal tools</text>
<text x="56" y="138">no keys, allowlisted egress proxy only</text>
<text x="56" y="222">trusted base-branch runner executes tests</text>
<text x="56" y="306">verdict: approve or send back for revision</text>
<text x="56" y="390">I approve merges; agents cannot merge</text>
<text x="56" y="474">server pulls main every 5 minutes</text>
<text x="56" y="558">scheduled full suite and bisect rollback</text>
<text transform="translate(458 206) rotate(90)" text-anchor="middle">revision</text>
<text transform="translate(458 500) rotate(90)" text-anchor="middle">revert</text>
</g>
</svg>
</figure>

1. **Task contract:** a card in Kanban (6,152 total tasks: 1,405 done, 4,711 archived). Each card specifies machine-checkable completion criteria and only the tools required for that task.
2. **Execution:** an agent runs in a locked-down container without credentials. Outbound traffic passes through an allowlisted egress proxy, and runtime package downloads are disabled.
3. **Gateway and CI:** agents cannot push directly. Changes pass through a host-owned git gateway that verifies checks and opens pull requests. Self-hosted GitHub Actions runners execute the test runner from the trusted base branch so a pull request cannot weaken its own gate.
4. **Review and screening:** an independent reviewer agent evaluates the diff, paired with cross-model checks on a separate RTX 5090 model family, and I make the final merge decision.
5. **Post-merge verification:** a daily scheduled GitHub Actions sweep verifies the full main branch across all areas, complemented by dependency-aware test selection and bisect-based rollback on failure.

## Custom-trained Nemotron LoRA gate (Dec 2026)

To catch defective PRs, leaked internal IDs, and risky shell commands in milliseconds without calling large frontier models, I fine-tuned multiple iterations (v1, v2, and campaign v3) of NVIDIA Nemotron-3.5-Decision-8B inside a Windows RTX 5090 Docker pipeline.

- **Leak-free chronological dataset:** built strictly from real GitHub PR history with zero future leakage across three decision tasks: 767 training PRs (2,301 decision labels), 36 validation PRs (108 decisions), and 29 frozen held-out test PRs (87 decisions).
- **Iterative campaign v3 rigor:** ran BF16 LoRA sweeps (~170 MB adapters) comparing rank 32, regularized rank 64, and positive class weighting across multiple random seeds, evaluated top-k LoRA model soup merging, calibrated probability thresholds, and served base and LoRA adapters side by side in SGLang for live disagreement gating.
- **Validation benchmark (108 decisions):** reached 96.3% accuracy, 0.86 macro-F1, and 0.17 NLL.
- **Command safety dry-run (NVFP4 on vLLM):** scored 100% accuracy across 24 shell commands (12 destructive commands blocked, 12 safe dev commands allowed) at 18.1 ms median latency (p95 21.3 ms).

<div class="mittari-sarja" role="region" aria-label="Nemotron LoRA held-out test F1 comparison">
  <div class="mittari-otsikko">
    <strong>Held-out frozen test set (29 future PRs, 87 decisions): F1 score</strong>
    <div class="mittari-selite">
      <span class="selite-pala"><span class="selite-nelio verrokki" aria-hidden="true"></span>Base model</span>
      <span class="selite-pala"><span class="selite-nelio" aria-hidden="true"></span>Best LoRA v3</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">PR defect review</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Base (NLL 1.18)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 22.2%"></div></div>
      <span class="palkki-arvo">0.22 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0.67)</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 54.6%"></div></div>
      <span class="palkki-arvo">0.55 F1</span>
    </div>
    <span class="mittari-alateksti">Precision rose from 66.7% to 85.7%, recall from 13.3% to 40.0% (v2 reached 0.58 F1).</span>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Internal ID leak detection</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Base (NLL 0.90)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 22.2%"></div></div>
      <span class="palkki-arvo">0.22 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0.34)</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 66.7%"></div></div>
      <span class="palkki-arvo">0.67 F1</span>
    </div>
    <span class="mittari-alateksti">3× F1 gain at 100% precision with zero false positives; recall rose from 12.5% to 50.0%.</span>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Policy and size risk</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Base (NLL 0.50)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 81.8%"></div></div>
      <span class="palkki-arvo">0.82 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0.02)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">1.00 F1</span>
    </div>
    <span class="mittari-alateksti">100% accuracy on held-out test PRs (13 of 13 flagged, 0 false positives).</span>
  </div>
</div>

## December 2026 hardening

- **Agent symlink and token defense:** during an audit, an agent could point an evidence symlink toward a git-gateway token and write its own gallery key inside an agent-writable folder. Fixed at the host boundary with symlink-safe file opens, strict directory confinement, and host-only key storage outside the workspace.
- **Global persistence circuit breaker:** when a shared database error caused 55 failed runs across 19 cards in 33 minutes, per-card retry caps did not stop the cascade. Built a system-wide circuit breaker that pauses dispatch after five distinct card failures within 15 minutes, verifies disk and database write health before resuming, and ships with a dry-run replay mode.
- **Structural growth ceilings:** to keep the orchestration repo (1,572 merged PRs, 893 test files, 42 dashboard plugins, 306 automation scripts) maintainable, added AST checks that cap complexity, block silent exception swallowing, and prune redundant loops.

## Agent model evaluation (tasks E8 to E14)

Two local models ran the same 7 real coding tasks inside the agent harness. Both passed every task, yet input token usage differed by **20.3×**.

<div class="mittari-sarja" role="region" aria-label="Agent coding model input token comparison">
  <div class="mittari-otsikko">
    <strong>Total input tokens across 7 identical coding tasks (lower is more efficient)</strong>
  </div>
  <div class="mittari-ryhma">
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GLM-5.3-Flash (GX10)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 4.9%"></div></div>
      <span class="palkki-arvo">288,718 tok</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Qwen3.8-27B (RTX 5090)</span>
      <div class="palkki-rata"><div class="palkki-taysi varo" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">5,859,077 tok</span>
    </div>
    <span class="mittari-alateksti">Both scored 7/7. Output tokens: 56,651 vs. 236,150. Tool calls: 135 vs. 286. Total time: 41 min vs. 53 min. On harder task E15, GLM scored 0.957 in 332 s while Qwen hit the 900 s timeout.</span>
  </div>
</div>

### Pre-registered documentation ablation

To test whether extensive instruction documents helped or slowed agents down, I ran a pre-registered ablation: 18 fresh runs (2 tasks × 3 documentation tiers × 3 repeats) with the pruning rule locked before execution. All three tiers hit the ceiling (medians 10 / 10 / 10), so I reported the run openly as non-discriminating and deleted no documentation based on it.

## Manual QA loops

**Mobile monkey swarm.** Parallel automated sessions stress isolated test builds of XRAISE across iPhone, Pixel, and Galaxy profiles and user roles. Random tapping mixes with goal-driven LLM exploration (rapid double-sends, navigating back mid-stream). Deterministic code catches crashes, console errors, broken links, tiny touch targets, accessibility violations, and iOS input zoom. Duplicate root causes collapse into one card requiring a regression test.

**Google Lighthouse series.** Measures mobile performance, accessibility, and best practices against production builds (including signed-in pages). Because consecutive runs on identical code drifted by 2 to 7 points, I built a median series runner that logs host load before turning hard PR blocking on.

## Repository scale (Sep to Dec 2026)

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Repository PR and automated test counts">
  <table>
    <thead>
      <tr>
        <th scope="col">Repository</th>
        <th scope="col" class="num">PRs</th>
        <th scope="col" class="num">Merged</th>
        <th scope="col" class="num">Test files</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Agent pipeline and dashboard</th><td class="num">1,642</td><td class="num">1,572</td><td class="num">893</td></tr>
      <tr><th scope="row">XRAISE</th><td class="num">1,231</td><td class="num">1,079</td><td class="num">934</td></tr>
      <tr><th scope="row">Door Visualizer (web)</th><td class="num">473</td><td class="num">408</td><td class="num">253</td></tr>
      <tr><th scope="row">Sudenkorento</th><td class="num">420</td><td class="num">367</td><td class="num">308</td></tr>
      <tr><th scope="row">Smoothie Simulator (WallArcade)</th><td class="num">198</td><td class="num">178</td><td class="num">88</td></tr>
      <tr><th scope="row">Bonkkailua (PC game experiment)</th><td class="num">116</td><td class="num">97</td><td class="num">172</td></tr>
      <tr><th scope="row">XRAISE WebXR interview (merged into XRAISE)</th><td class="num">83</td><td class="num">80</td><td class="num">merged</td></tr>
      <tr><th scope="row">Pihla Mob (React Native)</th><td class="num">48</td><td class="num">38</td><td class="num">39</td></tr>
      <tr><th scope="row">Shared agent rules and local MCP server</th><td class="num">43</td><td class="num">41</td><td class="num">12</td></tr>
      <tr><th scope="row">Total across 9 active repos</th><td class="num"><strong>4,254</strong></td><td class="num"><strong>3,860</strong></td><td class="num"><strong>2,699</strong></td></tr>
    </tbody>
  </table>
</div>

## What I learned

Agent reliability is a property of the system, not the model. Most defects came from ambiguous task contracts or overly permissive sandboxes rather than weak reasoning. Combining strict deterministic gates with lightweight, domain-trained decision models pays off on every future run.
