import type { ReactNode } from "react";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { italiana } from "@/lib/fonts";
import type { Lang } from "@/lib/routes";
import "@/app/globals.css";

interface RootDocumentProps {
  lang: Lang;
  children: ReactNode;
}

/** Shared <html> shell. Each language has its own root layout so <html lang> is right in the static HTML. */
export function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html lang={lang} className={italiana.variable}>
      <body>
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
