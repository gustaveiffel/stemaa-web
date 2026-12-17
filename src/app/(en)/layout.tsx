import type { ReactNode } from "react";
import { RootDocument } from "@/components/site/RootDocument";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
