"use client";

import React, { useEffect, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { copyToClipboard, INITIAL_CV_STATE_EN, INITIAL_CV_STATE_ID } from "@/data/content";
import type { CvFormState } from "@/types/shockd";

export function CvAtsSection() {
  const { lang, t, switchPage, setTalentPrefill, openGatedModal } = useShockd();
  const isEn = lang === "en";

  const [cv, setCv] = useState<CvFormState>(INITIAL_CV_STATE_ID);
  const [polishFeedback, setPolishFeedback] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  useEffect(() => {
    setCv((prev) => {
      if (isEn && prev.summary.includes("Biasa ngurusin operasional")) {
        return {
          ...prev,
          summary: INITIAL_CV_STATE_EN.summary,
          expBullets: INITIAL_CV_STATE_EN.expBullets,
          edu: INITIAL_CV_STATE_EN.edu,
          avail: INITIAL_CV_STATE_EN.avail,
        };
      }
      if (!isEn && prev.summary.includes("Experienced in product operations")) {
        return {
          ...prev,
          summary: INITIAL_CV_STATE_ID.summary,
          expBullets: INITIAL_CV_STATE_ID.expBullets,
          edu: INITIAL_CV_STATE_ID.edu,
          avail: INITIAL_CV_STATE_ID.avail,
        };
      }
      return prev;
    });
  }, [isEn]);

  const bullets = cv.expBullets
    .split("\n")
    .map((b) => b.trim())
    .filter(Boolean);

  let score = 60;
  if (cv.email.trim() && cv.phone.trim()) score += 10;
  if (cv.summary.trim().length >= 40) score += 10;
  if (bullets.length >= 2) score += 10;
  if (/\d+%|\d+\s*(jam|hari|bulan|juta|ribu|x|hours|days)/i.test(`${cv.expBullets} ${cv.summary}`)) score += 10;

  const handlePolish = () => {
    if (isEn) {
      setCv((prev) => ({
        ...prev,
        summary:
          "Results-driven Product Operations & Data Analyst with 4+ years of experience streamlining cross-functional workflows, automating SQL/Excel reporting pipelines, and measurably reducing customer escalations. Immediately available to contribute from day one.",
        expBullets: [
          "Managed daily transaction data reconciliation and reduced financial reporting discrepancies by 98%.",
          "Redesigned ticket escalation SOPs with Customer Support, cutting average response SLA from 48 hours to 4 hours (91% faster).",
          "Built automated SQL and Excel operational performance dashboards, saving 12 hours of manual weekly reporting.",
        ].join("\n"),
      }));
    } else {
      setCv((prev) => ({
        ...prev,
        summary:
          "Spesialis Operasional Produk & Analisis Data dengan pengalaman lebih dari 4 tahun dalam mengoptimalkan alur kerja lintas tim, mengotomatisasi pelaporan berbasis SQL/Excel, serta menurunkan tingkat keluhan pengguna secara terukur. Siap berkontribusi penuh secara langsung (Immediately Available).",
        expBullets: [
          "Mengelola rekonsiliasi data transaksi harian secara akurat dan memangkas selisih pelaporan keuangan hingga 98%.",
          "Mengoptimalkan SOP penanganan keluhan bersama tim Customer Support sehingga mempercepat SLA respon dari 48 jam menjadi 4 jam (efisiensi 91%).",
          "Merancang dashboard pemantauan kinerja operasional berbasis SQL dan Microsoft Excel yang menghemat waktu rekapitulasi mingguan sebesar 12 jam kerja.",
        ].join("\n"),
      }));
    }
    setPolishFeedback(true);
    setTimeout(() => setPolishFeedback(false), 4500);
  };

  const handleCopyPlain = async () => {
    const plainCv = [
      (cv.name.trim() || "Nama Lengkap").toUpperCase(),
      cv.role.trim() || "Target Posisi",
      `${cv.email.trim() || "email@domain.id"} | ${cv.phone.trim() || "+62 812-0000-0000"} | ${cv.city.trim() || "Indonesia"}`,
      `${isEn ? "Availability" : "Status Ketersediaan"}: ${cv.avail.trim() || "Immediately Available"}`,
      "",
      "PROFESSIONAL SUMMARY",
      cv.summary.trim(),
      "",
      "WORK EXPERIENCE",
      `${cv.expTitle.trim() || "Posisi"} | ${cv.expCompany.trim() || "Nama Perusahaan"} (${cv.expPeriod.trim() || "Periode"})`,
      cv.expBullets.trim(),
      "",
      "EDUCATION",
      cv.edu.trim() || "Pendidikan Terakhir",
      "",
      "SKILLS & TOOLS",
      cv.skills.trim() || "Daftar Keahlian",
    ].join("\n");
    await copyToClipboard(plainCv);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 3500);
  };

  const handleSyncToTalent = () => {
    setTalentPrefill({
      name: cv.name.trim() || "Kandidat Siap Kerja",
      role: cv.role.trim() || "Specialist",
      pref: `${(cv.city.trim() || "Jakarta / Remote").split("|")[0].trim()} (0-Day Notice)`,
      skills: cv.skills.trim(),
      bio: cv.summary.trim(),
    });
    switchPage("talent-pool");
    openGatedModal("talent");
  };

  return (
    <section id="cv-ats" className="page-section space-y-6" aria-labelledby="ats-heading">
      <div className="editorial-rule flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="ats-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.atsHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.atsFullSubtitle}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-verified">
            {isEn ? `ATS Score: ${score}% Bot-Friendly` : `Skor ATS: ${score}% Ramah Bot`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 surface-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 pb-3" style={{ borderColor: "var(--border-soft)" }}>
            <h3 className="font-display-fun text-lg font-extrabold">{t.atsFormTitle}</h3>
            <button
              type="button"
              onClick={handlePolish}
              className="btn-secondary tap-target text-xs"
              style={{ backgroundColor: "var(--warn-badge-bg)", color: "var(--warn-badge-text)" }}
            >
              {t.atsMagicBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="cvNameInput" className="block text-xs font-bold mb-1">
                {t.atsNameLabel}
              </label>
              <input
                type="text"
                id="cvNameInput"
                className="input-field text-sm"
                value={cv.name}
                onChange={(e) => setCv((p) => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvRoleInput" className="block text-xs font-bold mb-1">
                {t.atsRoleLabel}
              </label>
              <input
                type="text"
                id="cvRoleInput"
                className="input-field text-sm"
                value={cv.role}
                onChange={(e) => setCv((p) => ({ ...p, role: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="cvEmailInput" className="block text-xs font-bold mb-1">
                {t.atsEmailLabel}
              </label>
              <input
                type="email"
                id="cvEmailInput"
                className="input-field text-sm"
                value={cv.email}
                onChange={(e) => setCv((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvPhoneInput" className="block text-xs font-bold mb-1">
                {t.atsPhoneLabel}
              </label>
              <input
                type="text"
                id="cvPhoneInput"
                className="input-field text-sm"
                value={cv.phone}
                onChange={(e) => setCv((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvCityInput" className="block text-xs font-bold mb-1">
                {t.atsCityLabel}
              </label>
              <input
                type="text"
                id="cvCityInput"
                className="input-field text-sm"
                value={cv.city}
                onChange={(e) => setCv((p) => ({ ...p, city: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cvSummaryInput" className="block text-xs font-bold mb-1">
              {t.atsSummaryLabel}
            </label>
            <textarea
              id="cvSummaryInput"
              rows={2}
              className="input-field text-sm"
              value={cv.summary}
              onChange={(e) => setCv((p) => ({ ...p, summary: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t-2" style={{ borderColor: "var(--border-soft)" }}>
            <div>
              <label htmlFor="cvExpCompany1" className="block text-xs font-bold mb-1">
                {t.atsCompLabel}
              </label>
              <input
                type="text"
                id="cvExpCompany1"
                className="input-field text-sm"
                value={cv.expCompany}
                onChange={(e) => setCv((p) => ({ ...p, expCompany: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvExpTitle1" className="block text-xs font-bold mb-1">
                {t.atsPosLabel}
              </label>
              <input
                type="text"
                id="cvExpTitle1"
                className="input-field text-sm"
                value={cv.expTitle}
                onChange={(e) => setCv((p) => ({ ...p, expTitle: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvExpPeriod1" className="block text-xs font-bold mb-1">
                {t.atsPeriodLabel}
              </label>
              <input
                type="text"
                id="cvExpPeriod1"
                className="input-field text-sm"
                value={cv.expPeriod}
                onChange={(e) => setCv((p) => ({ ...p, expPeriod: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cvExpBullets1" className="block text-xs font-bold mb-1">
              {t.atsBulletsLabel}
            </label>
            <textarea
              id="cvExpBullets1"
              rows={3}
              className="input-field text-sm"
              value={cv.expBullets}
              onChange={(e) => setCv((p) => ({ ...p, expBullets: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t-2" style={{ borderColor: "var(--border-soft)" }}>
            <div>
              <label htmlFor="cvEduInput" className="block text-xs font-bold mb-1">
                {t.atsEduLabel}
              </label>
              <input
                type="text"
                id="cvEduInput"
                className="input-field text-sm"
                value={cv.edu}
                onChange={(e) => setCv((p) => ({ ...p, edu: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cvStatusNoticeInput" className="block text-xs font-bold mb-1">
                {t.atsAvailLabel}
              </label>
              <input
                type="text"
                id="cvStatusNoticeInput"
                className="input-field text-sm"
                value={cv.avail}
                onChange={(e) => setCv((p) => ({ ...p, avail: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cvSkillsInput" className="block text-xs font-bold mb-1">
              {t.atsSkillsLabel}
            </label>
            <input
              type="text"
              id="cvSkillsInput"
              className="input-field text-sm"
              value={cv.skills}
              onChange={(e) => setCv((p) => ({ ...p, skills: e.target.value }))}
            />
          </div>

          {polishFeedback && (
            <div
              className="text-xs font-bold p-2.5 rounded-lg"
              style={{ backgroundColor: "var(--bg-green-subtle)", color: "var(--green-badge-text)" }}
              role="status"
              aria-live="polite"
            >
              {isEn
                ? "Boom! Your casual notes have been transformed into action-verb + metric-driven ATS bullets!"
                : "Boom! Kalimat santai kamu udah disulap jadi bahasa Action-Verb + Metrik terukur yang disukai sistem ATS & HRD!"}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div id="atsCvPrintArea" className="ats-paper p-6 md:p-8 space-y-4 shadow-sm">
            <div className="border-b-2 pb-3" style={{ borderColor: "#111827" }}>
              <h3 className="text-2xl font-bold uppercase tracking-wide" style={{ color: "#111827" }}>
                {(cv.name.trim() || "Nama Lengkap").toUpperCase()}
              </h3>
              <div className="text-sm font-bold mt-0.5" style={{ color: "#374151" }}>
                {cv.role.trim() || "Target Posisi"}
              </div>
              <div className="text-xs mt-1" style={{ color: "#4B5563" }}>
                {cv.email.trim() || "email@domain.id"} | {cv.phone.trim() || "+62 812-0000-0000"} |{" "}
                {cv.city.trim() || "Indonesia"}
              </div>
              <div className="text-xs font-bold mt-1" style={{ color: "#111827" }}>
                {isEn ? "Availability" : "Status Ketersediaan"}: {cv.avail.trim() || "Immediately Available"}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: "#111827", borderColor: "#D1D5DB" }}>
                PROFESSIONAL SUMMARY
              </div>
              <p className="text-xs" style={{ color: "#1F2937" }}>
                {cv.summary}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: "#111827", borderColor: "#D1D5DB" }}>
                WORK EXPERIENCE
              </div>
              <div className="flex flex-wrap justify-between items-baseline text-xs font-bold" style={{ color: "#111827" }}>
                <span>
                  {cv.expTitle.trim() || "Posisi"} | {cv.expCompany.trim() || "Nama Perusahaan"}
                </span>
                <span>{cv.expPeriod.trim() || "Periode"}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs" style={{ color: "#1F2937" }}>
                {bullets.map((b, i) => (
                  <li key={i}>{b.replace(/^[-*•]\s*/, "")}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: "#111827", borderColor: "#D1D5DB" }}>
                EDUCATION
              </div>
              <div className="text-xs font-medium" style={{ color: "#1F2937" }}>
                {cv.edu.trim() || "Pendidikan Terakhir"}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: "#111827", borderColor: "#D1D5DB" }}>
                SKILLS &amp; TOOLS
              </div>
              <p className="text-xs" style={{ color: "#1F2937" }}>
                {cv.skills.trim() || "Daftar Keahlian"}
              </p>
            </div>
          </div>

          <div className="p-3 surface-muted text-xs flex items-center justify-between gap-2">
            <span className="font-bold" style={{ color: "var(--accent-primary)" }}>
              {t.atsPrivacyNote}
            </span>
            <span className="badge-verified">{t.atsPrivacyBadge}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => window.print()} className="btn-primary tap-target flex-1 text-xs">
              {t.atsPrintBtn}
            </button>
            <button type="button" onClick={handleCopyPlain} className="btn-secondary tap-target text-xs">
              {t.atsCopyBtn}
            </button>
            <button
              type="button"
              onClick={handleSyncToTalent}
              className="btn-secondary tap-target w-full text-xs"
              style={{
                backgroundColor: "var(--bg-green-subtle)",
                color: "var(--green-badge-text)",
                borderColor: "var(--green-badge-text)",
              }}
            >
              {t.atsWaitlistBtn}
            </button>
          </div>

          {copyFeedback && (
            <div className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }} role="status" aria-live="polite">
              {isEn ? "ATS CV text copied to clipboard!" : "Teks CV ramah ATS udah ke-copy ke clipboard!"}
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
          href="/panduan"
          onClick={(e) => {
            e.preventDefault();
            switchPage("panduan");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextPanduan}
        </a>
      </div>
    </section>
  );
}
