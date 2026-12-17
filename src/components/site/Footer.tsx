import Link from "next/link";
import { contentFor } from "@/content";
import { LANGS, pagePath, type Lang } from "@/lib/routes";

interface FooterProps {
  lang: Lang;
  /** Path of the current page in each language, for the FR / EN switch. */
  paths: Readonly<Record<Lang, string>>;
  variant: "cover" | "inner";
}

export function Footer({ lang, paths, variant }: FooterProps) {
  const c = contentFor(lang);
  return (
    <footer className={variant === "inner" ? "foot foot--inner" : "foot"}>
      <Link href={pagePath(lang, "legal")}>{c.legalLink}</Link>
      {variant === "cover" && <span aria-hidden="true">·</span>}
      <ul className="lang" aria-label={c.langLabel}>
        {LANGS.map((l) => (
          <li key={l}>
            {/* Plain <a>: each language has its own root layout (<html lang>), so a full load is intended. */}
            <a href={paths[l]} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
              {l.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
