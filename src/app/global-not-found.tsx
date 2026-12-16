import type { Metadata } from "next";
import Link from "next/link";
import { italiana } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "STEMAA — 404", robots: { index: false } };

/** Bilingual 404 (FR first). Served by Cloudflare Pages for unknown paths. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={italiana.variable}>
      <body>
        <div className="cover">
          <main className="center">
            <div>
              <p className="wm" aria-hidden="true">
                <span>ste</span>
                <span>m</span>
                <span>aa</span>
              </p>
              <div className="rule" aria-hidden="true" />
            </div>
            <h1 className="kicker">Page introuvable · <span lang="en">Page not found</span></h1>
            <ul className="menu">
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li lang="en">
                <a href="/en">Home</a>
              </li>
            </ul>
          </main>
        </div>
      </body>
    </html>
  );
}
