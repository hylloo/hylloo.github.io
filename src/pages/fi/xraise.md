---
layout: ../../layouts/Tapaus.astro
title: "XRAISE"
sivuOtsikko: "XRAISE: tekoälyvalmentaja nuorille"
lang: fi
kuvaus: "Tuotannossa oleva nuorten tekoälyvalmentaja: offline-turvaluokitus, koodissa valvottu attribuutiosääntö ja deterministinen faktatarkistus."
faktat:
  - otsikko: "Rooli"
    arvo: "Tekninen vastaava, LUT-yliopisto"
  - otsikko: "Mittakaava"
    arvo: "1 079 yhdistettyä PR:ää, 934 testitiedostoa"
  - otsikko: "Pääinferenssi"
    arvo: "Oma klusteri, pilvi varalla"
  - otsikko: "Tuotantopalvelu"
    arvo: "tyopaja.xraise.fi"
    href: "https://tyopaja.xraise.fi"
---

## Ongelma

XRAISE (EU-rahoitteinen, 2026–2028) valmentaa 18–29-vuotiaita eteläkarjalaisia nuoria tekoälyn ja XR:n avulla kohti työtä tai opiskelua. Tarvittiin suomenkielinen työpaja, jossa nuori käy tekoälyn kanssa ohjatun keskustelun omista vahvuuksistaan ja valmentaja näkee jäsennellyn tuloksen oman keskustelunsa pohjaksi. Tekoäly ei korvaa valmentajaa.

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISEn valmennusreitti: viisi vaihetta, joista ensimmäisessä nuori juttelee tekoälyn kanssa tai kysyy valmentajalta." /></a>
<figcaption>Nuoren valmennusreitti: viisi vaihetta tunnistamisesta jatkopolkuun. Valmentajalta voi kysyä missä vaiheessa tahansa.</figcaption>
</figure>

## Rajoitteet

- **Haavoittuvassa asemassa olevat käyttäjät:** kriisiviestin pitää laukaista deterministinen turvavastaus myös silloin, kun mallipalvelin on alhaalla.
- **Epäluotettava kielimalli:** malli voi jättää ohjeen huomiotta, keksiä faktoja tai palauttaa rikkinäistä rakenteista dataa.
- **Data omassa hallinnassa:** oletuksena malli ajetaan omalla raudalla, ja pilvi on vain varalla katkaisijan takana.
- **Jatkuva tuotanto:** palvelin päivittyy päähaarasta automaattisesti.

## Miten sovellus toimii

**Valmennusreitti.** Viisi vaihetta kuljettaa nuoren vahvuuksien tunnistamisesta toteutukseen ja jatkopolkuun. Tulevaisuuskortti kokoaa tulokset, ja koko matkasta syntyy raportti.

**Nuoren vastauksiin nojaavat työkalut.** CV-työkalu, saatekirje, työhaastattelun harjoittelu, yritysidean sparraus, pääsykokeisiin valmistautuminen ja ammattien tutkiminen. Lisäksi työkalupakki arvioiduista tekoälytyökaluista.

**Valmentajan näkymä.** Valmentaja näkee nuoren reitin, tulokset ja työkalujen käytön oman ohjauskeskustelunsa pohjaksi sekä avoimet työpaikat.

**Ryhmätyöpajat.** Ohjaaja avaa istunnon ja osallistujat liittyvät puhelimella QR-koodilla. Lopuksi syntyy yhteenveto ja palautekysely.

**Omat botit ja WebXR-haastattelu.** Valmentaja voi koota botin valmiista pohjasta ja jakaa linkin nuorille. WebXR-haastattelumoduuli (80 yhdistettyä PR:ää) on nyt integroitu suoraan päärepoon.

**Paikallinen puheentunnistus.** Viestit voidaan sanella, ja ääni pysyy omalla raudalla.

<div class="galleria">
<figure>
<a href="/kuvat/xraise-sparraus.webp"><img src="/kuvat/xraise-sparraus.webp" width="1600" height="900" alt="Yritysidean sparraus: tekoäly vastaa, ettei voi antaa varmaa lukua, lakia tai linkkiä, ja ohjaa Yritys-Suomeen tai verottajalle." /></a>
<figcaption>Yritysidean sparraus. Kun nuori kysyy lukua tai lakia, tekoäly ei keksi vastausta vaan ohjaa viralliseen lähteeseen.</figcaption>
</figure>
<figure>
<a href="/kuvat/xraise-cv.webp"><img src="/kuvat/xraise-cv.webp" width="1600" height="842" alt="CV-työkalu: kysymykset vasemmalla, CV:n esikatselu oikealla." /></a>
<figcaption>CV-työkalu. Nimet ja osoitteet poistetaan ennen kuin mitään lähtee laitteelta.</figcaption>
</figure>
</div>

## Arkkitehtuuri ja suojakaiteet

<div class="nosto">
  <span class="nosto-otsikko">Kehote ei ole koskaan tae</span>
  <p>Jokainen turvallisuuskriittinen sääntö on toteutettu deterministisessä TypeScript-koodissa ja automaattisissa testeissä, ei pelkissä kehotteissa. Kielimalli ehdottaa tekstiä tiukkojen tila-, skeema- ja attribuutiorajojen sisällä.</p>
</div>

- **Tekniikka ja tallennus:** Next.js 16, React 19, TypeScript, Tailwind, Zod ja Vitest (934 testitiedostoa: yksikkö-, skripti- ja Playwright e2e -testit). Työpajat on versioitu gitissä, ja istunnot sekä omat botit tallennetaan JSON-tiedostoihin ilman erillistä tietokantaa.
- **Deterministinen kulkumoottori:** koodi päättää kysymysbudjetin ja vaihevaihdot; istunto lukitsee työpajan version alussa, jotta muutos ei sotke keskeneräistä keskustelua.
- **Offline-turvaluokitus ennen mallia:** jokainen viesti kulkee paikallisen luokittimen läpi ennen mallikutsua. Se ei käytä mallia eikä verkkoa ja palauttaa aina saman vakioviestin myös täyden mallikatkon aikana.
- **Koodissa valvottu attribuutiosääntö:** ilmaisut kuten "mainitsit" sallitaan kooditasolla vain nuoren tässä istunnossa sanomille asioille; profiili- ja analyysitulkinnat ilmoittavat aina oman lähteensä.
- **Deterministinen faktatarkistus:** verkkovapaa arviointi vertaa tuotettuja väitteitä nuoren antamiin tietoihin ja erottaa kolme luokkaa (**kokemus**, **haave** ja **vaatimus**), jotta CV- ja valmennustyökalut eivät hallusinoi työnantajia tai tutkintoja.
- **Skeematarkistus ja katkaisija:** jäsennellyt vastaukset tarkistetaan tiukkoja skeemoja vasten, korjataan turvallisesti tai hylätään kokonaan. Oma klusteri ajetaan ensin, ja katkaisija suojaa palvelinta pilvivarapaluun aikana.
- **Tietoturva ja julkaisu:** 15 dokumentoitua arkkitehtuuripäätöstä kattaa fail-closed-hallintatunnistuksen (HMAC-eväste ja suojafunktio, HTTP 503 ilman salaisuuksia), kovetetut PDF-lataukset ja automaattisen varmuuskopioinnin. Palvelu pyörii Dockerissa Cloudflare Tunnelin takana [agenttiputken](/fi/gx10-jarjestelma) kautta.

## Tulos

- Testattu oikeissa tilanteissa: pilotti Parikkalassa (4 × 2 h) ja työpaja 36 työllisyysalan ammattilaiselle (2 h)
- Puheentunnistus testattu melussa ja savon murteella kymmenen hengen pöydässä
- Asennettava puhelinsovellus (PWA), testattu Androidilla (mukana OnePlus Nord -laitekokeet) ja iOS:llä
- 1 079 yhdistettyä PR:ää ja 934 automaattista testitiedostoa jokaisen julkaisun suojana

## Mitä opin

Kun käyttäjä voi olla haavoittuvassa asemassa, kielimallia kohdellaan epäluotettavana riippuvuutena. Kriittinen reititys, tilasiirtymät, attribuutio ja turvavastaukset pidetään deterministisinä koodissa, ja vikatilat suunnitellaan ennen kehotteiden hiomista.
