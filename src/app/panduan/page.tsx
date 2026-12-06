import type { Metadata } from "next";
import { PanduanSection } from "@/components/sections/PanduanSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("panduan");

export default function PanduanPage() {
  return <PanduanSection />;
}
