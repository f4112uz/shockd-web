"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

export function TalentPoolSection() {
  const { lang, t, switchPage, talents, openGatedModal, setJobDetail, talentNotice, spillUser, setReportTarget } = useShockd();
  const isEn = lang === "en";

  const [deptFilter, setDeptFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = talents.filter((tl) => {
    const matchDept = deptFilter === "all" || tl.dept === deptFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      tl.role.toLowerCase().includes(q) ||
      tl.skills.toLowerCase().includes(q) ||
      tl.bio.toLowerCase().includes(q);
    return matchDept && matchQ;
  });

  const depts = [
    { value: "all", label: isEn ? "All Talent" : "Semua Talent" },
    { value: "Teknologi & Data", label: "Anak Tech & Data" },
    { value: "Operasional & Finance", label: "Ops & Finance" },
    { value: "Kreatif & Marketing", label: "Kreatif & Marketing" },
  ];

  const memberLabel = spillUser?.username || "Member Terverifikasi";

  return (
    <section id="talent-pool" className="page-section space-y-6" aria-labelledby="talent-heading">
      <div className="surface-muted p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {t.p4Label}
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/loker"
            onClick={(e) => {
              e.preventDefault();
              switchPage("loker");
            }}
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p4LokerBack}
          </a>
          <a
            href="/talent-pool"
            onClick={(e) => {
              e.preventDefault();
              switchPage("talent-pool");
            }}
            className="btn-primary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p4TalentActive}
          </a>
        </div>
      </div>

      <div className="editorial-rule flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="talent-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.talentHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.talentSub}
          </p>
        </div>
        <button type="button" onClick={() => openGatedModal("talent")} className="btn-primary tap-target text-sm">
          {isEn ? "+ Publish Profile to Talent Pool" : "+ Pajang Profilmu di Bursa Talent"}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter divisi bursa talent">
          {depts.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setDeptFilter(d.value)}
              className={`btn-secondary tap-target text-xs ${deptFilter === d.value ? "active-tab" : ""}`}
              role="tab"
              aria-selected={deptFilter === d.value}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="talentSearchInput" className="sr-only">
            Cari skill atau posisi kandidat
          </label>
          <input
            type="search"
            id="talentSearchInput"
            className="input-field text-sm"
            placeholder={isEn ? "Search skill (SQL, React, Tax)..." : "Cari skill (SQL, React, Pajak)..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {talentNotice && (
        <div
          className="p-4 rounded-xl border-2 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)" }}
          role="status"
          aria-live="polite"
        >
          <strong style={{ color: "var(--green-badge-text)" }}>{talentNotice}</strong>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="surface-card p-8 md:col-span-3 text-center space-y-3">
            <h3 className="font-display-fun text-xl font-extrabold">
              {isEn ? "No Matching Candidate Profiles" : "Belum Ada Profil Kandidat yang Sesuai Filter"}
            </h3>
            <p className="text-sm max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "Publish your short profile and top skills here so partner recruiters can reach out directly!"
                : "Pajang profil singkat dan keahlian utama kamu di sini supaya rekruter dan HR Partner bisa langsung menghubungi kamu!"}
            </p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => openGatedModal("talent")} className="btn-primary tap-target text-xs">
                {isEn ? "+ Publish First Profile" : "+ Pajang Profil Pertama"}
              </button>
            </div>
          </div>
        ) : (
          filtered.map((tl) => (
            <article key={tl.id} className="surface-card p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="badge-verified">{tl.dept}</span>
                  {tl.isPlaceholder ? (
                    <span className="badge-placeholder">{isEn ? "Example" : "Contoh"}</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span className="badge-placeholder">0-Day Notice</span>
                <button
                      type="button"
                      onClick={() => setReportTarget({ storyId: tl.id, title: `${tl.role} - ${tl.name}`, targetType: "talent" })}
                      className="underline hover:opacity-80 text-[11px] font-bold"
                      style={{ color: "var(--danger-text)", background: "none", border: "none", padding: 0 }}
                    >
                      {isEn ? "Report" : "Laporkan"}
                    </button>
                    </span>
                  )}
                </div>
                <h3 className="font-display-fun font-extrabold text-lg leading-snug">{tl.role}</h3>
                <div className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                  {tl.name} | {tl.pref}
                </div>
                <div className="text-xs p-2 surface-muted font-semibold" style={{ color: "var(--text-primary)" }}>
                  Skills: {tl.skills}
                </div>
                <p className="text-xs pt-1" style={{ color: "var(--text-secondary)" }}>
                  {tl.bio}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setJobDetail({
                    kind: "talent",
                    title: tl.role,
                    subtitle: `${tl.name} | ${tl.pref}`,
                    meta: `Skills: ${tl.skills}`,
                    bodyTitle: isEn ? "Candidate Summary:" : "Ringkasan Kandidat:",
                    body: tl.bio,
                    footerNote: isEn
                      ? `Recruiter Access (${memberLabel}): Sending interview invitations to ${tl.name} directly through shockd is coming soon.`
                      : `Akses Rekruter (${memberLabel}): Fitur kirim undangan interview langsung ke ${tl.name} lewat shockd segera hadir.`,
                  })
                }
                className="btn-secondary tap-target w-full text-xs"
              >
                {isEn ? "Contact & View ATS CV" : "Hubungi & Intip CV ATS Kandidat"}
              </button>
            </article>
          ))
        )}
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/loker"
          onClick={(e) => {
            e.preventDefault();
            switchPage("loker");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {isEn ? "Previous: Referral Jobs" : "Sebelumnya: Loker Orang Dalem"}
        </a>
        <a
          href="/hukum"
          onClick={(e) => {
            e.preventDefault();
            switchPage("hukum");
          }}
          className="btn-primary tap-target text-xs"
        >
          {isEn ? "Next: Bipartite Letter" : "Lanjut: Surat Cinta Bipartit"}
        </a>
      </div>
    </section>
  );
}
