import type { Metadata } from "next";
import { PrivasiSection } from "@/components/sections/PrivasiSection";
import { buildPageMetadata } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata("privasi");

export default function PrivasiPage() {
  return <PrivasiSection />;
}
