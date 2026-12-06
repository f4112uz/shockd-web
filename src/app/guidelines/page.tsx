import type { Metadata } from "next";
import { GuidelinesSection } from "@/components/sections/GuidelinesSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("guidelines");

export default function GuidelinesPage() {
  return <GuidelinesSection />;
}
