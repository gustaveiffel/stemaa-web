import type { Metadata } from "next";
import { Cover } from "@/components/site/Cover";
import { homeMetadata } from "@/lib/metadata";

export const metadata: Metadata = homeMetadata("en");

export default function Home() {
  return <Cover lang="en" />;
}
