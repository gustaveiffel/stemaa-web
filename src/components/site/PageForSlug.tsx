import { notFound } from "next/navigation";
import { pageIdFromSlug, type Lang } from "@/lib/routes";
import { ContactPage } from "./ContactPage";
import { InnerShell } from "./InnerShell";
import { LegalPage } from "./LegalPage";
import { SectionPage } from "./SectionPage";

interface PageForSlugProps {
  lang: Lang;
  slug: string;
}

export function PageForSlug({ lang, slug }: PageForSlugProps) {
  const id = pageIdFromSlug(lang, slug);
  if (!id) notFound();
  return (
    <InnerShell lang={lang} id={id}>
      {id === "contact" ? (
        <ContactPage lang={lang} />
      ) : id === "legal" ? (
        <LegalPage lang={lang} />
      ) : (
        <SectionPage lang={lang} id={id} />
      )}
    </InnerShell>
  );
}
