---
layout: ../../layouts/Tapaus.astro
title: "Ovivalitsin"
sivuOtsikko: "Ovivalitsin: uusi ovi omaan talokuvaan sekunneissa"
lang: fi
kuvaus: "Mobiili- ja verkkosovellus (v2.0 julkaistu jälleenmyyjille), jossa ovitunnistus pyörii kokonaan käyttäjän omalla laitteella ilman palvelinkuluja."
faktat:
  - otsikko: "Tila"
    arvo: "v2.0 julkaistu jälleenmyyjille"
  - otsikko: "Palvelinkustannus"
    arvo: "0 € / kuva (pyörii omalla laitteella)"
  - otsikko: "Tietosuoja"
    arvo: "Asiakkaan kuva ei lähde puhelimesta"
  - otsikko: "Mittakaava"
    arvo: "408 web- + 38 mobiilimuutosta"
---

## Mistä on kyse?

Oven ostajan on vaikea kuvitella, miltä uusi ulko-ovi näyttää omassa talossa. Ovivalitsimessa asiakas ottaa kuvan nykyisestä ovestaan, sovellus etsii oven neljä kulmaa, ja asiakas voi kokeilla eri ovimalleja, värejä, laseja, kahvoja, kehyksiä ja kätisyyttä heti omassa kuvassaan.

## Miksi se toimii näin hyvin?

- **Toimii kokonaan käyttäjän laitteella:** kuvantunnistus pyörii suoraan selaimessa tai puhelimessa. Palvelimelle ei kerry kalliita GPU-kuluja kampanjapiikeissä, ja vastaus tulee nopeasti myös heikommalla mobiiliyhteydellä.
- **Kuva ei koskaan lähde laitteelta:** asiakkaan talonkuva pysyy omassa puhelimessa, ellei käyttäjä itse päätä raportoida virheellistä tunnistusta.
- **Tutkimuksesta oikeaksi tuotteeksi:** työ alkoi yliopistoprojektina ja on nyt julkaistu jälleenmyyjien v2.0-työkaluna sekä rinnakkaisena mobiilisovelluksena.

<div class="galleria">
<figure>
<a href="/kuvat/ovi-sijoitus.webp"><img src="/kuvat/ovi-sijoitus.webp" width="1600" height="1000" alt="Ovivalitsimen sijoitusvaihe: tunnistetut oven kulmat näkyvät kuvassa, ja niitä voi hienosäätää." /></a>
<figcaption>Sovellus löytää oven kulmat automaattisesti, ja käyttäjä voi hienosäätää niitä sormella.</figcaption>
</figure>
<figure>
<a href="/kuvat/ovi-suunnittelu.webp"><img src="/kuvat/ovi-suunnittelu.webp" width="1600" height="1000" loading="lazy" alt="Ovivalitsimen suunnitteluvaihe: valittu uusi ovi asiakkaan kuvassa, mallit vasemmalla." /></a>
<figcaption>Uusi ovi sovitettuna asiakkaan omaan kuvaan (ensimmäinen versio).</figcaption>
</figure>
<figure class="leve">
<a href="/kuvat/ovi-v2.webp"><img src="/kuvat/ovi-v2.webp" width="1600" height="707" loading="lazy" alt="Ovivalitsin v2: musta ovi muokattuna talon kuvaan, oikealla valinnat mallille, värille, lasille, kahvalle ja kehyksille." /></a>
<figcaption>Versio 2.0: malli, väri, lasi, kahva, kehykset, sisävalo ja kätisyys yhdessä näkymässä.</figcaption>
</figure>
</div>

## Miten tunnistus toimii arkikielellä?

Valmiit suuret tekoälymallit olivat joko liian raskaita tavalliselle puhelimelle tai liian epätarkkoja mittasuhteisiin. Siksi opetin oman pienen tunnistusketjun 250–300 oikealla ovikuvalla ja keinotekoisilla esimerkeillä:

1. **Etsii oven ensin koko kuvasta**, kuten ihminen katsoisi talon julkisivua.
2. **Zoomaa lähemmäs oveen** ja tarkentaa neljä kulmaa paikoilleen.
3. **Suoristaa näkymän** niin, että uusi ovi istuu luonnollisessa perspektiivissä.
4. **Tarkistaa oman tuloksensa:** erillinen varmistusvaihe hylkää epävarmat tunnistukset ennen kuin niitä näytetään asiakkaalle. Se nappasi 11 kahdestatoista vakavasta virheestä pienellä testiaineistolla.
5. **Mukautuu puhelimen nopeuteen:** mobiilisovellus käyttää automaattisesti kevyempää mallia vanhemmalla puhelimella ja tarkempaa mallia tehokkaammalla laitteella.

## Miten laatu ja toistettavuus varmistetaan?

Kerran hyvä mittaustulos katosi seuraavana päivänä samalla komennolla. Syyksi paljastui, että tallessa oli eri versio mallitiedostosta kuin mittauksessa. Siitä lähtien jokainen julkaistu malli lukitaan sormenjäljellä (tarkistussummalla), ja jokainen tärkeä testi ajetaan kolmesti peräkkäin identtisen tuloksen varmistamiseksi.

**Käytännön parannukset v2.0:ssa:** sisävalon esikatselu, selkeä merkki siitä onko mitta arvioitu vai varmistettu, isommat ja helpommin painettavat kosketusalueet, kuvan automaattinen kääntö sekä selkeä tallennuskuittaus.

## Tulos ja oppi

- Oven mittojen tyypillinen virhe oli noin 5 cm oikeilla puhelinkuvilla.
- Pienet, yhteen tehtävään opetetut mallit yhdistettynä selkeään geometriaan voittavat puhelimessa yhden raskaan tekoälymallin.
- Ja kun kuvankäsittely alkaa vääristää oikean tuotteen mittasuhteita, tarkat katalogikuvat voittavat luovan kuvanmuokkauksen joka kerta.
