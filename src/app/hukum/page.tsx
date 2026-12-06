import type { Metadata } from "next";
import { HukumSection } from "@/components/sections/HukumSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("hukum");

export default function HukumPage() {
  return <HukumSection />;
}
