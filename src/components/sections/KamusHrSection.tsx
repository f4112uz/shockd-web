"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { copyToClipboard, HR_DECODER_ITEMS } from "@/data/content";
import { pageToPath } from "@/lib/routes";
import type { PageId } from "@/types/shockd";

export function KamusHrSection() {
  const { lang, t, switchPage } = useShockd();
  const isEn = lang === "en";
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const item = HR_DECODER_ITEMS[activeIdx] || HR_DECODER_ITEMS[0];
  const tabLabels = [t.decTab1, t.decTab2, t.decTab3, t.decTab4];

  const handleCopy = async () => {
    await copyToClipboard(isEn ? item.reply_en : item.reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 3500);
  };

  const navSubPills: Array<{ id: PageId; label: string; active?: boolean }> = [
    { id: "kamus-hr", label: t.p2Kamus, active: true },
    { id: "hukum", label: t.p2Hukum },
    { id: "panduan", label: t.p2Panduan },
    { id: "uu-naker", label: t.p2LawRef },
  ];

  return (
    <section id="kamus-hr" className="page-section space-y-6" aria-labelledby="decoder-heading">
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

      <div className="editorial-rule flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="decoder-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.decoderHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.decoderSub}
          </p>
        </div>
        <span className="badge-verified">{t.decoderBadgeTop}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Pilih skenario kalimat HR">
          {tabLabels.map((lbl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`btn-secondary w-full text-left justify-start tap-target text-xs ${
                activeIdx === idx ? "active-tab" : ""
              }`}
              role="tab"
              aria-selected={activeIdx === idx}
            >
              <span>{lbl}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 surface-card p-6 space-y-4">
          <div className="space-y-2">
            <span className="badge-placeholder">{isEn ? item.badge_en : item.badge}</span>
            <h3 className="font-serif-editorial text-2xl font-extrabold">{isEn ? item.quote_en : item.quote}</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              <strong>{t.decMeaningTitle}</strong> {isEn ? item.meaning_en : item.meaning}
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
              {t.decReplyTitle}
            </div>
            <pre
              className="surface-muted p-4 text-xs whitespace-pre-wrap font-mono overflow-x-auto"
              style={{ color: "var(--text-primary)" }}
            >
              {isEn ? item.reply_en : item.reply}
            </pre>
          </div>

          <div className="flex items-center gap-3">
            <button type="button" onClick={handleCopy} className="btn-primary tap-target text-xs">
              {t.decoderCopyBtn}
            </button>
            {copied && (
              <span className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }} role="status" aria-live="polite">
                {isEn ? "Copied! Paste directly into WhatsApp or Email." : "Berhasil di-copy! Tinggal paste ke WA atau Email."}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/runway"
          onClick={(e) => {
            e.preventDefault();
            switchPage("runway");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevRunway}
        </a>
        <a
          href="/cv-ats"
          onClick={(e) => {
            e.preventDefault();
            switchPage("cv-ats");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextCv}
        </a>
      </div>
    </section>
  );
}
