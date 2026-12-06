import type { Metadata } from "next";
import { RunwaySection } from "@/components/sections/RunwaySection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("runway");

export default function RunwayPage() {
  return <RunwaySection />;
}
