---
layout: ../../layouts/Tapaus.astro
title: "Sudenkorento"
sivuOtsikko: "Sudenkorento: työhyvinvointia ilman yksityisyyden uhraamista"
lang: fi
kuvaus: "Työkuormituksen ja palautumisen alusta, jossa älykellon terveystiedot pysyvät omalla laitteistolla eikä työnantaja näe yksittäisen työntekijän lukuja."
faktat:
  - otsikko: "Rooli"
    arvo: "Tekninen vastaava (rakenne ja tietosuoja)"
  - otsikko: "Mittakaava"
    arvo: "367 tarkistettua muutosta, 308 testitiedostoa"
  - otsikko: "Terveysdatan käsittely"
    arvo: "Vain omilla koneilla"
  - otsikko: "Tila"
    arvo: "Valmistelu 10–15 hengen pilottiin (1/2027)"
---

## Mistä on kyse?

Hyvinvointialan yritys halusi auttaa työntekijöitä seuraamaan omaa kuormitustaan ja palautumistaan Polar-kellon tietojen ja tekoälyavustajan avulla. Terveystiedot ovat erityisen herkkiä, eikä raakaa mittausdataa saa lähettää ulkoisiin pilvipalveluihin eikä näyttää esimiehille.

## Tietosuoja on rakennettu itse palveluun

<div class="nosto">
  <span class="nosto-otsikko">Tietosuoja ei ole vain PDF-liite</span>
  <p>Työnantajan eristäminen työntekijän tiedoista, vapaaehtoinen suostumus ja paikallinen käsittely on rakennettu suoraan järjestelmään ja tarkistetaan automaattisilla testeillä joka ikisessä muutoksessa.</p>
</div>

- **Vapaaehtoinen suostumus:** kukaan ei liity mukaan pakosta, ja suostumus tarkistetaan ennen tietojen hakua kellosta.
- **Työnantaja ei näe yksilön lukuja:** järjestelmä estää teknisesti esimiestä tai ylläpitäjää näkemästä yksittäisen työntekijän terveys- tai kuormitustietoja. Tätä testataan keinotekoisilla testikäyttäjillä joka päivityksessä.
- **Raakatieto pysyy omalla koneella:** päiväkohtaiset mittaustiedot ja analyysi ajetaan omilla koneilla. Jos käyttäjä haluaa keskusteluun ulkoisen palvelun, sinne lähtee enintään yleinen yhteenveto, ei koskaan raakoja terveystietoja.
- **Vain vapaat kaupalliset lisenssit:** käytetään vain malleja ja aineistoja, joiden kaupallinen käyttö on selvästi sallittu.

## Miten analyysi pysyy rehellisenä?

Tekoäly ei saa arvata ihmisen vointia raaoista numerolistoista. Erillinen laskentaohjelma laskee jokaiselle käyttäjälle **oman liukuvan perustason** (28 ja 60 päivän ikkunoilla), jolloin vertailu tehdään aina ihmisen omaan normaaliin, ei muihin.

- **Puuttuva tieto jää puuttuvaksi:** jos kelloa ei ole pidetty ranteessa tarpeeksi päivän aikana (alle 80 % ajasta), päivää ei merkata nollaksi eikä sen anneta vääristää keskiarvoa.
- **Häiriöpäivät näkyvät erikseen:** poikkeuspäivät jätetään pois perustasosta, mutta ne näkyvät silti aikajanalla rehellisesti merkittyinä.
- **Ei kurkistamista tulevaisuuteen:** analyysiä testataan niin, että jokaisen päivän ennuste lasketaan vain aiemmin tiedossa olleesta datasta.

## Mitä opin?

Säännellyllä alalla laki ja tietosuoja eivät ole erillinen lakiosaston tarkistuslista lopussa. Ne ovat osa tuotteen perusrakennetta, ja parhaassa tapauksessa ne pystytään todistamaan koneellisilla testeillä joka päivä.
