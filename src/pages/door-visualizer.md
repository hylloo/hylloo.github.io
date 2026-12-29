---
layout: ../layouts/Tapaus.astro
title: "Door Visualizer"
sivuOtsikko: "Door Visualizer: custom on-device vision in browser and mobile"
lang: en
kuvaus: "Client-side door visualizer (v2.0 launched to resellers) powered by custom-trained ONNX vision models across web and React Native at €0/request server inference cost."
faktat:
  - otsikko: "Status"
    arvo: "v2.0 launched to resellers"
  - otsikko: "Server inference cost"
    arvo: "€0 / request (100% on-device)"
  - otsikko: "Scale"
    arvo: "408 web PRs + 38 mobile PRs"
  - otsikko: "Test files"
    arvo: "253 web + 39 mobile"
---

## Problem

Door buyers want to see how a new front door will look on their own house before ordering. A customer snaps a photo of their doorway, on-device AI finds the four corners, and the customer previews models, colors, glass textures, handles, frames, and handing in real time.

## Business and engineering impact

- **€0/request server inference cost:** detection executes completely inside the customer's browser or phone. Zero GPU scaling bills during sales campaigns and zero upload latency on mobile connections.
- **Zero photos leave the device:** customer photos stay strictly local. Opt-in mobile beta telemetry excludes images unless a user explicitly submits a bad-measurement report.
- **Prototype to production:** carried from a LUT University research prototype through v1 and into v2.0 reseller production, plus a React Native companion app.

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

## Custom-trained vision model suite (Web and Pihla Mob)

Two literature and pretrained-model sweeps found no off-the-shelf model that was both small enough for older phones and accurate enough for perspective warping. I curated 250 to 300 real doorway photos alongside HyperSim synthetic data and trained a custom family of ONNX models:

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Custom Pihla and Pihla Mob vision models">
  <table>
    <thead>
      <tr>
        <th scope="col">Model tier</th>
        <th scope="col">Architecture &amp; precision</th>
        <th scope="col" class="num">Size</th>
        <th scope="col">Runtime &amp; role</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Web Stage 1</th>
        <td>Custom YOLO11s-pose (640×640), FP16 ONNX</td>
        <td class="num">~19.7 MB</td>
        <td>Browser default: full-frame doorway and 4-corner detection</td>
      </tr>
      <tr>
        <th scope="row">Web Stage 2</th>
        <td>Custom YOLO11s crop refiner (768×768), FP16 ONNX</td>
        <td class="num">~19.7 MB</td>
        <td>Browser default: zoomed corner refinement on cropped door region</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Nano</th>
        <td>FP32 and INT8 quantized ONNX</td>
        <td class="num">~3.2 MB</td>
        <td>Bundled mobile fallback whenever a device exceeds the 2-second latency budget</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Small (s)</th>
        <td>FP16 ONNX (640 / 768 parity)</td>
        <td class="num">~19.7 MB</td>
        <td>Bundled mobile default sharing decoding logic and &lt;2 px parity with web</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Medium (m)</th>
        <td>FP16 ONNX via SHA-256 OTA manifest</td>
        <td class="num">~40 MB</td>
        <td>Downloaded on startup only if on-device benchmark confirms s &lt; 400 ms and m &lt; 800 ms</td>
      </tr>
      <tr>
        <th scope="row">Next-gen Pose &amp; Seg</th>
        <td>HyperSim YOLO26s-pose and YOLO26s-seg, FP16 ONNX</td>
        <td class="num">~19 to 20.9 MB</td>
        <td>12.98 px pose corner error on HyperSim validation; opt-in segmentation path</td>
      </tr>
      <tr>
        <th scope="row">4-class doorway classifier</th>
        <td>Custom YOLO11s-cls (224×224), FP16 ONNX (RTX 5090)</td>
        <td class="num">Compact</td>
        <td>Distinguishes sidelights, double doors, casing frames, and standard doors for sizing</td>
      </tr>
      <tr>
        <th scope="row">Verification gate</th>
        <td>17-feature logistic classifier</td>
        <td class="num">Lightweight</td>
        <td>Rejects uncertain predictions (LOO-AUROC 0.95, 11/12 catastrophic errors caught)</td>
      </tr>
    </tbody>
  </table>
</div>

The mobile app (React Native 0.87.1 with ONNX Runtime Mobile) shares the exact same TypeScript decoder as the web app so model outputs match across platforms. A three-VLM consensus annotation loop accelerates labeling of newly collected doorway images.

## Detection pipeline

<figure class="kaavio">
<svg viewBox="0 0 480 680" role="img" aria-labelledby="detect-title">
<title id="detect-title">On-device detection pipeline: phone photo, stage 1 full-frame detection, sanity gate with optional zoomed tile fallback, stage 2 corner refinement, ensemble merge, edge fitting with RANSAC, vanishing-point rectification, verification gate, and four door corners.</title>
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
<text x="36" y="203">confidence ≥ 0.30 and sanity gate</text>
<text x="36" y="279">YOLO11s, 768 × 768, cropped doorway</text>
<text x="349" y="279">zoomed sub-tiles</text>
<text x="36" y="355">combines stages 1 and 2</text>
<text x="36" y="431">snaps corners to door edges, RANSAC</text>
<text x="36" y="507">vanishing points and verticality</text>
<text x="36" y="583">rejects uncertain outputs early</text>
<text x="36" y="659">proposal user can fine-tune</text>
<text x="172" y="230">yes</text>
<text x="314" y="181">missing or small</text>
</g>
</svg>
<figcaption>Two-stage detection pipeline running client-side via ONNX Runtime.</figcaption>
</figure>

## Reproducibility and release discipline

**A number is not true until it repeats.** A strong verification-gate score vanished a day later on the same command. Tracing the mismatch revealed different model weights committed in git compared to the weights used during measurement. After restoring the exact file, the score reproduced identically. Every benchmark now logs SHA-256 model hashes, and the gate verification test runs three times requiring bit-exact parity.

**v2.0 highlights.** Added a "Lights inside" glass preview, explicit confidence badges distinguishing estimated versus user-verified dimensions, automatic casing/sidelight/double-door sizing adjustments, minimum 44 px touch targets, automatic rotation confirmation, and save/share confirmation. Releases deploy through staging first, verifying commit SHA, SHA-256 model manifest, and a 25 MiB bundle cap.

## Results

- Offline-capable installable PWA targeting smooth execution even on 3-year-old phones
- €0/request server inference cost; zero customer photos leave the device
- Door dimension estimation: ~5 cm median error on 23 real phone photos
- Verification gate: 11 of 12 catastrophic errors caught at 8.8% false alarms (AUROC 0.95, 95% CI 0.87 to 1.00, small sample)
- v2.0 launched to resellers, shaped directly by beta feedback from salespeople

## What I learned

Chaining small, specialized models with geometric post-processing outperforms a single heavy model on mobile devices. On small datasets, single metrics mislead easily, so always report confidence intervals and enforce bit-exact reproducibility. And when generative editing distorts product geometry, manual catalog layers win decisively.
