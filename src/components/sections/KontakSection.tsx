"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

const TOPICS = [
  { value: "umum", id: "Pertanyaan umum", en: "General question" },
  { value: "masukan", id: "Masukan & saran fitur", en: "Feedback & feature ideas" },
  { value: "laporan", id: "Laporan konten", en: "Content report" },
  { value: "hapus_data", id: "Hapus data saya", en: "Delete my data" },
  { value: "kemitraan", id: "Kemitraan & media", en: "Partnerships & media" },
  { value: "lainnya", id: "Lainnya", en: "Other" },
] as const;

export function KontakSection() {
  const { lang, switchPage } = useShockd();
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>("umum");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailVal = email.trim();
    const messageVal = message.trim();
    if (!emailVal.includes("@") || messageVal.length < 10) {
      setFeedback({
        ok: false,
        text: isEn
          ? "Please enter a valid email and a message of at least 10 characters."
          : "Isi email yang valid dan pesan minimal 10 karakter ya.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: emailVal,
          topic,
          message: messageVal,
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || (isEn ? "Failed to send message." : "Gagal mengirim pesan."));
      }
      setFeedback({
        ok: true,
        text: isEn
          ? "Message sent! We'll reply to your email as soon as we can."
          : "Pesan terkirim! Kami akan membalas ke email kamu secepatnya.",
      });
      setName("");
      setMessage("");
      setTopic("umum");
    } catch (err) {
      const msg = err instanceof Error ? err.message : isEn ? "Unable to reach the server." : "Gagal terhubung ke server.";
      setFeedback({ ok: false, text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="kontak" className="page-section space-y-6" aria-labelledby="kontak-heading">
      <div className="editorial-rule">
        <h2 id="kontak-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
          {isEn ? "Contact Us" : "Hubungi Kami"}
        </h2>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {isEn
            ? "Questions, feedback, content reports, or data deletion requests: send them here and we'll reply by email."
            : "Pertanyaan, masukan, laporan konten, atau permintaan hapus data: kirim lewat sini dan kami balas lewat email."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <form onSubmit={handleSubmit} className="surface-card p-5 space-y-4 md:col-span-2" noValidate>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contactName" className="block text-xs font-bold mb-1">
                {isEn ? "Name (optional)" : "Nama (opsional)"}
              </label>
              <input
                id="contactName"
                type="text"
                className="input-field text-sm"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isEn ? "Alias is fine" : "Boleh pakai alias"}
              />
            </div>
            <div>
              <label htmlFor="contactEmail" className="block text-xs font-bold mb-1">
                Email
              </label>
              <input
                id="contactEmail"
                type="email"
                className="input-field text-sm"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "you@email.com" : "nama.kamu@email.com"}
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="contactTopic" className="block text-xs font-bold mb-1">
              {isEn ? "Topic" : "Topik"}
            </label>
            <select
              id="contactTopic"
              className="input-field text-sm"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {TOPICS.map((tp) => (
                <option key={tp.value} value={tp.value}>
                  {isEn ? tp.en : tp.id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contactMessage" className="block text-xs font-bold mb-1">
              {isEn ? "Message" : "Pesan"}
            </label>
            <textarea
              id="contactMessage"
              className="input-field text-sm"
              rows={6}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isEn
                  ? "Tell us what you need. Please don't include sensitive personal data."
                  : "Ceritakan kebutuhanmu. Mohon jangan sertakan data pribadi yang sensitif."
              }
              required
            />
            <p className="text-[11px] mt-1 text-right" style={{ color: "var(--text-secondary)" }}>
              {message.length}/2000
            </p>
          </div>
          <button type="submit" disabled={submitting} className="btn-primary tap-target text-sm w-full sm:w-auto">
            {submitting ? (isEn ? "Sending..." : "Mengirim...") : isEn ? "Send message" : "Kirim pesan"}
          </button>
          {feedback && (
            <div
              className="text-xs font-bold p-3 rounded-lg"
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
          <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
            {isEn ? "By sending, you agree to our " : "Dengan mengirim, kamu menyetujui "}
            <a
              href="/privasi"
              className="underline font-bold"
              onClick={(e) => {
                e.preventDefault();
                switchPage("privasi");
              }}
            >
              {isEn ? "Privacy Policy" : "Kebijakan Privasi"}
            </a>
            .
          </p>
        </form>

        <aside className="space-y-3">
          <div className="surface-card p-5 space-y-2">
            <h3 className="font-display-fun text-base font-extrabold">
              {isEn ? "Before you write" : "Sebelum menulis"}
            </h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "Many common questions are already answered in the FAQ."
                : "Banyak pertanyaan umum sudah dijawab di halaman FAQ."}
            </p>
            <button type="button" className="btn-secondary tap-target text-xs" onClick={() => switchPage("faq")}>
              {isEn ? "Read the FAQ" : "Baca FAQ"}
            </button>
          </div>
          <div className="surface-card p-5 space-y-2">
            <h3 className="font-display-fun text-base font-extrabold">
              {isEn ? "Need legal help?" : "Butuh bantuan hukum?"}
            </h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "shockd can't give legal advice. For a dispute, contact your local Disnaker office, a labor union, or a legal aid institute (LBH)."
                : "shockd tidak memberi nasihat hukum. Untuk sengketa, hubungi Disnaker setempat, serikat pekerja, atau LBH terdekat."}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
