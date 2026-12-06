import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "shockd | Panduan Hak PHK, Kalkulator Pesangon UU 27/2026 & CV ATS",
  description:
    "Platform pemulihan karier dan panduan hak pekerja pasca-layoff di Indonesia: kalkulator pesangon UU No. 27/2026, simulasi dana darurat, surat bipartit, CV ATS, dan komunitas Spill aja!.",
  icons: { icon: "/logo-shockd.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${bricolageGrotesque.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
