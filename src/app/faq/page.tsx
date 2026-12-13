import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/FaqSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("faq");

export default function FaqPage() {
  return <FaqSection />;
}
