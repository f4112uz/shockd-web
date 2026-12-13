import type { Metadata } from "next";
import { KontakSection } from "@/components/sections/KontakSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("kontak");

export default function KontakPage() {
  return <KontakSection />;
}
