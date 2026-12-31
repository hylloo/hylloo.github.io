---
layout: ../layouts/Tapaus.astro
title: "XRAISE"
sivuOtsikko: "XRAISE: AI career coach for young adults"
lang: en
kuvaus: "A live career coaching service for young adults: how it is used, how safety rules run before any AI, and how it is tested with real people."
faktat:
  - otsikko: "Role"
    arvo: "Technical Lead, LUT University"
  - otsikko: "Scale"
    arvo: "1,079 reviewed changes, 934 test files"
  - otsikko: "Where AI runs"
    arvo: "Own hardware first, cloud backup"
  - otsikko: "Live service"
    arvo: "tyopaja.xraise.fi"
    href: "https://tyopaja.xraise.fi"
---

## What it is

XRAISE is an EU-funded project (2026–2028) helping young adults aged 18–29 move toward work or study. Each participant has a guided Finnish-language chat with an AI coach about their strengths, and a human counselor receives a clear summary to support their next conversation. **AI prepares the conversation; it never replaces the human coach.**

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISE coaching path showing five steps from mapping strengths to planning next actions." /></a>
<figcaption>The five-step coaching path from exploring strengths to choosing next steps. Users can reach a human coach at any point.</figcaption>
</figure>

## How people use it

- **Five-step coaching path:** guides young adults from reflection to a concrete plan and generates a full summary report.
- **Practical tools grounded in user answers:** CV draft, cover letter, interview practice, business-idea feedback, entrance exam prep, and career exploration.
- **Counselor dashboard:** shows progress, outputs, and open job listings to prepare for coaching sessions.
- **Group workshops:** counselors open a session and participants join easily from their phones using a QR code.
- **Private dictation:** users can speak their answers instead of typing, with speech recognition running on private hardware.

<div class="galleria">
<figure>
<a href="/kuvat/xraise-sparraus.webp"><img src="/kuvat/xraise-sparraus.webp" width="1600" height="900" alt="Business idea sparring refusing to invent legal figures and pointing to official Finnish authorities." /></a>
<figcaption>Business-idea sparring. When asked for exact numbers or laws, it refuses to invent answers and points to official sources.</figcaption>
</figure>
<figure>
<a href="/kuvat/xraise-cv.webp"><img src="/kuvat/xraise-cv.webp" width="1600" height="842" alt="CV builder showing guided questions on the left and a live preview on the right." /></a>
<figcaption>CV builder. Names and addresses are stripped before processing.</figcaption>
</figure>
</div>

## How safety and reliability are guaranteed

<div class="nosto">
  <span class="nosto-otsikko">Instructions to an AI are never a guarantee</span>
  <p>Every safety-critical rule is built into predictable program logic and tested automatically. The AI only suggests wording inside strict boundaries.</p>
</div>

- **Safety check before any AI runs:** every message passes through an offline rule check first. If a user expresses a crisis, they always receive the same trusted help message, even if the AI server is completely down.
- **Fact-checking against user input:** the service verifies that CVs and reports do not invent employers or degrees. It separates real **experience**, **goals**, and **job requirements**.
- **Honest source labels:** phrases like *"you mentioned"* are only allowed for things the user actually said in the current session.
- **Structured flow:** fixed logic controls progression so chats do not drift or loop endlessly.
- **Real-world testing:** piloted in Parikkala (4 × 2 h), tested with 36 employment professionals, checked in a noisy 10-person room with Finnish dialects, and verified on real phones.

## What I learned

When users may be vulnerable, treat AI as an unreliable helper. Design first for **what happens when the AI is wrong or offline**, and polish the conversation tone only afterward.
