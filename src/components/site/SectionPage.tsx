import Link from "next/link";
import { contentFor } from "@/content";
import type { TitledList } from "@/content/types";
import { pagePath, type Lang, type SectionId } from "@/lib/routes";

interface SectionPageProps {
  lang: Lang;
  id: Exclude<SectionId, "contact">;
}

function ListBlock({ list, className }: { list: TitledList; className?: string }) {
  return (
    <>
      {list.title && <h2 className={className ?? "kicker sub"}>{list.title}</h2>}
      <ul>
        {list.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export function SectionPage({ lang, id }: SectionPageProps) {
  const c = contentFor(lang);
  const s = c.sections[id];
  return (
    <article>
      <p className="kicker">{s.title}</p>
      <h1>{s.hook}</h1>
      <div className="body">
        <div>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.note && <p className="note">{s.note}</p>}
          {s.terms && <ListBlock list={s.terms} className="kicker sub cond" />}
        </div>
        <div>
          {s.list && <ListBlock list={s.list} />}
          {s.closing && <p className="note">{s.closing}</p>}
          {s.steps && (
            <ol>
              {s.steps.map((step) => (
                <li key={step.title}>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
      <Link className="cta" href={pagePath(lang, "contact")}>
        {c.cta}
      </Link>
    </article>
  );
}
