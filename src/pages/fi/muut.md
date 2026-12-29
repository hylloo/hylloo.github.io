---
layout: ../../layouts/Tapaus.astro
title: "Muut työt"
lang: fi
kuvaus: "Liikuntapelit älyseinälle, paikallisen tekoälyn PC-pelikoe ja CS2 map veto analyzer."
---

# Muut työt

*Sudenkorento on nostettu tältä sivulta omaksi [tapaussivukseen](/fi/sudenkorento).*

## Liikuntapelit älyseinälle (Smoothie Simulator / WallArcade)

**Rooli:** tutkimusapulainen LUT-yliopiston hyvinvointialan metaversumihankkeessa. **Mittakaava:** 198 PR:ää (178 yhdistetty), 88 testitiedostoa (917 Unity EditMode -testiä).

Koulun 5-metriselle älyseinälle tarvittiin liikuntapelejä, mutta valmiit pelit olivat koululle liian kalliita. Rakensin pelisarjan: hedelmäpeli (Smoothie Simulator), linnapuolustus, maalauspeli ja pallopeli macOS-seinäbuildilla.

**Viiveen ratkaisu.** Toimittajan ohjelmisto lisäsi kosketukseen liikaa viivettä. Selvitin syötepolun, rakensin oman syötekäsittelyn (arm64:llä hallittu OSC-vastaanotto) ja testasin noin 50 algoritmia viiveen pienentämiseksi: liikkeestä ennustava kosketus ja sormenpään tunnistus seinällä, joka tunnistaa vain kämmenen.

**Kenttätyö ja opetus.** Ratkoin sensorin päivityksiä, HDMI-kaistan loppumista ja dokumentoimattomia vikoja rajallisella testiajalla opetuskäytössä olevassa huoneessa. Organisoin ja opetin pelien käytön 13 nuorelle ja koulun digitukihenkilölle.

## PC-peli: tekeekö paikallinen tekoäly pelin alusta loppuun? (`Bonkkailua`)

**Rooli:** idea, linjaukset, harness ja työkalut. **Mittakaava:** 116 PR:ää (97 yhdistetty), 172 testitiedostoa.

Koe siitä, pystyykö omalla raudalla ajettava tekoäly tekemään pelattavan Unity PC-pelin alusta loppuun, kun annan vain idean, tärkeimmät linjaukset ja MCP-yhteydet (Unity, Blender). Samalla testasin, toimiiko Kanban-tehtäväputkeni myös web-kehityksen ulkopuolella.

**Tulos:** aluksi karkea, nyt toimii. Unityn ja Blenderin testaus vaati omat työkalunsa ja ohjeensa, jotka siirtyivät muihinkin repoihin. Projekti on tauolla XRAISEn, Sudenkorennon ja klusterityön viedessä ajan.

## CS2 map veto analyzer

Kilpailullisessa Counter-Strike 2:ssa joukkueet poistavat vuorotellen karttoja ennen ottelua. Tein työkalun, joka analysoi vastustajan vahvat ja heikot kartat suhteessa omaan joukkueeseen ja ehdottaa poistojärjestyksen, päivittyen livenä kesken valinnan ESEA-liigaan ja muihin turnauksiin.

Sama periaate kuin muissa töissä: päätös datasta, ei tuntumasta.
