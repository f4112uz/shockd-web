import type { Metadata } from "next";
import { BerandaSection } from "@/components/sections/BerandaSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("beranda");

export default function HomePage() {
  return <BerandaSection />;
}
