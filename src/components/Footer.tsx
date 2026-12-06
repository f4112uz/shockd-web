"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";

export function Footer() {
  const { switchPage, t } = useShockd();

  return (
    <footer
      className="surface-muted border-t-2 mt-12 py-6"
      style={{
        borderRadius: 0,
        borderLeft: 0,
        borderRight: 0,
        borderBottom: 0,
        borderColor: "var(--border-color)",
      }}
    >
      <div
        className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
        style={{ color: "var(--text-secondary)" }}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-shockd.png"
              alt="shockd Official Logo"
              style={{ height: "30px", width: "auto", borderRadius: "8px", display: "block" }}
            />
            <div className="font-display-fun font-extrabold text-sm" style={{ color: "var(--text-primary)" }}>
              {t.footerTagline}
            </div>
          </div>
          <p>{t.footerDisclaimer}</p>
        </div>

        <div className="flex flex-wrap gap-3 font-bold">
          <a
            href="https://peraturan.bpk.go.id/Download/154582/PP%20Nomor%2035%20Tahun%202021.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {t.footerLink1}
          </a>
          <a href="https://jkp.go.id/" target="_blank" rel="noopener noreferrer" className="underline">
            {t.footerLink2}
          </a>
          <a
            href="https://www.bpjsketenagakerjaan.go.id/jaminan-kehilangan-pekerjaan.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {t.footerLink3}
          </a>
          <a
            href="/guidelines"
            onClick={(e) => {
              e.preventDefault();
              switchPage("guidelines");
            }}
            className="underline"
          >
            {t.btnGuidelines}
          </a>
          <a
            href="/uu-naker"
            onClick={(e) => {
              e.preventDefault();
              switchPage("uu-naker");
            }}
            className="underline"
          >
            {t.p2LawRef}
          </a>
        </div>
      </div>
    </footer>
  );
}
