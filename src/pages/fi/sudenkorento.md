---
layout: ../../layouts/Tapaus.astro
title: "Sudenkorento"
sivuOtsikko: "Sudenkorento: tietosuojalähtöinen työkuormituksen tekoälyalusta"
lang: fi
kuvaus: "Työkuormituksen ja palautumisen alusta: Polar-data, GDPR- ja AI Act -hallinta, tekninen työnantajaeristys, paikallinen GX10-käsittely ja vuodoton validointi."
faktat:
  - otsikko: "Rooli"
    arvo: "Tekninen vastaava (arkkitehtuuri ja tietosuoja)"
  - otsikko: "Mittakaava"
    arvo: "367 yhdistettyä PR:ää, 308 testitiedostoa"
  - otsikko: "Terveysdatan laskenta"
    arvo: "Vain paikallinen GX10-klusteri"
  - otsikko: "Tila"
    arvo: "Valmistelu 10–15 hengen pilotille (1/2027)"
---

## Ongelma

Hyvinvointialan yritys halusi auttaa työntekijöitä ymmärtämään kuormitustaan ja palautumistaan Polar-kellon datan ja tekoälyavustajan avulla. Koska työntekijöiden terveystieto kuuluu GDPR:n erityisiin henkilötietoryhmiin ja Suomen työelämän tietosuojalain piiriin, raa'an päiväkohtaisen mittausdatan lähettäminen ulkoisiin pilvi-LLM-rajapintoihin tai näkyminen esimiehille ei ollut hyväksyttävää.

## Tietosuoja- ja regulaatioarkkitehtuuri

<div class="nosto">
  <span class="nosto-otsikko">Tietosuoja rakennetaan koodiin, ei vain PDF-liitteeksi</span>
  <p>Työnantajaeristys, suostumusportit, paikallinen terveystiedon käsittely ja kaupallisten lisenssien ehdot on koodattu suoraan reitityskerrokseen ja varmistettu automaattisilla sopimustesteillä jokaisessa PR:ssä.</p>
</div>

- **Oikeusperuste ja hallinta:** aidosti vapaaehtoinen, nimenomainen suostumus (GDPR 6 ja 9 art.), vaikutustenarviointi (DPIA), käsittelyseloste ja EU:n AI Actin lukutaito- sekä avoimuusmerkinnät (4 ja 50 art.) laadittu ennen pilotin käynnistystä.
- **Tekninen työnantajaeristys:** työnantaja tai esimies ei pääse yksittäisen työntekijän tunnistettaviin terveys- tai kuormitustietoihin. Vienti- ja hallintarajapinnat pakottavat rooli- ja suostumusrajat synteettisillä käyttäjämatriiseilla testattuna.
- **Paikallinen terveystiedon käsittely:** raaka terveysdata, fysiologinen analyysi ja taustamuistin tiivistys ajetaan pakotetusti omilla GX10-palvelimilla. Jos käyttäjä valitsee chattiin pilvimallin, pilveen lähtee enintään brändätty, koostettu yhteenveto, ei koskaan päiväkohtaisia raakarivejä.
- **Kaupallisten lisenssien portti:** käyttöön sallitaan vain kaupallisesti vapaat mallit ja aineistot (Apache-2.0, MIT, CC-BY-4.0). Ei-kaupalliset tutkimuspainot ja datasetit on rajattu pois.

## Järjestelmäarkkitehtuuri

- **Web- ja reuna-alusta:** Next.js 16 ja React 19 Cloudflare Workersilla, D1-tietokanta, R2-tiedostotallennus, KV-rajoitukset ja ylläpitäjän luomat pilottitunnukset (ei itserekisteröitymistä tai vierastilejä).
- **Mittausintegraatio:** Polar AccessLink -synkronointi nimenomaisella suostumustarkistuksella ja rajapintavirheiden eristyksellä.
- **Sopimustestattu kaksoisreititys:** pitää tiukan rajan paikallisen GX10-reitin ja valinnaisen pilviyhteenvedon välillä niin, että taustamuisti ja profiilipäivitykset pysyvät aina paikallisina chatin mallivalinnasta riippumatta.
- **Julkaisuturva:** muotoilutarkistukset, tiukka TypeScript-tarkistus, tuotanto-Worker-buildi ja 308 automaattista testitiedostoa ajetaan jokaisessa PR:ssä.

## Tilastollinen analyysi ja vuodoton validointi

Raakojen JSON-dumppien arvaamisen sijaan erillinen Python-analyysimoottori laskee rakenteiset havainnot pseudonymisoiduista päiväriveistä:

- **Oma liukuva perustaso:** 28 ja 60 vuorokauden liukuvat ikkunat robusteilla tunnusluvuilla (mediaani, absoluuttinen mediaanipoikkeama, kvartiiliväli ja pienin merkitsevä muutos robustista hajonnasta).
- **Käyttöaikamaskit:** päivältä vaaditaan vähintään 80 % kattavuus moduulin mittareissa. Puuttuva tieto jää aina eksplisiittisesti puuttuvaksi, ei nollaksi.
- **Päivän luotettavuusluokitus:** häiriöpäivät suljetaan pois perustasosta, mutta ne säilyvät näkyvillä aikajanalla, jotta poissuljettua päivää ei sekoiteta puuttuvaan.
- **Walk-forward-validointi ilman tietovuotoa:** deterministisellä synteettisellä datalla (CC-BY-4.0 RELAX-skeema) testattu kuiva-ajo varmistaa piirreleikkauksen edelliseen päivään, purge-välin koulutus- ja testilohkojen välissä sekä avaamattoman 14 päivän lockboxin lopullista pilottiarviota varten.

## Koodin ulkopuolella

Arkkitehtuurin ja toteutuksen rinnalla vastaan sidosryhmälinjauksista: aikajanoista, laitevalinnoista, pilotin valmiuskriteereistä, sääntelyedellytyksistä ja yhteistyön vastuunjaosta yrityksen kanssa.

## Mitä opin

Säännellyllä alalla tietosuoja ja vaatimustenmukaisuus kuuluvat arkkitehtuuriin ja testisarjaan. Työnantajaeristys, suostumusmatriisit, lisenssiportit ja vuodoton validointi muuttavat juridiset vaatimukset todennettaviksi ehdoiksi.
