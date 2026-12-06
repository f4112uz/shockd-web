import type { Metadata } from "next";
import { TalentPoolSection } from "@/components/sections/TalentPoolSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("talent-pool");

export default function TalentPoolPage() {
  return <TalentPoolSection />;
}
