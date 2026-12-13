"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";
import { pageToPath } from "@/lib/routes";
import type { PageId } from "@/types/shockd";

type Label = { id: string; en: string };

const COLUMNS: Array<{ title: Label; links: Array<{ page: PageId; label: Label }> }> = [
  {
    title: { id: "Alat Gratis", en: "Free Tools" },
    links: [
      { page: "kalkulator", label: { id: "Kalkulator Pesangon", en: "Severance Calculator" } },
      { page: "runway", label: { id: "Runway Tabungan", en: "Savings Runway" } },
      { page: "cv-ats", label: { id: "CV Ramah ATS", en: "ATS CV Builder" } },
      { page: "hukum", label: { id: "Surat Bipartit", en: "Bipartite Letter" } },
      { page: "kamus-hr", label: { id: "Kamus Bahasa HR", en: "HR Decoder" } },
    ],
  },
  {
    title: { id: "Komunitas", en: "Community" },
    links: [
      { page: "cerita", label: { id: "Spill aja!", en: "Spill aja!" } },
      { page: "loker", label: { id: "Loker Ordal", en: "Referral Jobs" } },
      { page: "talent-pool", label: { id: "Bursa Talent", en: "Talent Pool" } },
      { page: "panduan", label: { id: "Checklist 30 Hari", en: "30-Day Checklist" } },
      { page: "guidelines", label: { id: "Aturan Main", en: "Guidelines" } },
    ],
  },
  {
    title: { id: "Bantuan", en: "Help" },
    links: [
      { page: "faq", label: { id: "FAQ", en: "FAQ" } },
      { page: "kontak", label: { id: "Hubungi Kami", en: "Contact Us" } },
      { page: "uu-naker", label: { id: "Referensi UU & Pasal", en: "Law References" } },
    ],
  },
];

const OFFICIAL_LINKS: Array<{ href: string; key: "footerLink1" | "footerLink2" | "footerLink3" }> = [
  {
    href: "https://peraturan.bpk.go.id/Download/154582/PP%20Nomor%2035%20Tahun%202021.pdf",
    key: "footerLink1",
  },
  { href: "https://jkp.go.id/", key: "footerLink2" },
  { href: "https://www.bpjsketenagakerjaan.go.id/jaminan-kehilangan-pekerjaan.html", key: "footerLink3" },
];

export function Footer() {
  const { switchPage, t, lang } = useShockd();
  const isEn = lang === "en";
  const L = (l: Label) => (isEn ? l.en : l.id);

  const nav = (page: PageId) => (e: React.MouseEvent) => {
    e.preventDefault();
    switchPage(page);
  };

  const linkClass = "hover:underline underline-offset-2";
  const headingClass = "font-display-fun font-extrabold text-sm mb-3";

  return (
    <footer
      className="surface-muted border-t-2 mt-12"
      style={{
        borderRadius: 0,
        borderLeft: 0,
        borderRight: 0,
        borderBottom: 0,
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-10 text-[13px]" style={{ color: "var(--text-secondary)" }}>
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
          <div className="col-span-2 md:col-span-4 space-y-3">
            <a href="/" onClick={nav("beranda")} aria-label="shockd">
              <img
                src="/logo-shockd.png"
                alt="shockd"
                style={{ height: "32px", width: "auto", borderRadius: "8px", display: "block" }}
              />
            </a>
            <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              {isEn ? "Post-layoff severance rights & career recovery." : "Panduan hak pesangon & karier pasca-layoff."}
            </p>
            <p className="max-w-xs">
              {isEn
                ? "Free tools and an anonymous community for workers in Indonesia facing layoffs."
                : "Alat gratis dan komunitas anonim untuk pekerja di Indonesia yang sedang menghadapi PHK."}
            </p>
            <a href={pageToPath("kontak")} onClick={nav("kontak")} className="btn-secondary tap-target text-xs inline-flex">
              {isEn ? "Contact us" : "Hubungi kami"}
            </a>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title.id} className="md:col-span-2" aria-label={L(col.title)}>
              <h3 className={headingClass} style={{ color: "var(--text-primary)" }}>
                {L(col.title)}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.page}>
                    <a href={pageToPath(l.page)} onClick={nav(l.page)} className={linkClass}>
                      {L(l.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav className="md:col-span-2" aria-label={isEn ? "Official sources" : "Sumber resmi"}>
            <h3 className={headingClass} style={{ color: "var(--text-primary)" }}>
              {isEn ? "Official Sources" : "Sumber Resmi"}
            </h3>
            <ul className="space-y-2">
              {OFFICIAL_LINKS.map((l) => (
                <li key={l.key}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {t[l.key]} ↗
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t space-y-3" style={{ borderColor: "var(--border-color)" }}>
          <p className="max-w-3xl">{t.footerDisclaimer}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} shockd. {isEn ? "All rights reserved." : "Hak cipta dilindungi."}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 font-bold">
              <a href={pageToPath("privasi")} onClick={nav("privasi")} className={linkClass}>
                {isEn ? "Privacy Policy" : "Kebijakan Privasi"}
              </a>
              <a href={pageToPath("ketentuan")} onClick={nav("ketentuan")} className={linkClass}>
                {isEn ? "Terms of Use" : "Syarat & Ketentuan"}
              </a>
              <a href={pageToPath("faq")} onClick={nav("faq")} className={linkClass}>
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
