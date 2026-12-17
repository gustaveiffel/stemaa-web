import { contentFor } from "@/content";
import { pagePath, type Lang } from "@/lib/routes";
import { ContactForm } from "./ContactForm";

const EMAIL = "contact@stemaa.com";

interface ContactPageProps {
  lang: Lang;
}

export function ContactPage({ lang }: ContactPageProps) {
  const c = contentFor(lang).contact;
  return (
    <article>
      <p className="kicker">{c.title}</p>
      <h1>{c.hook}</h1>
      <div className="body">
        <div>
          {c.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="lead">{c.firstStep}</p>
          <p>{c.address}</p>
          <p>
            <a className="mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
        </div>
        <div>
          <ContactForm lang={lang} strings={c.form} privacyHref={`${pagePath(lang, "legal")}#confidentialite`} />
        </div>
      </div>
    </article>
  );
}
