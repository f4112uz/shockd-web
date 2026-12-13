import type { Metadata } from "next";
import { KetentuanSection } from "@/components/sections/KetentuanSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("ketentuan");

export default function KetentuanPage() {
  return <KetentuanSection />;
}
