---
layout: ../layouts/Tapaus.astro
title: "Private LLM Cluster"
sivuOtsikko: "Private LLM cluster, model roster, and custom training"
lang: en
kuvaus: "Four-node GB10 switchless ring (512 GB) plus RTX 5090: active December 2026 models, custom-trained LoRA and ONNX models, quantization breadth, and live telemetry."
faktat:
  - otsikko: "Hardware"
    arvo: "4 × GB10 (512 GB) + RTX 5090"
  - otsikko: "7-day throughput"
    arvo: "68,156 req, 0.61 s avg TTFT"
  - otsikko: "Prefix cache hit"
    arvo: "97.2% (6.08B cached tokens)"
  - otsikko: "Network exposure"
    arvo: "0 open inbound ports"
---

I run language, decision, speech, vision, and media models on private hardware to keep sensitive data under full control, maintain predictable latency, and run reproducible evaluations and fine-tuning jobs. The same hardware serves production apps (XRAISE, Sudenkorento), multi-agent CI pipelines, local MCP delegation, and custom model training.

Why on-prem matters in production is not hypothetical savings math on cached agent traffic. It is **data sovereignty and regulatory fit**: youth coaching conversations (XRAISE) and employee health data governed by Finland's Act on the Protection of Privacy in Working Life (Sudenkorento) never leave private hardware as raw rows.

## Hardware topology

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Cluster hardware summary">
  <table>
    <thead>
      <tr>
        <th scope="col">System</th>
        <th scope="col" class="num">Nodes</th>
        <th scope="col">Memory</th>
        <th scope="col">Primary role</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">NVIDIA GB10 workstations (2× ASUS Ascent GX10, 2× Lenovo ThinkStation PGX)</th>
        <td class="num">4</td>
        <td>512 GB unified (4 × 128 GB)</td>
        <td>Large-model tensor-parallel serving, agent services, CI runners</td>
      </tr>
      <tr>
        <th scope="row">RTX 5090 workstation</th>
        <td class="num">1</td>
        <td>32 GB VRAM, 64 GB host RAM</td>
        <td>Local MCP worker, LoRA and YOLO fine-tuning, fast decision gating, multimodal</td>
      </tr>
    </tbody>
  </table>
</div>

The four GB10 workstations are wired in a direct 200 Gb/s switchless ring so a single large model shards cleanly across all four nodes as one serving endpoint.

<figure class="kaavio">
<svg viewBox="0 0 480 470" role="img" aria-labelledby="cluster-title">
<title id="cluster-title">Four GB10 machines in a 200 Gb/s switchless ring, paired with an RTX 5090 workstation, monitoring stack, and zero-inbound-port network boundary.</title>
<g class="laatikot">
<rect x="20" y="20" width="170" height="64" rx="6"/>
<rect x="290" y="20" width="170" height="64" rx="6"/>
<rect x="290" y="170" width="170" height="64" rx="6"/>
<rect x="20" y="170" width="170" height="64" rx="6"/>
<rect x="20" y="262" width="440" height="56" rx="6"/>
<rect x="20" y="332" width="440" height="56" rx="6"/>
<rect x="20" y="402" width="440" height="56" rx="6"/>
</g>
<g class="rengas">
<path d="M190,52 H290"/><path d="M375,84 V170"/><path d="M290,202 H190"/><path d="M105,170 V84"/>
</g>
<g class="selite">
<text x="240" y="44" text-anchor="middle">200 Gb/s</text>
<text x="385" y="131">200 Gb/s</text>
<text x="240" y="194" text-anchor="middle">200 Gb/s</text>
<text x="95" y="131" text-anchor="end">200 Gb/s</text>
<text x="240" y="124" text-anchor="middle">switchless ring,</text>
<text x="240" y="142" text-anchor="middle">one model across four</text>
<text x="36" y="70">control and inference</text>
<text x="306" y="70">inference and monitoring</text>
<text x="306" y="220">ring head and inference</text>
<text x="36" y="220">inference and CI runner</text>
<text x="36" y="306">local MCP worker, LoRA training, decision gating</text>
<text x="36" y="376">Prometheus, Grafana, sparkDash, mobile alerts</text>
<text x="36" y="446">0 open inbound ports, allowlisted egress only</text>
</g>
<g class="otsake">
<text x="36" y="48">GB10, 128 GB</text>
<text x="306" y="48">GB10, 128 GB</text>
<text x="306" y="198">GB10, 128 GB</text>
<text x="36" y="198">GB10, 128 GB</text>
<text x="36" y="286">RTX 5090 workstation, 32 GB VRAM</text>
<text x="36" y="356">Monitoring</text>
<text x="36" y="426">Network</text>
</g>
</svg>
</figure>

## Live throughput (Prometheus, 29 Dec 2026)

Metrics are scraped from the single authoritative ring head to prevent double-counting the forwarding proxy.

<div class="mittari-sarja" role="region" aria-label="Time to first token upgrade comparison">
  <div class="mittari-otsikko">
    <strong>Average time to first token (TTFT, lower is faster)</strong>
  </div>
  <div class="mittari-ryhma">
    <div class="palkki-rivi">
      <span class="palkki-etiketti">November stack</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">2.33 s</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Dec 2026 (dsgb10)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 26.2%"></div></div>
      <span class="palkki-arvo">0.61 s</span>
    </div>
    <span class="mittari-alateksti">~3.8× faster first token after moving to DeepSeek-V4.1-Flash-1214 on the native switchless-ring engine (~500k context, 16 slots).</span>
  </div>
</div>

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Prometheus cluster throughput windows">
  <table>
    <thead>
      <tr>
        <th scope="col">Window</th>
        <th scope="col" class="num">Requests</th>
        <th scope="col" class="num">Input tokens</th>
        <th scope="col" class="num">Prefix cache hit</th>
        <th scope="col" class="num">Output tokens</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">7 days (22 to 29 Dec 2026)</th>
        <td class="num">68,156</td>
        <td class="num">6.25B</td>
        <td class="num">97.2% (6.08B)</td>
        <td class="num">47.8M</td>
      </tr>
      <tr>
        <th scope="row">30 days (29 Nov to 29 Dec 2026)</th>
        <td class="num">315,437</td>
        <td class="num">27.17B</td>
        <td class="num">95.6%</td>
        <td class="num">210.0M</td>
      </tr>
    </tbody>
  </table>
</div>

## Active production and workstation models (Dec 2026)

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Active production models and engines">
  <table>
    <thead>
      <tr>
        <th scope="col">Model</th>
        <th scope="col">Format / quantization</th>
        <th scope="col">Engine</th>
        <th scope="col">Topology / context</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">DeepSeek-V4.1-Flash (1214)</th>
        <td>Native tensor-sharded weights</td>
        <td>dsgb10 switchless ring</td>
        <td>4× GB10 TP=4, ~500k ctx, 16 slots</td>
        <td><span class="tila-pill tila-ok">Active prod</span></td>
      </tr>
      <tr>
        <th scope="row">Muse-Glimmer-1.5-30B</th>
        <td>NVFP4 / INT4</td>
        <td>TensorFold</td>
        <td>RTX 5090, 262k ctx, reasoning effort</td>
        <td><span class="tila-pill tila-ok">Active worker</span></td>
      </tr>
      <tr>
        <th scope="row">Qwen4-35B-A3B</th>
        <td>UD-Q4_K_XL + Q8_0 CPU engram + BF16 vision (also EXL3, TFQ-Ultra 4.5 bpw, NVFP4)</td>
        <td>llama.cpp (CUDA, FlashAttn, Q8_0 KV)</td>
        <td>RTX 5090 + host RAM, 131k ctx</td>
        <td><span class="tila-pill">Workstation</span></td>
      </tr>
      <tr>
        <th scope="row">NVIDIA Nemotron-3.5-Decision-8B</th>
        <td>NVFP4 (vLLM) and BF16 + LoRA (SGLang)</td>
        <td>vLLM, SGLang</td>
        <td>RTX 5090, 32k ctx, ~18 ms gating</td>
        <td><span class="tila-pill">Eval &amp; gating</span></td>
      </tr>
      <tr>
        <th scope="row">NemoChonk-Flash-422B-A24B</th>
        <td>FITQ2 (3.5 bpw)</td>
        <td>NemoChonk-Engine</td>
        <td>4× GB10 TP=4 sparse MoE</td>
        <td><span class="tila-pill">Evaluated</span></td>
      </tr>
      <tr>
        <th scope="row">Speech, audio &amp; media suite</th>
        <td>FP8, NVFP4, INT8, CTranslate2, GGUF</td>
        <td>sherpa-onnx, CTranslate2, ComfyUI</td>
        <td>GB10 / RTX 5090</td>
        <td><span class="tila-pill">Local library</span></td>
      </tr>
    </tbody>
  </table>
</div>

The local audio and media library covers Nemotron-3.5-Transcribe-30B-A4B (FP8 and NVFP4 with DFlash2), Parakeet-TDT-0.6B (INT8), Whisper Turbo, GAIK Finnish dialects, Sortformer 4-speaker diarization, Drama 3 TTS (NVFP4), Chatterbox-Finnish, Fibo 2.0 and Qwen-Image 2.1 (NVFP4), LTX-2.5 (NVFP4 and GGUF), and MiniMax-H3 (INT8).

## Custom-trained and fine-tuned models

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Custom trained and fine-tuned models">
  <table>
    <thead>
      <tr>
        <th scope="col">Model family</th>
        <th scope="col">Training setup</th>
        <th scope="col">Target runtime</th>
        <th scope="col">Key result</th>
        <th scope="col">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Nemotron-3.5-Decision-8B LoRA v1 to v3</th>
        <td>BF16 PEFT LoRA sweeps on RTX 5090, chronological 767-PR dataset (2,301 labels), multi-seed, model soup, threshold calibration</td>
        <td>SGLang parallel base + LoRA</td>
        <td>PR review F1 0.22 → 0.55, ID leak F1 0.22 → 0.67 (100% P), policy risk F1 0.82 → 1.00</td>
        <td><span class="tila-pill tila-oma">Fine-tuned</span></td>
      </tr>
      <tr>
        <th scope="row">Pihla web two-stage vision</th>
        <td>Custom YOLO11s-pose (640×640) + Stage-2 YOLO11s crop refiner (768×768) on curated real doorways</td>
        <td>ONNX Runtime WASM (browser)</td>
        <td>~19.7 MB FP16 each, €0/request, ~5 cm median dimension error</td>
        <td><span class="tila-pill tila-oma">Trained</span></td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob three-tier suite</th>
        <td>Nano (FP32 &amp; INT8), Small (FP16 default), Medium (FP16 OTA) adaptive to phone latency</td>
        <td>ONNX Runtime Mobile (React Native)</td>
        <td>~3.2 MB INT8 fallback, &lt;2 px parity with web, gated OTA upgrade</td>
        <td><span class="tila-pill tila-oma">Trained</span></td>
      </tr>
      <tr>
        <th scope="row">Next-gen doorway pose &amp; seg</th>
        <td>HyperSim-trained YOLO26s-pose and YOLO26s-seg</td>
        <td>ONNX Runtime (opt-in)</td>
        <td>12.98 px corner error (pose), ~20.9 MB FP16 segmentation model</td>
        <td><span class="tila-pill tila-oma">Trained</span></td>
      </tr>
      <tr>
        <th scope="row">4-class doorway classifier</th>
        <td>YOLO11s-cls (224×224) trained on RTX 5090 for sidelights, double doors, casing frames, standard</td>
        <td>FP16 ONNX</td>
        <td>Feeds automatic frame and sidelight dimension correction</td>
        <td><span class="tila-pill tila-oma">Trained</span></td>
      </tr>
      <tr>
        <th scope="row">Corner verification gate</th>
        <td>17-feature logistic classifier paired with 3-VLM consensus annotation flywheel</td>
        <td>Client TypeScript</td>
        <td>LOO-AUROC 0.95, catches 11/12 catastrophic failures at 8.8% FP</td>
        <td><span class="tila-pill tila-oma">Trained</span></td>
      </tr>
    </tbody>
  </table>
</div>

## Earlier production and evaluated stacks

These stacks are no longer primary production endpoints, but remain part of my quantization, speculative-decoding, and engine evaluation experience:

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Earlier production and evaluated model stacks">
  <table>
    <thead>
      <tr>
        <th scope="col">Model</th>
        <th scope="col">Format / quantization</th>
        <th scope="col">Engine</th>
        <th scope="col">Notes</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">GLM-5.3 (full)</th>
        <td>EXLR8 with FP8 KV and DFlash2 drafter</td>
        <td>gr8</td>
        <td>4× GB10 TP=4 ring, 393k ctx</td>
        <td><span class="tila-pill tila-vanha">Earlier prod</span></td>
      </tr>
      <tr>
        <th scope="row">GLM-5.3-Flash</th>
        <td>EXL3</td>
        <td>TensorFold</td>
        <td>4× or 2× GB10 split; beat Qwen3.8-27B by 20.3× in token efficiency</td>
        <td><span class="tila-pill tila-vanha">Earlier prod</span></td>
      </tr>
      <tr>
        <th scope="row">Clef-flash</th>
        <td>NVFP4</td>
        <td>FastAPI single-pass service</td>
        <td>~60 ms classification endpoint on GB10</td>
        <td><span class="tila-pill tila-vanha">Evaluated</span></td>
      </tr>
      <tr>
        <th scope="row">Inkling-2-Mini</th>
        <td>NVFP4 / MXFP8, FP8 KV, DFlash2 drafter</td>
        <td>TensorFold</td>
        <td>RTX 5090, 256k ctx, thinking and vision</td>
        <td><span class="tila-pill tila-vanha">Evaluated</span></td>
      </tr>
      <tr>
        <th scope="row">Qwen3.8-27B</th>
        <td>NVFP4 with MTP-3 speculative decoding</td>
        <td>ninfer</td>
        <td>RTX 5090 baseline agent lane</td>
        <td><span class="tila-pill tila-vanha">Earlier prod</span></td>
      </tr>
      <tr>
        <th scope="row">DeepSeek-V4.1-Flash (1017)</th>
        <td>EXL3 2.9 bpw</td>
        <td>TensorFold and SGLang</td>
        <td>Predecessor to the active 1214 native ring engine</td>
        <td><span class="tila-pill tila-vanha">Earlier prod</span></td>
      </tr>
      <tr>
        <th scope="row">Gemma 4 31B</th>
        <td>AWQ 4-bit</td>
        <td>Local evaluation</td>
        <td>Quantized workstation benchmark</td>
        <td><span class="tila-pill tila-vanha">Evaluated</span></td>
      </tr>
    </tbody>
  </table>
</div>

## Local zero-dependency MCP worker

To let frontier coding tools safely delegate summarization, preliminary diff review, and test drafting to the RTX 5090 (Muse-Glimmer-1.5-30B), I built a zero-dependency Python standard-library STDIO MCP server. It opens no network ports, spawns no subprocesses, enforces strict root confinement (blocking traversal, symlinks, junctions, alternate data streams, and secret files), disables HTTP redirects, and wraps inputs in randomized delimiters against prompt injection.

## Finnish speech-to-text benchmark

Measured on 10 colloquial Finnish sentences on 4 CPU threads to pick the right model for the product's actual speech register instead of picking the largest model:

<div class="mittari-sarja" role="region" aria-label="Finnish speech-to-text word error rate comparison">
  <div class="mittari-otsikko">
    <strong>Word error rate (WER, lower is better)</strong>
    <div class="mittari-selite">
      <span class="selite-pala"><span class="selite-nelio" aria-hidden="true"></span>Whisper Turbo (RTF 1.61)</span>
      <span class="selite-pala"><span class="selite-nelio verrokki" aria-hidden="true"></span>GAIK Finnish dialects (RTF 6.53)</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Colloquial Finnish (verbatim)</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Whisper Turbo</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 23.1%"></div></div>
      <span class="palkki-arvo">23.1% WER</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GAIK dialects</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 49.1%"></div></div>
      <span class="palkki-arvo">49.1% WER</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Normalized literary Finnish</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Whisper Turbo</span>
      <div class="palkki-rata"><div class="palkki-taysi varo" style="inline-size: 48.7%"></div></div>
      <span class="palkki-arvo">48.7% WER</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GAIK dialects</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 18.6%"></div></div>
      <span class="palkki-arvo">18.6% WER</span>
    </div>
    <span class="mittari-alateksti">Whisper Turbo is ~2.1× better on colloquial speech at 4× lower RTF; GAIK is ~2.6× cleaner for normalized written Finnish.</span>
  </div>
</div>

## Hardware tuning and operations

- **Clock capping (Ansible, Prometheus one week before vs. after):** capped GPU clocks at 2,000 MHz and CPU at 2,808 MHz across all nodes (single canary node first, one-variable rollback). Under load: GPU clock dropped 9% (2,184 → 1,989 MHz), temperature dropped from 61.8 to 57.0 °C (peaks 66–73 → 58–63 °C), and GPU power fell 16% (25.6 → 21.6 W) with only a few percent throughput drop.
- **Unified memory hygiene:** disabled desktop environments across cluster nodes so display buffers never compete with model weights and KV caches.
- **Live operations (29 Dec 2026):** 27 running Docker containers across the 4 GB10 nodes (15 on the control node), 22 active user systemd services, 58 cron jobs, and self-hosted GitHub Actions runners (0 Actions minutes).
- **Zero-trust perimeter:** zero open inbound ports (public apps via Cloudflare Tunnel, admin via Tailscale), allowlisted egress proxy, centralized 90-day security logs, Trivy container scanning, stripped privileged container rights, internal-only NFS mounts, and automated weekly backup restore verification.

## What I learned

Serving large quantized models on unified-memory hardware comes down to memory bandwidth, KV cache policy, prefix caching, and repeatable automation. Changing quantization formats or training custom adapters only pays off when backed by real Prometheus telemetry, chronological eval splits, and single-variable rollback.
