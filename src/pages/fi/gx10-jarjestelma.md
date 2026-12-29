---
layout: ../../layouts/Tapaus.astro
title: "Agenttiputki"
sivuOtsikko: "Agenttiputki, jolle luottamus ansaitaan datalla"
lang: fi
kuvaus: "Moniagentti-CI-putki, jota suojaavat deterministiset portit, eristetyt hiekkalaatikot, omat Nemotron LoRA -seulontamallit ja mitatut evaluoinnit."
faktat:
  - otsikko: "Rooli"
    arvo: "Arkkitehti, toteuttaja ja operaattori"
  - otsikko: "Mittakaava (4 kk)"
    arvo: "3 860 yhdistettyä PR:ää, 9 repoa"
  - otsikko: "Testikate"
    arvo: "2 699 automaattista testitiedostoa"
  - otsikko: "Peruutusaste"
    arvo: "~0,1 % (4 / 3 426 päärepojen PR:stä)"
---

## Ongelma

Vedän yksin useita tuotannossa olevia järjestelmiä. Rinnakkaiset tekoälyagentit tekevät rajatun toteutuksen eristetyissä konteissa, ja minä vastaan arkkitehtuurista, rajapinnoista, deterministisistä porteista, hienosäätöputkista, vianetsinnästä ja jokaisesta julkaisupäätöksestä. Tarvitsin järjestelmän, jossa laatu perustuu automaattisiin mittauksiin ja rakenteellisiin rajoihin, ei PR-kuvauksen itsevarmuuteen.

## Periaate

Kun jokin menee pieleen, en paikkaa vain yksittäistä virhettä. Etsin juurisyyn ja korjaan sen niin korkealla tasolla kuin pystyn, jotta sama virheluokka ei voi enää toistua. Ohje kehotteessa on heikoin korjaus, automaattinen tarkistus on vahvempi, ja paras on ympäristö, jossa virhe ei ole edes mahdollinen.

## Rajoitteet

- Päähaara on tuotantoa: palvelin hakee päähaaran päivitykset automaattisesti viiden minuutin välein.
- Data pysyy omalla raudalla: päämallit ajetaan paikallisesti ([klusteri](/fi/laitteisto)).
- Agentti ei saa avaimia, push-oikeuksia, merge-oikeutta eikä vapaata pääsyä internetiin.

## Miten se toimii

<figure class="kaavio">
<svg viewBox="0 0 480 580" role="img" aria-labelledby="putki-otsikko">
<title id="putki-otsikko">Agenttiputki: tehtäväkortti, eristetty agentti, git-portti ja CI, katselmoija ja LoRA-seula, ihmisen julkaisupäätös, päähaara tuotantona ja päivittäinen täysi ajo.</title>
<defs><marker id="nuoli-putki" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="40" y="10" width="360" height="56" rx="6"/>
<rect x="40" y="94" width="360" height="56" rx="6"/>
<rect x="40" y="178" width="360" height="56" rx="6"/>
<rect x="40" y="262" width="360" height="56" rx="6"/>
<rect class="oma" x="40" y="346" width="360" height="56" rx="6"/>
<rect x="40" y="430" width="360" height="56" rx="6"/>
<rect x="40" y="514" width="360" height="56" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#nuoli-putki)">
<path d="M220,66 V92"/><path d="M220,150 V176"/><path d="M220,234 V260"/><path d="M220,318 V344"/><path d="M220,402 V428"/><path d="M220,486 V512"/>
<path class="paluu" d="M400,290 H440 V122 H402"/>
<path class="paluu" d="M400,542 H440 V458 H402"/>
</g>
<g class="otsake">
<text x="56" y="34">Tehtäväkortti</text>
<text x="56" y="118">Agentti eristetyssä kontissa</text>
<text x="56" y="202">Git-portti ja CI</text>
<text x="56" y="286">Katselmoija ja LoRA-seula</text>
<text x="56" y="370">Ihmisen julkaisupäätös</text>
<text x="56" y="454">Päähaara on tuotantoa</text>
<text x="56" y="538">Päivittäinen täysi ajo</text>
</g>
<g class="selite">
<text x="56" y="54">koneelliset ehdot ja vain tarvittavat työkalut</text>
<text x="56" y="138">ei avaimia, ulos vain sallittuihin kohteisiin</text>
<text x="56" y="222">luotettu pohjahaara ajaa testit</text>
<text x="56" y="306">tuomio: hyväksy tai palauta korjaukseen</text>
<text x="56" y="390">päätän mergestä, agentti ei voi yhdistää</text>
<text x="56" y="474">palvelin hakee päähaaran 5 minuutin välein</text>
<text x="56" y="558">ajastettu täysajo ja bisect-peruutus</text>
<text transform="translate(458 206) rotate(90)" text-anchor="middle">korjaus</text>
<text transform="translate(458 500) rotate(90)" text-anchor="middle">peruutus</text>
</g>
</svg>
</figure>

1. **Tehtäväsopimus:** kortti Kanbanissa (yhteensä 6 152 korttia: 1 405 valmiina, 4 711 arkistoituna). Jokaisessa kortissa on koneellisesti tarkistettavat valmistumisehdot ja vain kyseisen tehtävän vaatimat työkalut.
2. **Toteutus:** agentti toimii lukitussa kontissa ilman avaimia. Ulosmenevä liikenne kulkee sallitun proxyn kautta, ja pakettien lataus ajon aikana on estetty.
3. **Git-portti ja CI:** agentti ei voi pushata itse. Muutokset kulkevat isännän git-portin kautta, joka tarkistaa testit ja avaa PR:n. Oma GitHub Actions -runneri ajaa testiajurin luotetusta pohjahaarasta, joten PR ei voi heikentää omaa porttiaan.
4. **Katselmointi ja seulonta:** itsenäinen katselmoija-agentti arvioi diffin, rinnalla ajetaan eri malliperheen ristimallitarkistus RTX 5090:llä, ja minä teen lopullisen merge-päätöksen.
5. **Valvonta jälkikäteen:** päivittäinen ajastettu GitHub Actions -ajo tarkistaa koko päähaaran alueet, täydennettynä riippuvuusperusteisella testivalinnalla ja bisect-pohjaisella peruutuksella.

## Itse koulutettu Nemotron LoRA -portti (12/2026)

Viallisten PR:ien, vuotaneiden sisäisten tunnisteiden ja vaarallisten komentojen seulomiseen millisekunneissa ilman raskaita malleja koulutin useita versioita (v1, v2 ja kampanja v3) NVIDIA Nemotron-3.5-Decision-8B-mallista Windowsin RTX 5090 Docker-putkessa.

- **Vuodoton kronologinen aineisto:** koottu suoraan oikeasta GitHub-historiasta ilman tulevaisuusvuotoa kolmeen päätöstehtävään: 767 opetus-PR:ää (2 301 päätösetikettiä), 36 validointi-PR:ää (108 päätöstä) ja 29 jäädytettyä testi-PR:ää (87 päätöstä).
- **Kampanja v3:n menetelmä:** BF16 LoRA -koulutukset (~170 Mt adapterit) vertaillen rank 32, regularisoitu rank 64 ja positiivisten luokkien painotusta useilla siemenluvuilla, top-k LoRA model soup -yhdistely, todennäköisyyskynnysten kalibrointi ja perusmallin sekä adapterin rinnakkaisajo SGLangissa erimielisyysporttia varten.
- **Validointijoukko (108 päätöstä):** 96,3 % tarkkuus, 0,86 macro-F1 ja 0,17 NLL.
- **Komentoturvan kuiva-ajo (NVFP4 vLLM:llä):** 100 % tarkkuus 24 komentoa sisältävällä testillä (12 tuhoavaa komentoa estetty, 12 turvallista kehityskomentoa sallittu) 18,1 ms mediaaniviiveellä (p95 21,3 ms).

<div class="mittari-sarja" role="region" aria-label="Nemotron LoRA F1-vertailu testijoukolla">
  <div class="mittari-otsikko">
    <strong>Jäädytetty testijoukko (29 tulevaa PR:ää, 87 päätöstä): F1-pisteet</strong>
    <div class="mittari-selite">
      <span class="selite-pala"><span class="selite-nelio verrokki" aria-hidden="true"></span>Perusmalli</span>
      <span class="selite-pala"><span class="selite-nelio" aria-hidden="true"></span>Paras LoRA v3</span>
    </div>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">PR-virheiden katselmointi</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Perusmalli (NLL 1,18)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 22.2%"></div></div>
      <span class="palkki-arvo">0,22 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0,67)</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 54.6%"></div></div>
      <span class="palkki-arvo">0,55 F1</span>
    </div>
    <span class="mittari-alateksti">Tarkkuus nousi 66,7 %:sta 85,7 %:iin ja saanti 13,3 %:sta 40,0 %:iin (v2 saavutti 0,58 F1).</span>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Sisäisten tunnisteiden vuoto</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Perusmalli (NLL 0,90)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 22.2%"></div></div>
      <span class="palkki-arvo">0,22 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0,34)</span>
      <div class="palkki-rata"><div class="palkki-taysi" style="inline-size: 66.7%"></div></div>
      <span class="palkki-arvo">0,67 F1</span>
    </div>
    <span class="mittari-alateksti">Kolminkertainen F1-parannus 100 % tarkkuudella ilman vääriä hälytyksiä; saanti nousi 12,5 %:sta 50,0 %:iin.</span>
  </div>
  <div class="mittari-ryhma">
    <span class="mittari-nimi">Politiikka- ja kokoriski</span>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Perusmalli (NLL 0,50)</span>
      <div class="palkki-rata"><div class="palkki-taysi verrokki" style="inline-size: 81.8%"></div></div>
      <span class="palkki-arvo">0,82 F1</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">LoRA v3 (NLL 0,02)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">1,00 F1</span>
    </div>
    <span class="mittari-alateksti">100 % tarkkuus jäädytetyssä testijoukossa (13 / 13 kiinni, 0 väärää hälytystä).</span>
  </div>
</div>

## Joulukuun 2026 kovennukset

- **Agentin symlink- ja tokenisuojaus:** auditoinnissa havaittiin, että agentti pystyi osoittamaan todistetiedoston symlinkin git-portin tokeniin ja kirjoittamaan galleria-avaimen työpuuhun. Korjattu isännän rajapintaan symlink-turvallisella lukutavalla, tiukalla hakemistorajauksella ja siirtämällä avaimet isännän kansioon.
- **Järjestelmätason persistenssikatkaisin:** kun yhteinen tietokantavirhe kaatoi 55 ajoa 19 kortilla 33 minuutissa, korttikohtaiset rajat eivät pysäyttäneet kaskadia. Rakensin yhteisen katkaisimen, joka tauottaa ajot viiden eri kortin kaatuessa 15 minuutissa, tarkistaa levyn ja tietokannan kirjoitusterveyden ennen jatkoa ja sisältää kuiva-ajon.
- **Rakenteelliset kasvukatot:** orkestrointirepon (1 572 yhdistettyä PR:ää, 893 testitiedostoa, 42 hallintapaneelin lisäosaa, 306 automaatioskriptiä) pitämiseksi hallittavana lisäsin AST-portit, jotka rajoittavat monimutkaisuutta, estävät virheiden nielemisen ja karsivat turhat silmukat.

## Agenttien mallivertailu (tehtävät E8–E14)

Kaksi paikallista mallia ajoi samat 7 oikeaa koodaustehtävää agenttiputkessa. Molemmat läpäisivät kaikki tehtävät, mutta syötetokenien kulutus erosi **20,3-kertaisesti**.

<div class="mittari-sarja" role="region" aria-label="Agenttimallien syötetokenvertailu">
  <div class="mittari-otsikko">
    <strong>Syötetokenit yhteensä 7 identtisessä koodaustehtävässä (pienempi on tehokkaampi)</strong>
  </div>
  <div class="mittari-ryhma">
    <div class="palkki-rivi">
      <span class="palkki-etiketti">GLM-5.3-Flash (GX10)</span>
      <div class="palkki-rata"><div class="palkki-taysi ok" style="inline-size: 4.9%"></div></div>
      <span class="palkki-arvo">288 718 tok</span>
    </div>
    <div class="palkki-rivi">
      <span class="palkki-etiketti">Qwen3.8-27B (RTX 5090)</span>
      <div class="palkki-rata"><div class="palkki-taysi varo" style="inline-size: 100%"></div></div>
      <span class="palkki-arvo">5 859 077 tok</span>
    </div>
    <span class="mittari-alateksti">Molemmat 7/7 läpi. Tuotostokenit: 56 651 vs. 236 150. Työkalukutsut: 135 vs. 286. Kesto: 41 min vs. 53 min. Vaikeammassa jatkotehtävässä E15 GLM sai 0,957 (332 s), kun Qwen osui 900 s aikakatkaisuun.</span>
  </div>
</div>

### Ennakkoon rekisteröity dokumentaatio-ablaatio

Selvittääkseni auttavatko pitkät agenttiohjeet vai hidastavatko ne työtä, ajoin ennakkoon rekisteröidyn ablaation: 18 tuoretta ajoa (2 tehtävää × 3 ohjetasoa × 3 toistoa), karsintasääntö lukittuna ennen ajoja. Kaikki kolme tasoa osuivat kattoon (mediaanit 10 / 10 / 10), joten raportoin tuloksen avoimesti erotuskyvyttömänä enkä poistanut dokumentteja sen perusteella.

## Käsin ajettavat laatuloopit

**Mobiiliapinalauma.** Rinnakkaiset sessiot stressaavat XRAISEn eristettyjä testikäännöksiä iPhone-, Pixel- ja Galaxy-profiileilla ja eri käyttäjärooleilla. Satunnainen näpyttely yhdistyy tavoitteelliseen kielimallin käyttöön (nopeat tuplalähetykset, paluu kesken vastauksen). Deterministinen koodi tunnistaa kaatumiset, konsolivirheet, rikkinäiset linkit, pienet kosketusalueet, saavutettavuusvirheet ja iOS-zoomauksen. Sama juurisyy yhdistetään yhdeksi kortiksi, jonka korjaukseen kuuluu regressiotesti.

**Google Lighthouse -sarja.** Mittaa mobiilisuorituskyvyn, saavutettavuuden ja parhaat käytännöt tuotantokäännöksestä myös kirjautumisen jälkeen. Koska kaksi peräkkäistä ajoa poikkesivat samalla koodilla 2–7 pistettä, rakensin mediaania laskevan sarjatilan, joka kirjaa koneen kuorman ennen kovan hylkäyksen kytkemistä.

## Repojen mittakaava (syys–joulukuu 2026)

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Repojen PR- ja testimäärät">
  <table>
    <thead>
      <tr>
        <th scope="col">Repo</th>
        <th scope="col" class="num">PR:t</th>
        <th scope="col" class="num">Yhdistetty</th>
        <th scope="col" class="num">Testitiedostot</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Agenttiputki ja hallintapaneeli</th><td class="num">1 642</td><td class="num">1 572</td><td class="num">893</td></tr>
      <tr><th scope="row">XRAISE</th><td class="num">1 231</td><td class="num">1 079</td><td class="num">934</td></tr>
      <tr><th scope="row">Ovivalitsin (web)</th><td class="num">473</td><td class="num">408</td><td class="num">253</td></tr>
      <tr><th scope="row">Sudenkorento</th><td class="num">420</td><td class="num">367</td><td class="num">308</td></tr>
      <tr><th scope="row">Smoothie Simulator (WallArcade)</th><td class="num">198</td><td class="num">178</td><td class="num">88</td></tr>
      <tr><th scope="row">Bonkkailua (PC-pelikoe)</th><td class="num">116</td><td class="num">97</td><td class="num">172</td></tr>
      <tr><th scope="row">XRAISE WebXR-haastattelu (yhdistetty XRAISEen)</th><td class="num">83</td><td class="num">80</td><td class="num">yhdistetty</td></tr>
      <tr><th scope="row">Pihla Mob (React Native)</th><td class="num">48</td><td class="num">38</td><td class="num">39</td></tr>
      <tr><th scope="row">Yhteiset agenttiohjeet ja paikallinen MCP-palvelin</th><td class="num">43</td><td class="num">41</td><td class="num">12</td></tr>
      <tr><th scope="row">Yhteensä 9 aktiivista repoa</th><td class="num"><strong>4 254</strong></td><td class="num"><strong>3 860</strong></td><td class="num"><strong>2 699</strong></td></tr>
    </tbody>
  </table>
</div>

## Mitä opin

Agentin luotettavuus on järjestelmän ominaisuus, ei mallin. Suurin osa virheistä johtui epätarkasta tehtäväsopimuksesta tai liian vapaasta hiekkalaatikosta, ei mallin päättelykyvystä. Tiukat deterministiset portit yhdistettynä omiin kevyisiin päätösmalleihin tuottavat pysyvän hyödyn kaikissa tulevissa ajoissa.
