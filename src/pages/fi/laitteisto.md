---
layout: ../../layouts/Tapaus.astro
title: "Oma LLM-klusteri"
sivuOtsikko: "Oma LLM-klusteri, mallivalikoima ja omat koulutukset"
lang: fi
kuvaus: "Neljän GB10-koneen kytkimetön rengas (512 Gt) ja RTX 5090: aktiiviset 12/2026 mallit, itse koulutetut LoRA- ja ONNX-mallit, kvantisointiosaaminen ja elävä telemetria."
faktat:
  - otsikko: "Laitteisto"
    arvo: "4 × GB10 (512 Gt) + RTX 5090"
  - otsikko: "7 vrk kuorma"
    arvo: "68 156 pyyntöä, 0,61 s TTFT"
  - otsikko: "Välimuistiosuma"
    arvo: "97,2 % (6,08 mrd tokenia)"
  - otsikko: "Verkkoportit"
    arvo: "0 avointa sisääntuloporttia"
---

Ajan kieli-, päätös-, puhe-, konenäkö- ja mediamalleja omalla raudalla, jotta arkaluonteinen data pysyy omissa käsissä, vasteajat ovat ennustettavia ja evaluoinnit sekä hienosäädöt täysin toistettavia. Sama rauta palvelee tuotantosovelluksia (XRAISE, Sudenkorento), moniagentti-CI-putkea, paikallista MCP-delegointia ja omia mallikoulutuksia.

Oman raudan arvo ei perustu keinotekoiseen pilvi-API-säästölaskelmaan välimuistitetulle agenttiliikenteelle, vaan **tietosuojaan ja regulaatiosopivuuteen**: nuorten valmennuskeskustelut (XRAISE) ja työelämän tietosuojalain alaiset terveystiedot (Sudenkorento) eivät poistu raakariveinä omalta raudalta.

## Laitteistotopologia

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Klusterin laitteisto">
  <table>
    <thead>
      <tr>
        <th scope="col">Järjestelmä</th>
        <th scope="col" class="num">Määrä</th>
        <th scope="col">Muisti</th>
        <th scope="col">Päärooli</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">NVIDIA GB10 -työasemat (2× ASUS Ascent GX10, 2× Lenovo ThinkStation PGX)</th>
        <td class="num">4</td>
        <td>512 Gt yhteismuistia (4 × 128 Gt)</td>
        <td>Suurten mallien tensor-parallel-ajo, agenttipalvelut, CI-runnerit</td>
      </tr>
      <tr>
        <th scope="row">RTX 5090 -työasema</th>
        <td class="num">1</td>
        <td>32 Gt VRAM, 64 Gt RAM</td>
        <td>Paikallinen MCP-worker, LoRA- ja YOLO-koulutukset, nopea päätösseulonta, multimodaali</td>
      </tr>
    </tbody>
  </table>
</div>

Neljä GB10-konetta on kytketty suoraan 200 Gb/s -renkaaseen ilman kytkintä, jotta yksi suuri malli jakautuu saumattomasti kaikille neljälle solmulle yhtenä palveluna.

<figure class="kaavio">
<svg viewBox="0 0 480 470" role="img" aria-labelledby="klusteri-otsikko">
<title id="klusteri-otsikko">Neljä GB10-konetta 200 Gb/s kytkimettömässä renkaassa, RTX 5090 -työasema, valvontapino ja verkko ilman avoimia sisääntuloportteja.</title>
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
<text x="36" y="306">paikallinen MCP-worker, LoRA-koulutus, päätösseulonta</text>
<text x="36" y="376">Prometheus, Grafana, sparkDash, hälytykset puhelimeen</text>
<text x="36" y="446">0 avointa sisääntuloporttia, ulos vain sallitut kohteet</text>
</g>
<g class="otsake">
<text x="36" y="48">GB10, 128 Gt</text>
<text x="306" y="48">GB10, 128 Gt</text>
<text x="306" y="198">GB10, 128 Gt</text>
<text x="36" y="198">GB10, 128 Gt</text>
<text x="36" y="286">RTX 5090 -työasema, 32 Gt VRAM</text>
<text x="36" y="356">Valvonta</text>
<text x="36" y="426">Verkko</text>
</g>
</svg>
</figure>

## Elävä kuorma (Prometheus, 29.12.2026)

Luvut luetaan yhdestä auktoritatiivisesta pääsolmusta, jotta välityspalvelinta ei lasketa kahteen kertaan.

<div class="mittari-sarja" role="region" aria-label="Ensimmäisen tokenin viiveen kehitys">
  <div class="mittari-otsikko">
    <strong>Keskimääräinen ensimmäisen tokenin viive (TTFT, pienempi on nopeampi)</strong>
  </div>
  <div class="mittari-ryhma">
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Marraskuun pino</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">2,33 s</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">12/2026 (dsgb10)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 26.2%"></div></div>
      <span class="palkki-arvo">0,61 s</span>
    </div>
    <span class="mittari-alateksti">~3,8× nopeampi ensimmäinen token siirryttyäni DeepSeek-V4.1-Flash-1214-malliin natiivissa rengasmoottorissa (~500k konteksti, 16 paikkaa).</span>
  </div>
</div>

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Prometheus-kuormaikkunat">
  <table>
    <thead>
      <tr>
        <th scope="col">Aikaikkuna</th>
        <th scope="col" class="num">Pyynnöt</th>
        <th scope="col" class="num">Syötetokenit</th>
        <th scope="col" class="num">Välimuistiosuma</th>
        <th scope="col" class="num">Tuotostokenit</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">7 vrk (22.–29.12.2026)</th>
        <td class="num">68 156</td>
        <td class="num">6,25 mrd</td>
        <td class="num">97,2 % (6,08 mrd)</td>
        <td class="num">47,8 milj.</td>
      </tr>
      <tr>
        <th scope="row">30 vrk (29.11.–29.12.2026)</th>
        <td class="num">315 437</td>
        <td class="num">27,17 mrd</td>
        <td class="num">95,6 %</td>
        <td class="num">210,0 milj.</td>
      </tr>
    </tbody>
  </table>
</div>

## Aktiiviset tuotanto- ja työasemamallit (12/2026)

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Aktiiviset mallit ja inferenssimoottorit">
  <table>
    <thead>
      <tr>
        <th scope="col">Malli</th>
        <th scope="col">Muoto / kvantisointi</th>
        <th scope="col">Moottori</th>
        <th scope="col">Topologia / konteksti</th>
        <th scope="col">Tila</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">DeepSeek-V4.1-Flash (1214)</th>
        <td>Natiivit tensorijaetut painot</td>
        <td>dsgb10-rengasmoottori</td>
        <td>4× GB10 TP=4, ~500k ctx, 16 paikkaa</td>
        <td><span class="tila-pill tila-ok">Tuotannossa</span></td>
      </tr>
      <tr>
        <th scope="row">Muse-Glimmer-1.5-30B</th>
        <td>NVFP4 / INT4</td>
        <td>TensorFold</td>
        <td>RTX 5090, 262k ctx, säädettävä päättelytaso</td>
        <td><span class="tila-pill tila-ok">Aktiivinen worker</span></td>
      </tr>
      <tr>
        <th scope="row">Qwen4-35B-A3B</th>
        <td>UD-Q4_K_XL + Q8_0 CPU-engram + BF16 vision (myös EXL3, TFQ-Ultra 4,5 bpw, NVFP4)</td>
        <td>llama.cpp (CUDA, FlashAttn, Q8_0 KV)</td>
        <td>RTX 5090 + isännän RAM, 131k ctx</td>
        <td><span class="tila-pill">Työasema</span></td>
      </tr>
      <tr>
        <th scope="row">NVIDIA Nemotron-3.5-Decision-8B</th>
        <td>NVFP4 (vLLM) ja BF16 + LoRA (SGLang)</td>
        <td>vLLM, SGLang</td>
        <td>RTX 5090, 32k ctx, ~18 ms seulonta</td>
        <td><span class="tila-pill">Eval ja portti</span></td>
      </tr>
      <tr>
        <th scope="row">NemoChonk-Flash-422B-A24B</th>
        <td>FITQ2 (3,5 bpw)</td>
        <td>NemoChonk-Engine</td>
        <td>4× GB10 TP=4 harva MoE</td>
        <td><span class="tila-pill">Arvioitu</span></td>
      </tr>
      <tr>
        <th scope="row">Puhe-, ääni- ja mediakirjasto</th>
        <td>FP8, NVFP4, INT8, CTranslate2, GGUF</td>
        <td>sherpa-onnx, CTranslate2, ComfyUI</td>
        <td>GB10 / RTX 5090</td>
        <td><span class="tila-pill">Paikallinen</span></td>
      </tr>
    </tbody>
  </table>
</div>

Paikallinen puhe- ja mediakirjasto kattaa muun muassa mallit Nemotron-3.5-Transcribe-30B-A4B (FP8 ja NVFP4, DFlash2), Parakeet-TDT-0.6B (INT8), Whisper Turbo, GAIK suomen murteet, Sortformer 4-puhujan diarisointi, Drama 3 TTS (NVFP4), Chatterbox-Finnish, Fibo 2.0 ja Qwen-Image 2.1 (NVFP4), LTX-2.5 (NVFP4 ja GGUF) sekä MiniMax-H3 (INT8).

## Itse koulutetut ja hienosäädetyt mallit

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Itse koulutetut ja hienosäädetyt mallit">
  <table>
    <thead>
      <tr>
        <th scope="col">Malliperhe</th>
        <th scope="col">Koulutusasetelma</th>
        <th scope="col">Ajoympäristö</th>
        <th scope="col">Keskeinen tulos</th>
        <th scope="col">Tyyppi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Nemotron-3.5-Decision-8B LoRA v1–v3</th>
        <td>BF16 PEFT LoRA -ajoja RTX 5090:llä, kronologinen 767 PR:n aineisto (2 301 etikettiä), useita siemenlukuja, model soup, kynnyskalibrointi</td>
        <td>SGLang rinnakkain perusmalli + LoRA</td>
        <td>PR-katselmointi F1 0,22 → 0,55, tunnistevuoto F1 0,22 → 0,67 (100 % P), politiikkariski F1 0,82 → 1,00</td>
        <td><span class="tila-pill tila-oma">Hienosäädetty</span></td>
      </tr>
      <tr>
        <th scope="row">Pihlan kaksivaiheinen web-näköputki</th>
        <td>Oma YOLO11s-pose (640×640) + toisen vaiheen YOLO11s-tarkennin (768×768) oikeilla ovikuvilla</td>
        <td>ONNX Runtime WASM (selain)</td>
        <td>~19,7 Mt FP16 kpl, 0 €/pyyntö, ~5 cm mediaanivirhe mitoissa</td>
        <td><span class="tila-pill tila-oma">Koulutettu</span></td>
      </tr>
      <tr>
        <th scope="row">Pihla Mobin kolmitasoinen mallisarja</th>
        <td>Nano (FP32 ja INT8), Small (FP16 oletus), Medium (FP16 OTA) puhelimen nopeuden mukaan</td>
        <td>ONNX Runtime Mobile (React Native)</td>
        <td>~3,2 Mt INT8 varamalli, alle 2 px pariteetti webiin, mitattu OTA-päivitys</td>
        <td><span class="tila-pill tila-oma">Koulutettu</span></td>
      </tr>
      <tr>
        <th scope="row">Seuraavan sukupolven pose ja seg</th>
        <td>HyperSim-koulutetut YOLO26s-pose ja YOLO26s-seg</td>
        <td>ONNX Runtime (valinnainen)</td>
        <td>12,98 px kulmavirhe (pose), ~20,9 Mt FP16 segmentointimalli</td>
        <td><span class="tila-pill tila-oma">Koulutettu</span></td>
      </tr>
      <tr>
        <th scope="row">4-luokan oviluokittelija</th>
        <td>YOLO11s-cls (224×224) RTX 5090:llä levikkeelle, pariovelle, smyygille ja perusovelle</td>
        <td>FP16 ONNX</td>
        <td>Ohjaa automaattista karmi- ja levikemittakorjausta</td>
        <td><span class="tila-pill tila-oma">Koulutettu</span></td>
      </tr>
      <tr>
        <th scope="row">Kulmien tarkistusportti</th>
        <td>17 piirteen logistinen luokittelija ja 3-VLM-konsensuksen annotointisilmukka</td>
        <td>Selaimen TypeScript</td>
        <td>LOO-AUROC 0,95, 11/12 katastrofivirhettä kiinni 8,8 % väärillä hälytyksillä</td>
        <td><span class="tila-pill tila-oma">Koulutettu</span></td>
      </tr>
    </tbody>
  </table>
</div>

## Aiemmat tuotanto- ja arviointipinot

Nämä eivät enää ole ensisijaisia tuotantomalleja, mutta osoittavat laajan kokemuksen eri kvantisoinneista, spekulatiivisesta dekoodauksesta ja inferenssimoottoreista:

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Aiemmat ja arvioidut mallipinot">
  <table>
    <thead>
      <tr>
        <th scope="col">Malli</th>
        <th scope="col">Muoto / kvantisointi</th>
        <th scope="col">Moottori</th>
        <th scope="col">Huomiot</th>
        <th scope="col">Tila</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">GLM-5.3 (täysi)</th>
        <td>EXLR8, FP8 KV ja DFlash2-drafteri</td>
        <td>gr8</td>
        <td>4× GB10 TP=4 rengas, 393k ctx</td>
        <td><span class="tila-pill tila-vanha">Aiempi tuotanto</span></td>
      </tr>
      <tr>
        <th scope="row">GLM-5.3-Flash</th>
        <td>EXL3</td>
        <td>TensorFold</td>
        <td>4× tai 2× GB10 jako; 20,3× energiatehokkaampi syötetokeneissa kuin Qwen3.8-27B</td>
        <td><span class="tila-pill tila-vanha">Aiempi tuotanto</span></td>
      </tr>
      <tr>
        <th scope="row">Clef-flash</th>
        <td>NVFP4</td>
        <td>FastAPI yhden läpiviennin palvelu</td>
        <td>~60 ms luokittelupalvelu GB10:llä</td>
        <td><span class="tila-pill tila-vanha">Arvioitu</span></td>
      </tr>
      <tr>
        <th scope="row">Inkling-2-Mini</th>
        <td>NVFP4 / MXFP8, FP8 KV, DFlash2-drafteri</td>
        <td>TensorFold</td>
        <td>RTX 5090, 256k ctx, päättely ja kuva</td>
        <td><span class="tila-pill tila-vanha">Arvioitu</span></td>
      </tr>
      <tr>
        <th scope="row">Qwen3.8-27B</th>
        <td>NVFP4 ja MTP-3-spekulatiivinen dekoodaus</td>
        <td>ninfer</td>
        <td>RTX 5090 aiempi rinnakkaiskaista</td>
        <td><span class="tila-pill tila-vanha">Aiempi tuotanto</span></td>
      </tr>
      <tr>
        <th scope="row">DeepSeek-V4.1-Flash (1017)</th>
        <td>EXL3 2,9 bpw</td>
        <td>TensorFold ja SGLang</td>
        <td>Edeltäjä nykyiselle 1214-rengasmoottorille</td>
        <td><span class="tila-pill tila-vanha">Aiempi tuotanto</span></td>
      </tr>
      <tr>
        <th scope="row">Gemma 4 31B</th>
        <td>AWQ 4-bit</td>
        <td>Paikallinen arviointi</td>
        <td>Kvantisoitu työasemavertailu</td>
        <td><span class="tila-pill tila-vanha">Arvioitu</span></td>
      </tr>
    </tbody>
  </table>
</div>

## Paikallinen nollariippuvuuksinen MCP-palvelin

Jotta isommat koodaustyökalut voivat delegoida tiivistyksiä, alustavia diff-katselmuksia ja testiluonnoksia turvallisesti RTX 5090:lle (Muse-Glimmer-1.5-30B), rakensin nollariippuvuuksisen Pythonin standardikirjastoon perustuvan STDIO-MCP-palvelimen. Se ei avaa verkkoportteja eikä käynnistä aliprosesseja, pakottaa kapean juurirajauksen (estää polkusiirtymät, symlinkit, junctionit, vaihtoehtoiset tietovirrat ja salaisuustiedostot), kieltää HTTP-uudelleenohjaukset ja käärii syötteet satunnaistettuihin erottimiin prompt-injektiota vastaan.

## Suomenkielinen puheentunnistusvertailu

Mitattu kymmenellä puhekielisellä suomen lauseella neljällä CPU-säikeellä oikean mallin valitsemiseksi todelliseen käyttörekisteriin:

<div class="mittari-sarja" role="region" aria-label="Suomenkielinen puheentunnistusvertailu">
  <div class="mittari-otsikko">
    <strong>Sanavirheprosentti (WER, pienempi on parempi)</strong>
    <div class="mittari-selite">
      <span class="selite-pala"><span class="selite-nelio" aria-hidden="true"></span>Whisper Turbo (RTF 1,61)</span>
      <span class="selite-pala"><span class="selite-nelio verrokki" aria-hidden="true"></span>GAIK suomen murteet (RTF 6,53)</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Puhekielinen suomi (sanatarkka)</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Whisper Turbo</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 23.1%"></div></div>
      <span class="palkki-arvo">23,1 % WER</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GAIK murteet</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 49.1%"></div></div>
      <span class="palkki-arvo">49,1 % WER</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Normalisoitu kirjakieli</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Whisper Turbo</span>
      <div class="palkki-rata"><div class="palkki-taysi varo" style="inline-size: 48.7%"></div></div>
      <span class="palkki-arvo">48,7 % WER</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GAIK murteet</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 18.6%"></div></div>
      <span class="palkki-arvo">18,6 % WER</span>
    </div>
    <span class="mittari-alateksti">Whisper Turbo oli ~2,1× tarkempi puhekielessä ja 4× nopeampi; GAIK tuotti ~2,6× puhtaampaa kirjakieltä.</span>
  </div>
</div>

## Raudan viritys ja operointi

- **Kellorajaus (Ansible, Prometheus viikko ennen vs. jälkeen):** rajasin GPU-kellot 2 000 MHz:iin ja CPU:n 2 808 MHz:iin (yksi solmu ensin, yhden muuttujan palautus). Kuormassa GPU-kello laski 9 % (2 184 → 1 989 MHz), lämpötila 61,8 → 57,0 °C (huiput 66–73 → 58–63 °C) ja GPU-teho 16 % (25,6 → 21,6 W) vain muutaman prosentin nopeuspudotuksella.
- **Yhteismuistin hygienia:** poistin työpöytäympäristöt käytöstä klusterisolmuilla, etteivät näyttöpuskurit kilpaile painojen ja KV-välimuistin kanssa.
- **Elävä operointi (29.12.2026):** 27 käynnissä olevaa Docker-konttia neljällä GB10-solmulla (15 ohjauskoneella), 22 aktiivista käyttäjätason systemd-palvelua, 58 cron-työtä ja omat GitHub Actions -runnerit (0 Actions-minuuttia).
- **Tietoturvakehä:** nolla avointa sisääntuloporttia (julkinen liikenne Cloudflare Tunnelin kautta, ylläpito Tailscalen kautta), sallitun ulosmenon proxy, keskitetty 90 vrk tietoturvaloki, Trivy-konttiskannaus, karsitut etuoikeudet, sisäverkon NFS-jaot ja viikoittainen automaattinen palautustesti.

## Mitä opin

Suurten kvantisoitujen mallien ajaminen yhteismuistiraudalla ratkeaa muistikaistaan, KV-välimuistipolitiikkaan, prefix-välimuistiin ja toistettavaan automaatioon. Kvantisointimuodon vaihtaminen tai oman adapterin koulutus kannattaa vain, kun päätöstä tukevat elävä Prometheus-telemetria, kronologinen eval-jako ja yhden muuttujan palautus.
