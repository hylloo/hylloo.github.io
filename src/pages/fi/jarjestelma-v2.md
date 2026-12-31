---
layout: ../../layouts/Tapaus.astro
title: "Oma järjestelmä v2"
sivuOtsikko: "Oma järjestelmä päivittyy versioon 2"
lang: fi
kuvaus: "Tilannekatsaus 31.12.2026: miten tietokoneen ja puhelimen yhteinen päätösketju ja luotettavat tarkistusportit etenevät."
faktat:
  - otsikko: "Päivitetty"
    arvo: "31.12.2026"
  - otsikko: "Yhteiset työkortit"
    arvo: "1 455 valmista, 4 712 arkistoitua"
  - otsikko: "Automaattitestit"
    arvo: "878 testitiedostoa tässä järjestelmässä"
  - otsikko: "Seuraava virstanpylväs"
    arvo: "Aalto 3 ja oikea puhelintesti"
---

## Miksi versio 2 tehdään?

Oma arjen ohjausjärjestelmä (Hermes Desktop ja Mobile) on kasvanut suureksi: mukana on 42 hallintapaneelin lisäosaa, 45 roolikohtaista agenttiprofiilia, 59 automaattista silmukkaa ja 321 apuskriptiä. Versio 2:n tavoite on tehdä käytöstä rauhallisempaa, selkeämpää ja luotettavampaa niin, että **tietokoneella ja puhelimella (Samsung Galaxy S25) on yksi ja sama päätöslista** eikä mikään muutos voi näyttää valmiilta ennen kuin se on oikeasti todistettu.

## Neljä erillistä tilaa (rehellinen seuranta)

<div class="nosto">
  <span class="nosto-otsikko">Kirjoitettu ei tarkoita valmista</span>
  <p>Versio 2:ssa jokaisen parannuksen kohdalla pidetään tiukasti erillään neljä vaihetta, jotta mikään ei mene sekaisin:</p>
</div>

1. **Koodi kirjoitettu:** muutos on tehty ja odottaa tarkistusta.
2. **Hyväksytty päähaaraan:** automaattiset tarkistukset ovat menneet läpi ja muutos on hyväksytty mukaan.
3. **Asennettu koneelle:** muutos on oikeasti otettu käyttöön päivittäisessä ympäristössä.
4. **Todettu käytössä:** ominaisuutta on kokeiltu oikeassa arjessa ja oikealla puhelimella.

## Missä vaiheessa päivitys on (31.12.2026)

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Versio 2 päivityksen vaiheet">
  <table>
    <thead>
      <tr>
        <th scope="col">Kokonaisuus</th>
        <th scope="col">Mitä se parantaa käyttäjälle</th>
        <th scope="col">Tila 31.12.2026</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Aalto 1: Turvarajat ja eheys</th>
        <td>Varmistaa, kuka saa hyväksyä muutoksia, estää päällekkäiset päätökset ja pitää löydöskirjanpidon luotettavana.</td>
        <td><span class="tila-pill tila-ok">Hyväksytty päähaaraan</span></td>
      </tr>
      <tr>
        <th scope="row">Aalto 2: Yhteinen näkymä</th>
        <td>Sama "Odottaa sinua" -lista kaikissa näkymissä, selkeä ristiriitatilanteiden ratkaisu ja testiehdotusten tarkistus.</td>
        <td><span class="tila-pill tila-ok">Hyväksytty päähaaraan</span></td>
      </tr>
      <tr>
        <th scope="row">Aalto 3: Luotettavuus ja suojaus</th>
        <td>Erottaa vanhan tai rikkinäisen tietolähteen aidosti tyhjästä listasta, sitoo testit täsmälleen samaan versioon ja estää arvailun mallivalinnassa.</td>
        <td><span class="tila-pill">Odottaa katselmointia</span></td>
      </tr>
      <tr>
        <th scope="row">Käyttöönotto live-ympäristöön</th>
        <td>Uusien lisäosien ja tarkistusten vieminen päivittäiseen käyttöön varmuuskopion ja palautusmahdollisuuden kanssa.</td>
        <td><span class="tila-pill tila-vanha">Odottaa omaa lupaa</span></td>
      </tr>
      <tr>
        <th scope="row">Puhelintesti (Samsung Galaxy S25)</th>
        <td>Oikean arjen testaus fyysisellä puhelimella: yhteydet, ilmoitukset ja päätösten hyväksyntä liikkeellä.</td>
        <td><span class="tila-pill tila-vanha">Ei vielä tehty</span></td>
      </tr>
    </tbody>
  </table>
</div>

## Miten karsitaan turhaa monimutkaisuutta

Samaan aikaan v2:n kanssa tein kuusivaiheisen yksinkertaistamisen: vanhoja päällekkäisiä ohjeita ja käyttämättömiä silmukoita karsittiin, järjestelmän oikeat lukumäärät keskitettiin yhteen automaattisesti päivittyvään tilannekuvaan, ja jokaiselle tärkeälle rajalle lisättiin selkeät suojakytkimet.

Tärkein oppi päivityksessä: **hyvä työkalu ei piilota keskeneräisyyttä**. Jos jokin ei vielä ole asennettu tai testattu oikealla puhelimella, se sanotaan suoraan.
