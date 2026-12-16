import { homePath, type Lang } from "@/lib/routes";
import { Footer } from "./Footer";
import { Menu } from "./Menu";
import { WordmarkLetters } from "./Wordmark";

interface CoverProps {
  lang: Lang;
}

/** Page de garde : le mot, le filet, six entrées. Aucune phrase. */
export function Cover({ lang }: CoverProps) {
  return (
    <div className="cover">
      <main className="center">
        <div>
          <h1 className="wm">
            <WordmarkLetters />
          </h1>
          <div className="rule" aria-hidden="true" />
        </div>
        <Menu lang={lang} />
      </main>
      <Footer lang={lang} variant="cover" paths={{ fr: homePath("fr"), en: homePath("en") }} />
    </div>
  );
}
