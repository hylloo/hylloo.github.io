---
layout: ../layouts/Tapaus.astro
title: "Door Visualizer"
sivuOtsikko: "Door Visualizer: preview a new door on your own house"
lang: en
kuvaus: "A web and mobile app (v2.0) running door detection fully on-device with zero server cost per photo."
faktat:
  - otsikko: "Status"
    arvo: "v2.0 launched"
  - otsikko: "Server cost"
    arvo: "€0 / photo"
  - otsikko: "Privacy"
    arvo: "Photos stay on device"
  - otsikko: "Scale"
    arvo: "408 web + 38 mobile changes"
---

Take a photo of your front door and preview new models, colors, glass, and handles instantly. Detection runs fully on the device: **photos never leave the phone, and server cost stays at €0.**

<div class="galleria">
<figure>
<a href="/kuvat/ovi-sijoitus.webp"><img src="/kuvat/ovi-sijoitus.webp" width="1600" height="1000" alt="Door corner detection step." /></a>
<figcaption>Corners are found automatically and can be adjusted by touch.</figcaption>
</figure>
<figure>
<a href="/kuvat/ovi-suunnittelu.webp"><img src="/kuvat/ovi-suunnittelu.webp" width="1600" height="1000" loading="lazy" alt="Door visualizer preview." /></a>
<figcaption>A new door fitted onto the customer's own photo.</figcaption>
</figure>
<figure class="leve">
<a href="/kuvat/ovi-v2.webp"><img src="/kuvat/ovi-v2.webp" width="1600" height="707" loading="lazy" alt="Door visualizer v2." /></a>
<figcaption>v2.0: model, color, glass, handle, frames, indoor lighting, and swing direction in one view.</figcaption>
</figure>
</div>

## How it works

1. **Finds the door** and zooms in on the corners.
2. **Straightens perspective** and rejects uncertain detections before showing them.
3. **Adapts to phone speed:** lighter model on older phones, sharper model on newer ones.

## Quality

- Every model is locked with a checksum and key benchmarks run three times for identical output.
- Typical measurement error is around 5 cm on real phone photos.
