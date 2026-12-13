"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

export function WaitlistSection() {
  const { lang, t } = useShockd();
  const isEn = lang === "en";

  const [lokerVotes, setLokerVotes] = useState(92);
  const [talentVotes, setTalentVotes] = useState(115);
  const [votedLoker, setVotedLoker] = useState(false);
  const [votedTalent, setVotedTalent] = useState(false);
  const [voteFeedback, setVoteFeedback] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleVote = (which: "loker" | "talent") => {
    if (which === "loker") {
      if (votedLoker) return;
      setVotedLoker(true);
      setLokerVotes((n) => n + 1);
      setVoteFeedback(
        isEn
          ? 'Thanks for voting! Your vote for "Internal Referral Job Board" has been noted.'
          : 'Makasih suaranya! Pilihan kamu untuk "Loker Orang Dalem" udah dicatat buat prioritas pengembangan berikutnya.'
      );
    } else {
      if (votedTalent) return;
      setVotedTalent(true);
      setTalentVotes((n) => n + 1);
      setVoteFeedback(
        isEn
          ? 'Thanks for voting! Your vote for "0-Day Notice Talent Pool" has been noted.'
          : 'Makasih suaranya! Pilihan kamu untuk "Bursa Talent" udah dicatat buat prioritas pengembangan berikutnya.'
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailVal = email.trim();
    const roleVal = role.trim();
    if (!emailVal || !emailVal.includes("@") || roleVal.length < 2) {
      setFormFeedback({
        ok: false,
        text: isEn
          ? "Please enter a valid active email and your main specialization first."
          : "Isi email aktif dan spesialisasi kamu dulu ya biar kami bisa kabari pas dibuka!",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailVal,
          role: roleVal,
          interest: "loker_talent",
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || (isEn ? "Failed to save waitlist entry." : "Gagal menyimpan data waitlist."));
      }
      setFormFeedback({
        ok: true,
        text: isEn
          ? `Saved! ${emailVal} (${roleVal}) is now on the shockd priority waitlist.`
          : `Mantap! Email ${emailVal} (${roleVal}) udah masuk antrean prioritas Waitlist shockd.`,
      });
      setEmail("");
      setRole("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : isEn ? "Unable to reach the server." : "Gagal terhubung ke server.";
      setFormFeedback({ ok: false, text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="komunitas-waitlist" className="page-section space-y-6" aria-labelledby="waitlist-heading">
      <div className="editorial-rule flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="waitlist-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.waitlistHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.wlTopSub}
          </p>
        </div>
        <span className="badge-placeholder">{t.wlStatusBadge}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-card p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="badge-verified">{t.wlFeat2Tag}</span>
            <h3 className="font-display-fun text-xl font-extrabold">{t.wlFeat2Title}</h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {t.wlFeat2Desc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleVote("loker")}
            className={`btn-secondary tap-target text-xs ${votedLoker ? "active-tab" : ""}`}
          >
            <span>{t.wlVoteBtnLabel}</span> ({lokerVotes})
          </button>
        </div>

        <div className="surface-card p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="badge-verified">{t.wlFeat3Tag}</span>
            <h3 className="font-display-fun text-xl font-extrabold">{t.wlFeat3Title}</h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {t.wlFeat3Desc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleVote("talent")}
            className={`btn-secondary tap-target text-xs ${votedTalent ? "active-tab" : ""}`}
          >
            <span>{t.wlVoteBtnLabel}</span> ({talentVotes})
          </button>
        </div>
      </div>

      {voteFeedback && (
        <div
          className="p-3 rounded-xl border-2 text-xs font-bold"
          style={{
            backgroundColor: "var(--bg-green-subtle)",
            borderColor: "var(--green-badge-text)",
            color: "var(--green-badge-text)",
          }}
          role="status"
          aria-live="polite"
        >
          {voteFeedback}
        </div>
      )}

      <div className="surface-card p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="font-display-fun text-xl font-extrabold">{t.wlFormTitle}</h3>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            {t.wlFormSub}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end" noValidate>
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
          <div className="md:col-span-5">
            <label htmlFor="waitlistEmailInput" className="block text-xs font-bold mb-1">
              {t.atsEmailLabel}
            </label>
            <input
              type="email"
              id="waitlistEmailInput"
              className="input-field text-sm"
              placeholder={isEn ? "you@email.com" : "nama.kamu@email.com"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-4">
            <label htmlFor="waitlistRoleInput" className="block text-xs font-bold mb-1">
              {t.wlRoleLabel}
            </label>
            <input
              type="text"
              id="waitlistRoleInput"
              className="input-field text-sm"
              placeholder="Product Ops / Backend Dev / Finance"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-3">
            <button type="submit" disabled={submitting} className="btn-primary tap-target w-full text-sm">
              <span>{t.wlSubmitBtn}</span>
            </button>
          </div>
        </form>

        {formFeedback && (
          <div
            className="text-xs font-bold p-3 rounded-lg"
            style={{
              backgroundColor: formFeedback.ok ? "var(--bg-green-subtle)" : "var(--danger-bg)",
              color: formFeedback.ok ? "var(--green-badge-text)" : "var(--danger-text)",
            }}
            role="status"
            aria-live="polite"
          >
            {formFeedback.text}
          </div>
        )}
      </div>
    </section>
  );
}
