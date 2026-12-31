---
layout: ../../layouts/Tapaus.astro
title: "Pelit ja muut työt"
sivuOtsikko: "Älyseinäpelit ja muut työt"
lang: fi
kuvaus: "WallArcade-kokonaisuuden viisi älyseinäpeliä samasta valikosta, Smoothie Simulator, PC-pelikoe paikallisella tekoälyllä ja CS2-karttavalintatyökalu."
faktat:
  - otsikko: "WallArcade"
    arvo: "5 peliä samasta valikosta"
  - otsikko: "Smoothie Simulator"
    arvo: "917 automaattista testiä"
  - otsikko: "PC-pelikoe"
    arvo: "97 yhdistettyä muutosta, 172 testitiedostoa"
  - otsikko: "Oma AI-roolipeli"
    arvo: "Luolamestari omalla sivullaan"
    href: "/fi/luolamestari"
---

## Viisi älyseinäpeliä samasta valikosta (WallArcade)

Koulun viisimetriselle älyseinälle tarvittiin liikunnallisia pelejä, mutta valmiit pelit olivat koululle liian kalliita. Rakensin **WallArcade**-kokonaisuuden, jossa viisi erilaista peliä käynnistyy yhdestä yhteisestä valikosta ilman ylimääräistä säätöä:

1. **Wall Hockey (ilmakiekko):** yksin tietokonetta vastaan tai kaksinpeli. Nopea liikkeeseen perustuva klassikko koko seinän leveydeltä.
2. **Wall Climb (seinäkiipeily):** kiivetään kahdella kädellä karkuun nousevaa laavaa. Pelattavissa yksin, yhdessä (2–3 pelaajaa) tai kisana (2–3 pelaajaa). Yksi käsi yksin kantaa vain puolella teholla, ja kultaisista paripisteistä ponnistetaan molemmilla käsillä yhtä aikaa.
3. **Castle Defence (Linnapuolustus):** kuusi karttaa ja kiihtyvä puolustustaistelu yksin, yhteistyönä (2–3 pelaajaa) tai vastakkain (2 pelaajaa). Aalto 5 avaa seuraavan kartan, ja loppumyrsky pitää huolen, ettei yksi peli veny yli viiden minuutin. Jokainen kartta tarkistetaan automaattisesti niin, että jokaista tuloa voi puolustaa ja jokainen torni ylettyy reitille.
4. **Drawing Wall (Piirtoseinä):** yksin tai yhdessä (2–3 pelaajaa). Kymmenen työkalua, värityskuvat, oma väri liukuväripaletista, kumoa ja toisto. Kangas on läpinäkyvä ja värityssivu sen alla, joten pyyhin ja sivun vaihto eivät riko toisiaan.
5. **Wall Beat (rytmiseinä):** toimii pelkällä käden vedolla, koska seinä tunnistaa vedon paremmin kuin napautuksen. Yksin, yhteistyönä tai vastakkain. Ensimmäisellä sivulla on kymmenen vapaasti lisensoitua electro- ja future bass -kappaletta, ja toisella sivulla kymmenen vanhaa sävelmää oikeiden soittimien äänitteillä.

Lisäksi kokoelman rinnalla on erillinen pääpeli **Smoothie Simulator** (hedelmäpeli), jossa pelaajat viiltävät hedelmiä kahtia ja väistelevät pommeja (päivän ja kaikkien aikojen ennätykset, 917 automaattista testiä).

## Miten pelit kestävät oikean kouluseinän?

Oikea seinäanturi ei ole täydellinen: se hukkaa käden muutaman sekunnin välein ja antaa palatessa uuden tunnisteen. Lisäksi lattianrajan napit jäivät koulutestissä lasten ulottumattomiin.

- **Katkosten paikkaus:** yhteinen käsien seurantakerros paikkaa hetkelliset katkokset, joten peli näkee ehjän käden. Kiipeilyssä hetkeksi kadonnut käsi pysyy otteessa, jotta pelaaja ei putoa anturin takia.
- **Testaus häiriösignaalilla:** kaikkia pelejä koetellaan automaattisesti oikean anturin kaltaisella signaalilla, jossa kädet katoavat, palaavat uusina, kulkevat jäljessä ja tuottavat haamukosketuksia.
- **Säädettävissä ilman uutta päivitystä:** pitoajat, herkkyys ja kalibrointi löytyvät suoraan asetustiedostosta. Alle 17 prosentin korkeudelle ei laiteta nappeja ollenkaan.
- **Tilanteen mukaan elävä musiikki:** kiipeilyssä, linnassa ja piirtoseinällä musiikki reagoi jännitykseen kolmena kerroksena (pohja, toiminta ja huippu). Tauolla soi vain rauhallinen pohja.
- **Kenttätyö ja opetus:** testasin pelit oikeassa opetustilassa ja opetin käytön 13 nuorelle ja koulun digitukihenkilölle.

## PC-peli: tekeekö oma tekoäly pelin alusta loppuun? (Bonkkailua)

Kokeilin, pystyykö omalla koneella ajettava tekoäly tekemään pelattavan 3D-pelin alusta loppuun, kun annan itse vain idean, tärkeimmät linjaukset ja työkalut pelimoottorin ja 3D-mallinnuksen käyttöön.

**Tulos:** aluksi karkea, mutta nyt toimii (97 hyväksyttyä muutosta ja 172 testitiedostoa). Samat testaus- ja työkalukäytännöt siirtyivät muihinkin projekteihini. Projekti on tällä hetkellä tauolla isompien töiden viedessä ajan.

## CS2-karttavalintatyökalu

Kilpailullisessa Counter-Strike 2 -pelissä joukkueet poistavat vuorotellen karttoja ennen ottelua. Tein työkalun, joka vertaa vastustajan vahvoja ja heikkoja karttoja omaan joukkueeseen ja ehdottaa järkevän poistojärjestyksen päivittyen livenä valinnan aikana.

Sama periaate kuin kaikissa muissa töissä: **päätös tiedosta, ei tuntumasta.**
