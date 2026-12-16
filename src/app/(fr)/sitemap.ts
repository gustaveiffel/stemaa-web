import type { MetadataRoute } from "next";
import { homePath, LANGS, PAGE_IDS, pagePath, SITE_URL } from "@/lib/routes";

export const dynamic = "force-static";

function entry(paths: Record<"fr" | "en", string>): MetadataRoute.Sitemap {
  return LANGS.map((l) => ({
    url: `${SITE_URL}${paths[l]}`,
    alternates: { languages: { fr: `${SITE_URL}${paths.fr}`, en: `${SITE_URL}${paths.en}` } },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry({ fr: homePath("fr"), en: homePath("en") }),
    ...PAGE_IDS.flatMap((id) => entry({ fr: pagePath("fr", id), en: pagePath("en", id) })),
  ];
}
