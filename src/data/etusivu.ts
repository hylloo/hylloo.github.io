import type { Kieli } from "./reitit";

export type TyoKuvitus = "pipeline" | "cluster" | "sudenkorento" | "other";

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
      "Production AI and LLMOps systems: multi-agent CI pipelines, self-hosted LLM infrastructure, custom-trained models, and deterministic guardrails.",
    iskulause: "“Let's make it work.”",
    otsikko: "Production AI & LLMOps Systems.",
    luvut: [
      { luku: "68,156", selite: "LLM requests/week on private cluster (0.61 s avg TTFT, 97.2% prefix cache)" },
      { luku: "3,860", selite: "merged PRs in 4 months across 9 repos (~0.1% revert rate)" },
      { luku: "2,699", selite: "automated test files guarding production" },
      { luku: "0", selite: "open inbound ports on private hardware" },
    ],
    nytOtsikko: "Current roles",
    nyt: [
      { missa: "XRAISE, LUT University", mita: "Technical Lead for production AI career coaching serving young adults" },
      { missa: "Sudenkorento", mita: "Technical Lead for privacy-first workplace recovery AI platform" },
      { missa: "Private AI Cluster & Agent Ops", mita: "Architect and operator of 4-node GB10 cluster, custom LoRA/ONNX models, and CI pipeline" },
    ],
    taustaOtsikko: "Background",
    tausta: [
      { missa: "LUT University", mita: "M.Sc. coursework in CS while finishing B.Sc.; prior Research Assistant in wellbeing XR and exergaming" },
    ],
    tyotOtsikko: "Selected work",
    tyot: [
      {
        href: "/agent-pipeline",
        nimi: "Agent Pipeline",
        tunniste: "3,860 PRs, ~0.1% reverts",
        mita: "Architecture, deterministic CI gates, LoRA PR-screening fine-tunes, and isolated sandboxes where parallel agents ship tested code and I own every release.",
        kuvitus: "pipeline",
      },
      {
        href: "/cluster",
        nimi: "Private LLM Cluster",
        tunniste: "4 × GB10, 512 GB",
        mita: "Switchless 200 Gb/s ring plus RTX 5090 running DeepSeek-V4.1-Flash-1214, Muse-Glimmer-1.5-30B, Qwen4-35B-A3B, and custom fine-tuning workloads.",
        kuvitus: "cluster",
      },
      {
        href: "/xraise",
        nimi: "XRAISE",
        tunniste: "Live production",
        mita: "AI career coach helping young adults map strengths toward work or study, grounded in their own answers with offline safety classification.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "GDPR & local AI",
        mita: "Workplace load and recovery platform combining Polar data, GDPR/AI Act governance, strict employer isolation, and local GX10 processing.",
        kuvitus: "sudenkorento",
      },
      {
        href: "/door-visualizer",
        nimi: "Door Visualizer",
        tunniste: "v2.0 launched, €0/req",
        mita: "Browser and React Native app running custom-trained ONNX vision tiers (Nano INT8, Small FP16, Medium OTA) fully on-device.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/other",
        nimi: "Other Work",
        tunniste: "3 projects",
        mita: "Smart-wall exergames with custom latency compensation, an autonomous local-AI PC game experiment, and a CS2 map veto analyzer.",
        kuvitus: "other",
      },
    ],
    llmopsOtsikko: "LLMOps in practice",
    llmops: [
      { mika: "Model serving & optimization", miten: "Four-node switchless ring, native and quantized weights, scripted mode switching, Prometheus/Grafana telemetry, and tested backup restores." },
      { mika: "Custom training & fine-tuning", miten: "Chronological BF16 LoRA sweeps for Nemotron-3.5-Decision-8B on RTX 5090 plus custom ONNX vision model families for web and mobile." },
      { mika: "Evaluation before adoption", miten: "Models, quantizations, and harnesses are picked on frozen replay tasks, held-out test splits, and pre-registered ablations rather than guesswork." },
      { mika: "Trusted CI & production gates", miten: "Self-hosted GitHub Actions runs tests from the trusted base branch on every PR, paired with daily full main verification and structural growth limits." },
      { mika: "Multi-agent orchestration", miten: "Parallel role-scoped agents (builder, reviewer, evaluator) with minimal task tools and fail-closed cross-model review." },
      { mika: "Zero-trust agent security", miten: "No credentials or merge rights for agents, allowlisted egress proxy, symlink-safe boundary checks, container scanning, and centralized logs." },
    ],
    turvarajatOtsikko: "Guardrails around the LLM",
    turvarajatAlku: "User message",
    turvarajatLoppu: "Response",
    vaiheet: [
      {
        nro: "Step 1: Code",
        nimi: "Classification",
        mita: "Runs before the model, offline, no network",
        jos: "Crisis signal",
        silloin: "Always returns a fixed safety response, even during a full model outage",
      },
      {
        nro: "Step 2: Model",
        nimi: "Language model",
        mita: "Self-hosted cluster first",
        jos: "Server unavailable",
        silloin: "Routes to cloud fallback behind a circuit breaker protecting the node",
      },
      {
        nro: "Step 3: Code",
        nimi: "Schema check",
        mita: "Structured output checked before display",
        jos: "Malformed output",
        silloin: "Repaired safely or failed closed, never displays partial data",
      },
    ],
    turvarajatTeksti: "Code controls the flow, the model supplies the text.",
    turvarajatLinkkiHref: "/xraise",
    turvarajatLinkkiTeksti: "Read the XRAISE case study",
    periaateOtsikko: "When something goes wrong",
    periaateJohdanto:
      "I do not patch only the single symptom. I find the root cause and fix it as high in the stack as possible so the same class of failure cannot repeat.",
    pyramidiAria: "Five layers that prevent bugs, from strongest structural fix to human review",
    kerrokset: [
      { nimi: "Code & environment", mita: "interfaces, architecture, and sandboxes that prevent the error" },
      { nimi: "Static analysis", mita: "types, linters, structural gates, tests, CI" },
      { nimi: "Verification", mita: "check commands, replay benchmarks, evals" },
      { nimi: "Agent instructions", mita: "rules, playbooks, task contracts" },
      { nimi: "Human review" },
    ],
    pinoOtsikko: "Current stack & models",
    pino: [
      ["Active LLMs (Dec 2026)", ["DeepSeek-V4.1-Flash-1214", "Muse-Glimmer-1.5-30B", "Qwen4-35B-A3B", "Nemotron-3.5-Decision-8B", "NemoChonk-Flash-422B"]],
      ["Custom-trained models", ["Nemotron-3.5-Decision-8B LoRA v1-v3", "Pihla YOLO11s-pose & crop", "Pihla Mob Nano INT8 / Small FP16 / Medium OTA", "YOLO26s-pose & seg", "Doorway 4-class classifier"]],
      ["Speech & multimodal", ["Nemotron-3.5-Transcribe-30B", "Parakeet-TDT-0.6B", "Whisper Turbo", "GAIK Finnish dialects", "Sortformer 4-speaker", "Drama 3 TTS", "Chatterbox-Finnish", "Fibo 2.0", "Qwen-Image 2.1", "LTX-2.5"]],
      ["Inference & quant formats", ["dsgb10 ring", "TensorFold", "vLLM", "SGLang", "llama.cpp", "ONNX Runtime (WASM & mobile)", "NVFP4", "INT4 / INT8", "FP8 / FP16", "UD-Q4_K_XL", "FITQ2", "EXL3"]],
      ["Earlier & evaluated stacks", ["GLM-5.3 (gr8 EXLR8)", "GLM-5.3-Flash (TensorFold)", "Clef-flash (NVFP4)", "Inkling-2-Mini (DFlash2)", "Qwen3.8-27B (ninfer MTP-3)", "DeepSeek-V4.1-Flash-1017"]],
      ["Agents & tooling", ["Hermes", "Claude Code", "Codex", "Antigravity", "Zero-dependency local MCP server", "Custom skills & eval harnesses"]],
      ["Platform, obs & security", ["Linux", "Docker", "Ansible", "Self-hosted GitHub Actions", "Cloudflare Workers / D1 / R2", "Tailscale", "Cloudflare Tunnel", "Prometheus", "Grafana", "sparkDash", "Trivy"]],
      ["Applications & testing", ["TypeScript", "React", "Next.js", "React Native", "Python", "FastAPI", "Playwright", "Vitest", "pytest"]],
    ],
    minustaOtsikko: "About",
    minusta: [
      "I take AI systems from research prototype to production end to end. Door Visualizer started inside a university project and is now launched to resellers; XRAISE runs live coaching workshops on private infrastructure.",
      "I design the architecture, interfaces, fine-tuning pipelines, evaluation harnesses, and deterministic gates within which parallel AI agents produce tested code. I own debugging, security boundaries, and every decision about what ships.",
      "Optimization, automation, and clear failure modes drive how I build. I follow new models, inference engines, and security research daily. A new model or method goes into production only after it is measured against my own system.",
    ],
  },
  fi: {
    lang: "fi",
    kuvaus:
      "Tekoälyjärjestelmät tuotantoon: moniagenttiputket, oma LLM-klusteri, itse koulutetut mallit ja deterministiset suojakaiteet.",
    iskulause: "”Laitetaan onnistumaan.”",
    otsikko: "Tekoälyjärjestelmät tuotantoon.",
    luvut: [
      { luku: "68 156", selite: "mallipyyntöä viikossa omalla klusterilla (0,61 s TTFT, 97,2 % välimuisti)" },
      { luku: "3 860", selite: "yhdistettyä PR:ää 4 kk:ssa, 9 repoa (~0,1 % peruutusaste)" },
      { luku: "2 699", selite: "automaattista testitiedostoa tuotannon suojana" },
      { luku: "0", selite: "avointa sisääntuloporttia omassa klusterissa" },
    ],
    nytOtsikko: "Nykyiset roolit",
    nyt: [
      { missa: "XRAISE, LUT-yliopisto", mita: "tekninen vastaava nuorten tekoälyvalmentajan tuotantopalvelussa" },
      { missa: "Sudenkorento", mita: "tekninen vastaava tietosuojalähtöisessä työkuormituksen tekoälyalustassa" },
      { missa: "Oma AI-klusteri ja agenttiinfra", mita: "arkkitehti ja operaattori: 4 × GB10 -klusteri, omat LoRA/ONNX-mallit ja CI-putki" },
    ],
    taustaOtsikko: "Tausta",
    tausta: [
      { missa: "LUT-yliopisto", mita: "tietotekniikan maisterivaiheen kursseja kandiopintojen viimeisten rinnalla; aiempi tutkimusapulaisjakso liikuntapeleissä" },
    ],
    tyotOtsikko: "Valitut työt",
    tyot: [
      {
        href: "/fi/gx10-jarjestelma",
        nimi: "Agenttiputki",
        tunniste: "3 860 PR:ää, ~0,1 % peruutus",
        mita: "Arkkitehtuuri, deterministiset CI-portit, omat Nemotron LoRA -seulontamallit ja eristetyt ajoympäristöt, joissa agentit tuottavat testattua koodia.",
        kuvitus: "pipeline",
      },
      {
        href: "/fi/laitteisto",
        nimi: "Oma LLM-klusteri",
        tunniste: "4 × GB10, 512 Gt",
        mita: "Kytkimetön 200 Gb/s -rengas ja RTX 5090, joilla ajetaan DeepSeek-V4.1-Flash-1214, Muse-Glimmer-1.5-30B, Qwen4-35B-A3B sekä omia koulutusajoja.",
        kuvitus: "cluster",
      },
      {
        href: "/fi/xraise",
        nimi: "XRAISE",
        tunniste: "Tuotannossa",
        mita: "Nuorten tekoälyvalmentaja, jonka työkalut nojaavat käyttäjän omiin vastauksiin ja offline-turvaluokitukseen.",
        kuva: { src: "/kuvat/xraise-polku.webp", leveys: 1600, korkeus: 585 },
      },
      {
        href: "/fi/sudenkorento",
        nimi: "Sudenkorento",
        tunniste: "GDPR ja paikallinen AI",
        mita: "Työkuormituksen ja palautumisen alusta: Polar-data, GDPR/AI Act -hallinta, tekninen työnantajaeristys ja paikallinen GX10-käsittely.",
        kuvitus: "sudenkorento",
      },
      {
        href: "/fi/ovivalitsin",
        nimi: "Ovivalitsin",
        tunniste: "v2.0 julkaistu, 0 €/pyyntö",
        mita: "Selaimen ja React Nativen sovellus, jossa itse koulutetut ONNX-mallisarjat (Nano INT8, Small FP16, Medium OTA) pyörivät laitteella.",
        kuva: { src: "/kuvat/ovi-v2.webp", leveys: 1600, korkeus: 707, rajaus: "25% center" },
      },
      {
        href: "/fi/muut",
        nimi: "Muut työt",
        tunniste: "3 projektia",
        mita: "Liikuntapelit älyseinälle omalla viiveenkorjauksella, paikallisen tekoälyn PC-pelikoe sekä CS2-karttavetotyökalu.",
        kuvitus: "other",
      },
    ],
    llmopsOtsikko: "LLMOps käytännössä",
    llmops: [
      { mika: "Mallien ajo ja optimointi", miten: "Neljän solmun kytkimetön rengas, natiivi- ja kvantisoidut painot, skriptattu tilanvaihto, Prometheus/Grafana-valvonta ja testattu palautus." },
      { mika: "Oma koulutus ja hienosäätö", miten: "Kronologiset BF16 LoRA -koulutukset Nemotron-3.5-Decision-8B:lle RTX 5090:llä sekä omat ONNX-näkömallit webiin ja mobiiliin." },
      { mika: "Evaluointi ennen valintaa", miten: "Mallit, kvantisoinnit ja ympäristöt valitaan jäädytetyllä replay-sarjalla, eristetyllä testidatalla ja ennakkoon rekisteröidyillä ablaatioilla." },
      { mika: "Luotetut CI- ja tuotantoportit", miten: "Oma GitHub Actions -runneri lukee testiajurin luotetusta pohjahaarasta jokaisessa PR:ssä, lisäksi päivittäinen täysi main-ajo ja rakennerajat." },
      { mika: "Agenttien orkestrointi", miten: "Rinnakkaiset roolikohtaiset agentit (toteuttaja, katselmoija, arvioija), vain tehtävän työkalut ja fail-closed-ristimallitarkistus." },
      { mika: "Agenttien tietoturva", miten: "Ei avaimia tai merge-oikeutta, sallitun ulosmenon proxy, symlink-turvalliset rajatarkistukset, konttiskannaus ja keskitetyt lokit." },
    ],
    turvarajatOtsikko: "Turvarajat kielimallin ympärillä",
    turvarajatAlku: "Nuoren viesti",
    turvarajatLoppu: "Vastaus",
    vaiheet: [
      {
        nro: "Vaihe 1: Koodi",
        nimi: "Luokittelu",
        mita: "Ajetaan ennen mallia, offline, ilman verkkoa",
        jos: "Kriisiviesti",
        silloin: "Aina sama vakiovastaus, vaikka mallipalvelin olisi kokonaan alhaalla",
      },
      {
        nro: "Vaihe 2: Malli",
        nimi: "Kielimalli",
        mita: "Oma klusteri ensin",
        jos: "Palvelin alhaalla",
        silloin: "Pyyntö ohjataan pilvivaraan katkaisijan suojatessa kaatunutta solmua",
      },
      {
        nro: "Vaihe 3: Koodi",
        nimi: "Skeematarkistus",
        mita: "Jäsennelty vastaus tarkistetaan ennen näyttöä",
        jos: "Rikkinäinen vastaus",
        silloin: "Korjataan turvallisesti tai hylätään kokonaan, ei puolivalmista tulosta",
      },
    ],
    turvarajatTeksti: "Koodi ohjaa kulun, malli tuo sisällön.",
    turvarajatLinkkiHref: "/fi/xraise",
    turvarajatLinkkiTeksti: "Lue XRAISE-tapaustutkimus",
    periaateOtsikko: "Kun jokin menee pieleen",
    periaateJohdanto:
      "En paikkaa pelkkää oiretta. Etsin juurisyyn ja korjaan sen niin korkealla tasolla kuin pystyn, jotta sama virheluokka ei voi enää toistua.",
    pyramidiAria: "Viisi tasoa, joilla virhe torjutaan, vahvimmasta rakenteellisesta korjauksesta ihmisen katselmointiin",
    kerrokset: [
      { nimi: "Koodi ja ympäristö", mita: "rajapinnat, arkkitehtuuri ja hiekkalaatikot, jotka estävät virheen" },
      { nimi: "Staattinen analyysi", mita: "tyypit, lintterit, rakenneportit, testit, CI" },
      { nimi: "Verifiointi", mita: "tarkistuskomennot, replay-mittaukset, evaluoinnit" },
      { nimi: "Ohjeet agentille", mita: "säännöt, toimintaohjeet, tehtäväsopimukset" },
      { nimi: "Ihmisen katselmointi" },
    ],
    pinoOtsikko: "Nykyinen pino ja mallit",
    pino: [
      ["Aktiiviset LLM:t (12/2026)", ["DeepSeek-V4.1-Flash-1214", "Muse-Glimmer-1.5-30B", "Qwen4-35B-A3B", "Nemotron-3.5-Decision-8B", "NemoChonk-Flash-422B"]],
      ["Itse koulutetut mallit", ["Nemotron-3.5-Decision-8B LoRA v1-v3", "Pihla YOLO11s-pose ja crop", "Pihla Mob Nano INT8 / Small FP16 / Medium OTA", "YOLO26s-pose ja seg", "4-luokan oviluokittelija"]],
      ["Puhe ja multimodaali", ["Nemotron-3.5-Transcribe-30B", "Parakeet-TDT-0.6B", "Whisper Turbo", "GAIK suomen murteet", "Sortformer 4-puhujaa", "Drama 3 TTS", "Chatterbox-Finnish", "Fibo 2.0", "Qwen-Image 2.1", "LTX-2.5"]],
      ["Inferenssi ja kvantisoinnit", ["dsgb10-rengas", "TensorFold", "vLLM", "SGLang", "llama.cpp", "ONNX Runtime (WASM ja mobiili)", "NVFP4", "INT4 / INT8", "FP8 / FP16", "UD-Q4_K_XL", "FITQ2", "EXL3"]],
      ["Aiemmat ja arvioidut pinot", ["GLM-5.3 (gr8 EXLR8)", "GLM-5.3-Flash (TensorFold)", "Clef-flash (NVFP4)", "Inkling-2-Mini (DFlash2)", "Qwen3.8-27B (ninfer MTP-3)", "DeepSeek-V4.1-Flash-1017"]],
      ["Agentit ja työkalut", ["Hermes", "Claude Code", "Codex", "Antigravity", "Nollariippuvuuksinen paikallinen MCP-palvelin", "Omat skillit ja eval-putket"]],
      ["Alusta, valvonta ja turva", ["Linux", "Docker", "Ansible", "Oma GitHub Actions -runneri", "Cloudflare Workers / D1 / R2", "Tailscale", "Cloudflare Tunnel", "Prometheus", "Grafana", "sparkDash", "Trivy"]],
      ["Sovellukset ja testaus", ["TypeScript", "React", "Next.js", "React Native", "Python", "FastAPI", "Playwright", "Vitest", "pytest"]],
    ],
    minustaOtsikko: "Minusta",
    minusta: [
      "Vien tekoälyjärjestelmät tutkimusprototyypistä tuotantoon alusta loppuun. Ovivalitsin alkoi yliopistohankkeesta ja on nyt julkaistu jälleenmyyjille; XRAISE toimii oikeissa valmennustyöpajoissa omalla raudalla.",
      "Suunnittelen arkkitehtuurin, rajapinnat, hienosäätöputket, evaluointisarjat ja deterministiset portit, joiden sisällä rinnakkaiset agentit tuottavat testattua koodia. Itse vastaan vianetsinnästä, turvarajoista ja jokaisesta julkaisupäätöksestä.",
      "Optimointi, automaatio ja selkeä vikatilojen hallinta ohjaavat tapaani rakentaa. Seuraan päivittäin uusia malleja, inferenssimoottoreita ja tietoturvaa. Uusi malli tai menetelmä otetaan käyttöön vasta, kun se on arvioitu omaa järjestelmää vasten.",
    ],
  },
};
