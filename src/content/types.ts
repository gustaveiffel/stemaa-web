import type { SectionId } from "@/lib/routes";

export interface TitledList {
  readonly title?: string;
  readonly items: readonly string[];
}

export interface Step {
  readonly title: string;
  readonly text: string;
}

/** One of the five editorial pages (Research … Method). */
export interface SectionContent {
  readonly title: string;
  readonly hook: string;
  readonly paragraphs: readonly string[];
  readonly list?: TitledList;
  readonly steps?: readonly Step[];
  readonly terms?: TitledList;
  readonly note?: string;
  /** Shown after the list, in the same column, so the reading order matches the copy on mobile too. */
  readonly closing?: string;
}

export interface ContactContent {
  readonly title: string;
  readonly hook: string;
  readonly paragraphs: readonly string[];
  readonly firstStep: string;
  readonly address: string;
  readonly form: {
    readonly legend: string;
    readonly name: string;
    readonly email: string;
    readonly message: string;
    readonly submit: string;
    readonly sending: string;
    readonly success: string;
    readonly error: string;
    readonly tooMany: string;
    readonly consent: string;
    readonly privacyLink: string;
  };
}

export interface LegalBlock {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly string[];
}

export interface LegalContent {
  readonly title: string;
  readonly hook: string;
  readonly noticeTitle: string;
  readonly notice: readonly LegalBlock[];
  readonly privacyTitle: string;
  readonly privacyUpdated: string;
  readonly privacy: readonly LegalBlock[];
}

export interface SiteContent {
  readonly description: string;
  readonly menu: Readonly<Record<SectionId, string>>;
  readonly menuLabel: string;
  readonly homeLabel: string;
  readonly langLabel: string;
  readonly legalLink: string;
  readonly cta: string;
  readonly skipLink: string;
  readonly sections: Readonly<Record<Exclude<SectionId, "contact">, SectionContent>>;
  readonly contact: ContactContent;
  readonly legal: LegalContent;
}
