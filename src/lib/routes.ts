export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const SECTION_IDS = [
  "research",
  "advisory",
  "delivery",
  "sectors",
  "method",
  "contact",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
export type PageId = SectionId | "legal";

export const PAGE_IDS: readonly PageId[] = [...SECTION_IDS, "legal"];

export const SITE_URL = "https://stemaa.com";

const SLUGS: Record<Lang, Record<PageId, string>> = {
  fr: {
    research: "recherche",
    advisory: "conseil",
    delivery: "realisation",
    sectors: "terrains",
    method: "methode",
    contact: "contact",
    legal: "mentions-legales",
  },
  en: {
    research: "research",
    advisory: "advisory",
    delivery: "delivery",
    sectors: "sectors",
    method: "method",
    contact: "contact",
    legal: "legal",
  },
};

export function homePath(lang: Lang): string {
  return lang === "fr" ? "/" : "/en";
}

export function pagePath(lang: Lang, id: PageId): string {
  return `/${lang}/${SLUGS[lang][id]}`;
}

export function slugsFor(lang: Lang): string[] {
  return PAGE_IDS.map((id) => SLUGS[lang][id]);
}

export function pageIdFromSlug(lang: Lang, slug: string): PageId | null {
  return PAGE_IDS.find((id) => SLUGS[lang][id] === slug) ?? null;
}

export function otherLang(lang: Lang): Lang {
  return lang === "fr" ? "en" : "fr";
}
