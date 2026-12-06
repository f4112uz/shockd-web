import type { Metadata } from "next";
import { CeritaSection } from "@/components/sections/CeritaSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("cerita");

export default function CeritaPage() {
  return <CeritaSection />;
}
