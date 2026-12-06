import type { Metadata } from "next";
import { KamusHrSection } from "@/components/sections/KamusHrSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("kamus-hr");

export default function KamusHrPage() {
  return <KamusHrSection />;
}
