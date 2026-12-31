---
layout: ../../layouts/Tapaus.astro
title: "Agenttiputki"
sivuOtsikko: "Miten rakennan tekoälyagenttien kanssa turvallisesti"
lang: fi
kuvaus: "Näin tekoälyapurit auttavat arjessa lukituissa hiekkalaatikoissa, automaattiset tarkistukset valvovat laatua ja minä teen jokaisen julkaisupäätöksen."
faktat:
  - otsikko: "Rooli"
    arvo: "Suunnittelija, valvoja ja julkaisija"
  - otsikko: "Mittakaava (4 kk)"
    arvo: "3 860 tarkistettua muutosta, 9 projektia"
  - otsikko: "Automaattiset testit"
    arvo: "2 699 testitiedostoa"
  - otsikko: "Peruutetut muutokset"
    arvo: "~0,1 % (4 pääprojektien muutoksesta)"
---

## Ongelma

Vedän yksin useita käytössä olevia palveluja. Tekoälyapurit auttavat kirjoittamaan rajattuja muutoksia nopeasti, mutta **pelkkään tekoälyn itsevarmuuteen ei voi luottaa**. Tarvitsin toimintatavan, jossa laatu perustuu koneellisiin tarkistuksiin ja selkeisiin rajoihin, ei lupauksiin.

## Miten yksi muutos kulkee ideasta käyttöön

1. **Selkeä tehtäväkortti:** jokainen työ kirjataan ensin tehtäväkortille (31.12.2026 tilanne: 1 455 valmiina ja 4 712 arkistoituna). Kortissa lukee, mitä tehdään, mistä tietää sen olevan valmis ja mitä työkaluja tekijä saa käyttää.
2. **Lukittu työtila:** apuri tekee työnsä omassa eristetyssä hiekkalaatikossaan. Sillä ei ole salasanoja, ei pääsyä muuttamaan julkista palvelua eikä vapaata pääsyä internetiin.
3. **Automaattiset tarkistukset:** muutos ei pääse eteenpäin ennen kuin ulkopuolinen tarkistus ajaa testit vanhaa luotettavaa versiota vasten. Näin muutos ei voi vahingossa heikentää omia testejään.
4. **Ristiintarkistus ja oma päätökseni:** erillinen tarkistaja käy läpi, mitä oikeasti muuttui. Lisäksi toinen, eri valmistajan paikallinen tekoäly etsii virheitä. Lopullisen hyväksyntäpäätöksen teen aina minä itse.
5. **Päivittäinen täysi tarkistus:** kerran päivässä koko järjestelmä testataan läpi alusta loppuun, ja jos jokin yllättäen rikkoontuu, ongelma jäljitetään ja perutaan nopeasti.

## Mitä opin käytännön testeissä?

- **Oma kevyt seulonta-apuri:** opetin oman kevyen tekoälyn seulomaan yleisiä virheitä, sisäisten tietojen vuotoja ja vaarallisia komentoja sekunnin murto-osassa ennen isompaa tarkistusta.
- **Turva-auditoinnista pysyvät rajat:** kun huomasin, että apuri pystyi oikoreitin kautta kurkistamaan kiellettyyn tiedostoon, en lisännyt pelkkää kieltoa ohjeeseen. Siirsin avaimet kokonaan toiseen paikkaan ja tukin reitin niin, ettei se ole enää teknisesti mahdollinen.
- **Yhteinen jarru hätätilanteisiin:** kun yksi tietokantavirhe kaatoi monta rinnakkaista ajoa peräkkäin, lisäsin järjestelmään automaattisen jarrukytkimen. Jos viisi eri tehtävää kaatuu lyhyessä ajassa, uudet ajot pysähtyvät ja odottavat tarkistusta.
- **Oikea puhelimien rääkkitesti:** ennen julkaisua rinnakkaiset virtuaaliset puhelimet näpyttelevät palvelua, yrittävät tuplalähetyksiä ja palaavat takaisin kesken latauksen, jotta jumit ja rikkinäiset napit löytyvät ennen oikeita käyttäjiä.

## Pääperiaate

Tekoälyn luotettavuus on **järjestelmän ominaisuus, ei yhden mallin taika**. Suurin osa virheistä syntyy epäselvästä tehtävästä tai liian vapaasta työympäristöstä. Kun rajat ovat selkeät ja tarkistukset automaattisia, rutiinityö nopeutuu ilman, että laatu laskee.

Katso myös, miten päivitän tätä kokonaisuutta parhaillaan: [Oma järjestelmä v2](/fi/jarjestelma-v2).
