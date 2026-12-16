import Link from "next/link";
import type { ReactNode } from "react";
import { contentFor } from "@/content";
import { homePath, pagePath, type Lang, type PageId } from "@/lib/routes";
import { Footer } from "./Footer";
import { Menu } from "./Menu";
import { WordmarkLetters } from "./Wordmark";

interface InnerShellProps {
  lang: Lang;
  id: PageId;
  children: ReactNode;
}

const MAIN_ID = "contenu";

export function InnerShell({ lang, id, children }: InnerShellProps) {
  const c = contentFor(lang);
  return (
    <div className="view">
      <a className="skip" href={`#${MAIN_ID}`}>
        {c.skipLink}
      </a>
      <header className="bar">
        <Link href={homePath(lang)} className="wm" aria-label={c.homeLabel}>
          <WordmarkLetters />
        </Link>
        <Menu lang={lang} current={id} />
      </header>
      <main id={MAIN_ID} className="page" tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} variant="inner" paths={{ fr: pagePath("fr", id), en: pagePath("en", id) }} />
    </div>
  );
}
