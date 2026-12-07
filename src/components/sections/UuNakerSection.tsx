"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { copyToClipboard, LABOR_LAW_ARTICLES } from "@/data/content";
import { pageToPath } from "@/lib/routes";
import type { PageId } from "@/types/shockd";

export function UuNakerSection() {
  const { lang, t, switchPage } = useShockd();
  const isEn = lang === "en";

  const [catFilter, setCatFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const navSubPills: Array<{ id: PageId; label: string; active?: boolean }> = [
    { id: "kamus-hr", label: t.p2Kamus },
    { id: "hukum", label: t.p2Hukum },
    { id: "panduan", label: t.p2Panduan },
    { id: "uu-naker", label: t.p2LawRef, active: true },
  ];

  const categories = [
    { value: "all", label: t.uuFilterAll },
    { value: "kontrak", label: t.uuFilterContract },
    { value: "prosedur", label: t.uuFilterProc },
    { value: "pesangon", label: t.uuFilterPay },
  ];

  const filtered = LABOR_LAW_ARTICLES.filter((art) => {
    const matchCat = catFilter === "all" || art.cat === catFilter;
    const q = searchQuery.trim().toLowerCase();
    const hay = [art.source, art.title, art.titleEn, art.summary, art.summaryEn].join(" ").toLowerCase();
    return matchCat && (!q || hay.includes(q));
  });

  const handleCopyArticle = async (id: string) => {
    const art = LABOR_LAW_ARTICLES.find((a) => a.id === id);
    if (!art) return;
    const txt = `${art.source} - ${isEn ? art.titleEn : art.title}\n${isEn ? art.summaryEn : art.summary}\n(${art.url})`;
    await copyToClipboard(txt);
    setCopiedId(id);
    setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  return (
    <section id="uu-naker" className="page-section space-y-6" aria-labelledby="uu-heading">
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

      <div className="editorial-rule flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="uu-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.uuHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.uuSub}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.uuLink1}
          </a>
          <a
            href="https://peraturan.bpk.go.id/Details/161904/pp-no-35-tahun-2021"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.uuLink2}
          </a>
          <a
            href="https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.uuLink3}
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori pasal">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCatFilter(cat.value)}
              className={`btn-secondary tap-target text-xs ${catFilter === cat.value ? "active-tab" : ""}`}
              role="tab"
              aria-selected={catFilter === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="lawSearchInput" className="sr-only">
            Cari pasal atau kata kunci
          </label>
          <input
            type="search"
            id="lawSearchInput"
            className="input-field text-sm"
            placeholder={isEn ? "Search article, PKWT, H-14, bipartite..." : "Cari pasal, PKWT, H-14, bipartit..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="surface-card p-6 md:col-span-2 text-center space-y-2">
            <p className="text-sm font-bold">
              {isEn ? "No matching labor law articles found." : "Tidak ada pasal yang cocok dengan kata kunci tersebut."}
            </p>
          </div>
        ) : (
          filtered.map((art) => (
            <article key={art.id} className="surface-card p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="badge-verified">{isEn ? art.catLabelEn : art.catLabel}</span>
                  <span className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                    {art.source}
                  </span>
                </div>
                <h3 className="font-display-fun text-lg font-extrabold leading-snug">
                  {isEn ? art.titleEn : art.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {isEn ? art.summaryEn : art.summary}
                </p>
              </div>
              <div
                className="pt-3 border-t flex flex-wrap items-center justify-between gap-2"
                style={{ borderColor: "var(--border-soft)" }}
              >
                <button
                  type="button"
                  onClick={() => handleCopyArticle(art.id)}
                  className="btn-secondary tap-target text-xs"
                  style={{ minHeight: "34px", padding: "0.25rem 0.7rem" }}
                >
                  {copiedId === art.id
                    ? isEn
                      ? "Copied!"
                      : "Tersalin!"
                    : isEn
                      ? "Copy Article Citation"
                      : "Salin Pasal Ini"}
                </button>
                <a
                  href={art.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold underline"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {isEn ? "Official BPK / BPJS Source" : "Sumber Resmi JDIH / BPJS"}
                </a>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/guidelines"
          onClick={(e) => {
            e.preventDefault();
            switchPage("guidelines");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevGuidelines}
        </a>
        <a
          href="/hukum"
          onClick={(e) => {
            e.preventDefault();
            switchPage("hukum");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextLegal}
        </a>
      </div>
    </section>
  );
}
