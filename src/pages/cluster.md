---
layout: ../layouts/Tapaus.astro
title: "Private LLM Cluster"
lang: en
kuvaus: "Four-node GB10 switchless ring (512 GB) plus RTX 5090: models, quantizations, inference engines, live telemetry, and operations."
---

# Private LLM cluster for production workloads

I run language, speech, and vision models on private hardware to keep sensitive data under full control, maintain deterministic latency, and operate predictable fixed capacity. The same cluster powers production applications (XRAISE, Sudenkorento), multi-agent CI pipelines, local MCP tooling, and benchmark evaluations.

Why on-prem matters in production is not hypothetical savings math on cached agent traffic. It is **data sovereignty and regulatory fit**: youth coaching conversations (XRAISE) and employee health data governed by Finland's Act on the Protection of Privacy in Working Life (Sudenkorento) never leave private hardware as raw rows.

## Hardware

| Hardware | Count | Memory | Role |
|---|---:|---|---|
| NVIDIA GB10 workstations (2× ASUS Ascent GX10, 2× Lenovo ThinkStation PGX) | 4 | 4 × 128 GB unified, 512 GB total | Large-model inference, agents, services, CI runners |
| RTX 5090 workstation | 1 | 32 GB VRAM, 64 GB RAM | Local MCP worker, small models, experiments, eval baseline |

The four GB10 workstations are wired in a direct 200 Gb/s switchless ring so a single large model shards across all four nodes as one serving endpoint.

<figure class="kaavio">
<svg viewBox="0 0 480 470" role="img" aria-labelledby="cluster-title">
<title id="cluster-title">Four GB10 machines in a 200 Gb/s switchless ring. Below them: RTX 5090 workstation, monitoring stack, and zero-inbound-port network boundary.</title>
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
<text x="36" y="70">control &amp; inference</text>
<text x="306" y="70">inference &amp; monitoring</text>
<text x="306" y="220">ring head &amp; inference</text>
<text x="36" y="220">inference &amp; CI runner</text>
<text x="36" y="306">local MCP worker, small models, experiments &amp; baseline</text>
<text x="36" y="376">Prometheus, Grafana, sparkDash, mobile alerts</text>
<text x="36" y="446">0 open inbound ports, allowlisted egress only</text>
</g>
<g class="otsake">
<text x="36" y="48">GB10 · 128 GB</text>
<text x="306" y="48">GB10 · 128 GB</text>
<text x="306" y="198">GB10 · 128 GB</text>
<text x="36" y="198">GB10 · 128 GB</text>
<text x="36" y="286">RTX 5090 workstation · 32 GB</text>
<text x="36" y="356">Monitoring</text>
<text x="36" y="426">Network</text>
</g>
</svg>
</figure>

## Live throughput (Prometheus, 29 Dec 2026)

Metrics are collected from the single authoritative ring head (`10.0.0.3:8888`) to avoid double-counting the forwarding proxy.

| Window | Requests | Input tokens | Prefix cache hit | Output tokens | Avg TTFT |
|---|---:|---:|---:|---:|---:|
| 7 days (22 to 29 Dec 2026) | 68,156 | 6.25B | 97.2% (6.08B) | 47.8M | 0.61 s |
| 30 days (29 Nov to 29 Dec 2026) | 315,437 | 27.17B | 95.6% | 210.0M | n/a (engine upgrade mid-window) |

Upgrading from the November serving stack (`2.33 s` avg TTFT) to `DeepSeek-V4.1-Flash-1214` on the native `dsgb10` switchless-ring engine (`~500k` / `499,712` context, 16 concurrent slots) brought 7-day average TTFT down to **0.61 s** (~3.8× faster time to first token).

## Models, quantizations & inference engines

Production and evaluated stacks run across the 4× GB10 ring, RTX 5090 workstation, and client edge runtimes:

| Model family | Quantization / format | Inference engine | Topology / context | Role |
|---|---|---|---|---|
| `DeepSeek-V4.1-Flash` (1214 & 1017) | Native `.dsw` (1214), `EXL3` 2.9 bpw | `dsgb10` (switchless-ring, prod), `TensorFold`, `SGLang` | 4× GB10 TP=4 ring (~500k ctx, 16 slots) | Primary agent & app inference |
| `GLM-5.3` (full) | `EXLR8` (`bit340`), `FP8` KV, `DFlash2` drafter | `gr8` | 4× GB10 TP=4 ring (393k ctx) | Heavy coding & evals |
| `GLM-5.3-Flash` | `EXL3` | `TensorFold` | 4× or 2× GB10 (TP=4 / 2+2 split) | Multi-agent coding & split workloads |
| `NemoChonk-Flash-422B-A24B` | `FITQ2` (3.5 bpw) | Local cluster eval | 4× GB10 | Large sparse MoE evaluation |
| `Muse-Glimmer-1.5-30B` | `NVFP4` / `INT4` | `TensorFold` | RTX 5090 (262k ctx, reasoning effort) | Local MCP worker (`glimmer-mcp`) |
| `Qwen4-35B-A3B` | `UD-Q4_K_XL` + `Q8_0` engram (CPU offload) + `BF16` mmproj, `Q8_0` KV | `llama.cpp` (CUDA, FlashAttn) | RTX 5090 + host RAM (131k ctx) | Local multimodal & agent testing |
| `Qwen3.8-27B` | `NVFP4`, `MTP-3` speculative decoding | `ninfer` | RTX 5090 | Secondary agent lane & eval baseline |
| `Inkling-2-Mini` | `NVFP4` / `MXFP8`, `FP8` KV, `DFlash2` drafter | `TensorFold` | RTX 5090 (256k ctx, thinking + vision) | Fast reasoning + vision experiments |
| Speech (STT / TTS) | `INT8`, `CTranslate2`, `ONNX` | `sherpa-onnx`, `CTranslate2` | GX10 / RTX 5090 | `Nemotron-3.5-Transcribe`, `Parakeet-TDT-0.6b-v3-int8`, `Whisper Turbo`, `GAIK fi-dialects`, `Drama 3`, `Chatterbox-Finnish`, `Piper` |
| Vision & image | `FP16` ONNX, diffusion | `ONNX Runtime` (WASM & React Native), `ComfyUI` | Browser / mobile / GX10 | Custom `YOLO11s-pose` (<20 MB), `Qwen Image` |

### Local stdlib MCP worker (`glimmer-mcp`)

To let frontier coding tools safely delegate summarization, preliminary diff review, and test drafting to the RTX 5090 (`Muse-Glimmer-1.5-30B`), I wrote a zero-dependency Python stdlib STDIO MCP server (`glimmer-mcp`). It opens no network ports, spawns no subprocesses, enforces strict root confinement (blocking `..`, symlinks, junctions, Windows ADS/device paths, and secret filenames), disables HTTP redirects, and wraps inputs in randomized delimiters to defend against prompt injection.

## Finnish speech-to-text benchmark

Measured on 10 colloquial Finnish sentences on 4 CPU threads (`ops/stt/mittaukset/gaik-vertailu-2026-12-05.json`) to pick the right model for the intended speaking style rather than relying on model size:

| Model | Engine | Colloquial WER | Literary WER | RTF (lower is faster) |
|---|---|---:|---:|---:|
| `sherpa-onnx-whisper-turbo` | `sherpa-onnx` | **23.1%** | 48.7% | **1.61** |
| `gaik-whisper-large-v3-fi-dialects` | `CTranslate2` | 49.1% | **18.6%** | 6.53 |

`Whisper Turbo` performed ~2.1× better on colloquial Finnish at 4× lower RTF, while `GAIK fi-dialects` produced ~2.6× cleaner normalized literary text. Choosing the right model depends strictly on whether the product wants verbatim speech or clean written prose.

## Hardware tuning

- **Power vs. throughput (Ansible, Prometheus 1 week before vs. 1 week after):** capped GPU clocks to 2,000 MHz and CPU to 2,808 MHz across all nodes (one node canary first, single-variable rollback). Because token generation is memory-bandwidth bound, peak clocks mainly added heat and power draw. Measured under load: GPU clock `2,184 → 1,989 MHz` (−9%), temperature `61.8 → 57.0 °C`, GPU power `25.6 → 21.6 W` (−16%), peak temps `66–73 → 58–63 °C`, with only a few percent throughput drop.
- **Unified memory hygiene:** disabled desktop environments on cluster nodes so display buffers do not compete with model weights and KV caches.
- **Isolation & scripted modes:** models run in isolated containers (or dedicated managed service recipes for `dsgb10`) and switch cleanly through a single orchestration script that pauses queues, waits for active runs, switches weights, updates slot limits, and resumes dispatch.

## Operations & security (29 Dec 2026)

- **27 running Docker containers** across the 4 GB10 nodes (15 on the control node), **22 active user systemd services**, and **58 cron jobs**
- Self-hosted GitHub Actions runners on cluster nodes (0 Actions minutes)
- Monitoring via Prometheus, Grafana, and sparkDash with alerts to mobile
- **0 open inbound ports:** public apps expose traffic through Cloudflare Tunnel; admin access uses Tailscale only
- Allowlisted egress proxy for agent containers, centralized security logs across all nodes (90-day retention), Trivy image scanning, `--privileged` stripped, and internal-only NFS mounts
- Automated backups with weekly automated restore tests (`palautustesti.sh`) to verify recoverability

## What I learned

Serving large quantized models on unified-memory hardware comes down to memory bandwidth, KV cache policy, prefix caching, and repeatable ops. Switching engines and quant formats only pays off when backed by real Prometheus telemetry, slot sizing, and safe rollback scripts.
