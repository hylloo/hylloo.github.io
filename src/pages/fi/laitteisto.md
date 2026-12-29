---
layout: ../../layouts/Tapaus.astro
title: "Oma LLM-klusteri"
lang: fi
kuvaus: "Neljän GB10-koneen kytkimetön rengas (512 Gt) ja RTX 5090: mallit, kvantisoinnit, inferenssimoottorit, elävä telemetria ja operointi."
---

# Oma LLM-klusteri tuotantokuormalle

Ajan kielimalleja, puheentunnistusta ja konenäköä omalla raudalla, jotta arkaluonteinen data pysyy omissa käsissä, vasteajat ovat ennustettavia ja kapasiteetti kiinteä. Sama klusteri palvelee tuotantosovelluksia (XRAISE, Sudenkorento), moniagentti-CI-putkea, paikallisia MCP-työkaluja ja benchmark-evaluointeja.

Oman raudan arvo ei synny keinotekoisesta pilvi-API-säästölaskelmasta välimuistitetulle agenttiliikenteelle, vaan **tietosuojasta ja regulaatiosopivuudesta**: nuorten valmennuskeskustelut (XRAISE) ja työelämän tietosuojalain (759/2004) alaiset terveystiedot (Sudenkorento) eivät koskaan poistu raakariveinä omalta raudalta.

## Rauta

| Rauta | Määrä | Muisti | Rooli |
|---|---:|---|---|
| NVIDIA GB10 -työasemat (2× ASUS Ascent GX10, 2× Lenovo ThinkStation PGX) | 4 | 4 × 128 Gt yhteismuistia, yht. 512 Gt | suurten mallien inferenssi, agentit, palvelut, CI-runnerit |
| RTX 5090 -työasema | 1 | 32 Gt VRAM, 64 Gt RAM | paikallinen MCP-worker, pienet mallit, kokeilut, vertailukohta |

Neljä GB10-konetta on kytketty suoraan 200 Gb/s -renkaaseen ilman kytkintä, jotta yksi suuri malli voidaan jakaa kaikille neljälle koneelle yhtenä palveluna.

<figure class="kaavio">
<svg viewBox="0 0 480 470" role="img" aria-labelledby="klusteri-otsikko">
<title id="klusteri-otsikko">Neljä GB10-konetta 200 Gb/s -renkaassa ilman kytkintä. Lisäksi RTX 5090 -työasema, valvontapino ja verkko ilman avoimia sisääntuloportteja.</title>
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
<text x="306" y="70">inferenssi ja valvonta</text>
<text x="306" y="220">renkaan pääsolmu</text>
<text x="36" y="220">inferenssi ja CI-runneri</text>
<text x="36" y="306">paikallinen MCP-worker, pienet mallit ja vertailukohta</text>
<text x="36" y="376">Prometheus, Grafana ja sparkDash, hälytykset puhelimeen</text>
<text x="36" y="446">0 avointa sisääntuloporttia, ulos vain sallitut kohteet</text>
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

## Elävä kuorma (Prometheus, 29.12.2026)

Luvut luetaan yhdestä auktoritatiivisesta pääsolmusta (`10.0.0.3:8888`), jotta välityspalvelinta ei lasketa kahteen kertaan.

| Ikkuna | Pyynnöt | Syötetokenit | Prefix-välimuisti | Tuotostokenit | Keskim. TTFT |
|---|---:|---:|---:|---:|---:|
| 7 vrk (22.–29.12.2026) | 68 156 | 6,25 mrd | 97,2 % (6,08 mrd) | 47,8 milj. | 0,61 s |
| 30 vrk (29.11.–29.12.2026) | 315 437 | 27,17 mrd | 95,6 % | 210,0 milj. | ei vertailukelpoinen (moottoripäivitys kesken jakson) |

Siirtymä marraskuun pinosta (`2,33 s` keskim. TTFT) `DeepSeek-V4.1-Flash-1214`-malliin ja natiiviin `dsgb10`-rengasmoottoriin (`~500k` / `499 712` konteksti, 16 rinnakkaista paikkaa) laski 7 vrk:n keskimääräisen ensimmäisen tokenin viiveen **0,61 sekuntiin** (~3,8× nopeampi).

## Mallit, kvantisoinnit ja inferenssimoottorit

Tuotannossa ja arvioinneissa ajetut mallipinot neljällä GB10-solmulla, RTX 5090:llä ja asiakaslaitteilla:

| Malliperhe | Kvantisointi / muoto | Inferenssimoottori | Topologia / konteksti | Rooli |
|---|---|---|---|---|
| `DeepSeek-V4.1-Flash` (1214 & 1017) | Natiivi `.dsw` (1214), `EXL3` 2,9 bpw | `dsgb10` (rengas, tuotanto), `TensorFold`, `SGLang` | 4× GB10 TP=4 rengas (~500k ctx, 16 slottia) | Pääagentti- ja sovellusinferenssi |
| `GLM-5.3` (täysi) | `EXLR8` (`bit340`), `FP8` KV, `DFlash2`-drafteri | `gr8` | 4× GB10 TP=4 rengas (393k ctx) | Raskas koodaus ja evaluoinnit |
| `GLM-5.3-Flash` | `EXL3` | `TensorFold` | 4× tai 2× GB10 (TP=4 / 2+2-jako) | Moniagenttikoodaus ja jaettu ajo |
| `NemoChonk-Flash-422B-A24B` | `FITQ2` (3,5 bpw) | Paikallinen klusteriarviointi | 4× GB10 | Suuren harvan MoE-mallin kokeilu |
| `Muse-Glimmer-1.5-30B` | `NVFP4` / `INT4` | `TensorFold` | RTX 5090 (262k ctx, päättelytaso) | Paikallinen MCP-worker (`glimmer-mcp`) |
| `Qwen4-35B-A3B` | `UD-Q4_K_XL` + `Q8_0` engram (CPU) + `BF16` mmproj, `Q8_0` KV | `llama.cpp` (CUDA, FlashAttn) | RTX 5090 + isännän RAM (131k ctx) | Multimodaali- ja agenttitestaus |
| `Qwen3.8-27B` | `NVFP4`, `MTP-3`-spekulatiivinen dekoodaus | `ninfer` | RTX 5090 | Rinnakkaiskaista ja vertailukohta |
| `Inkling-2-Mini` | `NVFP4` / `MXFP8`, `FP8` KV, `DFlash2`-drafteri | `TensorFold` | RTX 5090 (256k ctx, thinking + vision) | Nopean päättelyn ja kuvan kokeilut |
| Puhe (STT / TTS) | `INT8`, `CTranslate2`, `ONNX` | `sherpa-onnx`, `CTranslate2` | GX10 / RTX 5090 | `Nemotron-3.5-Transcribe`, `Parakeet-TDT-0.6b-v3-int8`, `Whisper Turbo`, `GAIK fi-dialects`, `Drama 3`, `Chatterbox-Finnish`, `Piper` |
| Konenäkö ja kuva | `FP16` ONNX, diffuusio | `ONNX Runtime` (WASM & React Native), `ComfyUI` | Selain / mobiili / GX10 | Oma `YOLO11s-pose` (<20 Mt), `Qwen Image` |

### Paikallinen stdlib MCP-worker (`glimmer-mcp`)

Jotta isommat koodausagentit voivat delegoida tiivistyksiä, alustavia diff-katselmuksia ja testiluonnoksia turvallisesti RTX 5090:lle (`Muse-Glimmer-1.5-30B`), rakensin nollariippuvuuksisen Python stdlib STDIO-MCP-palvelimen (`glimmer-mcp`). Se ei avaa verkkoportteja eikä käynnistä aliprosesseja, pakottaa kapean juurirajauksen (estää `..`, symlinkit, Windows-junctionit, ADS/laitepolut ja salaisuustiedostot), kieltää HTTP-uudelleenohjaukset ja käärii syötteet satunnaistettuihin erottimiin prompt-injektiota vastaan.

## Suomenkielinen puheentunnistusvertailu

Mitattu kymmenellä puhekielisellä suomen lauseella neljällä CPU-säikeellä (`ops/stt/mittaukset/gaik-vertailu-2026-12-05.json`), jotta malli valitaan käyttötarkoituksen mukaan eikä koon perusteella:

| Malli | Moottori | Puhekielen WER | Kirjakielen WER | RTF (pienempi on nopeampi) |
|---|---|---:|---:|---:|
| `sherpa-onnx-whisper-turbo` | `sherpa-onnx` | **23,1 %** | 48,7 % | **1,61** |
| `gaik-whisper-large-v3-fi-dialects` | `CTranslate2` | 49,1 % | **18,6 %** | 6,53 |

`Whisper Turbo` oli ~2,1× tarkempi puhekielisellä suomella ja 4× nopeampi, kun taas `GAIK fi-dialects` tuotti ~2,6× siistimpää kirjakieltä. Oikea malli riippuu siitä, halutaanko sanatarkkaa puhekieltä vai normalisoitua tekstiä.

## Raudan viritys

- **Teho vs. suorituskyky (Ansible, Prometheus viikko ennen vs. viikko jälkeen):** rajasin GPU-kellot 2 000 MHz:iin ja CPU:n 2 808 MHz:iin kaikissa solmuissa (yksi solmu ensin, palautus yhdellä muuttujalla). Tokenien generointi on muistikaistan rajoittamaa, joten huippukellot lisäävät lähinnä lämpöä ja kulutusta. Kuormassa: GPU-kello `2 184 → 1 989 MHz` (-9 %), lämpö `61,8 → 57,0 °C`, GPU-teho `25,6 → 21,6 W` (-16 %), huippulämmöt `66–73 → 58–63 °C`. Nopeus laski vain muutaman prosentin.
- **Yhteismuistin hygienia:** poistin työpöytäympäristöt käytöstä, jotta näyttöpuskurit eivät kilpaile mallien painojen ja KV-välimuistin kanssa.
- **Eristys ja skriptattu tilanvaihto:** mallit ajetaan omissa konteissaan (tai `dsgb10`:n hallittuna palveluna), ja tilanvaihtoskripti tauottaa jonon, odottaa ajot loppuun, vaihtaa painot, päivittää slottirajat ja palauttaa jonon.

## Operointi ja tietoturva (29.12.2026)

- **27 käynnissä olevaa Docker-konttia** neljällä GB10-solmulla (15 ohjauskoneella), **22 aktiivista user systemd -palvelua** ja **58 cron-työtä**
- Omat GitHub Actions -runnerit klusterisolmuilla (0 Actions-minuuttia)
- Valvonta: Prometheus, Grafana ja sparkDash hälytyksillä puhelimeen
- **0 avointa sisääntuloporttia:** julkinen liikenne kulkee Cloudflare Tunnelin kautta ja ylläpito Tailscalen kautta
- Sallitun ulosmenon proxy konteille, keskitetty tietoturvaloki kaikista solmuista (90 vrk säilytys), Trivy-konttiskannaus, `--privileged`-oikeudet karsittu ja sisäverkon NFS-jaot
- Automaattiset varmuuskopiot ja viikoittainen automaattinen palautustesti (`palautustesti.sh`)

## Mitä opin

Suurten kvantisoitujen mallien ajaminen yhteismuistiraudalla ratkeaa muistikaistaan, KV-välimuistipolitiikkaan, prefix-välimuistiin ja toistettavaan operointiin. Moottori- ja kvantisointivaihtoehdot kannattavat vain, kun valinta pohjautuu Prometheus-telemetriaan, slottimitoitukseen ja turvalliseen palautusskriptiin.
