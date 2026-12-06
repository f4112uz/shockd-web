import type { Metadata } from "next";
import { KalkulatorSection } from "@/components/sections/KalkulatorSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("kalkulator");

export default function KalkulatorPage() {
  return <KalkulatorSection />;
}
