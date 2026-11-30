---
layout: ../layouts/Tapaus.astro
title: "Ovivalitsin"
kuvaus: "Oven tunnistus puhelimen selaimessa, kuva ei lähde laitteelta."
---

# Ovivalitsin: tekoäly, joka toimii asiakkaan selaimessa

**Rooli:** tutkimus, määrittely, data ja testit; toteutus agenttien kanssa. **Aika:** prototyyppi
LUT-hankkeessa, v1 ja v2 asiakastoimeksiantona. **Mittakaava:** 402 PR:ää, 1 332 committia.

## Ongelma

Ovien ostajan pitää nähdä, miltä uusi ovi näyttää omassa talossa. Asiakas ottaa kuvan ulko-ovestaan,
tekoäly löytää oven kulmat, ja asiakas kokeilee eri malleja, värejä, laseja ja heloja omassa kuvassaan.

<div class="galleria">
<figure>
<a href="/kuvat/ovi-sijoitus.webp"><img src="/kuvat/ovi-sijoitus.webp" width="1600" height="1000" alt="Ovivalitsimen sijoitusvaihe: tunnistetut oven kulmat näkyvät kuvassa, ja niitä voi hienosäätää." /></a>
<figcaption>Tekoäly löytää oven kulmat, ja asiakas voi hienosäätää niitä.</figcaption>
</figure>
<figure>
<a href="/kuvat/ovi-suunnittelu.webp"><img src="/kuvat/ovi-suunnittelu.webp" width="1600" height="1000" loading="lazy" alt="Ovivalitsimen suunnitteluvaihe: valittu uusi ovi asiakkaan kuvassa, mallit vasemmalla." /></a>
<figcaption>Uusi ovi asiakkaan omassa kuvassa (v1).</figcaption>
</figure>
<figure class="leve">
<a href="/kuvat/ovi-v2.webp"><img src="/kuvat/ovi-v2.webp" width="1600" height="707" loading="lazy" alt="Ovivalitsin v2: musta ovi muokattuna talon kuvaan, oikealla valinnat mallille, värille, lasille, kahvalle ja kehyksille." /></a>
<figcaption>v2: malli, väri, lasi, kahva, kehykset ja kätisyys samassa näkymässä.</figcaption>
</figure>
</div>

## Rajoitteet

- **Kuva ei lähde laitteelta:** tunnistus ajetaan kokonaan selaimessa, ilman palvelinta.
- **Mallin pitää olla pieni:** puhelimen selain ei jaksa ajaa isoa mallia. Käytössä on kolme alle 20 Mt:n
  mallia.
- **Valmista ratkaisua ei ollut:** kävin alan tutkimukset ja valmiit mallit läpi kahteen kertaan, mutta
  yksikään malli ei ollut yhtä aikaa riittävän tarkka ja tarpeeksi pieni.
- **Valmiita ovikuvia ei ollut:** tein ovimallien kuvat itse käsin, koska kuvanmuokkaus tekoälyllä ei tuottanut
  riittävää laatua.

## Päätökset

**Oma data ja oma malli.** Rakensin oman aineiston ja koulutin mallit omilla kuvilla. Aineistossa on
250–300 kuvaa eri ovista ja eri tilanteista. Tunnistus on ketju, jossa pienet mallit hakevat ensin oven ja
sitten sen kulmat.

<figure class="kaavio">
<svg viewBox="0 0 480 680" role="img" aria-labelledby="tunnistus-otsikko">
<title id="tunnistus-otsikko">Tunnistusputki: puhelimen kuva, vaihe 1 hakee oven koko kuvasta, järkevyysportti, tarvittaessa osakuvahaku, vaihe 2 tarkentaa kulmat rajatusta alueesta, tulokset yhdistetään, kulmat sovitetaan oven reunoihin ja suoristetaan, tarkistuskerros hylkää epävarmat tulokset, ja lopputuloksena on neljä ovikulmaa.</title>
<defs><marker id="nuoli-tunnistus" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="20" y="10" width="285" height="52" rx="6"/>
<rect x="20" y="86" width="285" height="52" rx="6"/>
<rect x="20" y="162" width="285" height="52" rx="6"/>
<rect x="20" y="238" width="285" height="52" rx="6"/>
<rect x="335" y="238" width="135" height="52" rx="6"/>
<rect x="20" y="314" width="285" height="52" rx="6"/>
<rect x="20" y="390" width="285" height="52" rx="6"/>
<rect x="20" y="466" width="285" height="52" rx="6"/>
<rect x="20" y="542" width="285" height="52" rx="6"/>
<rect x="20" y="618" width="285" height="52" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#nuoli-tunnistus)">
<path d="M162,62 V84"/><path d="M162,138 V160"/><path d="M162,214 V236"/><path d="M162,290 V312"/><path d="M162,366 V388"/><path d="M162,442 V464"/><path d="M162,518 V540"/><path d="M162,594 V616"/>
<path class="paluu" d="M305,188 H402 V236"/>
<path class="paluu" d="M335,264 H307"/>
</g>
<g class="otsake">
<text x="36" y="32">Puhelimen kuva</text>
<text x="36" y="108">Vaihe 1: ovi koko kuvasta</text>
<text x="36" y="184">Löytyikö ovi?</text>
<text x="36" y="260">Vaihe 2: kulmat tarkemmin</text>
<text x="349" y="260">Osakuvahaku</text>
<text x="36" y="336">Yhdistäminen</text>
<text x="36" y="412">Reunasovitus</text>
<text x="36" y="488">Suoristus</text>
<text x="36" y="564">Tarkistuskerros</text>
<text x="36" y="640">Neljä ovikulmaa</text>
</g>
<g class="selite">
<text x="36" y="51">valokuva talosta, ei lähde laitteelta</text>
<text x="36" y="127">YOLO11s-pose, 640 × 640</text>
<text x="36" y="203">luottamus ≥ 0,30 ja järkevyysportti</text>
<text x="36" y="279">YOLO11s, 768 × 768, rajattu ovialue</text>
<text x="349" y="279">zoomatut osakuvat</text>
<text x="36" y="355">vaiheiden 1 ja 2 tulokset yhteen</text>
<text x="36" y="431">kulmat kiinni oven reunoihin, RANSAC</text>
<text x="36" y="507">pakopisteet ja pystysuoruus</text>
<text x="36" y="583">hylkää epävarmat ennen asiakasta</text>
<text x="36" y="659">ehdotus, jota asiakas voi säätää</text>
<text x="172" y="230">kyllä</text>
<text x="314" y="181">ei ovea tai pieni ovi</text>
</g>
</svg>
<figcaption>Tunnistusputki puhelimen selaimessa.</figcaption>
</figure>

<figure class="kaavio">
<svg viewBox="0 0 480 244" role="img" aria-labelledby="polku-otsikko">
<title id="polku-otsikko">Asiakkaan polku: kuva kamerasta tai tiedostosta, tunnistus selaimessa, kulmien sovitus, sijoitus ohitetaan kun tunnistus on varma, uusi ovi kuvaan reaaliaikaisesti ja valmis suunnitelma jakoon tilaustietojen kanssa.</title>
<defs><marker id="nuoli-polku" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="nuolenkarki" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g class="laatikot">
<rect x="10" y="10" width="200" height="56" rx="6"/>
<rect x="270" y="10" width="200" height="56" rx="6"/>
<rect x="10" y="94" width="200" height="56" rx="6"/>
<rect x="270" y="94" width="200" height="56" rx="6"/>
<rect x="10" y="178" width="200" height="56" rx="6"/>
<rect x="270" y="178" width="200" height="56" rx="6"/>
</g>
<g class="nuolet" marker-end="url(#nuoli-polku)">
<path d="M210,38 H268"/><path d="M370,66 V80 H110 V92"/><path d="M210,122 H268"/><path d="M370,150 V164 H110 V176"/><path d="M210,206 H268"/>
</g>
<g class="otsake">
<text x="26" y="34">1. Kuva</text>
<text x="286" y="34">2. Tunnistus selaimessa</text>
<text x="26" y="118">3. Kulmien sovitus</text>
<text x="286" y="118">4. Sijoitus ohitetaan</text>
<text x="26" y="202">5. Uusi ovi kuvaan</text>
<text x="286" y="202">6. Valmis suunnitelma</text>
</g>
<g class="selite">
<text x="26" y="54">kamera tai tiedosto</text>
<text x="286" y="54">ONNX Runtime WASM</text>
<text x="26" y="138">automaattinen, säädettävä</text>
<text x="286" y="138">kun tunnistus on varma</text>
<text x="26" y="222">reaaliaikainen renderöinti</text>
<text x="286" y="222">kuva ja tilaustiedot jakoon</text>
</g>
</svg>
<figcaption>Asiakkaan polku kuvasta valmiiseen suunnitelmaan.</figcaption>
</figure>

**Luku ei ole totta ennen kuin se toistuu.** Tarkistuskerroksen hyvä tulos katosi päivää myöhemmin: sama
komento antoi selvästi huonomman luvun. Selvitin syyn rivi riviltä. Gitissä oli eri mallitiedosto kuin se,
jolla luku oli mitattu. Palautin oikean mallin, ja luku toistui täsmälleen. Sen jälkeen jokaiseen mittaukseen
kirjataan mallitiedostojen tiivisteet, ja "portti läpi" -tulos ajetaan kolmesti ja sen pitää täsmätä
bitilleen. Tämä on nyt automaattinen testi.

**Mallikehitys erillään tuotteesta.** Kehitin tekoälyn eri versioita omassa repossaan natiivina
mobiilisovelluksena, jotta kokeilut eivät sekoitu asiakkaan sovellukseen. Tunnistuksen tulkintakoodi on
jaettu webin kanssa, joten sama malli antaa molemmissa saman tuloksen.

**Julkaisu ihmisen kautta.** Jokainen versio menee ensin testiympäristöön.

## Tulos

- Toimii puhelimen selaimessa ilman palvelinta, myös asennettavana sovelluksena (PWA), testattu Androidilla
  ja iOS:llä. Tavoite on, että se toimii myös noin kolme vuotta vanhalla puhelimella.
- Oven mitat arvioidaan kuvasta, mediaanivirhe noin 5 cm 23 oikealla puhelinkuvalla
- Tarkistuskerros: 11/12 katastrofivirhettä kiinni 8,8 %:n väärillä hälytyksillä (AUROC 0,95, 95 %:n
  luottamusväli 0,87–1,00, pieni otos)
- Tuotannossa, v2 julkaistaan jälleenmyyjille joulukuussa 2026
- Betatestaajina myyjiä, jotka käyttävät sovellusta asiakkaan kanssa. Heidän palautteestaan tulivat
  ominaisuudet ja käyttötilanteet, joita kehitys seuraa.

## Mitä opin

Opin kouluttamaan oman tekoälymallin ja parantamaan sitä versio versiolta. Opin myös, että monta pientä
mallia, joilla kullakin on oma tehtävänsä, toimii paremmin kuin yksi iso.

Pienellä aineistolla yksittäinen luku valehtelee helposti, joten raportoin luottamusvälin ja vaadin
toistettavuuden ennen kuin kutsun mitään tulokseksi. Ja paras ratkaisu ei aina ole tekoäly: ovikuvat syntyivät
parhaiten käsin.
