---
layout: ../../layouts/Tapaus.astro
title: "Oma järjestelmä v2"
sivuOtsikko: "Oma järjestelmä päivittyy versioon 2"
lang: fi
kuvaus: "Tilannekatsaus 31.12.2026: tietokoneen ja puhelimen yhteinen päätöslista ja rehellinen tilaseuranta."
faktat:
  - otsikko: "Päivitetty"
    arvo: "31.12.2026"
  - otsikko: "Työkortit"
    arvo: "1 455 valmista, 4 712 arkistoitua"
  - otsikko: "Automaattitestit"
    arvo: "878 testitiedostoa"
  - otsikko: "Seuraavaksi"
    arvo: "Aalto 3 ja S25-puhelintesti"
---

<figure class="kuva">
<img src="/kuvat/card-v2.jpg" width="1280" height="720" alt="Kuvitus: tietokone ja puhelin yhteisellä päätöslistalla." />
</figure>

Tavoite on yksinkertainen: **tietokoneella ja Samsung Galaxy S25 -puhelimella on yksi ja sama päätöslista**, eikä mitään merkitä valmiiksi ennen kuin se on oikeasti testattu.

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Versio 2 tilanne">
  <table>
    <thead>
      <tr>
        <th scope="col">Vaihe</th>
        <th scope="col">Mitä se parantaa</th>
        <th scope="col">Tila 31.12.2026</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Aalto 1: Turvarajat</th>
        <td>Varmistaa hyväksyjät ja estää päällekkäiset päätökset.</td>
        <td><span class="tila-pill tila-ok">Valmis päähaarassa</span></td>
      </tr>
      <tr>
        <th scope="row">Aalto 2: Yhteinen näkymä</th>
        <td>Sama "Odottaa sinua" -lista ja selkeä ristiriitojen ratkaisu.</td>
        <td><span class="tila-pill tila-ok">Valmis päähaarassa</span></td>
      </tr>
      <tr>
        <th scope="row">Aalto 3: Luotettavuus</th>
        <td>Erottaa vanhan tiedon tyhjästä listasta ja sitoo testit samaan versioon.</td>
        <td><span class="tila-pill">Odottaa katselmointia</span></td>
      </tr>
      <tr>
        <th scope="row">Asennus käyttöön</th>
        <td>Päivityksen käyttöönotto varmuuskopion kanssa.</td>
        <td><span class="tila-pill tila-vanha">Odottaa omaa lupaa</span></td>
      </tr>
      <tr>
        <th scope="row">Puhelintesti (S25)</th>
        <td>Testaus oikealla puhelimella arjen tilanteissa.</td>
        <td><span class="tila-pill tila-vanha">Ei vielä tehty</span></td>
      </tr>
    </tbody>
  </table>
</div>

Pidän neljä tilaa erillään: **kirjoitettu**, **hyväksytty**, **asennettu** ja **testattu oikealla laitteella**.
