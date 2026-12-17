import Link from "next/link";
import { contentFor } from "@/content";
import { pagePath, SECTION_IDS, type Lang, type PageId } from "@/lib/routes";

interface MenuProps {
  lang: Lang;
  current?: PageId;
}

export function Menu({ lang, current }: MenuProps) {
  const c = contentFor(lang);
  return (
    <nav aria-label={c.menuLabel}>
      <ul className="menu">
        {SECTION_IDS.map((id) => (
          <li key={id}>
            <Link href={pagePath(lang, id)} aria-current={id === current ? "page" : undefined}>
              {c.menu[id]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
