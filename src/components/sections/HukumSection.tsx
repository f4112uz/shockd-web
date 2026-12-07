"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { copyToClipboard } from "@/data/content";
import { pageToPath } from "@/lib/routes";
import type { PageId } from "@/types/shockd";

export function HukumSection() {
  const { lang, t, switchPage } = useShockd();
  const isEn = lang === "en";

  const [kategori, setKategori] = useState(
    "Dipaksa menandatangani surat pengunduran diri (resign) agar perusahaan menghindari pembayaran pesangon"
  );
  const [perusahaan, setPerusahaan] = useState("");
  const [tanggal, setTanggal] = useState("2026-11-10");
  const [kronologi, setKronologi] = useState("");
  const [formError, setFormError] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const navSubPills: Array<{ id: PageId; label: string; active?: boolean }> = [
    { id: "kamus-hr", label: t.p2Kamus },
    { id: "hukum", label: t.p2Hukum, active: true },
    { id: "panduan", label: t.p2Panduan },
    { id: "uu-naker", label: t.p2LawRef },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!perusahaan.trim() || !kronologi.trim()) {
      setFormError(true);
      return;
    }
    setFormError(false);

    const draft = isEn
      ? [
          "INDUSTRIAL RELATIONS DISPUTE CHRONOLOGY SUMMARY (BIPARTITE PREPARATION)",
          "Generated via: shockd.vercel.app",
          "====================================================================",
          `1. Date Called by HR / Incident      : ${tanggal}`,
          `2. Company (Initials / Industry)     : ${perusahaan.trim()}`,
          `3. Core Issue                        : ${kategori}`,
          "",
          "4. Brief Chronology & Employee Position:",
          kronologi.trim(),
          "",
          "5. Legal Basis (Job Creation Law & Gov. Reg. PP No. 35/2021):",
          "- Art. 37 PP 35/2021: Written termination notice must be delivered at least 14 business days before termination.",
          "- Art. 39 PP 35/2021: If the worker rejects termination or disagrees on severance, Bipartite negotiation is mandatory.",
          "- Art. 40 PP 35/2021: Mandatory payment of Severance Pay (UP), Tenure Reward (UPMK), and Compensation of Rights (UPH).",
          "- JKP BPJS Ketenagakerjaan Claim: Requires official proof of termination plus Disnaker report receipt or Mutual Agreement.",
        ].join("\n")
      : [
          "DOKUMEN RINGKASAN KRONOLOGI PERSELISIHAN HUBUNGAN INDUSTRIAL (PERSIAPAN BIPARTIT)",
          "Diracik lewat: shockd.vercel.app",
          "====================================================================",
          `1. Tanggal Dipanggil HR / Kejadian   : ${tanggal}`,
          `2. Pihak Perusahaan (Inisial/Sektor) : ${perusahaan.trim()}`,
          `3. Pokok Masalah Utama               : ${kategori}`,
          "",
          "4. Kronologi Singkat & Posisi Pekerja:",
          kronologi.trim(),
          "",
          "5. Senjata Pasal & Payung Hukum (UU Cipta Kerja & PP Nomor 35 Tahun 2021):",
          "- Pasal 37 PP 35/2021: Pemberitahuan PHK wajib disampaikan tertulis paling lambat 14 hari kerja sebelum PHK.",
          "- Pasal 39 PP 35/2021: Apabila pekerja menolak PHK atau belum sepakat soal angka pesangon, wajib ditempuh perundingan Bipartit.",
          "- Pasal 40 PP 35/2021: Kewajiban mutlak pembayaran Uang Pesangon (UP), Uang Penghargaan Masa Kerja (UPMK), dan Uang Penggantian Hak (UPH).",
          "- Syarat Klaim JKP BPJS Ketenagakerjaan: Membutuhkan bukti PHK resmi beserta tanda terima laporan PHK dari Disnaker atau Akta Perjanjian Bersama.",
        ].join("\n");

    setGeneratedDraft(draft);
  };

  const handleCopy = async () => {
    await copyToClipboard(generatedDraft || t.legalDefaultOutput);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 3500);
  };

  return (
    <section id="hukum" className="page-section space-y-6" aria-labelledby="legal-heading">
      <div className="surface-muted p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {t.p2Label}
        </div>
        <div className="flex flex-wrap gap-2">
          {navSubPills.map((p) => (
            <a
              key={p.id}
              href={pageToPath(p.id)}
              onClick={(e) => {
                e.preventDefault();
                switchPage(p.id);
              }}
              className={`${p.active ? "btn-primary" : "btn-secondary"} tap-target text-xs`}
              style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
            >
              {p.label}
            </a>
          ))}
        </div>
      </div>

      <div className="editorial-rule">
        <h2 id="legal-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
          {t.legalHeading}
        </h2>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {t.legalSub}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-6 surface-card p-6 space-y-4" noValidate>
          <div>
            <label htmlFor="kasusKategoriSelect" className="block text-sm font-bold mb-1">
              {t.legalCaseLabel}
            </label>
            <select
              id="kasusKategoriSelect"
              className="input-field"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              required
            >
              <option value="Dipaksa menandatangani surat pengunduran diri (resign) agar perusahaan menghindari pembayaran pesangon">
                {t.legalOpt1}
              </option>
              <option value="Perhitungan Uang Pesangon di bawah standar minimum PP Nomor 35 Tahun 2021">
                {t.legalOpt2}
              </option>
              <option value="Kontrak PKWT diputus sepihak sebelum berakhir tanpa Uang Kompensasi & ganti rugi sisa kontrak">
                {t.legalOpt3}
              </option>
              <option value="Perusahaan menahan surat bukti PHK / tanda terima laporan Disnaker sehingga tidak bisa klaim JKP">
                {t.legalOpt4}
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="kasusPerusahaanInput" className="block text-sm font-bold mb-1">
                {t.legalCompLabel}
              </label>
              <input
                type="text"
                id="kasusPerusahaanInput"
                className="input-field"
                placeholder={isEn ? "e.g., Blue Logistics Startup (South Jakarta)" : "Contoh: Startup Logistik (Jakarta Selatan)"}
                value={perusahaan}
                onChange={(e) => setPerusahaan(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="kasusTanggalInput" className="block text-sm font-bold mb-1">
                {t.legalDateLabel}
              </label>
              <input
                type="date"
                id="kasusTanggalInput"
                className="input-field"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="kasusKronologiInput" className="block text-sm font-bold mb-1">
              {t.legalStoryLabel}
            </label>
            <textarea
              id="kasusKronologiInput"
              rows={4}
              className="input-field"
              placeholder={
                isEn
                  ? "Describe what HR said, the severance figure offered, and what documents you were asked to sign..."
                  : "Ceritakan HR bicara apa saja, ditawari berapa, dan diminta tanda tangan dokumen apa..."
              }
              value={kronologi}
              onChange={(e) => setKronologi(e.target.value)}
              required
            />
          </div>

          {formError && (
            <div
              className="text-xs font-bold p-3 rounded-lg"
              style={{ backgroundColor: "var(--danger-bg)", color: "var(--danger-text)" }}
              role="alert"
            >
              {isEn
                ? "Please fill in the company initials and chronology summary first."
                : "Lengkapi inisial perusahaan dan ringkasan kronologi terlebih dahulu."}
            </div>
          )}

          <button type="submit" className="btn-primary tap-target w-full">
            {t.legalGenBtn}
          </button>
        </form>

        <div className="lg:col-span-6 surface-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display-fun text-lg font-extrabold">{t.legalResultTitle}</h3>
            <span className="badge-verified">{t.legalReadyBadge}</span>
          </div>
          <pre
            className="surface-muted p-4 text-xs whitespace-pre-wrap font-mono overflow-x-auto"
            style={{ color: "var(--text-primary)", minHeight: "220px" }}
          >
            {generatedDraft || t.legalDefaultOutput}
          </pre>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={handleCopy} className="btn-secondary tap-target text-xs">
              {t.legalCopyBtn}
            </button>
            <a
              href="https://bantuanhukum.or.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary tap-target text-xs"
            >
              {t.legalLbhBtn}
            </a>
          </div>
          {copyFeedback && (
            <div className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }} role="status" aria-live="polite">
              {isEn ? "Chronology draft copied to clipboard!" : "Mantap! Draf kronologi udah ke-copy ke clipboard."}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/kamus-hr"
          onClick={(e) => {
            e.preventDefault();
            switchPage("kamus-hr");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevKamus}
        </a>
        <a
          href="/guidelines"
          onClick={(e) => {
            e.preventDefault();
            switchPage("guidelines");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextGuidelines}
        </a>
      </div>
    </section>
  );
}
