---
layout: ../layouts/Tapaus.astro
title: "Agenttiputki"
kuvaus: "Agenttiputki, jossa tekoälyagenttien työ menee tuotantoon vain mittausten varassa."
---

# Agenttiputki, jolle luottamus ansaitaan datalla

**Rooli:** suunnittelin, rakensin ja operoin. **Aika:** syyskuu 2026 alkaen. **Mittakaava:** 8 repoa,
2 394 PR:ää, joista 2 208 yhdistetty.

## Ongelma

Teen yksin useita tuotannossa olevia projekteja. Toteutuksen tekevät agentit, joita orkestroin
rinnakkain eri rooleissa. Itse vastaan arkkitehtuurista, rajapinnoista, tarkistuksista, vianetsinnästä ja
julkaisupäätöksistä. Tarvitsin järjestelmän, jossa
laatu ei riipu siitä, miltä agentin työ näyttää, vaan siitä, mitä mittaukset sanovat.

## Periaate

Kun jokin menee pieleen, en korjaa vain sitä yhtä virhettä. Etsin juurisyyn ja korjaan sen niin korkealla
tasolla kuin pystyn, jotta sama virhe ei voi enää koskaan toistua. Ohje agentille on heikoin korjaus,
automaattinen tarkistus on parempi, ja paras on ympäristö, jossa virhe ei ole edes mahdollinen.

## Rajoitteet

- Main on tuotantoa: palvelin hakee mainin viiden minuutin välein.
- Data pysyy omalla raudalla: päämallit ajetaan paikallisesti ([laitteisto](/laitteisto)).
- Agentti ei saa avaimia, ei pushia eikä vapaata pääsyä internetiin.

## Miten se toimii

<figure class="kaavio">
<svg viewBox="0 0 480 580" role="img" aria-labelledby="putki-otsikko">
<title id="putki-otsikko">Agenttiputki: tehtäväkortti, eristetty agentti, portti, katselmoija, minä, main ja aamun testi. Katselmoinnista voi palata korjauskierrokselle, ja aamun testi peruu rikkovan PR:n.</title>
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
<text x="56" y="202">Portti</text>
<text x="56" y="286">Katselmoija-agentti</text>
<text x="56" y="370">Minä</text>
<text x="56" y="454">main on tuotantoa</text>
<text x="56" y="538">Aamun testi</text>
</g>
<g class="selite">
<text x="56" y="54">"Valmis kun" -ehdot ja sallitut työkalut</text>
<text x="56" y="138">ei avaimia, ulos vain sallittuihin kohteisiin</text>
<text x="56" y="222">ajaa testit ja avaa PR:n, agentti ei pushaa itse</text>
<text x="56" y="306">tuomio: hyväksy tai korjauskierros</text>
<text x="56" y="390">päätän mergestä, agentti ei voi yhdistää</text>
<text x="56" y="474">palvelin hakee mainin 5 minuutin välein</text>
<text x="56" y="558">rikki: bisect etsii PR:n ja peruu sen</text>
<text class="pysty" transform="translate(458 206) rotate(90)" text-anchor="middle">korjaus</text>
<text class="pysty" transform="translate(458 500) rotate(90)" text-anchor="middle">peruutus</text>
</g>
</svg>
</figure>

1. **Tehtävä:** kortti Kanbanissa. Kortissa on "Valmis kun" -ehdot, jotka tarkistetaan komennolla, ja lista
   työkaluista, joita tehtävässä saa käyttää.
2. **Toteutus:** agentti työskentelee eristetyssä kontissa ilman avaimia. Ulosmenevä liikenne kulkee vain
   sallittuihin kohteisiin.
3. **Portti:** agentti ei voi pushata itse. Muutos kulkee portin kautta, joka ajaa testit ja avaa PR:n
   kuvineen.
4. **Katselmointi:** katselmoija-agentti antaa tuomion, ja minä päätän mergestä.
5. **Valvonta jälkikäteen:** joka aamu koko main testataan. Jos jokin on rikki, bisect etsii syyllisen PR:n
   ja peruu sen automaattisesti.

## Käsin ajettavat loopit

Osa tarkistuksista kestää tunteja tai antaa vielä liian kohinaista dataa, jotta ne voisi ajaa jokaisessa
PR:ssä. Ne käynnistän itse, kun tarvitsen.

**Apinalauma.** Mobiilitutkija, joka käy XRAISEa läpi tuntikausia eristetyssä testiympäristössä. Rinnakkaiset
sessiot ajavat eri puhelimilla (iPhone, Pixel, Galaxy) ja eri rooleissa, kuten kirjautumaton vierailija,
nuori ja valmentaja. Osa sessioista näpyttelee satunnaisesti. Osassa kielimalli yrittää suorittaa oikean
käyttäjän tavoitteen ja rikkoa sovelluksen matkalla, esimerkiksi lähettämällä viestejä nopeasti peräkkäin ja
palaamalla kojelaudalle kesken vastauksen. Virheet tunnistaa koodi, ei malli: kaatumiset, konsolivirheet,
rikkinäiset linkit, liian pienet kosketusalueet, saavutettavuusvirheet ja iOS:n zoomaus syötekenttään. Sama
juurisyy yhdistetään yhdeksi löydökseksi, vakavat toistetaan puhtaalla sessiolla, ja löydökset viedään
Kanbaniin. Korjauksen mukana tulee regressiotesti.

**Google Lighthouse.** Mittaa XRAISEn päänäkymien suorituskyvyn, saavutettavuuden ja best practices -pisteet
mobiiliprofiililla tuotantokäännöksestä, myös kirjautumisen jälkeen. Rajat: saavutettavuus ja best practices
vähintään 90, CLS enintään 0,1 ja suorituskyky enintään 5 pistettä mainia huonompi. Ajo ei vielä hylkää
muutoksia, koska samalla koodilla kaksi peräkkäistä ajoa poikkesivat mainista −2 ja −7 pistettä, eli raja ei
ollut vakaa. Siksi lisäsin sarjatilan, joka ajaa jokaisen näkymän useaan kertaan, laskee mediaanin ja kirjaa
koneen kuorman. Aikasarjaa kerätään paikallisesta ajosta, PR:istä ja tuotannon etusivulta, ja hylkäys
kytketään päälle, kun rajat on todettu vakaiksi.

## Päätökset

**Automerge pois, mittari tilalle.** Otin automergen käyttöön lokakuussa, kun katselmoija oli hyväksynyt
PR:n. Virheitä pääsi läpi, joten poistin sen 15.11. ja korjasin juurisyyt ensin. Tilalle tuli mittari, joka
näyttää repoittain, montako agentin PR:ää on mennyt läpi ilman korjauskierrosta. Katselmointitasoa
kevennetään vasta, kun data tukee sitä, ja päätöksen teen minä. Agentti ei voi muuttaa tasoa.

**Löysä kuvaus on bugi.** Agentti teki joskus jotain muuta kuin tarkoitin, koska kuvaukseni jätti tilaa
tulkinnalle. En korjannut vain sitä korttia vaan kaikkien korttien rakenteen: nimet ja arvot ovat sopimus,
ja jokainen "Valmis kun" -ehto tarkistetaan koneellisesti.

**Ei latauksia kesken tehtävän.** Mallit yrittivät hakea kirjastoja, fontteja ja dataa netistä. Kielto
ohjeessa ei olisi riittänyt, joten korjasin ympäristön: riippuvuudet ladataan valmiiksi, työkalut rajataan
tehtäväkohtaisesti ja muu liikenne on estetty.

**Toistuvat työtavat ohjeiksi.** Kun huomaan agentin etsivän samaa asiaa kerta toisensa jälkeen, kirjoitan
työtavasta tarkan ohjeen. Agentti ei käytä aikaa ja kontekstia selvittämiseen, ja lopputulos on
sama joka kerta. Jokaisella tehtäväalueella on oma paketti: web-kehittäjä saa selaintestauksen työkalut,
Unity-kehittäjä Unityn ja Blenderin MCP-yhteydet. Kukaan ei saa työkaluja, joita ei tarvitse.

**Malli valitaan evalilla.** Vertasin kahta mallia samoilla seitsemällä agenttitehtävällä. Molemmat
läpäisivät kaikki, mutta toinen käytti 20 kertaa enemmän syötetokeneita. Valinta oli helppo.

**Muutokset mitataan historialla.** Jäädytin 42 oikeaa, jo ratkaistua tehtävää. Jokaisen ratkaisu on
todennettu niin, että testit kaatuvat ennen korjausta ja menevät läpi sen jälkeen. Kun muutan agentin
ohjeita tai asetuksia, ajan ne ja hyväksyn muutoksen vain, jos tulos paranee.

**Uudet menetelmät arvioidaan ennen käyttöönottoa.** Tallennan kiinnostavat julkaisut ja repot listaan.
Järjestelmä hakee niiden sisällön, ja arvioija-agentti käy ne kriittisesti läpi omaa järjestelmääni vasten:
tuomio (kokeile, seuraa tai ohita), varmuus ja mihin ongelmaan se meillä liittyy. Päätöksen teen minä:
otetaanko kokonaan, osittain, pelkkä idea vai ei mitään. Kokeilin ensin maksullista palvelua, joka toimi
hyvin, mutta hyöty ei riittänyt 30 euron kuukausihintaan. Rakensin oman omalle raudalle.

## Tulos

- 2 208 yhdistettyä PR:ää ja 755 testitiedostoa, aktiivisena 84 päivänä 90:stä
- Tuotantosovellus käytössä koko ajan

## Mitä opin

Agentin luotettavuus on järjestelmän ominaisuus, ei mallin. Suurin osa virheistä johtui epätarkasta
tehtävästä tai liian vapaasta ympäristöstä, ei mallin kyvyistä. Siksi korjaukset tehoavat parhaiten
järjestelmään, ei yksittäiseen tehtävään tai malliin.
