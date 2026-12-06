"use client";

import React, { useEffect, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { detectContentRisk, sanitizeSensitiveText } from "@/data/content";

const SAMPLE_ID =
  "PT Maju Mundur Jaya nyuruh gua resign tanpa pesangon, terus HRD bernama Budi minta gua tanda tangan sekarang juga!";
const SAMPLE_EN =
  "PT Maju Mundur Jaya forced me to resign without severance, and HR manager Budi told me to sign right now!";

export function GuidelinesSection() {
  const { lang, t, switchPage } = useShockd();
  const isEn = lang === "en";

  const [draftText, setDraftText] = useState(SAMPLE_ID);
  const [scanResult, setScanResult] = useState<{ status: "default" | "safe" | "issues" | "empty"; issues?: string[] }>({
    status: "default",
  });

  useEffect(() => {
    setDraftText((prev) => {
      if (isEn && prev === SAMPLE_ID) return SAMPLE_EN;
      if (!isEn && prev === SAMPLE_EN) return SAMPLE_ID;
      return prev;
    });
  }, [isEn]);

  const runScan = (textToScan = draftText) => {
    const trimmed = textToScan.trim();
    if (!trimmed) {
      setScanResult({ status: "empty" });
      return;
    }
    const issues = detectContentRisk(trimmed);
    if (issues.length === 0) {
      setScanResult({ status: "safe" });
    } else {
      setScanResult({ status: "issues", issues });
    }
  };

  const handleSanitize = () => {
    const sanitized = sanitizeSensitiveText(draftText);
    setDraftText(sanitized);
    runScan(sanitized);
  };

  const boxStyle =
    scanResult.status === "safe"
      ? { backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)", color: "var(--text-primary)" }
      : scanResult.status === "issues"
        ? { backgroundColor: "var(--danger-bg)", borderColor: "var(--danger-text)", color: "var(--text-primary)" }
        : { backgroundColor: "var(--bg-warn-subtle)", borderColor: "var(--warn-badge-text)", color: "var(--text-primary)" };

  return (
    <section id="guidelines" className="page-section space-y-6" aria-labelledby="guidelines-heading">
      <div className="editorial-rule flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="guidelines-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.guidelinesHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.guidelinesSub}
          </p>
        </div>
        <span className="badge-verified">{t.guideReadBadge}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="surface-card p-6 space-y-3" style={{ borderTop: "6px solid var(--green-badge-text)" }}>
          <span className="badge-verified">{t.guideAllowedTitle}</span>
          <h3 className="font-display-fun text-xl font-extrabold">{t.guideAllowedSub}</h3>
          <ul className="list-disc list-inside space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            <li>{t.guideAllow1}</li>
            <li>{t.guideAllow2}</li>
            <li>{t.guideAllow3}</li>
            <li>{t.guideAllow4}</li>
          </ul>
        </div>

        <div className="surface-card p-6 space-y-3" style={{ borderTop: "6px solid var(--danger-text)" }}>
          <span className="badge-danger">{t.guideBannedTitle}</span>
          <h3 className="font-display-fun text-xl font-extrabold">{t.guideBannedSub}</h3>
          <ul className="list-disc list-inside space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            <li>{t.guideBan1}</li>
            <li>{t.guideBan2}</li>
            <li>{t.guideBan3}</li>
            <li>{t.guideBan4}</li>
          </ul>
        </div>
      </div>

      <div className="surface-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display-fun text-xl font-extrabold">{t.scannerTitle}</h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {t.scannerSub}
            </p>
          </div>
          <span className="badge-placeholder">LIVE TEXT SCANNER</span>
        </div>

        <div>
          <label htmlFor="guidelinesTestInput" className="block text-xs font-bold mb-1">
            {t.scannerInputLabel}
          </label>
          <textarea
            id="guidelinesTestInput"
            rows={3}
            className="input-field text-sm"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => runScan()} className="btn-primary tap-target text-xs">
            {t.scannerCheckBtn}
          </button>
          <button type="button" onClick={handleSanitize} className="btn-secondary tap-target text-xs">
            {t.scannerSanitizeBtn}
          </button>
        </div>

        <div className="p-4 rounded-xl border-2 text-xs space-y-1" style={boxStyle} role="status" aria-live="polite">
          {scanResult.status === "default" && t.scannerDefaultResult}
          {scanResult.status === "empty" &&
            (isEn ? "Type or paste some text above before scanning!" : "Ketik dulu kalimat yang mau dites di kotak atas ya!")}
          {scanResult.status === "safe" && (
            <>
              <strong>{isEn ? "SAFE TO POST!" : "AMAN SENTOSA!"}</strong>{" "}
              {isEn
                ? "Your draft contains no explicit company/individual names or scam keywords."
                : "Kalimat lu bebas dari penyebutan nama terang PT/individu maupun kata kunci scam/pungli."}
            </>
          )}
          {scanResult.status === "issues" && scanResult.issues && (
            <>
              <strong>
                {isEn
                  ? `DETECTED POTENTIAL ISSUES (${scanResult.issues.length} Items):`
                  : `TERDETEKSI POTENSI MASALAH (${scanResult.issues.length} Poin):`}
              </strong>
              <ul className="list-disc list-inside pt-1 space-y-0.5">
                {scanResult.issues.map((issue, i) => (
                  <li key={i}>{issue}</li>
                ))}
              </ul>
              <div className="pt-1 italic">
                {isEn
                  ? 'Tip: Click "Auto-Redact Company Names & Sensitive Terms" to clean it automatically!'
                  : 'Solusi: Klik tombol "Auto-Sensor Nama PT & Kata Rawan" buat merapikan otomatis!'}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="#hukum"
          onClick={(e) => {
            e.preventDefault();
            switchPage("hukum");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevLegal}
        </a>
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            switchPage("beranda");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnBackHome}
        </a>
      </div>
    </section>
  );
}
