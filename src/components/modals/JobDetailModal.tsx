"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";

export function JobDetailModal() {
  const { lang, jobDetail, setJobDetail } = useShockd();
  const isEn = lang === "en";

  if (!jobDetail) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jobDetailModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setJobDetail(null);
      }}
    >
      <div className="surface-card p-6 w-full max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="jobDetailModalTitle" className="font-serif-editorial text-2xl font-extrabold">
            {isEn ? "Verified Access Details" : "Detail Akses Terverifikasi"}
          </h2>
          <button type="button" onClick={() => setJobDetail(null)} className="btn-secondary tap-target text-xs">
            {isEn ? "Close (Esc)" : "Tutup (Esc)"}
          </button>
        </div>

        <div className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          <div className="p-3 surface-muted space-y-1">
            <div className="font-display-fun font-extrabold text-base" style={{ color: "var(--text-primary)" }}>
              {jobDetail.title}
            </div>
            <div className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
              {jobDetail.subtitle}
            </div>
            {jobDetail.meta && <div className="text-xs font-semibold">{jobDetail.meta}</div>}
          </div>

          <p>
            <strong>{jobDetail.bodyTitle}</strong>
            <br />
            {jobDetail.body}
          </p>

          <div
            className="p-3 rounded-xl border-2 text-xs"
            style={{
              backgroundColor: "var(--bg-green-subtle)",
              borderColor: "var(--green-badge-text)",
              color: "var(--text-primary)",
            }}
          >
            {jobDetail.footerNote}
          </div>
        </div>
      </div>
    </div>
  );
}
