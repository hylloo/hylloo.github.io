---
layout: ../layouts/Tapaus.astro
title: "Oma LLM-klusteri"
kuvaus: "Neljän GB10-työaseman klusteri: rauta, viritys, käyttö ja operointi."
---

# Laitteisto: oma LLM-klusteri kotona

Ajan kielimalleja omalla raudalla, jotta data pysyy omissa käsissä ja tiedän tarkalleen, mitä mallille
tapahtuu. Sama klusteri palvelee agenttejani, tuotantosovellusta ja evaluointeja.

## Rauta

| | Määrä | Muisti | Rooli |
|---|---|---|---|
| NVIDIA GB10 -työasemat (2× ASUS Ascent GX10, 2× Lenovo ThinkStation PGX) | 4 | 4 × 128 Gt yhteistä muistia, yht. 512 Gt | suurten mallien inferenssi, agentit, palvelut |
| Työasema, RTX 5090 | 1 | 32 Gt VRAM, 64 Gt RAM | pienet mallit, kokeilut, vertailukohta |

Neljä GB10-konetta on kytketty renkaaseen suorilla 200 Gb/s -yhteyksillä ilman kytkintä. Rengas
antaa jokaiselle koneelle suoran yhteyden naapureihinsa, joten yksi suuri malli voidaan jakaa kaikille
neljälle koneelle.

<figure class="kaavio">
<svg viewBox="0 0 480 470" role="img" aria-labelledby="klusteri-otsikko">
<title id="klusteri-otsikko">Neljä GB10-konetta renkaassa 200 Gb/s -yhteyksillä ilman kytkintä. Lisäksi RTX 5090 -työasema, valvonta ja verkko, jossa ei ole avoimia sisääntuloportteja.</title>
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
<text x="240" y="124" text-anchor="middle">rengas ilman kytkintä,</text>
<text x="240" y="142" text-anchor="middle">yksi malli neljälle</text>
<text x="36" y="70">ohjaus ja inferenssi</text>
<text x="306" y="70">inferenssi</text>
<text x="306" y="220">inferenssi</text>
<text x="36" y="220">inferenssi</text>
<text x="36" y="306">pienet mallit, kokeilut ja vertailukohta</text>
<text x="36" y="376">Prometheus, Grafana ja sparkDash, hälytykset puhelimeen</text>
<text x="36" y="446">ei avoimia sisääntuloportteja, ulos vain sallitut kohteet</text>
</g>
<g class="otsake">
<text x="36" y="48">GB10 · 128 Gt</text>
<text x="306" y="48">GB10 · 128 Gt</text>
<text x="306" y="198">GB10 · 128 Gt</text>
<text x="36" y="198">GB10 · 128 Gt</text>
<text x="36" y="286">RTX 5090 -työasema · 32 Gt</text>
<text x="36" y="356">Valvonta</text>
<text x="36" y="426">Verkko</text>
</g>
</svg>
</figure>

## Mitä tein raudalle

- **Teho vs. suorituskyky:** rajasin GPU-kellot 2 000 MHz:iin ja CPU:n 2 808 MHz:iin kaikissa solmuissa
  (Ansible, yksi solmu ensin, palautus yhdellä muuttujalla). Tokenien generointi on muistikaistan
  rajoittamaa, joten huippukellot lisäävät lähinnä lämpöä ja kulutusta. Prometheus-datasta, kuormassa,
  viikko ennen vs. viikko jälkeen: GPU-kello 2 184 → 1 989 MHz (−9 %), lämpö 61,8 → 57,0 °C,
  GPU-teho 25,6 → 21,6 W (−16 %), huippulämmöt 66–73 → 58–63 °C. Nopeuden pudotus jäi muutamaan
  prosenttiin (oma havainto, tukena [MIA AI Labin](https://mia-ai.net/) mittaukset).
- **Muisti malleille:** poistin työpöytäympäristön käytöstä, jotta yhteisestä muistista ei mene osaa näytölle.
- **Eristys:** jokainen malli ajetaan omassa Docker-kontissaan.
- **Mallitilat:** vaihdan klusterin mallikokoonpanon yhdellä skriptillä. Nykyinen päämalli on
  DeepSeek-V4.1-Flash, jota ajan TensorFoldilla.

## Käyttö viikossa (22.–28.11.2026)

- 67 117 mallipyyntöä
- 5,35 mrd syötetokenia, josta 95,7 % prefix-välimuistista
- Ensimmäinen token keskimäärin 2,33 s:ssa, 86 % pyynnöistä alle 2,5 s

## Operointi

- 17 konttia, 22 palvelua ja 56 ajastettua työtä yhdellä ohjauskoneella
- Valvonta solmuille ja GPU:ille (Prometheus, Grafana ja sparkDash), ulosmenevä liikenne vain sallittuihin
  kohteisiin
- Kotiverkkoon ei ole avattu sisääntuloportteja: julkinen palvelu kulkee Cloudflare Tunnelin kautta ja
  ylläpito Tailscalen kautta
- Tietoturvaloki kaikista solmuista yhteen paikkaan, säilytys 90 vrk ja hälytykset puhelimeen
- Konttikuvat skannataan haavoittuvuuksien varalta (Trivy), `--privileged`-oikeudet on karsittu ja
  jaetut levyt näkyvät vain klusterin sisäverkkoon
- Varmuuskopiot ja automaattinen palautustesti: varmistan, että palautus oikeasti toimii
- Mallivalinta perustuu evaluointeihin, ei tuntumaan ([agenttiputki](/gx10-jarjestelma))

## Mitä opin

- **Klusterin rakentaminen:** kytkin neljä konetta renkaaseen ja opin jakamaan yhden mallin kaikille
  neljälle niin, että se toimii yhtenä palveluna.
- **Mallien hallinta:** lataan malleja, valitsen niistä raudalle sopivan kvantisoidun version, jaan ne koneille ja vaihdan kokoonpanoa yhdellä
  skriptillä. Jokainen malli ajetaan omassa kontissaan.
- **Mallien roolit:** iso malli tekee agenttien päätyön, pienemmät hoitavat kokeilut, puheen, kuvat ja
  vertailut. Oikea malli oikeaan tehtävään säästää muistia ja aikaa.
- **Tehtävien automatisointi:** agentit ottavat tehtävän jonosta, tekevät sen omassa haarassaan ja avaavat
  PR:n, jonka testit ja katselmoija-agentti tarkistavat.
- **Tietoturva:** agenteilla ei ole avaimia, GitHubiin ne pääsevät vain portin kautta, joka sallii
  pelkästään niiden omat haarat ja PR:t. Agentit eivät voi yhdistää PR:ää: kun testit ja katselmointi
  menevät läpi, PR jää odottamaan minua, ja minä päätän mergestä. Ulosmenevä liikenne kulkee vain
  sallittuihin kohteisiin ja data pysyy omalla raudalla.
- **Mittaa ennen kuin päätät:** kellorajat, mallivalinnat ja välimuistin hyöty ratkaistiin datalla.
  Muutos tehdään ensin yhdelle koneelle, ja sen voi perua yhdellä muuttujalla.
