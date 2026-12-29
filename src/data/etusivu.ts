import type { Kieli } from "./reitit";

export interface Tyo {
  href: string;
  nimi: string;
  mita: string;
  kuva?: { src: string; leveys: number; korkeus: number; rajaus?: string };
  luku?: string;
  yksikko?: string;
  hiljainen?: boolean;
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
      "Production AI and LLMOps systems: multi-agent CI pipelines, self-hosted LLM infrastructure, deterministic guardrails, and measured evaluation.",
    iskulause: "“Let's make it work.”",
    otsikko: "Production AI & LLMOps Systems.",
    luvut: [
      { luku: "68,156", selite: "on-prem LLM requests/week (0.61 s avg TTFT, 97.2% prefix cache)" },
      { luku: "3,860", selite: "merged PRs in 4 months across 9 repos (~0.1% revert rate)" },
      { luku: "2,699", selite: "automated test files guarding production" },
      { luku: "0", selite: "open inbound ports on private cluster" },
    ],
    nytOtsikko: "Now",
    nyt: [
      { missa: "XRAISE, LUT University", mita: "Technical Lead, production AI career coach for young adults" },
      { missa: "Sudenkorento", mita: "Technical Lead, privacy-first workplace recovery & AI coaching platform" },
      { missa: "Private AI Cluster & Agent Ops", mita: "Architect & operator, 4-node GB10 cluster and multi-agent CI pipeline" },
    ],
    taustaOtsikko: "Background",
    tausta: [
      { missa: "LUT University", mita: "M.Sc. coursework in CS (completing B.Sc.); prior Research Assistant in wellbeing XR and exergaming" },
    ],
    tyotOtsikko: "Work",
    tyot: [
      {
        href: "/agent-pipeline",
        nimi: "Agent Pipeline",
        mita: "Architecture, deterministic CI gates, evals, and isolated execution sandboxes where multi-agent workers ship tested PRs and I own every release decision.",
        luku: "3,860",
        yksikko: "PRs",
      },
      {
        href: "/cluster",
        nimi: "Private LLM Cluster",
        mita: "Four-node GB10 switchless ring (512 GB unified memory) plus RTX 5090 serving agents, production apps, local MCP tooling, and evaluations.",
        luku: "4 × GB10",
        yksikko: "512 GB",
      },
      {
        href: "/xraise",
        nimi: "XRAISE",
        mita: "Live AI career coach helping young adults map strengths and next steps toward work or study. Every tool stays grounded in the user's own answers with code-enforced guardrails.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/sudenkorento",
        nimi: "Sudenkorento",
        mita: "Privacy-first workplace load and recovery platform combining Polar wearable data, GDPR/AI Act governance, employer isolation, and local GX10 inference.",
        luku: "GDPR",
        yksikko: "Local AI",
      },
      {
        href: "/door-visualizer",
        nimi: "Door Visualizer",
        mita: "Browser app (v2.0 launched to resellers) where customers preview doors on photos of their own home using €0/request client-side ONNX vision models.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/other",
        nimi: "Other Work",
        mita: "Interactive smart-wall exergames, an autonomous local-AI PC game experiment, and a CS2 map veto analyzer.",
        luku: "3",
        yksikko: "projects",
        hiljainen: true,
      },
    ],
    llmopsOtsikko: "LLMOps in Practice",
    llmops: [
      { mika: "Model serving & optimization", miten: "self-hosted 4-node ring, quantized weights, scripted mode switching, Prometheus/Grafana monitoring, and verified backup restores" },
      { mika: "Evaluation before adoption", miten: "models, prompts, and harnesses are picked by measured benchmarks and frozen replay tasks, not intuition" },
      { mika: "CI & production gates", miten: "self-hosted GitHub Actions loads the test runner from the trusted base branch on every PR, plus daily full main runs and AST ceilings" },
      { mika: "Multi-agent orchestration", miten: "parallel role-scoped agents (builder, reviewer, evaluator) with only the tools each task requires and fail-closed cross-model review" },
      { mika: "Agent security", miten: "no keys or merge rights for agents, allowlisted egress, O_NOFOLLOW symlink/token guards, container scanning, and centralized security logs" },
    ],
    turvarajatOtsikko: "Guardrails Around the LLM",
    turvarajatAlku: "User message",
    turvarajatLoppu: "Response",
    vaiheet: [
      {
        nro: "1 · code",
        nimi: "Classification",
        mita: "Before the model, offline, no network",
        jos: "Crisis signal",
        silloin: "Always returns a fixed safety message, even if the model server is down",
      },
      {
        nro: "2 · model",
        nimi: "Language model",
        mita: "Self-hosted server first",
        jos: "Server unavailable",
        silloin: "Falls back to cloud while a circuit breaker protects the failing node",
      },
      {
        nro: "3 · code",
        nimi: "Schema check",
        mita: "Output validated before display",
        jos: "Malformed output",
        silloin: "Repaired or failed closed, never shows a half-baked result",
      },
    ],
    turvarajatTeksti: "Code controls the flow, the model supplies the text.",
    turvarajatLinkkiHref: "/xraise",
    turvarajatLinkkiTeksti: "Full XRAISE case study",
    periaateOtsikko: "When Something Goes Wrong",
    periaateJohdanto:
      "I don't patch just the one failure. I find the root cause and fix it as high in the stack as possible so the same class of bug cannot happen again.",
    pyramidiAria: "Layers that prevent bugs, from strongest structural fix to last-resort human review",
    kerrokset: [
      { nimi: "Code & environment", mita: "interfaces, architecture, and sandboxes that make the error impossible" },
      { nimi: "Static analysis", mita: "types, linters, AST gates, tests, CI" },
      { nimi: "Verification", mita: "check commands, replay benchmarks, evals" },
      { nimi: "Agent instructions", mita: "rules, skills, AGENTS.md" },
      { nimi: "Human review" },
    ],
    pinoOtsikko: "Stack & Models",
    pino: [
      ["Self-hosted LLMs", ["DeepSeek-V4.1-Flash-1214", "GLM-5.3", "GLM-5.3-Flash", "Muse-Glimmer-1.5-30B", "Qwen4-35B-A3B", "Qwen3.8-27B", "Inkling-2-Mini"]],
      ["Speech", ["Nemotron-3.5-Transcribe", "Parakeet-TDT-0.6b", "Whisper Turbo", "GAIK fi-dialects", "sherpa-onnx", "CTranslate2"]],
      ["Inference & quants", ["dsgb10", "TensorFold", "gr8", "ninfer", "llama.cpp", "vLLM", "SGLang", "EXL3", "EXLR8", "NVFP4", "UD-Q4_K_XL"]],
      ["Agent tooling", ["Hermes", "Claude Code", "Codex", "Antigravity", "glimmer-mcp (stdlib STDIO)", "custom skills & MCP"]],
      ["Infra & CI", ["Linux", "Docker", "Ansible", "self-hosted GitHub Actions", "Cloudflare Workers / D1 / R2"]],
      ["Network, obs & security", ["Tailscale", "Cloudflare Tunnel", "Prometheus", "Grafana", "Loki", "sparkDash", "Trivy"]],
      ["Applications & test", ["TypeScript", "React", "Next.js", "Python", "FastAPI", "ONNX Runtime (WASM/RN)", "Playwright", "Vitest", "pytest"]],
    ],
    minustaOtsikko: "About",
    minusta: [
      "I take AI systems from prototype to production end to end. Door Visualizer started in a university research project and is now launched to resellers in production; XRAISE serves real coaching workshops live on private infrastructure.",
      "I design the architecture, interfaces, evaluation harnesses, and deterministic gates within which parallel AI agents produce tested code. I own debugging, security boundaries, and every decision about what ships to production.",
      "Optimization, automation, and clear failure modes drive how I work. I follow new models, inference engines, and security research daily. A new model or method goes into production only after it is measured against my own system.",
    ],
  },
  fi: {
    lang: "fi",
    kuvaus:
      "Tekoälyjärjestelmät tuotantoon: moniagenttiputket, oma LLM-klusteri, deterministiset suojakaiteet ja mitattu evaluointi.",
    iskulause: "”Laitetaan onnistumaan.”",
    otsikko: "Tekoälyjärjestelmät tuotantoon.",
    luvut: [
      { luku: "68 156", selite: "mallipyyntöä viikossa omalla klusterilla (0,61 s TTFT, 97,2 % välimuisti)" },
      { luku: "3 860", selite: "yhdistettyä PR:ää 4 kk:ssa, 9 repoa (~0,1 % peruutusaste)" },
      { luku: "2 699", selite: "automaattista testitiedostoa tuotannon suojana" },
      { luku: "0", selite: "avointa sisääntuloporttia omassa klusterissa" },
    ],
    nytOtsikko: "Nyt",
    nyt: [
      { missa: "XRAISE, LUT-yliopisto", mita: "tekninen vastaava, tekoälyvalmentaja nuorille tuotannossa" },
      { missa: "Sudenkorento", mita: "tekninen vastaava, tietosuojalähtöinen työkuormituksen ja palautumisen tekoälyalusta" },
      { missa: "Oma AI-klusteri ja agenttiinfra", mita: "arkkitehti ja operaattori, neljän GB10-koneen klusteri ja CI-agenttiputki" },
    ],
    taustaOtsikko: "Tausta",
    tausta: [
      { missa: "LUT-yliopisto", mita: "tietotekniikan maisterivaiheen kursseja kandiopintojen viimeisten kurssien rinnalla; aiempi tutkimusapulaisjakso liikuntapeleissä" },
    ],
    tyotOtsikko: "Työt",
    tyot: [
      {
        href: "/fi/gx10-jarjestelma",
        nimi: "Agenttiputki",
        mita: "Arkkitehtuuri, deterministiset CI-portit, evaluoinnit ja eristetyt ajoympäristöt, joiden sisällä agentit tuottavat testattuja PR:iä. Minä päätän jokaisesta julkaisusta.",
        luku: "3 860",
        yksikko: "PR:ää",
      },
      {
        href: "/fi/laitteisto",
        nimi: "Oma LLM-klusteri",
        mita: "Neljän GB10-koneen kytkimetön rengas (512 Gt yhteismuistia) ja RTX 5090 agenteille, tuotantosovelluksille, MCP-työkaluille ja evaluoinneille.",
        luku: "4 × GB10",
        yksikko: "512 Gt",
      },
      {
        href: "/fi/xraise",
        nimi: "XRAISE",
        mita: "Tuotannossa oleva tekoälyvalmentaja, jonka kanssa nuori selvittää vahvuutensa ja seuraavan askeleen kohti työtä tai opiskelua. Työkalut pysyvät kiinni nuoren omissa vastauksissa kooditason suojakaiteilla.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/fi/sudenkorento",
        nimi: "Sudenkorento",
        mita: "Työkuormituksen ja palautumisen tekoälyalusta: Polar-data, GDPR/AI Act -hallinta, kooditason työnantajaeristys ja paikallinen GX10-inferenssi.",
        luku: "GDPR",
        yksikko: "Paikallinen AI",
      },
      {
        href: "/fi/ovivalitsin",
        nimi: "Ovivalitsin",
        mita: "Selainsovellus (v2.0 julkaistu jälleenmyyjille), jossa asiakas näkee uuden oven oman talonsa kuvassa. ONNX-tunnistus pyörii selaimessa hintaan 0 €/pyyntö.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/fi/muut",
        nimi: "Muut työt",
        mita: "Liikuntapelit älyseinälle, paikallisen tekoälyn PC-pelikoe sekä CS2 map veto analyzer.",
        luku: "3",
        yksikko: "projektia",
        hiljainen: true,
      },
    ],
    llmopsOtsikko: "LLM Ops käytännössä",
    llmops: [
      { mika: "Mallien käyttöönotto ja ajo", miten: "oma neljän solmun rengas, kvantisoidut painot, skriptattu tilanvaihto, Prometheus/Grafana-valvonta ja testattu varmuuskopioiden palautus" },
      { mika: "Evaluointi ennen valintaa", miten: "mallit, kehotteet ja agenttiympäristöt valitaan mittaamalla ja jäädytetyllä replay-joukolla, ei tuntumalla" },
      { mika: "CI ja tuotantoportit", miten: "oma GitHub Actions -runneri lukee testiajurin luotetusta pohjahaarasta jokaisessa PR:ssä, lisäksi päivittäinen täysi main-ajo ja AST-kasvukatot" },
      { mika: "Agenttien orkestrointi", miten: "rinnakkaiset roolikohtaiset agentit (toteuttaja, katselmoija, arvioija), vain tehtävän työkalut ja fail-closed-ristimallitarkistus" },
      { mika: "Agenttien tietoturva", miten: "ei avaimia tai merge-oikeutta, sallitun ulosmenon proxy, O_NOFOLLOW-symlink- ja tokenisuojaus, konttiskannaus ja keskitetty tietoturvaloki" },
    ],
    turvarajatOtsikko: "Turvarajat kielimallin ympärillä",
    turvarajatAlku: "Nuoren viesti",
    turvarajatLoppu: "Vastaus",
    vaiheet: [
      {
        nro: "1 · koodi",
        nimi: "Luokittelu",
        mita: "Ennen mallia, ilman mallia ja verkkoa",
        jos: "Kriisiviesti",
        silloin: "Aina sama vakioviesti, vaikka mallipalvelin olisi alhaalla",
      },
      {
        nro: "2 · malli",
        nimi: "Kielimalli",
        mita: "Oma mallipalvelin ensin",
        jos: "Palvelin alhaalla",
        silloin: "Pyyntö menee pilveen, ja katkaisija suojaa kaatunutta palvelinta",
      },
      {
        nro: "3 · koodi",
        nimi: "Skeematarkistus",
        mita: "Vastaus tarkistetaan ennen näyttämistä",
        jos: "Rikkinäinen vastaus",
        silloin: "Korjataan tai epäonnistutaan turvallisesti, ei puolivalmista tulosta",
      },
    ],
    turvarajatTeksti: "Koodi ohjaa, malli tuo sisällön.",
    turvarajatLinkkiHref: "/fi/xraise",
    turvarajatLinkkiTeksti: "Koko XRAISE-tapaus",
    periaateOtsikko: "Kun jokin menee pieleen",
    periaateJohdanto:
      "En korjaa vain sitä yhtä virhettä. Etsin juurisyyn ja korjaan sen niin korkealla tasolla kuin pystyn, jotta sama virheluokka ei voi enää toistua.",
    pyramidiAria: "Tasot, joilla virhe torjutaan, vahvimmasta viimeiseen varmistukseen",
    kerrokset: [
      { nimi: "Koodi ja ympäristö", mita: "rajapinnat, arkkitehtuuri ja ympäristö, joka estää virheen" },
      { nimi: "Staattinen analyysi", mita: "tyypit, lintterit, AST-portit, testit, CI" },
      { nimi: "Verifiointi", mita: "tarkistuskomennot, replay-mittaukset, evaluoinnit" },
      { nimi: "Ohjeet agentille", mita: "säännöt, skillit, AGENTS.md" },
      { nimi: "Ihmisen katselmointi" },
    ],
    pinoOtsikko: "Pino ja mallit",
    pino: [
      ["Kielimallit omalla raudalla", ["DeepSeek-V4.1-Flash-1214", "GLM-5.3", "GLM-5.3-Flash", "Muse-Glimmer-1.5-30B", "Qwen4-35B-A3B", "Qwen3.8-27B", "Inkling-2-Mini"]],
      ["Puhe", ["Nemotron-3.5-Transcribe", "Parakeet-TDT-0.6b", "Whisper Turbo", "GAIK fi-dialects", "sherpa-onnx", "CTranslate2"]],
      ["Inferenssi ja kvantisointi", ["dsgb10", "TensorFold", "gr8", "ninfer", "llama.cpp", "vLLM", "SGLang", "EXL3", "EXLR8", "NVFP4", "UD-Q4_K_XL"]],
      ["Agenttityökalut", ["Hermes", "Claude Code", "Codex", "Antigravity", "glimmer-mcp (stdlib STDIO)", "omat skillit ja MCP"]],
      ["Infra ja CI", ["Linux", "Docker", "Ansible", "oma GitHub Actions -runneri", "Cloudflare Workers / D1 / R2"]],
      ["Verkko, valvonta ja turva", ["Tailscale", "Cloudflare Tunnel", "Prometheus", "Grafana", "Loki", "sparkDash", "Trivy"]],
      ["Sovellukset ja testit", ["TypeScript", "React", "Next.js", "Python", "FastAPI", "ONNX Runtime (WASM/RN)", "Playwright", "Vitest", "pytest"]],
    ],
    minustaOtsikko: "Minusta",
    minusta: [
      "Vien tekoälyjärjestelmät prototyypistä tuotantoon alusta loppuun. Ovivalitsin alkoi tutkimushankkeesta ja on nyt julkaistu jälleenmyyjille tuotantoon; XRAISE toimii oikeissa valmennustyöpajoissa omalla raudalla.",
      "Suunnittelen arkkitehtuurin, rajapinnat, evaluointiputket ja deterministiset portit, joiden sisällä rinnakkaiset agentit tuottavat testattua koodia. Itse vastaan vianetsinnästä, turvarajoista ja jokaisesta julkaisupäätöksestä.",
      "Optimointi, automaatio ja selkeä vikatilojen hallinta ohjaavat tapaani rakentaa. Seuraan päivittäin uusia malleja, inferenssimoottoreita ja tietoturvaa. Uusi malli tai menetelmä otetaan käyttöön vasta, kun se on arvioitu omaa järjestelmää vasten.",
    ],
  },
};
