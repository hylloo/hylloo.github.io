---
layout: ../../layouts/Tapaus.astro
title: "XRAISE"
lang: fi
kuvaus: "Tuotannossa oleva tekoälyvalmentaja nuorille: offline-turvaluokitus, kooditason attribuutiosääntö ja deterministinen faktatarkistus."
---

# XRAISE: tekoälyvalmentaja nuorille

**Rooli:** tekninen vastaava LUT-yliopiston EU-rahoitteisessa XRAISE-hankkeessa. Määrittelin, rakensin agenttien kanssa ja operoin tuotantopalvelua. **Aika:** syyskuu 2026 alkaen. **Mittakaava:** 1 231 PR:ää (1 079 yhdistetty), 934 automaattista testitiedostoa. **Livenä:** [tyopaja.xraise.fi](https://tyopaja.xraise.fi)

## Ongelma

XRAISE (2026–2028) valmentaa 18–29-vuotiaita eteläkarjalaisia nuoria tekoälyn ja XR:n avulla kohti työtä tai opiskelua. Tarvittiin suomenkielinen työpaja, jossa nuori käy tekoälyn kanssa ohjatun keskustelun omista vahvuuksistaan ja valmentaja näkee jäsennellyn tuloksen oman keskustelunsa pohjaksi. Tekoäly ei korvaa valmentajaa.

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISEn valmennusreitti: viisi vaihetta, joista ensimmäisessä nuori juttelee tekoälyn kanssa tai kysyy valmentajalta." /></a>
<figcaption>Nuoren valmennusreitti: viisi vaihetta tunnistamisesta jatkopolkuun. Valmentajalta voi kysyä missä vaiheessa tahansa.</figcaption>
</figure>

## Rajoitteet

- **Haavoittuvassa asemassa olevat käyttäjät:** kriisiviestin pitää laukaista deterministinen turvavastaus myös silloin, kun mallipalvelin on alhaalla.
- **Epäluotettava kielimalli:** malli voi jättää ohjeen huomiotta, keksiä faktoja tai palauttaa rikkinäistä JSON-dataa.
- **Data omassa hallinnassa:** oletuksena malli ajetaan omalla raudalla, pilvi on vain varalla katkaisijan takana.
- **Jatkuva tuotanto:** palvelin päivittyy `main`-haarasta automaattisesti.

## Miten sovellus toimii

**Valmennusreitti.** Viisi vaihetta kuljettaa nuoren vahvuuksien tunnistamisesta toteutukseen ja jatkopolkuun. Tulevaisuuskortti kokoaa tulokset, ja koko matkasta syntyy raportti.

**Nuoren vastauksiin nojaavat työkalut.** CV-työkalu, saatekirje, työhaastattelun harjoittelu, yritysidean sparraus, pääsykokeisiin valmistautuminen ja ammattien tutkiminen. Lisäksi työkalupakki arvioiduista tekoälytyökaluista.

**Valmentajan näkymä.** Valmentaja näkee nuoren reitin, tulokset ja työkalujen käytön oman ohjauskeskustelunsa pohjaksi sekä avoimet työpaikat.

**Ryhmätyöpajat.** Ohjaaja avaa istunnon ja osallistujat liittyvät puhelimella QR-koodilla. Lopuksi syntyy yhteenveto ja palautekysely.

**Omat botit ja WebXR-haastattelu.** Valmentaja voi koota botin valmiista pohjasta ja jakaa linkin nuorille. WebXR-haastattelumoduuli (`XRaise-VR-Agent`, 80 yhdistettyä PR:ää) on nyt integroitu päärepoon.

**Paikallinen puheentunnistus.** Viestit voidaan sanella, ja ääni pysyy omalla raudalla.

<div class="galleria">
<figure>
<a href="/kuvat/xraise-sparraus.webp"><img src="/kuvat/xraise-sparraus.webp" width="1600" height="900" loading="lazy" alt="Yritysidean sparraus: tekoäly vastaa, ettei voi antaa varmaa lukua, lakia tai linkkiä, ja ohjaa Yritys-Suomeen tai verottajalle." /></a>
<figcaption>Yritysidean sparraus. Kun nuori kysyy lukua tai lakia, tekoäly ei keksi vastausta vaan ohjaa viralliseen lähteeseen.</figcaption>
</figure>
<figure>
<a href="/kuvat/xraise-cv.webp"><img src="/kuvat/xraise-cv.webp" width="1600" height="842" loading="lazy" alt="CV-työkalu: kysymykset vasemmalla, CV:n esikatselu oikealla." /></a>
<figcaption>CV-työkalu. Nimet ja osoitteet poistetaan ennen kuin mitään lähtee laitteelta.</figcaption>
</figure>
</div>

## Arkkitehtuuri ja suojakaiteet

**Tekniikka.** Next.js 16, React 19, TypeScript, Tailwind, Zod ja Vitest (934 testitiedostoa: yksikkö-, skripti- ja Playwright e2e -testit). Työpajat on versioitu gitissä, ja istunnot sekä omat botit tallennetaan JSON-tiedostoihin ilman erillistä tietokantaa.

**Koodi ohjaa, malli tuo sisällön.** Deterministinen moottori päättää kysymysbudjetin ja vaihevaihdot; kielimalli ehdottaa tekstiä tiukkojen rajojen sisällä. Istunto lukitsee työpajan version, joten muutos ei sotke keskeneräistä keskustelua.

**Offline-turvaluokitus ennen mallia.** Jokainen viesti kulkee deterministisen luokittimen (`src/safety/pipeline.ts`) läpi ennen mallikutsua. Se ei käytä mallia eikä verkkoa ja palauttaa aina saman vakioviestin myös täyden mallikatkon aikana.

**Koodissa valvottu attribuutiosääntö (marraskuu 2026).** Kehote ei ole tae, joten `src/domain/attribuutio.ts` valvoo alkuperän kooditasolla: "mainitsit" sallitaan vain nuoren tässä istunnossa sanomille asioille, kun taas profiili- ja analyysitulkinnat kertovat oman lähteensä.

**Deterministinen faktatarkistus-eval (`src/ai/eval-package.faktat.ts`).** Verkkovapaa tarkistin vertaa tuotettuja väitteitä nuoren antamiin lähtötietoihin ja erottaa kolme luokkaa, jotta CV- ja valmennustyökalut eivät hallusinoi työnantajia tai tutkintoja: **kokemus**, **haave** ja **vaatimus**.

**Skeematarkistus ja katkaisija.** Jäsennellyt mallivastaukset validoidaan Zod-skeemoja vasten, korjataan turvallisesti tai hylätään fail-closed. Oma malli ajetaan ensin, ja katkaisija suojaa kaatunutta palvelinta pilvivarapaluun aikana.

**Kovennetut lataukset ja varmuuskopiot.** ADR-päätökset (0001–0015) kattavat fail-closed-hallintatunnistuksen (HMAC-eväste ja suojafunktio, HTTP 503 ilman salaisuuksia), kovetetut PDF-lataukset ja automaattisen varmuuskopioinnin sekä palautuksen.

**Julkaisu.** Docker ja Cloudflare Tunnel, automaattipäivitys `main`-haarasta ja omat CI-runnerit [agenttiputken](/fi/gx10-jarjestelma) kautta.

## Tulos

- Testattu oikeissa tilanteissa: pilotti Parikkalassa (4 × 2 h) ja työpaja 36 työllisyysalan ammattilaiselle (2 h)
- Puheentunnistus testattu melussa ja savon murteella kymmenen hengen pöydässä
- Asennettava puhelinsovellus (PWA), testattu Androidilla (mukana OnePlus Nord -laitekokeet) ja iOS:llä
- 1 079 yhdistettyä PR:ää ja 934 automaattista testitiedostoa jokaisen julkaisun suojana

## Mitä opin

Kun käyttäjä voi olla haavoittuvassa asemassa, kielimallia kohdellaan epäluotettavana riippuvuutena. Kriittinen reititys, tilasiirtymät, attribuutio ja turvavastaukset pidetään deterministisinä koodissa, ja vikatilat suunnitellaan ennen kehotteiden hiomista.
