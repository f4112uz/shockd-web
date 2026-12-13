"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

export function ReportStoryModal() {
  const { lang, reportTarget, setReportTarget } = useShockd();
  const isEn = lang === "en";

  const [reason, setReason] = useState("Doxing / Menyebut nama terang PT atau individu");
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  if (!reportTarget) return null;

  const handleClose = () => {
    setFeedback(null);
    setDetails("");
    setReportTarget(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storyId: reportTarget.storyId,
          targetType: reportTarget.targetType || "story",
          reason,
          details: details.trim(),
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Gagal mengirim laporan.");
      setFeedback({
        ok: true,
        text: isEn
          ? "Report received. Our moderation team will review this post promptly."
          : "Terima kasih! Laporanmu sudah masuk ke antrean moderasi Admin untuk segera ditinjau.",
      });
      setDetails("");
      setTimeout(() => {
        handleClose();
      }, 1800);
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : "Gagal terhubung ke server.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reportModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="surface-card p-6 w-full max-w-md space-y-4 my-6">
        <div className="flex items-center justify-between">
          <h2 id="reportModalTitle" className="font-serif-editorial text-2xl font-extrabold">
            {isEn ? "Report Post" : "Laporkan Postingan"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "36px", padding: "0.25rem 0.7rem" }}
          >
            {isEn ? "Close" : "Tutup"}
          </button>
        </div>

        <p className="text-xs font-bold p-2.5 rounded-lg surface-muted">
          {isEn ? "Post: " : "Postingan: "}
          {reportTarget.title}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <input
            type="text"
            name="website_url"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            style={{ display: "none" }}
            aria-hidden="true"
          />
          <div>
            <label htmlFor="reportReasonSelect" className="block text-xs font-bold mb-1">
              {isEn ? "Report Reason (Per Guidelines)" : "Alasan Pelaporan (Sesuai Aturan Main)"}
            </label>
            <select
              id="reportReasonSelect"
              className="input-field text-sm"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            >
              <option value="Doxing / Menyebut nama terang PT atau individu">
                Doxing / Menyebut nama terang PT atau individu
              </option>
              <option value="Tuduhan pidana / fitnah rawan UU ITE">
                Tuduhan pidana / fitnah rawan UU ITE
              </option>
              <option value="Lowongan atau profil palsu / penipuan">
                Lowongan atau profil palsu / penipuan
              </option>
              <option value="Spam, promosi pinjol/judol, atau tulisan ngaco">
                Spam, promosi pinjol/judol, atau tulisan ngaco
              </option>
              <option value="Ujaran kebencian atau pelecehan">Ujaran kebencian atau pelecehan</option>
            </select>
          </div>
          <div>
            <label htmlFor="reportDetailsInput" className="block text-xs font-bold mb-1">
              {isEn ? "Additional Notes (Optional)" : "Catatan Tambahan (Opsional)"}
            </label>
            <textarea
              id="reportDetailsInput"
              rows={2}
              className="input-field text-sm"
              placeholder={isEn ? "Explain which guideline was violated..." : "Jelaskan bagian mana yang melanggar guidelines..."}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          {feedback && (
            <div
              className="text-xs font-bold p-2.5 rounded-lg"
              style={{
                backgroundColor: feedback.ok ? "var(--bg-green-subtle)" : "var(--danger-bg)",
                color: feedback.ok ? "var(--green-badge-text)" : "var(--danger-text)",
              }}
              role="status"
              aria-live="polite"
            >
              {feedback.text}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={handleClose} className="btn-secondary tap-target text-xs">
              {isEn ? "Cancel" : "Batal"}
            </button>
            <button type="submit" disabled={submitting} className="btn-primary tap-target text-xs">
              {isEn ? "Submit Report" : "Kirim Laporan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
