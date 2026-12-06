import type { Metadata } from "next";
import { WaitlistSection } from "@/components/sections/WaitlistSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("komunitas-waitlist");

export default function KomunitasWaitlistPage() {
  return <WaitlistSection />;
}
