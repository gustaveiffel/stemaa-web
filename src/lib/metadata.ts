import type { Metadata } from "next";
import { contentFor } from "@/content";
import { homePath, pagePath, SITE_URL, type Lang, type PageId } from "./routes";

const SITE_NAME = "STEMAA";

function pageTitle(lang: Lang, id: PageId): string {
  const c = contentFor(lang);
  if (id === "legal") return c.legal.title;
  if (id === "contact") return c.contact.title;
  return c.sections[id].title;
}

function pageDescription(lang: Lang, id: PageId): string {
  const c = contentFor(lang);
  if (id === "legal") return c.legal.hook;
  if (id === "contact") return `${c.contact.hook} ${c.contact.paragraphs[0]}`;
  const s = c.sections[id];
  return `${s.hook} ${s.paragraphs[0]}`;
}

function alternates(paths: Record<Lang, string>, lang: Lang): Metadata["alternates"] {
  return {
    canonical: paths[lang],
    languages: { fr: paths.fr, en: paths.en, "x-default": paths.fr },
  };
}

const BASE: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.png" },
};

export function homeMetadata(lang: Lang): Metadata {
  const description = contentFor(lang).description;
  return {
    ...BASE,
    title: SITE_NAME,
    description,
    alternates: alternates({ fr: homePath("fr"), en: homePath("en") }, lang),
    openGraph: { title: SITE_NAME, description, siteName: SITE_NAME, locale: lang === "fr" ? "fr_FR" : "en_GB", type: "website" },
  };
}

export function pageMetadata(lang: Lang, id: PageId): Metadata {
  const title = `${SITE_NAME} — ${pageTitle(lang, id)}`;
  const description = pageDescription(lang, id);
  return {
    ...BASE,
    title,
    description,
    alternates: alternates({ fr: pagePath("fr", id), en: pagePath("en", id) }, lang),
    openGraph: { title, description, siteName: SITE_NAME, locale: lang === "fr" ? "fr_FR" : "en_GB", type: "website" },
  };
}
