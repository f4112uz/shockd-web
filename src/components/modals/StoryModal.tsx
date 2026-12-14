"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { authJsonHeaders } from "@/lib/authClient";

export function StoryModal() {
  const {
    lang,
    activeFormModal,
    setActiveFormModal,
    spillUser,
    switchMemberAccount,
    signOutMember,
    openGatedModal,
    setStories,
    setStoryNotice,
  } = useShockd();
  const isEn = lang === "en";

  const [role, setRole] = useState("");
  const [category, setCategory] = useState("Strategi Bangkit");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (activeFormModal !== "story") return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spillUser) {
      setActiveFormModal(null);
      openGatedModal("story");
      return;
    }

    if (!role.trim() || !title.trim() || body.trim().length < 20 || !agreed) {
      setError(
        isEn
          ? "Please complete role pseudonym, title, story (min 20 chars), and agree to guidelines."
          : "Mohon isi peran samaran, judul, cerita minimal 20 karakter, dan centang Aturan Main."
      );
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/spill", {
        method: "POST",
        headers: await authJsonHeaders(),
        body: JSON.stringify({
          email: spillUser.email,
          username: spillUser.username,
          role: role.trim(),
          category,
          title: title.trim(),
          body: body.trim(),
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Gagal mengirim cerita.");

      const published = data.story || {
        id: data.id || `st-${Date.now()}`,
        username: spillUser.username,
        role_alias: role.trim(),
        category,
        title: title.trim(),
        body: body.trim(),
      };

      setStories((prev) => [
        {
          id: published.id,
          username: published.username || spillUser.username,
          role: published.role_alias || role.trim(),
          category: published.category || category,
          title: published.title || title.trim(),
          body: published.body || body.trim(),
          supportCount: 1,
          supported: true,
          reactions: { like: 1, love: 0, laugh: 0, hug: 1 },
          userReactions: { like: true, love: false, laugh: false, hug: true },
          comments: [],
          isPlaceholder: false,
        },
        ...prev,
      ]);

      setRole("");
      setTitle("");
      setBody("");
      setAgreed(true);
      setActiveFormModal(null);
      setStoryNotice(
        isEn
          ? `Published! Your story is now live on Spill aja! as ${spillUser.username}.`
          : `Langsung tayang! Ceritamu sudah tampil di Spill aja! sebagai ${spillUser.username}.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal terhubung ke server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storyModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveFormModal(null);
      }}
    >
      <div className="surface-card p-6 w-full max-w-lg space-y-4 my-6">
        <div className="flex items-center justify-between gap-2">
          <h2 id="storyModalTitle" className="font-serif-editorial text-2xl font-extrabold">
            {isEn ? "Spill Your Story Anonymously" : "Spill Ceritamu secara Anonim"}
          </h2>
          <button
            type="button"
            onClick={() => setActiveFormModal(null)}
            className="btn-secondary tap-target text-xs"
            aria-label="Tutup jendela bagikan cerita"
          >
            {isEn ? "Close (Esc)" : "Tutup (Esc)"}
          </button>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs"
          style={{ backgroundColor: "var(--bg-green-subtle)", color: "var(--green-badge-text)" }}
        >
          <span>
            {isEn ? "Posting as" : "Posting sebagai"} <strong>{spillUser?.username || "@anonim"}</strong> (
            {isEn ? "private email, never shown" : "email privat, tidak ditampilkan"})
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => switchMemberAccount("story")}
              className="underline font-bold"
              style={{ color: "var(--green-badge-text)" }}
            >
              {isEn ? "Switch Account" : "Ganti Akun"}
            </button>
            <button
              type="button"
              onClick={signOutMember}
              className="underline font-bold"
              style={{ color: "var(--green-badge-text)" }}
            >
              {isEn ? "Sign out" : "Keluar"}
            </button>
          </span>
        </div>

        <div className="surface-muted p-3 text-xs space-y-1">
          <div className="font-bold" style={{ color: "var(--accent-primary)" }}>
            {isEn ? "Spill aja! Rules (Instant Publish):" : "Aturan Main Spill aja! (Langsung Tayang):"}
          </div>
          <ul className="list-disc list-inside space-y-0.5" style={{ color: "var(--text-secondary)" }}>
            <li>
              {isEn
                ? "Do not write real company names or individual HR/manager names (use industry pseudonyms)."
                : "Jangan tulis nama terang PT atau nama individu HRD/atasan (pakai samaran industri saja)."}
            </li>
            <li>
              {isEn
                ? "No profanity, unverified accusations, or spam."
                : "Dilarang menulis kata-kata kasar, fitnah tanpa bukti, atau spam."}
            </li>
            <li>
              {isEn
                ? "Stories publish immediately. Admins may take down posts that violate guidelines."
                : "Cerita langsung tayang setelah dikirim. Admin berhak men-take down konten yang melanggar aturan atau dilaporkan komunitas."}
            </li>
          </ul>
        </div>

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
            <label htmlFor="storyRoleInput" className="block text-xs font-bold mb-1">
              {isEn ? "Role & Industry Pseudonym" : "Samaran Role & Industri Kantor"}
            </label>
            <input
              type="text"
              id="storyRoleInput"
              className="input-field text-sm"
              placeholder={
                isEn
                  ? "e.g., Ex-UI/UX Designer at EdTech Startup, 3 Yrs"
                  : "Contoh: Ex-UI/UX Designer di Startup Edukasi, Kerja 3 Tahun"
              }
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="storyCategoryInput" className="block text-xs font-bold mb-1">
              {isEn ? "Story Category" : "Kategori Cerita"}
            </label>
            <select
              id="storyCategoryInput"
              className="input-field text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Strategi Bangkit">Trik Bangkit &amp; Ngatur Duit</option>
              <option value="Negosiasi Hak">Drama Nego HR</option>
              <option value="Ruang Lega">Ruang Curhat</option>
            </select>
          </div>
          <div>
            <label htmlFor="storyTitleInput" className="block text-xs font-bold mb-1">
              {isEn ? "Short Title" : "Judul Singkat"}
            </label>
            <input
              type="text"
              id="storyTitleInput"
              className="input-field text-sm"
              placeholder={
                isEn
                  ? "e.g., How I politely declined HR's request to sign a resignation letter"
                  : "Contoh: Cara saya menolak halus saat HR meminta tulis surat resign"
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="storyBodyInput" className="block text-xs font-bold mb-1">
              {isEn ? "Your Experience & Practical Tips" : "Ceritakan Pengalaman & Tips Praktismu"}
            </label>
            <textarea
              id="storyBodyInput"
              rows={4}
              className="input-field text-sm"
              placeholder={
                isEn ? "Share your experience in a constructive, everyday tone..." : "Tulis pengalamanmu dengan bahasa santai sehari-hari..."
              }
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>

          <label htmlFor="storyAgreeGuidelines" className="flex items-start gap-2.5 text-xs font-semibold pt-1">
            <input
              type="checkbox"
              id="storyAgreeGuidelines"
              className="mt-0.5 w-4 h-4"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "I have read the Community Guidelines, avoided naming individuals or specific companies, and understand Admins may take down violating posts."
                : "Saya sudah baca Aturan Main Komunitas, tidak menyebut nama individu/PT secara vulgar, dan paham Admin berhak men-take down konten yang melanggar."}
            </span>
          </label>

          {error && (
            <div
              className="text-xs font-bold p-2 rounded-lg"
              style={{ backgroundColor: "var(--danger-bg)", color: "var(--danger-text)" }}
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setActiveFormModal(null)} className="btn-secondary tap-target text-sm">
              {isEn ? "Cancel" : "Batal"}
            </button>
            <button type="submit" disabled={submitting} className="btn-primary tap-target text-sm">
              {isEn ? "Publish Now!" : "Langsung Tayangkan!"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
