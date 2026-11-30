---
layout: ../layouts/Tapaus.astro
title: "XRAISE"
kuvaus: "Tekoälyvalmentaja, jonka kanssa nuori selvittää vahvuutensa ja seuraavan askeleen."
---

# XRAISE: tekoälyvalmentaja nuorille

**Rooli:** tekninen vastaava LUT-yliopiston XRAISE-hankkeessa. Määrittelin, rakensin agenttien kanssa ja
operoin palvelua. **Aika:** syyskuu 2026 alkaen. **Mittakaava:** 858 PR:ää, joista 793 yhdistetty,
541 testitiedostoa. **Livenä:** [tyopaja.xraise.fi](https://tyopaja.xraise.fi)

## Ongelma

XRAISE on EU:n rahoittama hanke (2026–2028), joka valmentaa 18–29-vuotiaita eteläkarjalaisia nuoria
tekoälyn ja XR:n avulla kohti työtä tai opiskelua. Tarvittiin suomenkielinen työpaja, jossa nuori käy
tekoälyn kanssa ohjatun keskustelun omista vahvuuksistaan ja valmentaja näkee tuloksen. Tekoäly ei korvaa
valmentajaa, vaan antaa hänelle pohjan.

<figure class="kuva">
<a href="/kuvat/xraise-polku.webp"><img src="/kuvat/xraise-polku.webp" width="1600" height="585" alt="XRAISEn valmennusreitti: viisi vaihetta, joista ensimmäisessä nuori juttelee tekoälyn kanssa tai kysyy valmentajalta." /></a>
<figcaption>Nuoren valmennusreitti: viisi vaihetta tunnistamisesta jatkopolkuun. Valmentajalta voi kysyä missä vaiheessa tahansa.</figcaption>
</figure>

## Rajoitteet

- **Käyttäjät ovat nuoria, osa haavoittuvassa asemassa:** kriisitilanne pitää tunnistaa aina, myös silloin,
  kun mallipalvelin on alhaalla.
- **Kielimalli ei ole luotettava:** se voi jättää ohjeen huomiotta, keksiä tai palauttaa rikkinäistä dataa.
- **Data pysyy omassa hallinnassa:** oletuksena malli ajetaan omalla raudalla, pilvi vain varalla.
- **Palvelu on tuotannossa koko ajan,** ja palvelin päivittyy mainista automaattisesti.

## Miten sovellus toimii

**Valmennusreitti.** Nuori etenee viisi vaihetta: tunnistaa vahvuutensa, syventää niitä, suunnittelee,
toteuttaa ja valitsee seuraavan askeleen. Jokaisessa vaiheessa hän voi jutella tekoälyn kanssa tai pyytää
valmentajan keskusteluun. Tulevaisuuskortti kokoaa vaiheiden tulokset yhteen. Koko matkasta syntyy
raportti.

**Työkalut.** CV-työkalu, saatekirje, työhaastattelun harjoittelu, yritysidean sparraus, pääsykokeisiin
valmistautuminen ja ammattien tutkiminen. Kaikki ne nojaavat nuoren omiin vastauksiin ja päätöksiin.
Lisäksi työkalupakki, johon on koottu arvioituja tekoälytyökaluja
opiskeluun ja työhön.

**Valmentajan näkymä.** Valmentaja näkee nuoren reitin, tulokset ja työkalujen käytön, ja saa niistä pohjan
omaan keskusteluunsa nuoren kanssa. Samassa näkymässä on avoimet työpaikat.

**Ryhmätyöpajat.** Ohjaaja avaa istunnon, ja osallistujat liittyvät puhelimella QR-koodilla. Ohjaaja näkee
osallistujat livenä, ja lopuksi istunnosta syntyy yhteenveto ja palautekysely.

**Omat botit.** Valmentaja voi koota uuden keskustelubotin valmiista pohjasta, kokeilla sitä esikatselussa
ja jakaa linkin nuorille.

**Puhe.** Viestin voi sanella. Puheentunnistus ajetaan omalla raudalla, joten ääni ei lähde ulkopuoliselle
palvelulle.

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

## Miten se on rakennettu

**Tekniikka.** Next.js, React ja TypeScript, ja syötteet tarkistetaan Zod-skeemoilla. Erillistä
tietokantaa ei ole: työpajojen sisältö on versioitu gitissä, ja istuntojen data tallennetaan tiedostoihin.

**Koodi ohjaa, malli tuo sisällön.** Työpajan kulkua ohjaa deterministinen moottori: se päättää, montako
kysymystä kysytään ja milloin vaihe vaihtuu. Kielimalli kirjoittaa vastaukset, mutta ei voi rikkoa
työpajan rakennetta. Istunto lukitsee työpajan version, joten muutos ei sotke kesken olevaa keskustelua.

**Turvallisuus ennen mallia.** Jokainen viesti luokitellaan ennen kuin se menee kielimallille. Luokittelu
ei käytä mallia eikä verkkoa, joten kriisitilanteessa nuori saa aina saman vakioviestin, vaikka
mallipalvelin olisi alhaalla.

**Rikkinäinen vastaus ei mene nuorelle.** Mallin jäsennelty vastaus tarkistetaan skeemaa vasten. Jos sitä
ei saa korjattua, palvelu epäonnistuu turvallisesti eikä näytä puolivalmista tulosta.

**Oma malli ensin, pilvi varalla.** Pyynnöt menevät ensin omalle mallipalvelimelle ja tarvittaessa
pilveen. Katkaisija estää, ettei kaatunutta palvelinta kuormiteta turhaan.

**Julkaisu.** Palvelu ajetaan Dockerissa, ja se näkyy internetiin Cloudflare Tunnelin kautta. Palvelin
päivittyy mainista automaattisesti, ja testit ajetaan jokaisessa PR:ssä. Koodin tekevät agentit
[agenttiputken](/gx10-jarjestelma) kautta.

## Tulos

- Testattu oikeissa tilanteissa: pilotti Parikkalassa (4 × 2 h) ja työpaja 36 työllisyysalan ammattilaiselle
  (2 h)
- Puhe toimii melussa ja savon murteella, ja se on testattu kymmenen hengen pöydässä, jossa kaikki puhuvat
  samaan aikaan
- Asennettava puhelinsovellus (PWA), testattu Androidilla ja iOS:llä
- Testit ja tarkistukset ajetaan jokaisessa PR:ssä omalla CI-palvelimella

## Mitä opin

Kun käyttäjä on haavoittuvassa asemassa, kielimallia kohdellaan epäluotettavana komponenttina. Kriittiset
päätökset tehdään deterministisesti, ja malli tuo sisältöä vain rajattuun kohtaan. Kun malli epäonnistuu,
palvelu toimii silti turvallisesti.
