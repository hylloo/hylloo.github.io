---
layout: ../../layouts/Tapaus.astro
title: "Ovivalitsin"
sivuOtsikko: "Ovivalitsin: itse koulutettu konenäkö selaimessa ja mobiilissa"
lang: fi
kuvaus: "Selaimen ja mobiilin ovivalitsin (v2.0 julkaistu jälleenmyyjille): omat ONNX-mallisarjat laitteella hintaan 0 €/pyyntö."
faktat:
  - otsikko: "Tila"
    arvo: "v2.0 julkaistu jälleenmyyjille"
  - otsikko: "Palvelininferenssi"
    arvo: "0 €/pyyntö (100 % laitteella)"
  - otsikko: "Mittakaava"
    arvo: "408 web-PR:ää + 38 mobiili-PR:ää"
  - otsikko: "Testitiedostot"
    arvo: "253 web + 39 mobiili"
---

## Ongelma

Ovien ostajan pitää nähdä, miltä uusi ovi näyttää omassa talossa ennen tilausta. Asiakas ottaa kuvan ulko-ovestaan, laitteella ajettava tekoäly löytää oven neljä kulmaa, ja asiakas kokeilee eri malleja, värejä, laseja, heloja, kehyksiä ja kätisyyttä reaaliajassa.

## Liiketoiminta- ja insinöörivaikutus

- **0 €/pyyntö palvelininferenssi:** tunnistus pyörii kokonaan asiakkaan selaimessa tai puhelimessa. Ei GPU-skaalauskuluja kampanjapiikeissä eikä kuvien lähetysviivettä mobiiliverkossa.
- **Kuva ei lähde laitteelta:** asiakaskuvat pysyvät paikallisesti. Opt-in-betatelemetria ei lähetä kuvia, ellei käyttäjä itse raportoi virheellistä mittausta.
- **Prototyypistä tuotantoon:** viety LUT-yliopiston tutkimusprototyypistä v1:n kautta jälleenmyyjien v2.0-tuotantoon sekä rinnakkaiseen React Native -sovellukseen.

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
<figcaption>v2.0: malli, väri, lasi, kahva, kehykset, sisävalo ja kätisyys samassa näkymässä.</figcaption>
</figure>
</div>

## Itse koulutettu malliperhe (web ja Pihla Mob)

Kaksi tutkimus- ja mallikatsausta osoitti, ettei yksikään valmis malli ollut yhtä aikaa tarpeeksi pieni vanhemmille puhelimille ja riittävän tarkka perspektiivisovitukseen. Kokosin 250–300 oikean ulko-oven kuvaa sekä HyperSim-synteettistä dataa ja koulutin oman ONNX-malliperheen:

<div class="taulu-kehys" tabindex="0" role="region" aria-label="Itse koulutetut Pihla- ja Pihla Mob -mallit">
  <table>
    <thead>
      <tr>
        <th scope="col">Mallitaso</th>
        <th scope="col">Arkkitehtuuri ja tarkkuus</th>
        <th scope="col" class="num">Koko</th>
        <th scope="col">Ajoympäristö ja rooli</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Web vaihe 1</th>
        <td>Oma YOLO11s-pose (640×640), FP16 ONNX</td>
        <td class="num">~19,7 Mt</td>
        <td>Selaimen oletus: oven ja neljän kulman tunnistus koko kuvasta</td>
      </tr>
      <tr>
        <th scope="row">Web vaihe 2</th>
        <td>Oma YOLO11s-tarkennin (768×768), FP16 ONNX</td>
        <td class="num">~19,7 Mt</td>
        <td>Selaimen oletus: kulmien tarkennus rajatusta ovialueesta</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Nano</th>
        <td>FP32 ja INT8 kvantisoitu ONNX</td>
        <td class="num">~3,2 Mt</td>
        <td>Sovelluksen sisäinen varamalli, kun laite ylittää 2 s budjetin</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Small (s)</th>
        <td>FP16 ONNX (640 / 768 pariteetti)</td>
        <td class="num">~19,7 Mt</td>
        <td>Mobiilin oletus; jaettu tulkintakoodi ja alle 2 px pariteetti webiin</td>
      </tr>
      <tr>
        <th scope="row">Pihla Mob Medium (m)</th>
        <td>FP16 ONNX SHA-256-manifestilla (OTA)</td>
        <td class="num">~40 Mt</td>
        <td>Ladataan vain, kun laitebenchmark todistaa s &lt; 400 ms ja m &lt; 800 ms</td>
      </tr>
      <tr>
        <th scope="row">Seuraava sukupolvi</th>
        <td>HyperSim YOLO26s-pose ja YOLO26s-seg, FP16 ONNX</td>
        <td class="num">~19–20,9 Mt</td>
        <td>12,98 px kulmavirhe (pose); valinnainen segmentointipolku</td>
      </tr>
      <tr>
        <th scope="row">4-luokan oviluokittelija</th>
        <td>Oma YOLO11s-cls (224×224), FP16 ONNX (RTX 5090)</td>
        <td class="num">Kevyt</td>
        <td>Erottaa levikkeet, pariovet, smyygit ja perusovet mittakorjaukseen</td>
      </tr>
      <tr>
        <th scope="row">Tarkistusportti</th>
        <td>17 piirteen logistinen luokittelija</td>
        <td class="num">Kevyt</td>
        <td>Hylkää epävarmat tulokset (LOO-AUROC 0,95, 11/12 katastrofivirhettä kiinni)</td>
      </tr>
    </tbody>
  </table>
</div>

Mobiilisovellus (React Native 0.87.1 ja ONNX Runtime Mobile) jakaa saman TypeScript-tulkin webin kanssa identtisten tulosten takaamiseksi. Kolmen näkökielimallin konsensukseen perustuva annotointisilmukka nopeuttaa uusien ovikuvien merkintää.

## Tunnistusputki

<figure class="kaavio">
<svg viewBox="0 0 480 680" role="img" aria-labelledby="tunnistus-otsikko">
<title id="tunnistus-otsikko">Tunnistusputki: puhelimen kuva, vaihe 1 hakee oven koko kuvasta, järkevyysportti, osakuvahaku, vaihe 2 tarkentaa kulmat, yhdistäminen, reunasovitus, suoristus, tarkistuskerros ja neljä ovikulmaa.</title>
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
<figcaption>Kaksivaiheinen tunnistusputki suoraan asiakkaan laitteella ONNX Runtimella.</figcaption>
</figure>

## Toistettavuus ja julkaisukuri

**Luku ei ole totta ennen kuin se toistuu.** Tarkistuskerroksen hyvä tulos katosi päivää myöhemmin samalla komennolla. Syyn jäljitys paljasti, että gitissä oli eri mallipainot kuin mittauksessa. Oikean tiedoston palautuksen jälkeen tulos toistui täsmälleen. Nykyään jokaiseen mittaukseen kirjataan mallien SHA-256-tiivisteet, ja porttitesti ajetaan kolmesti bitilleen samaa tulosta vaatien.

**v2.0-nostot.** Lisätty sisävaloesikatselu, selkeät mittojen varmuusmerkit (arvioitu vs. varmistettu), automaattinen karmi-, levike- ja pariovimittakorjaus, vähintään 44 px kosketusalueet, automaattinen kuvankäännön vahvistus sekä tallennuskuittaus. Julkaisut kulkevat testiympäristön kautta tarkistaen commit-tunnisteen, mallimanifestin ja 25 MiB kokorajan.

## Tulos

- Offline-valmis asennettava PWA, tavoitteena sujuvuus myös noin kolme vuotta vanhalla puhelimella
- 0 €/pyyntö palvelinpuolen inferenssikustannus; ei kuvien lähetystä palvelimelle
- Oven mittojen mediaanivirhe noin 5 cm 23 oikealla puhelinkuvalla
- Tarkistuskerros: 11/12 katastrofivirhettä kiinni 8,8 % väärillä hälytyksillä (AUROC 0,95, 95 % luottamusväli 0,87–1,00, pieni otos)
- v2.0 julkaistu jälleenmyyjille, ohjattuna betatestaavien myyjien palautteella

## Mitä opin

Monta pientä, rajattua mallia yhdistettynä geometriseen jälkikäsittelyyn voittaa mobiilissa yhden raskaan mallin. Pienellä aineistolla yksittäinen luku johtaa helposti harhaan, joten raportoin luottamusvälin ja vaadin bittitarkan toistettavuuden. Ja kun generatiivinen kuvanmuokkaus vääristää tuotteen mittasuhteita, käsin tehdyt katalogikerrokset voittavat ylivoimaisesti.
