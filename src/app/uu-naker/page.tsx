import type { Metadata } from "next";
import { UuNakerSection } from "@/components/sections/UuNakerSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("uu-naker");

export default function UuNakerPage() {
  return <UuNakerSection />;
}
