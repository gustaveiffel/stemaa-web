import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageForSlug } from "@/components/site/PageForSlug";
import { pageMetadata } from "@/lib/metadata";
import { pageIdFromSlug, slugsFor } from "@/lib/routes";

const LANG = "fr";

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return slugsFor(LANG).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const id = pageIdFromSlug(LANG, (await params).slug);
  if (!id) notFound();
  return pageMetadata(LANG, id);
}

export default async function Page({ params }: Params) {
  return <PageForSlug lang={LANG} slug={(await params).slug} />;
}
