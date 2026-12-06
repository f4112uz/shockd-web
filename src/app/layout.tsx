import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "shockd | Panduan Hak PHK, Kalkulator Pesangon UU 27/2026 & CV ATS",
  description:
    "Platform pemulihan karier dan panduan hak pekerja pasca-layoff di Indonesia: kalkulator pesangon UU No. 27/2026, simulasi dana darurat, surat bipartit, CV ATS, dan komunitas Spill aja!.",
  icons: { icon: "/logo-shockd.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, padding: 0, backgroundColor: "#FAF9F7" }}>{children}</body>
    </html>
  );
}
