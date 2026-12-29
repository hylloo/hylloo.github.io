---
layout: ../layouts/Tapaus.astro
title: "Door Visualizer"
lang: en
kuvaus: "Browser and mobile door visualizer (v2.0 launched) running custom ONNX vision models fully on-device at €0/request server inference cost."
---

# Door Visualizer: on-device AI in the customer's browser

**Role:** research, specification, dataset curation, training, and validation; implemented with AI agents. **Period:** LUT University prototype, then client production delivery (v1 and v2.0). **Status:** v2.0 **launched** to resellers. **Scale:** 473 PRs (408 merged), 1,426 commits, 253 test files (web) + 38 merged PRs, 39 test files (`pihla-mob` React Native companion).

## Problem

Door buyers want to see how a new front door will look on their own house before ordering. A customer takes a photo of their doorway, on-device AI finds the four corners, and the customer previews models, colors, glass textures, handles, frames, and handing in real time.

## Business & engineering impact

- **€0/request inference cost:** three small ONNX Runtime WASM models (<20 MB each) execute entirely in the customer's phone browser. Zero GPU scaling cost during sales campaigns, zero inference latency over mobile networks.
- **Zero photos leave the device:** customer photos stay strictly local in the browser (and opt-in beta telemetry in `pihla-mob` never transmits photos unless the user explicitly submits a bad-measurement report).
- **Prototype to production:** carried from an academic research prototype through v1 and into v2.0 reseller production.

<div class="galleria">
<figure>
<a href="/kuvat/ovi-sijoitus.webp"><img src="/kuvat/ovi-sijoitus.webp" width="1600" height="1000" alt="Door Visualizer placement step showing detected door corners ready for fine-tuning." /></a>
<figcaption>AI detects the four door corners; the customer can fine-tune them if needed.</figcaption>
</figure>
<figure>
<a href="/kuvat/ovi-suunnittelu.webp"><img src="/kuvat/ovi-suunnittelu.webp" width="1600" height="1000" loading="lazy" alt="Door Visualizer design step (v1) rendering a selected door onto the customer's photo." /></a>
<figcaption>New door rendered onto the customer's house photo (v1).</figcaption>
</figure>
<figure class="leve">
<a href="/kuvat/ovi-v2.webp"><img src="/kuvat/ovi-v2.webp" width="1600" height="707" loading="lazy" alt="Door Visualizer v2 showing a black door composited onto a house photo with controls for model, color, glass, handle, frame, and handing." /></a>
<figcaption>v2.0: model, color, glass, handle, frame, lighting, and handing in a single live workspace.</figcaption>
</figure>
</div>

## Constraints

- **No server-side image processing:** detection runs entirely client-side inside mobile browsers.
- **Tight model budget:** phones cannot run heavy vision backbones, so the shipped pipeline uses three <20 MB models verified by a SHA-256 manifest.
- **No off-the-shelf model fit:** two literature and pretrained-model sweeps found no single model that was both accurate enough and small enough.
- **Clean product assets required:** AI image editing failed to preserve accurate door geometry, so catalog door layers were produced manually for crisp recoloring and compositing.

## Decisions

**Custom dataset & two-stage model chain.** I curated 250 to 300 real doorway photos across lighting and angle conditions and trained a small two-stage chain that first locates the door and then refines its corners.

<figure class="kaavio">
<svg viewBox="0 0 480 680" role="img" aria-labelledby="detect-title">
<title id="detect-title">On-device detection pipeline: phone photo, stage 1 full-frame detection, sanity gate with optional zoomed tile fallback, stage 2 corner refinement, ensemble merge, edge fitting with RANSAC, vanishing-point rectification, confidence gate, and four door corners.</title>
<defs><marker id="arrow-detect" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="20" y="10" width="285" height="52" rx="6"/>
<rect x="20" y="86" width="285" height="52" rx="6"/>
<rect x="20" y="162" width="285" height="52" rx="6"/>
<rect x="20" y="238" width="285" height="52" rx="6"/>
<rect x="335" y="238" width="135" height="52" rx="6"/>
<rect x="20" y="314" width="285" height="52" rx="6"/>
<rect x="20" y="390" width="285" height="52" rx="6"/>
<rect x="20" y="466" width="285" height="52" rx="6"/>
<rect x="20" y="542" width="285" height="52" rx="6"/>
<rect x="20" y="618" width="285" height="52" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#arrow-detect)">
<path d="M162,62 V84"/><path d="M162,138 V160"/><path d="M162,214 V236"/><path d="M162,290 V312"/><path d="M162,366 V388"/><path d="M162,442 V464"/><path d="M162,518 V540"/><path d="M162,594 V616"/>
<path class="paluu" d="M305,188 H402 V236"/>
<path class="paluu" d="M335,264 H307"/>
</g>
<g class="otsake">
<text x="36" y="32">Phone photo</text>
<text x="36" y="108">Stage 1: find door</text>
<text x="36" y="184">Door found?</text>
<text x="36" y="260">Stage 2: refine corners</text>
<text x="349" y="260">Tile fallback</text>
<text x="36" y="336">Ensemble merge</text>
<text x="36" y="412">Edge fitting</text>
<text x="36" y="488">Rectification</text>
<text x="36" y="564">Verification gate</text>
<text x="36" y="640">Four door corners</text>
</g>
<g class="selite">
<text x="36" y="51">stays on device, never uploaded</text>
<text x="36" y="127">YOLO11s-pose, 640 × 640</text>
<text x="36" y="203">confidence ≥ 0.30 &amp; sanity gate</text>
<text x="36" y="279">YOLO11s, 768 × 768, cropped doorway</text>
<text x="349" y="279">zoomed sub-tiles</text>
<text x="36" y="355">combines stages 1 and 2</text>
<text x="36" y="431">snaps corners to door edges, RANSAC</text>
<text x="36" y="507">vanishing points &amp; verticality</text>
<text x="36" y="583">rejects uncertain outputs early</text>
<text x="36" y="659">proposal user can fine-tune</text>
<text x="172" y="230">yes</text>
<text x="314" y="181">missing or small</text>
</g>
</svg>
<figcaption>Two-stage detection pipeline running in mobile browsers via ONNX Runtime WASM.</figcaption>
</figure>

<figure class="kaavio">
<svg viewBox="0 0 480 244" role="img" aria-labelledby="flow-title">
<title id="flow-title">Customer flow: photo capture, browser detection, corner fit, skip manual step when confident, live door preview, and shareable plan with order dimensions.</title>
<defs><marker id="arrow-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="10" y="10" width="200" height="56" rx="6"/>
<rect x="270" y="10" width="200" height="56" rx="6"/>
<rect x="10" y="94" width="200" height="56" rx="6"/>
<rect x="270" y="94" width="200" height="56" rx="6"/>
<rect x="10" y="178" width="200" height="56" rx="6"/>
<rect x="270" y="178" width="200" height="56" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#arrow-flow)">
<path d="M210,38 H268"/><path d="M370,66 V80 H110 V92"/><path d="M210,122 H268"/><path d="M370,150 V164 H110 V176"/><path d="M210,206 H268"/>
</g>
<g class="otsake">
<text x="26" y="34">1. Photo</text>
<text x="286" y="34">2. Browser detection</text>
<text x="26" y="118">3. Corner fit</text>
<text x="286" y="118">4. Skip placement</text>
<text x="26" y="202">5. Live preview</text>
<text x="286" y="202">6. Shareable plan</text>
</g>
<g class="selite">
<text x="26" y="54">camera or gallery</text>
<text x="286" y="54">ONNX Runtime WASM</text>
<text x="26" y="138">automatic, adjustable</text>
<text x="286" y="138">when confidence is high</text>
<text x="26" y="222">real-time compositing</text>
<text x="286" y="222">image &amp; order details</text>
</g>
</svg>
<figcaption>Customer flow from house photo to shareable order plan.</figcaption>
</figure>

**A number is not true until it repeats.** A strong verification-gate score vanished a day later on the same command. Tracing it line by line revealed a mismatched model file committed in git compared to the weights used during measurement. After restoring the exact weights, the metric reproduced identically. Every benchmark now logs model SHA-256 hashes, and the gate verification test runs three times requiring bit-exact parity.

**Shared decoder with React Native (`pihla-mob`).** Vision experiments run inside a separate React Native 0.87.1 companion repo using `onnxruntime-react-native`, sharing `onnxDecode.ts` directly with the web app so model outputs stay identical across platforms.

**Human-gated releases.** Builds deploy through a staging environment first, with a build verification script checking `version.json`, commit SHA, SHA-256 model manifest, and the 25 MiB bundle budget.

## v2.0 highlights

- **Lights inside preview:** shows glass illumination without needing a separate photograph.
- **Dimension confidence badges:** explicitly labels estimated vs. user-verified measurements on order sheets.
- **Frame & sidelight separation (`mittakorjaus.ts`):** distinguishes casing/frame widths, sidelights, and double doors during dimension estimation.
- **Mobile ergonomics & feedback:** minimum 44 px touch targets, instant validation, upload rotation confirmation, and save/share confirmation.

## Results

- Runs offline-capable as an installable PWA on Android and iOS browsers, targeting smooth use even on 3-year-old phones
- **€0/request** server inference cost; zero customer photos uploaded
- Door dimension estimation: ~5 cm median error on 23 real phone photos
- Verification gate: 11 / 12 catastrophic errors caught at 8.8% false-alarm rate (AUROC 0.95, 95% CI 0.87 to 1.00, small sample)
- **v2.0 launched** to resellers, shaped directly by feedback from beta-testing salespeople

## What I learned

Small task-specialized models chained with geometric post-processing beat a single heavy model on mobile hardware. On small datasets, single metrics mislead easily, so report confidence intervals and enforce bit-exact reproducibility before claiming an improvement. And sometimes AI is not the right tool: manual product layers beat generative edits for clean catalog quality.
