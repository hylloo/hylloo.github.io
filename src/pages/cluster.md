---
layout: ../layouts/Tapaus.astro
title: "My Private Hardware"
sivuOtsikko: "Why I run AI on my own hardware"
lang: en
kuvaus: "Four linked AI computers and one workstation: privacy, fast response times, live monitoring, and zero open incoming ports."
faktat:
  - otsikko: "Computers"
    arvo: "4 AI machines + 1 workstation"
  - otsikko: "Weekly load"
    arvo: "68,156 requests / week"
  - otsikko: "Security"
    arvo: "0 open incoming ports"
  - otsikko: "Resilience"
    arvo: "Weekly tested backup restore"
---

## Why not just use the cloud?

The main reason is not cost saving, it is **privacy and control**. Youth coaching conversations (XRAISE) and employee health data (Sudenkorento) are too sensitive to send raw to external cloud services. Running on my own machines means I always know where data lives, which model handles it, and how fast it responds.

## How the setup is organized

- **Four compact AI machines linked in a ring:** four high-memory workstations connect directly with fast cables without a separate switch. Together they act like one larger machine running main language models, automated checks, and live services.
- **Dedicated workstation:** handles quicker local tasks, speech and image work, training the door-detection models, and assisting other tools.
- **Power and heat discipline:** capping peak clock speeds lowered average temperatures noticeably (61.8 → 57.0 °C) and cut GPU power use by roughly one sixth while keeping nearly identical speed.

## How reliability and safety are ensured

- **No open incoming ports:** outsiders cannot connect directly to the machines. Public apps travel through a secure tunnel, and management happens only over a private network.
- **Continuous monitoring and alerts:** machines track temperatures, memory, and response speed around the clock and send alerts to my phone if something slows down or stalls.
- **Tested backups:** a backup only counts once you prove it restores. Automated restore checks run every week.
- **Real speech tests before picking models:** comparing Finnish speech models on everyday spoken sentences showed a fast general model was over twice as accurate on natural speech and four times faster, while a dialect model produced cleaner written prose. Choices follow measured real use, not marketing claims.

## What I learned

Running private hardware is not about chasing the newest shiny benchmark. It is about boring, measured reliability: **always knowing what your machines are doing, who can reach them, and how to recover if something breaks.**
