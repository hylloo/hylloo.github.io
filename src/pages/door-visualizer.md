---
layout: ../layouts/Tapaus.astro
title: "Door Visualizer"
sivuOtsikko: "Door Visualizer: preview a new door on your own house"
lang: en
kuvaus: "A web and mobile app (v2.0 launched for resellers) that detects doors right on the customer's device with zero server cost per photo."
faktat:
  - otsikko: "Status"
    arvo: "v2.0 launched for resellers"
  - otsikko: "Server cost"
    arvo: "€0 / photo (runs on device)"
  - otsikko: "Privacy"
    arvo: "Photos stay on the phone"
  - otsikko: "Scale"
    arvo: "408 web + 38 mobile changes"
---

## What it is

It is hard to picture how a new front door will look on your own house. With Door Visualizer, a customer takes a photo, the app finds the four corners of the door, and they can try different models, colors, glass, handles, frames, and swing directions instantly.

## Why it works so well

- **Runs entirely on the customer's device:** door detection runs directly inside the phone or browser. There are no rising server bills during marketing campaigns and no waiting for large uploads on weak mobile networks.
- **Photos never leave the device:** customer house photos stay local unless a user chooses to report a bad detection.
- **From prototype to product:** started as a university project and is now launched as version 2.0 for resellers alongside a matching mobile app.

<div class="galleria">
<figure>
<a href="/kuvat/ovi-sijoitus.webp"><img src="/kuvat/ovi-sijoitus.webp" width="1600" height="1000" alt="Door corner detection step allowing manual fine-tuning." /></a>
<figcaption>The app finds the door corners automatically, and the customer can fine-tune them by touch.</figcaption>
</figure>
<figure>
<a href="/kuvat/ovi-suunnittelu.webp"><img src="/kuvat/ovi-suunnittelu.webp" width="1600" height="1000" loading="lazy" alt="Door visualizer v1 showing a selected door placed onto a house photo." /></a>
<figcaption>A new door fitted onto the customer's photo (version 1).</figcaption>
</figure>
<figure class="leve">
<a href="/kuvat/ovi-v2.webp"><img src="/kuvat/ovi-v2.webp" width="1600" height="707" loading="lazy" alt="Door visualizer v2 showing full customization controls beside the house photo." /></a>
<figcaption>Version 2.0: model, color, glass, handle, frames, indoor lighting, and swing direction in one view.</figcaption>
</figure>
</div>

## How detection works in plain language

Large ready-made models were either too heavy for older phones or too inaccurate on door proportions. I trained a small, focused chain using 250–300 real door photos plus synthetic examples:

1. **Finds the door in the whole photo**, just as a person glances at the house facade.
2. **Zooms in closely** to lock the four corners in place.
3. **Straightens the perspective** so the new door sits naturally in the frame.
4. **Checks its own work:** a separate safety gate rejects uncertain detections before the user sees them, catching 11 out of 12 severe errors in testing.
5. **Adapts to phone speed:** the mobile app automatically chooses a lighter model on older phones and a more detailed one on faster devices.

## How quality and repeatability are guaranteed

Once, a great benchmark result vanished the next day under the same command. The culprit was a mismatched saved model file. Now every model is locked with a digital fingerprint, and critical checks run three times in a row to confirm identical results.

**Practical v2.0 upgrades:** indoor lighting preview, clear badges marking estimated versus confirmed measurements, larger touch targets, automatic photo rotation fix, and clear save confirmation.

## Outcome and lessons

- Typical measurement error was around 5 cm on real phone photos.
- Several small, focused models paired with geometry outperform one giant model on mobile devices.
- When image generation starts distorting real product proportions, accurate catalog overlays beat creative editing every time.
