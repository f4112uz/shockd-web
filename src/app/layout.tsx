import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/700.css";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "shockd | Panduan Hak PHK, Kalkulator Pesangon UU 27/2026 & CV ATS",
  description:
    "Platform pemulihan karier dan panduan hak pekerja pasca-layoff di Indonesia: kalkulator pesangon UU No. 27/2026, simulasi dana darurat, surat bipartit, CV ATS, dan komunitas Spill aja!.",
  icons: { icon: "/logo-shockd.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
