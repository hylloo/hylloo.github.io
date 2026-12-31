---
layout: ../layouts/Tapaus.astro
title: "Sudenkorento"
sivuOtsikko: "Sudenkorento: workplace wellbeing without giving up privacy"
lang: en
kuvaus: "A workload and recovery platform where smartwatch health data stays on private hardware and employers can never view individual numbers."
faktat:
  - otsikko: "Role"
    arvo: "Technical Lead (architecture & privacy)"
  - otsikko: "Scale"
    arvo: "367 reviewed changes, 308 test files"
  - otsikko: "Health data processing"
    arvo: "Private hardware only"
  - otsikko: "Status"
    arvo: "Preparing 10–15 person pilot (Jan 2027)"
---

## What it is

A wellbeing company wanted to help employees understand workload and recovery using Polar smartwatch data and an AI assistant. Health information is deeply sensitive, so raw daily readings cannot be sent to external cloud AI services or shown to managers.

## Privacy built directly into the service

<div class="nosto">
  <span class="nosto-otsikko">Privacy is not just a PDF policy</span>
  <p>Employer isolation, voluntary consent, and local processing are built into the system itself and checked automatically on every single change.</p>
</div>

- **Voluntary consent:** participation is optional, and consent is verified before pulling any data from a watch.
- **Employers cannot see individual readings:** the system technically blocks managers or admins from viewing an individual employee's health or load figures. Synthetic test accounts verify this on every update.
- **Raw health data stays home:** daily readings and analysis run on private machines. If a user picks an external assistant for chat, at most a general summary leaves the system, never raw health data.
- **Clear commercial licenses only:** only models and datasets clearly approved for commercial use are allowed.

## How analysis stays honest

AI is never asked to guess someone's wellbeing from raw number dumps. A separate analysis step computes each person's **own rolling baseline** over 28 and 60 days, comparing people only against their own normal.

- **Missing data stays missing:** if a watch was worn for less than 80% of the day, the day is never silently turned into a zero.
- **Noisy days are marked honestly:** unusual disruption days are excluded from the baseline while remaining clearly visible on the timeline.
- **No peeking at the future:** validation tests confirm every forecast uses only information available prior to that day.

## What I learned

In regulated areas, law and privacy are not a final checklist handed to lawyers. They belong inside the core design, ideally proven by automated checks every day.
