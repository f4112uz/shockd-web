import type { Metadata } from "next";
import { LokerSection } from "@/components/sections/LokerSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("loker");

export default function LokerPage() {
  return <LokerSection />;
}
