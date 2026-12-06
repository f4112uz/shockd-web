import type { Metadata } from "next";
import { CvAtsSection } from "@/components/sections/CvAtsSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("cv-ats");

export default function CvAtsPage() {
  return <CvAtsSection />;
}
