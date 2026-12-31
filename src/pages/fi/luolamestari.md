---
layout: ../../layouts/Tapaus.astro
title: "Luolamestari"
sivuOtsikko: "Luolamestari: paikallinen tekoäly pelinjohtajana"
lang: fi
kuvaus: "Selaimessa pelattava 3D-roolipeli, jossa oma tekoäly kertoo tarinan ja vetää peliä, mutta pelin säännöt pitävät maailman ehjänä."
faktat:
  - otsikko: "Missä pelataan"
    arvo: "Tavallisessa selaimessa omalla koneella"
  - otsikko: "Tietosuoja"
    arvo: "Kaikki pyörii paikallisesti"
  - otsikko: "Ohjaus"
    arvo: "Hiiri, näppäimistö tai puhe"
  - otsikko: "Tila"
    arvo: "Aktiivisessa kehityksessä (12/2026)"
---

## Mistä on kyse?

Luolamestari on selaimessa pelattava 3D-roolipeli. Se toimii kuten pöytäroolipeli, mutta pelinjohtajana ja kertojana toimii omalla tietokoneella ajettava tekoäly. Pelaaja voi liikkua maailmassa klikkaamalla, keskustella hahmojen kanssa ja keksiä vapaasti omia tekoja kirjoittamalla tai puhumalla mikrofoniin, esimerkiksi: *"potkaisen tynnyrin portaita alas"*.

## Käyttötavat arjessa

- **Nopea aloitus:** valitset nimesi, seikkailun, sankarin, vaikeustason ja kertojan äänen. Harjoittelupiha opettaa taistelun, ja Saarroksen lahti avaa laajan tutkittavan alueen.
- **Oman hahmon tuonti:** voit luoda uuden hahmon tai tuoda olemassa olevan D&D Beyondin PDF-lomakkeesta, skannatusta kuvasta tai liitetystä tekstistä. Peli näyttää jokaisen luetun arvon ensin, jotta voit korjata mahdolliset virheet ennen pelin alkua.
- **Omat maailmat ja tarinat:** yhdestä ideasta syntyy lyhyt seikkailu parissa minuutissa. Laajemman, yhtenäisen avoimen maailman luonti kestää pienempänä alle kymmenen minuuttia ja isona noin 30–60 minuuttia, ja työn voi keskeyttää ja jatkaa myöhemmin.
- **Äänet ja tunnelma:** jokaisella hahmolla on oma äänensä. Kertojaksi voi valita esimerkiksi vanhan tarinankertojan, syvän satukertojan tai elokuvatrailerin. Taustamusiikki vaihtuu automaattisesti paikan ja tilanteen mukaan.
- **Kaverit mukaan:** huonekoodin avulla muut voivat liittyä mukaan. Jos joku tippuu pois, hän voi palata samaan paikkaan, ja isäntä voi pitää tauon, perua teon tai antaa poissa olevan sankarin toisen ohjattavaksi.

## Toimintalogiikka: miksi tekoäly ei riko peliä

<div class="nosto">
  <span class="nosto-otsikko">Tekoäly vain ehdottaa, peli päättää</span>
  <p>Tarinan ja pelin hallinta pidetään tiukasti erillään. Kielimalli keksii kerrontaa ja uusia paikkoja, mutta vain pelin oma sääntömoottori saa muuttaa pelitilaa, esineitä tai osumapisteitä.</p>
</div>

1. **Uudet paikat tarkistetaan ensin:** kun taustalla kirjoitetaan uusia paikkoja pelaajien lupausten ja tekojen pohjalta, peli tarkistaa jokaisen ehdotuksen ennen kuin se avautuu kartalle. Uusi paikka ei voi ratkaista tai rikkoa päätarinaa.
2. **Yksi selkeä tietolähde:** pelin tilaa muutetaan vain yhdestä paikasta, ja pelaajat sekä tekoäly näkevät maailman saman rajatun näkymän kautta.
3. **Turvallinen varapolku:** jos tekoälypalvelin ei ole päällä, peli toimii silti napeilla, kartalla ja valmiilla teksteillä. Jos puhepalvelu puuttuu, pelaaminen onnistuu kirjoittamalla.
4. **Tallennus ja palautus:** peli tallentaa automaattisesti kaiken omiin tiedostoihin. Jos viimeisin tallennus menee rikki, peli jatkaa automaattisesti edellisestä ehjästä versiosta.

## Miten toimivuutta on varmistettu

- **Automaattiset testit:** säännöt, tarinoiden muoto, huoneen hallinta ja näkyvyys tarkistetaan koneellisesti.
- **Outojen tekojen koe:** peliä koetellaan 50 oudolla pelaajan teolla oikeaa tekoälymallia vastaan, jotta nähdään miten se reagoi yllätyksiin.
- **Taistelujen tasapaino:** simulaatio pelaa taisteluja läpi sekä aloittelijan että taitavan pelaajan tahtiin kolmella vaikeustasolla.
- **Selaintestaus:** koko tarina ajetaan alusta loppuun oikeassa selaimessa.
- **Peliloki:** jokaisesta illasta jää loki toistoista, hitaista vastauksista, virheistä ja pelaajan omista huomioista, jotta parannukset perustuvat todellisiin ongelmiin.

## Mitä peli ei vielä osaa

- Tuodun hahmon erikoisloitsut ja piirteet, joita peli ei vielä tunne, näytetään lomakkeella erikseen merkittynä, ja ne ratkaistaan pöydässä ihmisten kesken.
- Kertoja voi joskus mainita lavasteita, joita ei näy kartalla. Niitä voi tutkia sanoin, mutta niistä ei löydy peliesineitä.
- Kahden eri tietokoneen välistä peliä ei ole vielä testattu kahdella oikealla koneella.
