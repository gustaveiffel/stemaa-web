import { contentFor } from "@/content";
import type { LegalBlock } from "@/content/types";
import type { Lang } from "@/lib/routes";

const EMAIL = "contact@stemaa.com";

/** Turns the contact address inside a sentence into a mailto link. */
function WithMailto({ text }: { text: string }) {
  const parts = text.split(EMAIL);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
        </span>
      ))}
    </>
  );
}

function Blocks({ blocks }: { blocks: readonly LegalBlock[] }) {
  return (
    <>
      {blocks.map((b) => (
        <section key={b.heading}>
          <h3>{b.heading}</h3>
          {b.items && (
            <ul>
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {b.paragraphs?.map((p) => (
            <p key={p}>
              <WithMailto text={p} />
            </p>
          ))}
        </section>
      ))}
    </>
  );
}

interface LegalPageProps {
  lang: Lang;
}

export function LegalPage({ lang }: LegalPageProps) {
  const l = contentFor(lang).legal;
  return (
    <article>
      <p className="kicker">{l.title}</p>
      <h1>{l.hook}</h1>
      <div className="legal">
        <section aria-labelledby="mentions">
          <h2 id="mentions">{l.noticeTitle}</h2>
          <Blocks blocks={l.notice} />
        </section>
        <section aria-labelledby="confidentialite">
          <h2 id="confidentialite">{l.privacyTitle}</h2>
          <p className="updated">{l.privacyUpdated}</p>
          <Blocks blocks={l.privacy} />
        </section>
      </div>
    </article>
  );
}
