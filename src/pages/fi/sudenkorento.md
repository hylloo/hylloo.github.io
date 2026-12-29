---
layout: ../../layouts/Tapaus.astro
title: "Sudenkorento"
lang: fi
kuvaus: "Tietosuojalähtöinen työkuormituksen ja palautumisen tekoälyalusta: GDPR/AI Act -hallinta, työnantajaeristys, paikallinen GX10-inferenssi ja walk-forward-validointi."
---

# Sudenkorento: tietosuojalähtöinen työkuormituksen tekoälyalusta

**Rooli:** tekninen vastaava arkkitehtuurista, tietosuojarakenteesta, dataputkista ja AI-reitityksestä. **Mittakaava:** 420 PR:ää (367 yhdistetty), 308 automaattista testitiedostoa. **Tila:** valmistelu 10–15 osallistujan pilotille (tammikuu 2027).

## Ongelma

Hyvinvointialan yritys halusi auttaa työntekijöitä ymmärtämään kuormitustaan ja palautumistaan Polar-kellon datan ja tekoälyavustajan avulla. Koska työntekijöiden terveystieto kuuluu sekä GDPR:n erityisiin henkilötietoryhmiin että Suomen työelämän tietosuojalain (759/2004) piiriin, raa'an päiväkohtaisen mittausdatan lähettäminen ulkoisiin pilvi-LLM-rajapintoihin tai näkyminen esimiehille ei ollut hyväksyttävää.

## Tietosuoja- ja regulaatioarkkitehtuuri (ADR-0005)

- **Oikeusperuste ja dokumentaatio:** aidosti vapaaehtoinen, nimenomainen suostumus (`GDPR 6(1)(a) + 9(2)(a)`), DPIA-luonnos (35 art.), käsittelyseloste (30 art.) ja EU:n AI Actin lukutaito- ja avoimuusmerkinnät (4 ja 50 art.) laadittu ennen pilotin käynnistystä.
- **Tekninen työnantajaeristys:** työnantaja tai esimies ei pääse yksittäisen työntekijän tunnistettaviin terveys- tai kuormitustietoihin. Vienti- ja hallintarajapinnat pakottavat rooli- ja suostumusrajat, joita testataan synteettisillä käyttäjämatriiseilla.
- **Paikallinen terveystiedon käsittely:** raaka terveysdata, fysiologinen analyysi ja taustamuistin tiivistys ajetaan pakotetusti omilla GX10-palvelimilla. Jos käyttäjä valitsee chattiin pilvimallin, pilveen lähtee enintään brändätty, koostettu yhteenveto, ei koskaan päiväkohtaisia raakarivejä.
- **Kaupallisten lisenssien portti:** käyttöön sallitaan vain kaupallisesti vapaat mallit ja aineistot (Apache-2.0, MIT, CC-BY-4.0). Ei-kaupalliset tutkimuspainot ja datasetit on rajattu pois.

## Järjestelmäarkkitehtuuri

- **Web- ja reuna-alusta:** Next.js 16 ja React 19 Cloudflare Workersilla (`vinext`), D1 (data), R2 (tiedostot), KV (rate limit) ja Better Auth ylläpitäjän luomilla pilottitunnuksilla (ei itserekisteröitymistä tai vierastilejä).
- **Mittausintegraatio:** Polar AccessLink -synkronointi nimenomaisella suostumustarkistuksella ja rajapintavirheiden eristyksellä.
- **Kaksoisreitin AI-ohjaus:** sopimustestattu reititin pitää rajan paikallisen GX10-reitin ja valinnaisen pilviyhteenvedon välillä niin, että taustamuisti ja profiilipäivitykset pysyvät aina paikallisina chatin mallivalinnasta riippumatta.
- **Julkaisuturva:** Biome-tarkistukset, tiukka TypeScript-tarkistus, tuotanto-Worker-buildi ja 308 testitiedostoa ajetaan jokaisessa PR:ssä.

## Tilastollinen analyysi ja vuodoton validointi

Raakojen JSON-dumppien arvaamisen sijaan erillinen Python-analyysimoottori laskee rakenteiset havainnot pseudonymisoiduista päiväriveistä:

- **Oma liukuva perustaso:** 28 ja 60 vuorokauden liukuvat ikkunat robusteilla tunnusluvuilla (mediaani, MAD, IQR ja pienin merkitsevä muutos `SWC = 0,2 × robusti hajonta`).
- **Käyttöaikamaskit:** päivältä vaaditaan vähintään 80 % kattavuus moduulin mittareissa. Puuttuva tieto jää aina eksplisiittisesti puuttuvaksi (`missing`), ei nollaksi.
- **Päivän luotettavuusluokitus:** häiriöpäivät suljetaan pois perustasosta, mutta ne säilyvät näkyvillä aikajanalla, jotta poissuljettua päivää ei sekoiteta puuttuvaan.
- **Walk-forward-validointi ilman tietovuotoa:** kuiva-ajotyökalu (`relax_adapter.py`, testattu deterministisellä synteettisellä datalla CC-BY-4.0 RELAX-skeemalla) varmistaa piirreleikkauksen (enintään päivältä `D-1`), purge-välin koulutus- ja testilohkojen välissä sekä avaamattoman 14 päivän lockboxin lopullista pilottiarviota varten.

## Koodin ulkopuolella

Arkkitehtuurin ja toteutuksen rinnalla vastaan sidosryhmälinjauksista: aikajanoista, laitevalinnoista, pilotin valmiuskriteereistä, sääntelyedellytyksistä ja siitä, mitä yritykseltä tarvitaan missäkin vaiheessa.

## Mitä opin

Säännellyllä alalla tietosuojaa ei voi liimata PDF-liitteenä julkaisun kylkeen. Työnantajaeristys, suostumusmatriisit, lisenssiportit ja vuodoton validointi kuuluvat suoraan koodiin ja automaattisiin testeihin.
