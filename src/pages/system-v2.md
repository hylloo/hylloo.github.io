---
layout: ../layouts/Tapaus.astro
title: "System v2"
sivuOtsikko: "My system is upgrading to version 2"
lang: en
kuvaus: "Status Dec 31, 2026: one shared decision list across desktop and phone with honest progress tracking."
faktat:
  - otsikko: "Updated"
    arvo: "Dec 31, 2026"
  - otsikko: "Task cards"
    arvo: "1,455 done, 4,712 archived"
  - otsikko: "Automated tests"
    arvo: "878 test files"
  - otsikko: "Next"
    arvo: "Wave 3 & S25 phone test"
---

<figure class="kuva">
<img src="/kuvat/card-v2.jpg" width="1280" height="720" alt="Illustration of desktop and phone linked by a shared checklist ribbon." />
</figure>

The goal is simple: **one shared decision list across desktop and Samsung Galaxy S25**, and never calling anything done until it is truly tested.

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Version 2 status">
  <table>
    <thead>
      <tr>
        <th scope="col">Stage</th>
        <th scope="col">What it improves</th>
        <th scope="col">Status Dec 31, 2026</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Wave 1: Safety</th>
        <td>Verifies approvers and prevents duplicate decisions.</td>
        <td><span class="tila-pill tila-ok">Merged to main</span></td>
      </tr>
      <tr>
        <th scope="row">Wave 2: Shared view</th>
        <td>Consistent "Waiting for you" list and clear conflict handling.</td>
        <td><span class="tila-pill tila-ok">Merged to main</span></td>
      </tr>
      <tr>
        <th scope="row">Wave 3: Reliability</th>
        <td>Separates stale data from empty lists and locks tests to one version.</td>
        <td><span class="tila-pill">Awaiting review</span></td>
      </tr>
      <tr>
        <th scope="row">Live rollout</th>
        <td>Deploying updates with backups and rollback safety.</td>
        <td><span class="tila-pill tila-vanha">Awaiting my approval</span></td>
      </tr>
      <tr>
        <th scope="row">Phone test (S25)</th>
        <td>Real-world testing on a physical phone.</td>
        <td><span class="tila-pill tila-vanha">Not done yet</span></td>
      </tr>
    </tbody>
  </table>
</div>

Four stages stay strictly separate: **written**, **merged**, **installed**, and **tested on real hardware**.
