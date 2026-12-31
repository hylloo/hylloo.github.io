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
      "Practical AI services, smart-wall games, and private systems explained simply: how they are used, how they work, and how quality is guaranteed.",
    iskulause: "“Let's make it work.”",
    otsikko: "Practical AI built so people can trust it.",
    luvut: [
      { luku: "6,200+", selite: "task cards tracked (1,455 done)" },
      { luku: "3,860", selite: "reviewed changes shipped (~0.1% rolled back)" },
      { luku: "2,699", selite: "automated test files guarding releases" },
      { luku: "0", selite: "open incoming ports on private machines" },
    ],
    nytOtsikko: "Right now",
    nyt: [
      { missa: "XRAISE, LUT University", mita: "AI career coach for young adults" },
      { missa: "Sudenkorento", mita: "Privacy-first workplace wellbeing platform" },
      { missa: "System v2 & Games", mita: "v2 upgrade, 5 smart-wall games, and Luolamestari" },
    ],
    taustaOtsikko: "Background",
    tausta: [
      { missa: "LUT University", mita: "CS master's courses alongside B.Sc. completion; exergaming research assistant" },
    ],
    tyotOtsikko: "Projects",
    tyot: [
      {
        href: "/xraise",
        nimi: "XRAISE",
        tunniste: "Live service",
        mita: "Guided AI career coaching for young adults, grounded in their own answers with offline safety rules.",
        kuva: { src: "/kuvat/xraise-polku-uusi.png", leveys: 1920, korkeus: 1080 },
      },
      {
        href: "/door-visualizer",
        nimi: "Door Visualizer",
        tunniste: "v2.0 launched",
        mita: "Preview a new front door on your own photo. Runs fully on-device with €0 server cost.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "Pilot Jan 2027",
        mita: "Smartwatch recovery tracking where health data stays local and invisible to employers.",
        kuva: { src: "/kuvat/card-sudenkorento.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/system-v2",
        nimi: "System v2",
        tunniste: "In progress",
        mita: "One shared decision list across desktop and phone, with honest four-stage progress tracking.",
        kuva: { src: "/kuvat/card-v2.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/agent-pipeline",
        nimi: "Working With Agents",
        tunniste: "3,860 changes",
        mita: "Helpers draft inside locked workspaces, automated tests check everything, and I approve every release.",
        kuva: { src: "/kuvat/card-pipeline.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/cluster",
        nimi: "Private Hardware",
        tunniste: "4 units + workstation",
        mita: "Running sensitive coaching and health AI on private machines with zero open ports.",
        kuva: { src: "/kuvat/card-cluster.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/other",
        nimi: "Games & Other",
        tunniste: "WallArcade + RPG",
        mita: "Five smart-wall games, Smoothie Simulator, the local AI RPG Luolamestari, a PC game test, and CS2 veto tool.",
        kuva: { src: "/kuvat/card-games.jpg", leveys: 1280, korkeus: 720 },
      },
    ],
    llmopsOtsikko: "How I ensure quality",
    llmops: [
      { mika: "Rules before AI", miten: "Safety replies, permissions, and game rules run in predictable code." },
      { mika: "Test before release", miten: "Every change passes automated checks before reaching users." },
      { mika: "Private data stays home", miten: "Coaching chats and health readings stay on private hardware." },
      { mika: "Measure first", miten: "Upgrades are compared on real tasks, never adopted on hype." },
      { mika: "Small steps", miten: "Changes ship in small pieces that are easy to inspect and roll back." },
      { mika: "Honest status", miten: "Written, merged, installed, and phone-tested are tracked separately." },
    ],
    turvarajatOtsikko: "Safety rules around AI",
    turvarajatAlku: "Message",
    turvarajatLoppu: "Reply",
    vaiheet: [
      {
        nro: "Step 1: Fixed rules",
        nimi: "Safety check",
        mita: "Runs first, offline, before any AI",
        jos: "Crisis signal",
        silloin: "Always returns the trusted help message, even if AI is down",
      },
      {
        nro: "Step 2: AI",
        nimi: "Draft reply",
        mita: "Private machines first",
        jos: "Main unit down",
        silloin: "Switches smoothly to a backup service",
      },
      {
        nro: "Step 3: Fixed rules",
        nimi: "Final check",
        mita: "Verifies facts and format",
        jos: "Something wrong",
        silloin: "Fixes safely or stops instead of inventing info",
      },
    ],
    turvarajatTeksti: "Fixed rules steer the flow. AI only supplies the words.",
    turvarajatLinkkiHref: "/xraise",
    turvarajatLinkkiTeksti: "Read XRAISE",
    periaateOtsikko: "When something breaks",
    periaateJohdanto:
      "I fix the root cause as high up as possible so the same mistake cannot repeat.",
    pyramidiAria: "Five layers preventing mistakes, from design boundaries to human review",
    kerrokset: [
      { nimi: "Design & boundaries", mita: "make the mistake impossible" },
      { nimi: "Automatic checks", mita: "tests run before every release" },
      { nimi: "Real-world tests", mita: "real devices and tasks" },
      { nimi: "Clear checklists", mita: "written task contracts" },
      { nimi: "Human review" },
    ],
    pinoOtsikko: "What I use",
    pino: [
      ["Products", ["Web apps", "Mobile apps", "3D browser games", "Smart-wall games"]],
      ["AI & media", ["Private language models", "Speech & voice", "On-device door vision", "Lightweight screeners"]],
      ["Privacy & ops", ["0 open ports", "Private network", "Role isolation", "Weekly restore tests"]],
      ["Quality", ["Automated tests", "Daily checks", "Phone testing", "Repeatable benchmarks"]],
    ],
    minustaOtsikko: "About",
    minusta: [
      "I take prototypes from university research to live products used by real people.",
      "AI helps where it saves time, wrapped in simple rules and tested against real use.",
      "I prefer boring, dependable systems over hype.",
    ],
  },
  fi: {
    lang: "fi",
    kuvaus:
      "Käytännöllisiä tekoälypalveluja, älyseinäpelejä ja omia järjestelmiä: kerrottuna selkeästi käyttötapojen ja toimintalogiikan kautta.",
    iskulause: "”Laitetaan onnistumaan.”",
    otsikko: "Käytännön tekoälyä, johon voi luottaa.",
    luvut: [
      { luku: "6 200+", selite: "työkorttia (1 455 valmiina)" },
      { luku: "3 860", selite: "tarkistettua muutosta (~0,1 % peruttu)" },
      { luku: "2 699", selite: "automaattista testitiedostoa" },
      { luku: "0", selite: "avointa porttia internetistä" },
    ],
    nytOtsikko: "Juuri nyt",
    nyt: [
      { missa: "XRAISE, LUT-yliopisto", mita: "nuorten tekoälyvalmentaja" },
      { missa: "Sudenkorento", mita: "tietosuojalähtöinen työhyvinvointialusta" },
      { missa: "Järjestelmä v2 ja pelit", mita: "v2-päivitys, 5 älyseinäpeliä ja Luolamestari" },
    ],
    taustaOtsikko: "Tausta",
    tausta: [
      { missa: "LUT-yliopisto", mita: "tietotekniikan maisterikursseja kandiopintojen lopun rinnalla; liikuntapelien tutkimusapulainen" },
    ],
    tyotOtsikko: "Projektit",
    tyot: [
      {
        href: "/fi/xraise",
        nimi: "XRAISE",
        tunniste: "Käytössä",
        mita: "Nuorten tekoälyvalmentaja, jonka työkalut nojaavat omiin vastauksiin ja offline-turvasääntöihin.",
        kuva: { src: "/kuvat/xraise-polku-uusi.png", leveys: 1920, korkeus: 1080 },
      },
      {
        href: "/fi/ovivalitsin",
        nimi: "Ovivalitsin",
        tunniste: "v2.0 julkaistu",
        mita: "Kokeile uutta ovea omaan talokuvaan. Pyörii täysin laitteella ilman palvelinkuluja.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/fi/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "Pilotti 1/2027",
        mita: "Kuormituksen seuranta älykellolla niin, ettei työnantaja näe yksilön terveystietoja.",
        kuva: { src: "/kuvat/card-sudenkorento.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/fi/jarjestelma-v2",
        nimi: "Oma järjestelmä v2",
        tunniste: "Työn alla",
        mita: "Yksi yhteinen päätöslista tietokoneelle ja puhelimelle sekä rehellinen neljän vaiheen seuranta.",
        kuva: { src: "/kuvat/card-v2.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/fi/gx10-jarjestelma",
        nimi: "Rakentaminen agenttien kanssa",
        tunniste: "3 860 muutosta",
        mita: "Apurit työskentelevät lukituissa tiloissa, testit tarkistavat kaiken ja minä hyväksyn julkaisut.",
        kuva: { src: "/kuvat/card-pipeline.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/fi/laitteisto",
        nimi: "Oma laitteisto",
        tunniste: "4 konetta + työasema",
        mita: "Arkaluonteiset keskustelut ja terveystiedot pysyvät omilla koneilla ilman avoimia portteja.",
        kuva: { src: "/kuvat/card-cluster.jpg", leveys: 1280, korkeus: 720 },
      },
      {
        href: "/fi/muut",
        nimi: "Pelit ja muut",
        tunniste: "WallArcade + roolipeli",
        mita: "Viisi älyseinäpeliä, Smoothie Simulator, paikallinen AI-roolipeli Luolamestari, PC-pelikoe ja CS2-työkalu.",
        kuva: { src: "/kuvat/card-games.jpg", leveys: 1280, korkeus: 720 },
      },
    ],
    llmopsOtsikko: "Miten varmistan laadun",
    llmops: [
      { mika: "Säännöt ennen tekoälyä", miten: "Turvavastaukset, oikeudet ja pelisäännöt ovat kiinteää logiikkaa." },
      { mika: "Testi ennen julkaisua", miten: "Jokainen muutos ajetaan automaattisten tarkistusten läpi." },
      { mika: "Tiedot pysyvät kotona", miten: "Valmennuskeskustelut ja terveystiedot pysyvät omilla koneilla." },
      { mika: "Mittaus ensin", miten: "Uudistuksia verrataan oikeilla tehtävillä ennen käyttöönottoa." },
      { mika: "Pienet askeleet", miten: "Pienet muutokset on helppo tarkistaa ja perua tarvittaessa." },
      { mika: "Rehellinen tila", miten: "Kirjoitettu, hyväksytty, asennettu ja testattu pidetään erillään." },
    ],
    turvarajatOtsikko: "Turvasäännöt tekoälyn ympärillä",
    turvarajatAlku: "Viesti",
    turvarajatLoppu: "Vastaus",
    vaiheet: [
      {
        nro: "Vaihe 1: Säännöt",
        nimi: "Turvatarkistus",
        mita: "Ajetaan ensin ilman nettiä",
        jos: "Kriisiviesti",
        silloin: "Aina sama apuviesti, vaikka tekoäly olisi alhaalla",
      },
      {
        nro: "Vaihe 2: Tekoäly",
        nimi: "Luonnos",
        mita: "Omat koneet ensin",
        jos: "Pääkone ei vastaa",
        silloin: "Siirtyy hallitusti varapalveluun",
      },
      {
        nro: "Vaihe 3: Säännöt",
        nimi: "Lopputarkistus",
        mita: "Tarkistaa faktat ja muodon",
        jos: "Jokin pielessä",
        silloin: "Korjaa tai pysäyttää sen sijaan, että keksisi tietoa",
      },
    ],
    turvarajatTeksti: "Kiinteät säännöt ohjaavat. Tekoäly tuottaa vain sanat.",
    turvarajatLinkkiHref: "/fi/xraise",
    turvarajatLinkkiTeksti: "Lue XRAISE",
    periaateOtsikko: "Kun jokin hajoaa",
    periaateJohdanto:
      "Korjaan juurisyyn niin korkealla tasolla, ettei sama virhe pääse toistumaan.",
    pyramidiAria: "Viisi tasoa virheiden estämiseksi rakenteesta ihmisen tarkistukseen",
    kerrokset: [
      { nimi: "Rakenne ja rajat", mita: "tehdään virhe mahdottomaksi" },
      { nimi: "Automaattitestit", mita: "ajetaan ennen jokaista julkaisua" },
      { nimi: "Käytännön kokeet", mita: "oikeilla laitteilla ja tehtävillä" },
      { nimi: "Selkeät ohjeet", mita: "kirjalliset muistilistat" },
      { nimi: "Ihmisen tarkistus" },
    ],
    pinoOtsikko: "Mitä käytän arjessa",
    pino: [
      ["Tuotteet", ["Verkkosovellukset", "Mobiilisovellukset", "3D-selainpelit", "Älyseinäpelit"]],
      ["Tekoäly ja media", ["Omat kielimallit", "Puhe ja äänet", "Ovitunnistus laitteella", "Kevyet seulonta-apurit"]],
      ["Tietosuoja ja ylläpito", ["0 avointa porttia", "Yksityinen verkko", "Roolien eristys", "Viikoittaiset palautustestit"]],
      ["Laatu", ["Automaattitestit", "Päivittäiset ajot", "Puhelintestaus", "Toistettavat vertailut"]],
    ],
    minustaOtsikko: "Minusta",
    minusta: [
      "Vien ideoita yliopiston prototyypeistä oikeiden ihmisten käyttöön.",
      "Tekoäly auttaa siellä missä se säästää aikaa, selkeiden sääntöjen sisällä.",
      "Suosin tylsiä ja varmoja ratkaisuja hypen sijaan.",
    ],
  },
};
