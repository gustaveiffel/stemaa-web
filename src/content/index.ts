import type { Lang } from "@/lib/routes";
import { en } from "./en";
import { fr } from "./fr";
import type { SiteContent } from "./types";

const CONTENT: Record<Lang, SiteContent> = { fr, en };

export function contentFor(lang: Lang): SiteContent {
  return CONTENT[lang];
}

export type { SiteContent } from "./types";
