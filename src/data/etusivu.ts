import type { Kieli } from "./reitit";

export type TyoKuvitus = "pipeline" | "v2" | "cluster" | "sudenkorento" | "luolamestari" | "other";

export interface Tyo {
  href: string;
  nimi: string;
  mita: string;
  tunniste: string;
  kuva?: { src: string; leveys: number; korkeus: number; rajaus?: string };
  kuvitus?: TyoKuvitus;
}

export interface Vaihe {
  nro: string;
  nimi: string;
  mita: string;
  jos: string;
  silloin: string;
}

export interface Kerros {
  nimi: string;
  mita?: string;
}

export interface EtusivuSisalto {
  lang: Kieli;
  kuvaus: string;
  iskulause: string;
  otsikko: string;
  luvut: { luku: string; selite: string }[];
  nytOtsikko: string;
  nyt: { missa: string; mita: string }[];
  taustaOtsikko: string;
  tausta: { missa: string; mita: string }[];
  tyotOtsikko: string;
  tyot: Tyo[];
  llmopsOtsikko: string;
  llmops: { mika: string; miten: string }[];
  turvarajatOtsikko: string;
  turvarajatAlku: string;
  turvarajatLoppu: string;
  vaiheet: Vaihe[];
  turvarajatTeksti: string;
  turvarajatLinkkiHref: string;
  turvarajatLinkkiTeksti: string;
  periaateOtsikko: string;
  periaateJohdanto: string;
  pyramidiAria: string;
  kerrokset: Kerros[];
  pinoOtsikko: string;
  pino: [string, string[]][];
  minustaOtsikko: string;
  minusta: string[];
}

export const ETUSIVU: Record<Kieli, EtusivuSisalto> = {
  en: {
    lang: "en",
    kuvaus:
      "I build practical AI services, smart-wall games, and reliable local systems: explained plainly through how they are used, how they work, and how quality is guaranteed.",
    iskulause: "“Let's make it work.”",
    otsikko: "Practical AI built so people can trust it.",
    luvut: [
      { luku: "6,200+", selite: "work cards tracked with clear acceptance checks (1,455 done)" },
      { luku: "3,860", selite: "reviewed changes shipped in 4 months (~0.1% had to be rolled back)" },
      { luku: "2,699", selite: "automated test files checking every change before release" },
      { luku: "0", selite: "open incoming ports on my private computers" },
    ],
    nytOtsikko: "What I am working on",
    nyt: [
      { missa: "XRAISE, LUT University", mita: "Technical lead for a career coaching service helping young adults map their strengths" },
      { missa: "Sudenkorento", mita: "Technical lead for a privacy-first workplace recovery service using smartwatch data" },
      { missa: "System v2 & Smart-wall games", mita: "Upgrading my control system to v2, building 5 smart-wall games, and developing Luolamestari" },
    ],
    taustaOtsikko: "Background",
    tausta: [
      { missa: "LUT University", mita: "Master's-level computer science courses while finishing my bachelor's degree; former research assistant in exergaming" },
    ],
    tyotOtsikko: "Projects and how they work",
    tyot: [
      {
        href: "/xraise",
        nimi: "XRAISE",
        tunniste: "Live service",
        mita: "An AI career coach for young adults. It asks guided questions, keeps answers grounded in what the user actually said, and uses fixed safety rules before any AI runs.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/door-visualizer",
        nimi: "Door Visualizer",
        tunniste: "v2.0 launched",
        mita: "Take a photo of your front door and preview new models right on your own phone or browser. Photos never leave the device, and there is zero server cost per picture.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "Privacy-first pilot",
        mita: "Helps employees understand workload and recovery from smartwatch data. Health data stays on private hardware, and employers can never view an individual's numbers.",
        kuvitus: "sudenkorento",
      },
      {
        href: "/luolamestari",
        nimi: "Luolamestari",
        tunniste: "Local AI game",
        mita: "A browser-based 3D roleplaying game where a local AI acts as storyteller and game master. It handles voices, music, and growing worlds, while strict game rules stop the AI from breaking the story.",
        kuvitus: "luolamestari",
      },
      {
        href: "/system-v2",
        nimi: "System v2 Upgrade",
        tunniste: "In progress, Dec 2026",
        mita: "Moving my daily AI workflow to version 2: one shared decision list across desktop and phone, clearer failure checks, and honest separation between finished code and tested hardware.",
        kuvitus: "v2",
      },
      {
        href: "/agent-pipeline",
        nimi: "How I Build With AI Agents",
        tunniste: "3,860 reviewed changes",
        mita: "Automated helpers draft changes inside locked workspaces, independent checks test them, and I make every single release decision myself.",
        kuvitus: "pipeline",
      },
      {
        href: "/cluster",
        nimi: "My Private Hardware",
        tunniste: "4 computers + workstation",
        mita: "Why I run AI on my own machines instead of sending private conversations and health data to external cloud services, and how I keep it fast and reliable.",
        kuvitus: "cluster",
      },
      {
        href: "/other",
        nimi: "Smart-wall Games & Other Work",
        tunniste: "5 wall games + 2 projects",
        mita: "WallArcade combines five games in one menu (Hockey, Climb, Castle Defence, Drawing Wall, Wall Beat), alongside Smoothie Simulator, an AI PC game test, and a CS2 veto tool.",
        kuvitus: "other",
      },
    ],
    llmopsOtsikko: "How I make sure things actually work",
    llmops: [
      { mika: "Plain rules before AI", miten: "Critical decisions like crisis responses, permissions, and game rules are handled by predictable code, never left to an AI's mood." },
      { mika: "Test before release", miten: "Every change goes through automated checks before it reaches users. If a check fails or breaks an old rule, the change is sent back." },
      { mika: "Keep private data at home", miten: "Sensitive health readings and youth coaching chats stay on my own computers with zero open incoming ports to the internet." },
      { mika: "Measure instead of guessing", miten: "Before adopting a new AI model or feature, I test it on real tasks, compare results side by side, and keep only what proves clearly better." },
      { mika: "Small steps, easy rollback", miten: "Changes ship one small piece at a time so any surprise can be spotted quickly and reversed without breaking the whole service." },
      { mika: "Honest status tracking", miten: "Written code, merged code, installed software, and tested real-device behavior are tracked separately so nothing is claimed ready too early." },
    ],
    turvarajatOtsikko: "How a safety rule works around AI",
    turvarajatAlku: "User message",
    turvarajatLoppu: "Reply",
    vaiheet: [
      {
        nro: "Step 1: Fixed rules",
        nimi: "Safety check",
        mita: "Runs first, offline, before any AI sees the message",
        jos: "Crisis or urgent help needed",
        silloin: "Always shows a fixed, trusted help message, even if the AI server is completely down",
      },
      {
        nro: "Step 2: AI assistant",
        nimi: "Drafting the reply",
        mita: "Uses my private computers first",
        jos: "Main computer unavailable",
        silloin: "Switches smoothly to a backup service instead of leaving the user stuck",
      },
      {
        nro: "Step 3: Fixed rules",
        nimi: "Final check",
        mita: "Checks that the reply matches the facts and expected format",
        jos: "Something looks wrong",
        silloin: "Fixes the format safely or stops the reply rather than showing broken or invented info",
      },
    ],
    turvarajatTeksti: "Fixed rules control the flow. AI only supplies the wording.",
    turvarajatLinkkiHref: "/xraise",
    turvarajatLinkkiTeksti: "See how XRAISE applies this in practice",
    periaateOtsikko: "When something goes wrong",
    periaateJohdanto:
      "I do not just patch the visible mistake. I find the real cause and change the system so that the same kind of mistake cannot happen again.",
    pyramidiAria: "Five layers that prevent mistakes, from strongest structural fix to manual review",
    kerrokset: [
      { nimi: "Design & boundaries", mita: "set up the system so the mistake is impossible" },
      { nimi: "Automatic checks", mita: "tests and rules run before anything is released" },
      { nimi: "Real-world verification", mita: "trying the finished feature on real devices and tasks" },
      { nimi: "Clear instructions", mita: "written checklists and work contracts" },
      { nimi: "Human review" },
    ],
    pinoOtsikko: "What I use day to day",
    pino: [
      ["User-facing products", ["Web apps for phone and desktop", "Mobile apps", "Interactive 3D games", "Installable phone tools (PWA)"]],
      ["AI & automation", ["Private language models on my own hardware", "Speech-to-text and voice narration", "On-device door recognition", "Custom screening helpers"]],
      ["Safety & privacy", ["No open incoming network ports", "Private remote access only", "Role-based data isolation", "Strict consent checks"]],
      ["Quality assurance", ["Automated tests on every change", "Daily full checks", "Real-device phone testing", "Repeatable benchmarks before upgrading"]],
    ],
    minustaOtsikko: "About me",
    minusta: [
      "I take ideas from early university prototypes all the way to real products people use. Door Visualizer is now live for resellers, and XRAISE runs live coaching workshops on my own hardware.",
      "My working style is simple: use AI where it genuinely saves time or improves the experience, surround it with plain, predictable safety rules, and verify everything against real use before calling it done.",
      "I prefer boring, dependable systems over flashy hype. A new tool only earns its place after it proves itself in real testing.",
    ],
  },
  fi: {
    lang: "fi",
    kuvaus:
      "Rakennan käytännöllisiä tekoälypalveluja, älyseinäpelejä ja luotettavia omia järjestelmiä: kerrottuna selkeästi käyttötapojen, toimintalogiikan ja laadunvarmistuksen kautta.",
    iskulause: "”Laitetaan onnistumaan.”",
    otsikko: "Käytännön tekoälyä, johon voi luottaa.",
    luvut: [
      { luku: "6 200+", selite: "työkorttia selkeillä ehdoilla (1 455 valmiina, tilanne 31.12.2026)" },
      { luku: "3 860", selite: "tarkistettua muutosta 4 kuukaudessa (~0,1 % jouduttu perumaan)" },
      { luku: "2 699", selite: "automaattista testitiedostoa tarkistamassa toimivuutta" },
      { luku: "0", selite: "avointa sisääntuloporttia omiin koneisiin internetistä" },
    ],
    nytOtsikko: "Mitä teen juuri nyt",
    nyt: [
      { missa: "XRAISE, LUT-yliopisto", mita: "tekninen vastaava nuorten tekoälyvalmentajan tuotantopalvelussa" },
      { missa: "Sudenkorento", mita: "tekninen vastaava tietosuojalähtöisessä työhyvinvoinnin alustassa" },
      { missa: "Järjestelmä v2, älyseinä ja Luolamestari", mita: "oman järjestelmän v2-päivitys, 5 peliä älyseinälle sekä paikallinen AI-roolipeli" },
    ],
    taustaOtsikko: "Tausta",
    tausta: [
      { missa: "LUT-yliopisto", mita: "tietotekniikan maisterivaiheen opintoja kandiopintojen lopun rinnalla; aiempi tutkimusapulaisjakso liikuntapeleissä" },
    ],
    tyotOtsikko: "Projektit ja miten ne toimivat",
    tyot: [
      {
        href: "/fi/xraise",
        nimi: "XRAISE",
        tunniste: "Käytössä tuotannossa",
        mita: "Nuorten tekoälyvalmentaja. Se auttaa tunnistamaan vahvuuksia, rakentaa työkalut nuoren omiin vastauksiin nojaten ja pysäyttää kriisiviestit valmiilla turvasäännöillä ennen tekoälyä.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/fi/ovivalitsin",
        nimi: "Ovivalitsin",
        tunniste: "v2.0 julkaistu",
        mita: "Ota kuva kotiovestasi ja kokeile uusia ovimallivaihtoehtoja suoraan puhelimella tai selaimella. Kuva ei lähde koskaan laitteelta, eikä jokainen kokeilu maksa palvelinkuluja.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/fi/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "Pilotti tulossa",
        mita: "Auttaa työntekijää ymmärtämään kuormitusta ja palautumista älykellon datasta. Terveystiedot pysyvät omalla laitteistolla, eikä työnantaja näe yksittäisen ihmisen lukuja.",
        kuvitus: "sudenkorento",
      },
      {
        href: "/fi/luolamestari",
        nimi: "Luolamestari",
        tunniste: "Paikallinen AI-peli",
        mita: "Selaimessa pelattava 3D-roolipeli, jossa oma tekoäly toimii kertojana ja pelinjohtajana. Mukana ovat hahmojen äänet, musiikki ja kasvava maailma, mutta pelin säännöt estävät tekoälyä rikkomasta tarinaa.",
        kuvitus: "luolamestari",
      },
      {
        href: "/fi/jarjestelma-v2",
        nimi: "Oma järjestelmä v2",
        tunniste: "Työn alla 31.12.2026",
        mita: "Oma arjen ohjausjärjestelmä päivittyy versio kakkoseen: yksi yhteinen päätösketju tietokoneen ja puhelimen välille, parempi luotettavuus ja rehellinen jako sen välillä, mikä on vasta koodia ja mikä on testattu oikeassa laitteessa.",
        kuvitus: "v2",
      },
      {
        href: "/fi/gx10-jarjestelma",
        nimi: "Miten rakennan agenttien kanssa",
        tunniste: "3 860 tarkistettua muutosta",
        mita: "Tekoälyapurit luonnostelevat muutoksia lukituissa hiekkalaatikoissa, automaattiset tarkistukset testaavat kaiken ennen julkaisua, ja minä päätän itse jokaisen hyväksynnän.",
        kuvitus: "pipeline",
      },
      {
        href: "/fi/laitteisto",
        nimi: "Oma laitteisto",
        tunniste: "4 tekoälykonetta + työasema",
        mita: "Miksi ajan tekoälyä omilla koneilla enkä lähetä arkaluonteisia keskusteluja tai terveystietoja ulkoisiin pilvipalveluihin, ja miten koneet pidetään nopeina ja turvallisina.",
        kuvitus: "cluster",
      },
      {
        href: "/fi/muut",
        nimi: "Älyseinäpelit ja muut työt",
        tunniste: "5 peliä älyseinälle + 2",
        mita: "WallArcade yhdistää viisi peliä samaan valikkoon (Hockey, Climb, Linnapuolustus, Piirtoseinä ja Wall Beat). Mukana myös Smoothie Simulator, PC-pelikoe ja CS2-työkalu.",
        kuvitus: "other",
      },
    ],
    llmopsOtsikko: "Miten varmistan, että asiat toimivat oikeasti",
    llmops: [
      { mika: "Selkeät säännöt ennen tekoälyä", miten: "Tärkeät asiat, kuten turvavastaukset, käyttöoikeudet ja pelisäännöt, hoidetaan ennakoitavilla säännöillä, ei tekoälyn arvauksella." },
      { mika: "Tarkistus ennen julkaisua", miten: "Jokainen muutos ajetaan automaattisten testien läpi ennen kuin se päätyy käyttäjälle. Jos jokin hajoaa, muutos palaa korjattavaksi." },
      { mika: "Yksityiset tiedot pysyvät kotona", miten: "Nuorten valmennuskeskustelut ja terveystiedot pysyvät omilla koneilla, joihin ei ole avoimia portteja internetistä." },
      { mika: "Mittaus arvailun sijaan", miten: "Uutta tekoälyä tai ominaisuutta ei oteta käyttöön fiiliksellä, vaan sitä verrataan oikeilla tehtävillä vanhaan ja pidetään vain selvästi parempi." },
      { mika: "Pienet askeleet, helppo perua", miten: "Parannukset julkaistaan pieninä paloina, jotta yllättävän ongelman huomaa heti ja sen saa peruttua rikkomatta koko palvelua." },
      { mika: "Rehellinen tilaseuranta", miten: "Pidän erillään sen, mikä on vasta kirjoitettu, mikä on hyväksytty, mikä on asennettu ja mikä on oikeasti kokeiltu laitteella." },
    ],
    turvarajatOtsikko: "Näin turvasääntö suojaa tekoälyn käyttöä",
    turvarajatAlku: "Käyttäjän viesti",
    turvarajatLoppu: "Vastaus",
    vaiheet: [
      {
        nro: "Vaihe 1: Kiinteät säännöt",
        nimi: "Turvatarkistus",
        mita: "Toimii ensin ja ilman nettiä ennen kuin tekoäly näkee viestin",
        jos: "Kriisi- tai avuntarveviesti",
        silloin: "Näyttää aina saman turvallisen apuviestin, vaikka tekoälypalvelin olisi kokonaan pois päältä",
      },
      {
        nro: "Vaihe 2: Tekoäly",
        nimi: "Vastauksen luonnostelu",
        mita: "Käyttää ensisijaisesti omia koneita",
        jos: "Pääkone ei vastaa",
        silloin: "Siirtyy hallitusti varapalveluun, ettei käyttäjä jää jumiin",
      },
      {
        nro: "Vaihe 3: Kiinteät säännöt",
        nimi: "Lopputarkistus",
        mita: "Varmistaa, että vastaus täsmää faktoihin ja odotettuun muotoon",
        jos: "Jokin ei täsmää",
        silloin: "Korjaa muodon turvallisesti tai jättää viestin näyttämättä sen sijaan, että näyttäisi rikkinäistä tai keksittyä tietoa",
      },
    ],
    turvarajatTeksti: "Kiinteät säännöt ohjaavat kulkua. Tekoäly tuottaa vain sanat niiden sisällä.",
    turvarajatLinkkiHref: "/fi/xraise",
    turvarajatLinkkiTeksti: "Katso, miten XRAISE toteuttaa tämän käytännössä",
    periaateOtsikko: "Kun jokin menee pieleen",
    periaateJohdanto:
      "En paikkaa pelkkää näkyvää virhettä. Etsin todellisen syyn ja muutan toimintatapaa niin, ettei sama virhe pääse toistumaan.",
    pyramidiAria: "Viisi tasoa, joilla virheet estetään: vahvimmasta rakenteellisesta korjauksesta ihmisen tarkistukseen",
    kerrokset: [
      { nimi: "Rakenne ja rajat", mita: "muutetaan ympäristö niin, ettei virhe ole enää mahdollinen" },
      { nimi: "Automaattiset tarkistukset", mita: "testit ja säännöt ajavat läpi ennen julkaisua" },
      { nimi: "Käytännön kokeilu", mita: "ominaisuuden testaaminen oikeilla laitteilla ja tehtävillä" },
      { nimi: "Selkeät ohjeet", mita: "kirjalliset muistilistat ja tehtäväsopimukset" },
      { nimi: "Ihmisen tarkistus" },
    ],
    pinoOtsikko: "Mitä käytän arjessa",
    pino: [
      ["Käyttäjälle näkyvät tuotteet", ["Verkkosovellukset puhelimeen ja koneelle", "Mobiilisovellukset", "3D-selainpelit", "Puhelimeen asennettavat työkalut"]],
      ["Tekoäly ja automaatio", ["Omat kielimallit omalla laitteistolla", "Puheentunnistus ja kertojaäänet", "Laitteella toimiva ovitunnistus", "Kevyet seulonta-apurit"]],
      ["Tietosuoja ja turvallisuus", ["Ei avoimia sisääntuloportteja", "Vain oma suojattu etäyhteys", "Roolipohjainen tietojen eristys", "Selkeät suostumustarkistukset"]],
      ["Laadunvarmistus", ["Automaattiset testit joka muutokselle", "Päivittäiset kokonaistarkistukset", "Oikean puhelimen käyttökokeet", "Vertailut ennen jokaista päivitystä"]],
    ],
    minustaOtsikko: "Minusta",
    minusta: [
      "Vien ideoita yliopiston varhaisista prototyypeistä oikeiksi tuotteiksi, joita ihmiset käyttävät arjessa. Ovivalitsin on nyt jälleenmyyjien käytössä, ja XRAISE pyörii oikeissa valmennustyöpajoissa omalla laitteistolla.",
      "Työtapani on yksinkertainen: käytän tekoälyä siellä, missä se oikeasti auttaa tai säästää aikaa, ympäröin sen selkeillä ja ennakoitavilla turvasäännöillä ja testaan kaiken oikealla käytöllä ennen valmiiksi kuittaamista.",
      "Suosin tylsiä, varmoja ja vähähuoltoisia ratkaisuja näyttävän hypen sijaan. Uusi työkalu ansaitsee paikkansa vasta, kun se on todistettu käytännössä.",
    ],
  },
};
