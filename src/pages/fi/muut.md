---
layout: ../../layouts/Tapaus.astro
title: "Pelit ja muut työt"
sivuOtsikko: "Älyseinäpelit ja muut työt"
lang: fi
kuvaus: "Viiden pelin kokonaisuus koulun älyseinälle, PC-pelikoe paikallisella tekoälyllä ja CS2-karttavalintatyökalu."
faktat:
  - otsikko: "Älyseinäpelit"
    arvo: "5 pelin kokonaisuus"
  - otsikko: "Hedelmäpelin testit"
    arvo: "917 automaattista testiä"
  - otsikko: "PC-pelikoe"
    arvo: "97 yhdistettyä muutosta, 172 testitiedostoa"
  - otsikko: "Oma AI-roolipeli"
    arvo: "Luolamestari omalla sivullaan"
    href: "/fi/luolamestari"
---

## Viisi peliä koulun älyseinälle

Koulun viisimetriselle älyseinälle tarvittiin liikunnallisia ja hauskoja pelejä, mutta valmiit pelit olivat koululle liian kalliita. Rakensin tutkimusapulaisena LUT-yliopiston hyvinvointialan hankkeessa kokonaisen pelisarjan, ja laajennan sitä nyt **viiden eri pelin** valikoimaksi:

1. **Smoothie Simulator (hedelmäpeli):** pelaajat viiltävät hedelmiä kahtia seinää pyyhkäisemällä ja väistelevät pommeja. Peli mukautuu taitotasoon, näyttää päivän ja kaikkien aikojen ennätykset, ja sitä on varmistettu 917 automaattisella testillä.
2. **Piirtoseinä (Hohtobong):** yhden sormen piirtopeli isolle kosketusseinälle. Mukana on kahdeksan väriä, eri pensselikokoja, kumoa ja palauta -toiminnot sekä mahdollisuus tallentaa valmis piirros kuvana USB-tikulle.
3. **Linnapuolustus:** toiminnallinen tornipuolustuspeli 20 aallolla ja viidellä tornityypillä. Pelaajat torjuvat vihollisia koskettamalla ja rakentavat puolustustorneja. Pelin tasapaino on testattu simulaatioilla: pelkät tornit eivät voita, vaan seinällä pitää liikkua itse.
4. **WallArcade (työn alla):** vauhdikas kiekkopeli, joka tukee sekä yksinpelin harjoittelua että kaksinpeliä samoilla kosketusratkaisuilla.
5. **Viides älyseinäpeli (rakenteilla):** pelisarja kasvaa viiteen peliin samalla yhteisellä kosketus- ja käynnistyspohjalla, jotta koulu voi avata ja sulkea pelejä helposti ilman teknistä apua.

**Miten kosketusongelma ratkaistiin?** Seinätoimittajan oma ohjelmisto lisäsi kosketukseen liikaa viivettä ja tunnisti sormen sijaan lähinnä kämmenen. Rakensin oman syötekäsittelyn ja testasin noin 50 eri tapaa pienentää viivettä ennakoimalla liikkeen suuntaa.

**Käytännön opetus koulussa:** testasin pelit oikeassa opetustilassa ja ratkoin muun muassa kaapeli- ja tunnistusongelmia rajallisella testiajalla. Opetin pelien käytön 13 nuorelle ja koulun digitukihenkilölle. Kaikissa peleissä on sama helppo poistumistapa (sormi hetkeksi oikeaan yläkulmaan), ja ne palaavat automaattisesti alkuvalikkoon, kun kukaan ei pelaa.

## PC-peli: tekeekö oma tekoäly pelin alusta loppuun? (Bonkkailua)

Kokeilin, pystyykö omalla koneella ajettava tekoäly tekemään pelattavan 3D-pelin alusta loppuun, kun annan itse vain idean, tärkeimmät linjaukset ja työkalut pelimoottorin ja 3D-mallinnuksen käyttöön.

**Tulos:** aluksi karkea, mutta nyt toimii (97 hyväksyttyä muutosta ja 172 testitiedostoa). Samalla opin, miten pelin testausta kannattaa automatisoida, ja samat opit siirtyivät muihinkin projekteihini. Projekti on tällä hetkellä tauolla isompien töiden viedessä ajan.

## CS2-karttavalintatyökalu

Kilpailullisessa Counter-Strike 2 -pelissä joukkueet poistavat vuorotellen karttoja ennen ottelua. Tein työkalun, joka vertaa vastustajan vahvoja ja heikkoja karttoja omaan joukkueeseen ja ehdottaa järkevän poistojärjestyksen päivittyen livenä valinnan aikana.

Sama periaate kuin kaikissa muissa töissä: **päätös tiedosta, ei tuntumasta.**
