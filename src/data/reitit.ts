export type Kieli = "en" | "fi";

export interface Reittipari {
  en: string;
  fi: string;
  labelEn: string;
  labelFi: string;
  inNav?: boolean;
}

export const REITIT: Reittipari[] = [
  { en: "/", fi: "/fi", labelEn: "Home", labelFi: "Etusivu" },
  { en: "/agent-pipeline", fi: "/fi/gx10-jarjestelma", labelEn: "Pipeline", labelFi: "Agenttiputki", inNav: true },
  { en: "/system-v2", fi: "/fi/jarjestelma-v2", labelEn: "System v2", labelFi: "Järjestelmä v2", inNav: true },
  { en: "/cluster", fi: "/fi/laitteisto", labelEn: "Hardware", labelFi: "Oma laitteisto", inNav: true },
  { en: "/xraise", fi: "/fi/xraise", labelEn: "XRAISE", labelFi: "XRAISE", inNav: true },
  { en: "/sudenkorento", fi: "/fi/sudenkorento", labelEn: "Sudenkorento", labelFi: "Sudenkorento", inNav: true },
  { en: "/door-visualizer", fi: "/fi/ovivalitsin", labelEn: "Visualizer", labelFi: "Ovivalitsin", inNav: true },
  { en: "/luolamestari", fi: "/fi/luolamestari", labelEn: "Luolamestari", labelFi: "Luolamestari", inNav: true },
  { en: "/other", fi: "/fi/muut", labelEn: "Games & Other", labelFi: "Pelit ja muut", inNav: true },
];

export function normalisoiPolku(pathname: string): string {
  const ilmaanHtml = pathname.replace(/\.html$/, "").replace(/\/index$/, "");
  const siivottu = ilmaanHtml.replace(/\/+$/, "");
  return siivottu || "/";
}

export function tunnistaKieli(pathname: string): Kieli {
  const polku = normalisoiPolku(pathname);
  return polku === "/fi" || polku.startsWith("/fi/") ? "fi" : "en";
}

export function vastinPolku(pathname: string, kohde: Kieli): string {
  const polku = normalisoiPolku(pathname);
  const pari = REITIT.find((r) => r.en === polku || r.fi === polku);
  if (pari) {
    return kohde === "fi" ? pari.fi : pari.en;
  }
  return kohde === "fi" ? "/fi" : "/";
}

export function navLinkit(kieli: Kieli): { href: string; teksti: string }[] {
  return REITIT.filter((r) => r.inNav).map((r) => ({
    href: kieli === "fi" ? r.fi : r.en,
    teksti: kieli === "fi" ? r.labelFi : r.labelEn,
  }));
}
