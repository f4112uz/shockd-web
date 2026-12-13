"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

export function LokerSection() {
  const { lang, t, switchPage, jobs, openGatedModal, setJobDetail, jobNotice, spillUser, setReportTarget } = useShockd();
  const isEn = lang === "en";

  const [deptFilter, setDeptFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = jobs.filter((jb) => {
    const matchDept = deptFilter === "all" || jb.dept === deptFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      jb.title.toLowerCase().includes(q) ||
      jb.company.toLowerCase().includes(q) ||
      jb.location.toLowerCase().includes(q);
    return matchDept && matchQ;
  });

  const depts = [
    { value: "all", label: isEn ? "All Divisions" : "Semua Divisi" },
    { value: "Teknologi & Data", label: "Anak Tech & Data" },
    { value: "Operasional & Finance", label: "Ops & Finance" },
    { value: "Kreatif & Marketing", label: "Kreatif & Marketing" },
  ];

  const memberLabel = spillUser?.username || "Member Terverifikasi";

  return (
    <section id="loker" className="page-section space-y-6" aria-labelledby="jobs-heading">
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
            className="btn-primary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p4LokerActive}
          </a>
          <a
            href="/talent-pool"
            onClick={(e) => {
              e.preventDefault();
              switchPage("talent-pool");
            }}
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p4TalentLink}
          </a>
        </div>
      </div>

      <div className="editorial-rule flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="jobs-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.lokerHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.lokerSub}
          </p>
        </div>
        <button type="button" onClick={() => openGatedModal("job")} className="btn-primary tap-target text-sm">
          {isEn ? "+ Share a Referral Job" : "+ Titip Loker Kantor Baru Kamu"}
        </button>
      </div>

      <div
        className="surface-muted p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
        style={{ borderStyle: "dashed", borderWidth: "2px", borderColor: "var(--border-color)" }}
      >
        <div className="space-y-0.5">
          <div className="font-display-fun font-extrabold text-sm" style={{ color: "var(--green-badge-text)" }}>
            {t.lokerSafetyTitle}
          </div>
          <p style={{ color: "var(--text-secondary)" }}>{t.lokerSafetyDesc}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/guidelines"
            onClick={(e) => {
              e.preventDefault();
              switchPage("guidelines");
            }}
            className="btn-secondary tap-target text-xs"
          >
            {isEn ? "Job Posting Rules" : "Syarat Nitip Loker"}
          </a>
        </div>
      </div>

      {jobNotice && (
        <div
          className="p-4 rounded-xl border-2 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)" }}
          role="status"
          aria-live="polite"
        >
          <strong style={{ color: "var(--green-badge-text)" }}>{jobNotice}</strong>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter bidang lowongan kerja">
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
          <label htmlFor="jobSearchInput" className="sr-only">
            Cari lowongan kerja
          </label>
          <input
            type="search"
            id="jobSearchInput"
            className="input-field text-sm"
            placeholder={isEn ? "Search role, city, or WFH..." : "Cari posisi, kota, atau WFH..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="surface-card p-8 md:col-span-3 text-center space-y-3">
            <h3 className="font-display-fun text-xl font-extrabold">
              {isEn ? "No Matching Referral Openings" : "Belum Ada Loker yang Pas Sama Filter Kamu"}
            </h3>
            <p className="text-sm max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "Is your new company hiring? Share an internal referral so laid-off peers can apply directly!"
                : "Kantor baru kamu lagi buka lowongan? Titip di sini dong biar temen-temen alumni layoff bisa langsung di-refer!"}
            </p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => openGatedModal("job")} className="btn-primary tap-target text-xs">
                {isEn ? "+ Share First Referral Job" : "+ Titip Loker Pertama"}
              </button>
            </div>
          </div>
        ) : (
          filtered.map((jb) => (
            <article key={jb.id} className="surface-card p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="badge-verified">{jb.dept}</span>
                  {jb.isPlaceholder ? (
                    <span className="badge-placeholder">{isEn ? "Example" : "Contoh"}</span>
                  ) : (
                <button
                  type="button"
                  onClick={() => setReportTarget({ storyId: jb.id, title: `${jb.title} - ${jb.company}`, targetType: "job" })}
                  className="underline hover:opacity-80 text-[11px] font-bold"
                  style={{ color: "var(--danger-text)", background: "none", border: "none", padding: 0 }}
                >
                  {isEn ? "Report" : "Laporkan"}
                </button>
                  )}
                </div>
                <h3 className="font-display-fun font-extrabold text-lg leading-snug">{jb.title}</h3>
                <div className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                  {jb.company}
                </div>
                <div className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  {isEn ? "Location" : "Lokasi"}: {jb.location} | {isEn ? "Referrer" : "Orang Dalem"}: {jb.referrer}
                </div>
                <p className="text-xs pt-1" style={{ color: "var(--text-secondary)" }}>
                  {jb.notes}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setJobDetail({
                    kind: "job",
                    title: jb.title,
                    subtitle: jb.company,
                    meta: `${isEn ? "Location" : "Lokasi"}: ${jb.location}`,
                    bodyTitle: `${isEn ? "Note from Referrer" : "Pesan dari Orang Dalem"} (${jb.referrer}):`,
                    body: jb.notes,
                    footerNote: isEn
                      ? `Member Access (${memberLabel}): Prepare your ATS CV for this opening. Sending your CV directly to the referrer through shockd is coming soon.`
                      : `Akses Member (${memberLabel}): Siapkan CV ATS kamu untuk posisi ini. Fitur kirim CV langsung ke orang dalem lewat shockd segera hadir.`,
                  })
                }
                className="btn-secondary tap-target w-full text-xs"
              >
                {isEn ? "View Referral Instructions" : "Intip Cara Nitip CV"}
              </button>
            </article>
          ))
        )}
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/cerita"
          onClick={(e) => {
            e.preventDefault();
            switchPage("cerita");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {isEn ? "Previous: Spill aja!" : "Sebelumnya: Spill aja!"}
        </a>
        <a
          href="/talent-pool"
          onClick={(e) => {
            e.preventDefault();
            switchPage("talent-pool");
          }}
          className="btn-primary tap-target text-xs"
        >
          {isEn ? "Next: 0-Day Talent Pool" : "Lanjut: Bursa Talent Siap Kerja"}
        </a>
      </div>
    </section>
  );
}
