---
layout: ../../layouts/Tapaus.astro
title: "Agenttiputki"
lang: fi
kuvaus: "Moniagenttiputki, jossa tekoälyagenttien työ menee tuotantoon vain determinististen porttien, eristyksen ja mittausten varassa."
---

# Agenttiputki, jolle luottamus ansaitaan datalla

**Rooli:** suunnittelin, rakensin ja operoin. **Aika:** syyskuu 2026 alkaen. **Mittakaava:** 9 aktiivista repoa, 4 254 PR:ää (3 860 yhdistetty, 3 827 ilman Dependabotia), 2 699 automaattista testitiedostoa kahdeksassa päärepossa, aktiivisena 123 päivänä. **Luotettavuus:** 4 peruutusta 3 426 yhdistetystä PR:stä neljässä päärepossa (~0,1 % peruutusaste).

## Ongelma

Vedän yksin useita tuotannossa olevia järjestelmiä. Rinnakkaiset tekoälyagentit tekevät rajatun toteutuksen eristetyissä konteissa, ja minä vastaan arkkitehtuurista, rajapinnoista, deterministisistä porteista, vianetsinnästä ja jokaisesta julkaisupäätöksestä. Tarvitsin järjestelmän, jossa laatu ei riipu siitä, miltä agentin PR-kuvaus näyttää, vaan siitä, mitä automaattiset mittaukset ja rakenteelliset rajat sanovat.

## Periaate

Kun jokin menee pieleen, en korjaa vain sitä yhtä virhettä. Etsin juurisyyn ja korjaan sen niin korkealla tasolla kuin pystyn, jotta sama virheluokka ei voi enää toistua. Ohje agentille on heikoin korjaus, automaattinen tarkistus on parempi, ja paras on ympäristö, jossa virhe ei ole edes mahdollinen.

## Rajoitteet

- `main` on tuotantoa: palvelin hakee `main`-haaran viiden minuutin välein.
- Data pysyy omalla raudalla: päämallit ajetaan paikallisesti ([klusteri](/fi/laitteisto)).
- Agentti ei saa avaimia, push-oikeuksia, merge-oikeutta eikä vapaata pääsyä internetiin.

## Miten se toimii

<figure class="kaavio">
<svg viewBox="0 0 480 580" role="img" aria-labelledby="putki-otsikko">
<title id="putki-otsikko">Agenttiputki: tehtäväkortti, eristetty agentti, git-portti ja CI, katselmoija-agentti, ihmisen merge-päätös, main tuotantona ja päivittäinen täysi main-ajo.</title>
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
<text x="56" y="286">Katselmoija-agentti</text>
<text x="56" y="370">Ihmisen merge-päätös</text>
<text x="56" y="454">main on tuotantoa</text>
<text x="56" y="538">Päivittäinen täysi main-ajo</text>
</g>
<g class="selite">
<text x="56" y="54">komennolla tarkistettavat ehdot ja sallitut työkalut</text>
<text x="56" y="138">ei avaimia, ulos vain sallittuihin kohteisiin</text>
<text x="56" y="222">luotettu pohjahaara ajaa testit ja avaa PR:n</text>
<text x="56" y="306">tuomio: hyväksy tai korjauskierros</text>
<text x="56" y="390">päätän mergestä, agentti ei voi yhdistää</text>
<text x="56" y="474">palvelin hakee mainin 5 minuutin välein</text>
<text x="56" y="558">ajastettu prove-ajo 03:15 UTC ja bisect-peruutus</text>
<text class="pysty" transform="translate(458 206) rotate(90)" text-anchor="middle">korjaus</text>
<text class="pysty" transform="translate(458 500) rotate(90)" text-anchor="middle">peruutus</text>
</g>
</svg>
</figure>

1. **Tehtävä:** kortti Kanbanissa (yhteensä `6 152` korttia: `1 405` valmis, `4 711` arkistoitu). Kortissa on komennolla tarkistettavat "Valmis kun" -ehdot ja vain tehtävän vaatimat työkalut.
2. **Toteutus:** agentti työskentelee eristetyssä kontissa ilman avaimia. Ulosmenevä liikenne kulkee sallitun proxyn kautta, ja lataukset ajon aikana on estetty.
3. **Git-portti ja CI:** agentti ei voi pushata itse. Muutos kulkee isännän git-portin kautta, joka ajaa tarkistukset ja avaa PR:n. Oma GitHub Actions -runneri (`prove.yml`, 0 Actions-minuuttia) lukee testiajurin **luotetusta pohjahaarasta**, joten PR ei voi heikentää omaa porttiaan.
4. **Katselmointi:** itsenäinen katselmoija-agentti arvioi diffin (ja RTX 5090:llä pyörii eri malliperheen fail-closed-ristimallitarkistus), ja minä teen lopullisen merge-päätöksen.
5. **Valvonta jälkikäteen:** päivittäinen ajastettu GitHub Actions -ajo (`03:15 UTC`) tarkistaa koko `main`-haaran alueet, täydennettynä riippuvuusperusteisella CI-valinnalla ja bisect-pohjaisella peruutuksella.

## Joulukuun 2026 kovennukset

- **Agentin symlink- ja tokenisuojaus (21.12.2026):** auditoinnissa havaittiin, että agentti pystyi osoittamaan todistetiedoston (`TODISTEET.md`) symlinkin git-portin tokeniin ja kirjoittamaan galleria-avaimen agentin kirjoitettavaan kansioon. Korjattu rajapintaan `O_NOFOLLOW`- ja `resolve()`-rajauksella sekä siirtämällä avaimet isännän kansioon työpuun ulkopuolelle.
- **Järjestelmätason persistenssikatkaisin (6.12.2026):** kun yhteinen tietokantavirhe kaatoi 55 ajoa 19 kortilla 33 minuutissa, korttikohtaiset uusintarajat eivät pysäyttäneet kaskadia. Rakensin yhteisen persistenssikatkaisimen, joka käynnistää ESTOP-tauon 5 eri kortin kaatuessa 15 minuutissa, tarkistaa levyn ja tietokannan kirjoitusterveyden ennen jatkamista ja sisältää kuiva-ajotyökalun (`breaker_replay`).
- **AST-kasvukatot ja KISS-siivous (28.12.2026):** jotta orkestrointirepo (`gx10-jarjestelma`: 1 572 yhdistettyä PR:ää, 893 testitiedostoa, 42 Ohjaamo-pluginia, 306 ops-skriptiä) pysyy hallittavana, lisäsin rakenteelliset AST-portit hillitsemään kasvua, estämään virheiden äänettömän nielemisen ja karsimaan turhat metasilmukat.

## Käsin ajettavat loopit

Osa tarkistuksista kestää tunteja tai antaa vielä liian kohinaista dataa jokaiselle PR:lle, joten ajan ne tarvittaessa itse.

**Apinalauma.** Mobiilitutkija, joka käy XRAISEa läpi rinnakkaisilla sessioilla eristetyssä testiympäristössä eri puhelimilla (iPhone, Pixel, Galaxy) ja eri rooleissa. Osa sessioista näpyttelee satunnaisesti, ja osassa kielimalli tavoittelee oikeaa käyttöpolkua ja rasittaa siirtymiä (tuplalähetykset, paluu kesken vastauksen). Virheet tunnistaa deterministinen koodi, ei malli: kaatumiset, konsolivirheet, rikkinäiset linkit, liian pienet kosketusalueet, saavutettavuusvirheet ja iOS:n zoomaus syötekenttään. Sama juurisyy yhdistetään yhdeksi kortiksi, ja korjaukseen kuuluu regressiotesti.

**Google Lighthouse.** Mittaa mobiiliprofiililla suorituskyvyn, saavutettavuuden ja best practices -pisteet tuotantokäännöksestä myös kirjautumisen jälkeen. Rajat: saavutettavuus ja best practices vähintään 90, CLS enintään 0,1 ja suorituskyky enintään 5 pistettä mainia huonompi. Koska kaksi peräkkäistä ajoa poikkesivat samalla koodilla -2 ja -7 pistettä, lisäsin mediaania laskevan sarjatilan, joka kirjaa koneen kuorman ennen kovan hylkäyksen kytkemistä.

## Malli- ja harness-evaluoinnit

### Agenttien mallivertailu (tehtävät E8–E14)

Kaksi paikallista mallia ajoi samat 7 oikeaa koodaustehtävää agenttiputkessa (`ops/eval/historia.csv`). Molemmat läpäisivät kaikki 7 tehtävää, mutta syötetokenien kulutus erosi **20,3-kertaisesti**.

| Malli ja rauta | Läpi | Syötetokenit | Tuotostokenit | Työkalukutsut | Kesto |
|---|---:|---:|---:|---:|---:|
| `GLM-5.3-Flash-EXL3` (GX10) | 7 / 7 | 288 718 | 56 651 | 135 | 41 min |
| `Qwen3.8-27B` (RTX 5090) | 7 / 7 | 5 859 077 | 236 150 | 286 | 53 min |

Vaikeammassa jatkotehtävässä `E15` `GLM-5.3-Flash-EXL3` sai tuloksen `0,957` ajassa 332 s, kun taas `Qwen3.8-27B` osui 900 s aikakatkaisuun. Mitattu data teki mallireitityksestä yksiselitteisen.

### Ennakkoon rekisteröity dokumentaatio-ablaatio (joulukuu 2026)

Selvittääkseni auttavatko pitkät agenttiohjeet vai hidastavatko ne työtä, ajoin ennakkoon rekisteröidyn ablaation (`ops/eval/RAPORTTI-dokumentaatio-ablaatio.md`): 18 tuoretta ajoa (2 tehtävää × 3 tekstitasoa × 3 toistoa), karsintasääntö lukittuna koodiin ennen ajoja.

- **Tulos:** kattoefekti (mediaanit `10 / 10 / 10` täysillä, domain- ja minimiohjeilla).
- **Päätös:** raportoitu avoimesti erotuskyvyttömänä. Yhtään dokumenttia ei poistettu kokeen perusteella, joka ei erotellut olosuhteita.

## Päätökset

**Automerge pois, mittari tilalle.** Otin automergen käyttöön lokakuussa katselmoijan hyväksynnän jälkeen, näin virheiden pääsevän läpi ja poistin sen 15.11. juurisyiden korjaamiseksi. Tilalle tuli repokohtainen ensimmäisen kierroksen läpäisymittari; katselmustasoa kevennetään vasta datan tukemana, eikä agentti voi muuttaa tasoa.

**Löysä kuvaus on bugi.** Kun agentti toimi väärin kuvauksen jättämän tulkinnanvaran vuoksi, korjasin yksittäisen kortin sijaan kaikkien korttien sopimusrakenteen. Jokaisen "Valmis kun" -ehdon pitää olla koneellisesti tarkistettavissa.

**Ei latauksia kesken tehtävän.** Mallit yrittivät hakea paketteja, fontteja ja dataa verkosta. Pelkkä ohjekielto ei pitänyt, joten korjasin ympäristön: riippuvuudet välimuistitetaan etukäteen, työkalut rajataan tehtäväkohtaisesti ja muu ulosmeno estetään.

**Jäädytetty replay-joukko.** Pidän yllä 42 jäädytettyä oikeaa Kanban-tehtävää, joiden testit kaatuvat ennen korjausta ja menevät läpi sen jälkeen. Muutokset ohjeisiin ja harnessiin mitataan historiaa vasten ennen käyttöönottoa.

**Uudet menetelmät arvioidaan omaa järjestelmää vasten.** Öinen seuranta skannaa valitut repot ja julkaisut ja arvioi kunkin (`kokeile`, `seuraa` tai `ohita`) oman järjestelmän pullonkauloja vasten. Korvasin 30 €/kk maksullisen palvelun omalla raudalla toimivalla työkalulla.

## Tulos

| Repo | PR:t | Yhdistetty | Testitiedostot |
|---|---:|---:|---:|
| `gx10-jarjestelma` (agenttiputki ja Ohjaamo) | 1 642 | 1 572 | 893 |
| `XRAISE` | 1 231 | 1 079 | 934 |
| `pihla-ovivalitsin` (web) | 473 | 408 | 253 |
| `skorentoCloud` (Sudenkorento) | 420 | 367 | 308 |
| `fruitninja` (Smoothie Simulator) | 198 | 178 | 88 |
| `Bonkkailua` | 116 | 97 | 172 |
| `XRaise-VR-Agent` (yhdistetty XRAISEen) | 83 | 80 | (yhdistetty) |
| `pihla-mob` (React Native) | 48 | 38 | 39 |
| `home` (yhteiset ohjeet, skillit, `glimmer-mcp`) | 43 | 41 | 12 |
| **Yhteensä (syys–joulukuu 2026)** | **4 254** | **3 860** | **2 699** |

- ~0,1 % peruutusaste neljässä päärepossa (4 peruutusta 3 426 yhdistetystä PR:stä)
- Aktiivisena 123 päivänä elo–joulukuussa 2026 (`gx10-jarjestelma` aktiivisena jokaisena viimeisestä 90 päivästä)
- XRAISE ja Ovivalitsin v2.0 jatkuvassa tuotannossa

## Mitä opin

Agentin luotettavuus on järjestelmän ominaisuus, ei mallin. Suurin osa virheistä johtui epätarkasta tehtäväsopimuksesta tai liian vapaasta ympäristöstä, ei mallin päättelykyvystä. Rakenteelliset korjaukset harnessiin ja CI:hin tuottavat pysyvän hyödyn kaikissa tulevissa ajoissa.
