"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { authJsonHeaders } from "@/lib/authClient";

export function JobModal() {
  const {
    lang,
    activeFormModal,
    setActiveFormModal,
    spillUser,
    switchMemberAccount,
    signOutMember,
    openGatedModal,
    setJobs,
    setJobNotice,
  } = useShockd();
  const isEn = lang === "en";

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [dept, setDept] = useState("Teknologi & Data");
  const [location, setLocation] = useState("");
  const [referrer, setReferrer] = useState("");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (activeFormModal !== "job") return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spillUser) {
      setActiveFormModal(null);
      openGatedModal("job");
      return;
    }

    if (!title.trim() || !company.trim() || !location.trim() || !referrer.trim() || notes.trim().length < 10 || !agreed) {
      setError(
        isEn
          ? "Please complete all job details (notes min 10 chars) and agree to guidelines."
          : "Mohon lengkapi seluruh data lowongan (catatan minimal 10 karakter) dan centang persetujuan."
      );
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: await authJsonHeaders(),
        body: JSON.stringify({
          email: spillUser.email,
          title: title.trim(),
          company: company.trim(),
          dept,
          location: location.trim(),
          referrer: referrer.trim(),
          notes: notes.trim(),
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Gagal mengirim lowongan.");

      const pub = data.job || {
        id: data.id || `jb-${Date.now()}`,
        title: title.trim(),
        company: company.trim(),
        dept,
        location: location.trim(),
        referrer_alias: referrer.trim(),
        notes: notes.trim(),
      };

      setJobs((prev) => [
        {
          id: pub.id,
          title: pub.title || title.trim(),
          company: pub.company || company.trim(),
          dept: pub.dept || dept,
          location: pub.location || location.trim(),
          referrer: pub.referrer_alias || referrer.trim(),
          notes: pub.notes || notes.trim(),
          isPlaceholder: false,
        },
        ...prev,
      ]);

      setTitle("");
      setCompany("");
      setLocation("");
      setReferrer("");
      setNotes("");
      setAgreed(true);
      setActiveFormModal(null);
      setJobNotice(
        isEn
          ? "Published! Your referral job is now live on Loker Jalur Orang Dalem."
          : "Langsung tayang! Lowongan referralmu sudah tampil di Loker Jalur Orang Dalem."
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
      aria-labelledby="jobModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveFormModal(null);
      }}
    >
      <div className="surface-card p-6 w-full max-w-lg space-y-4 my-6">
        <div className="flex items-center justify-between">
          <h2 id="jobModalTitle" className="font-serif-editorial text-2xl font-extrabold">
            {isEn ? "Share Internal Referral Job" : "Titip Loker Jalur Orang Dalem"}
          </h2>
          <button
            type="button"
            onClick={() => setActiveFormModal(null)}
            className="btn-secondary tap-target text-xs"
            aria-label="Tutup jendela titip lowongan"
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
              onClick={() => switchMemberAccount("job")}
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
          <div className="font-bold" style={{ color: "var(--green-badge-text)" }}>
            {isEn ? "Referral Job Rules (Instant Publish):" : "Syarat Wajib Nitip Loker Referral (Langsung Tayang):"}
          </div>
          <ul className="list-disc list-inside space-y-0.5" style={{ color: "var(--text-secondary)" }}>
            <li>
              {isEn
                ? "Must be 100% free (no admin fees, training fees, or diploma withholding)."
                : "Wajib 100% gratis (dilarang ada biaya admin, biaya training, atau tahan ijazah)."}
            </li>
            <li>
              {isEn
                ? "Listings go live immediately. Admins may take down scam or rule-breaking listings."
                : "Lowongan langsung tayang setelah dikirim. Admin berhak men-take down loker yang melanggar aturan atau terindikasi penipuan."}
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
            <label htmlFor="jobTitleInput" className="block text-xs font-bold mb-1">
              {isEn ? "Open Role Title" : "Posisi yang Lagi Dicari"}
            </label>
            <input
              type="text"
              id="jobTitleInput"
              className="input-field text-sm"
              placeholder="Contoh: Social Media Specialist / Backend Engineer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="jobCompanyInput" className="block text-xs font-bold mb-1">
                {isEn ? "Company / Industry" : "Perusahaan / Industri"}
              </label>
              <input
                type="text"
                id="jobCompanyInput"
                className="input-field text-sm"
                placeholder="Contoh: Brand Skincare Lokal"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="jobDeptInput" className="block text-xs font-bold mb-1">
                {isEn ? "Division" : "Divisi"}
              </label>
              <select
                id="jobDeptInput"
                className="input-field text-sm"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
              >
                <option value="Teknologi & Data">Anak Tech &amp; Data</option>
                <option value="Operasional & Finance">Ops &amp; Finance</option>
                <option value="Kreatif & Marketing">Kreatif &amp; Marketing</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="jobLocationInput" className="block text-xs font-bold mb-1">
                {isEn ? "Location & Work Mode" : "Lokasi & Mode Kerja"}
              </label>
              <input
                type="text"
                id="jobLocationInput"
                className="input-field text-sm"
                placeholder="Contoh: Jaksel (Hybrid Santai)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="jobReferrerInput" className="block text-xs font-bold mb-1">
                {isEn ? "Your Alias (Referrer)" : "Nama Samaran Kamu (Si Orang Dalem)"}
              </label>
              <input
                type="text"
                id="jobReferrerInput"
                className="input-field text-sm"
                placeholder="Contoh: Alumni Layoff 2025 (Tim Produk)"
                value={referrer}
                onChange={(e) => setReferrer(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="jobNotesInput" className="block text-xs font-bold mb-1">
              {isEn ? "Key Requirements & Referral Instructions" : "Syarat Singkat & Cara Nitip CV"}
            </label>
            <textarea
              id="jobNotesInput"
              rows={3}
              className="input-field text-sm"
              placeholder="Contoh: Butuh yang bisa langsung join bulan ini, timnya sehat & ga toxic..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              required
            />
          </div>

          <label htmlFor="jobAgreeGuidelines" className="flex items-start gap-2.5 text-xs font-semibold pt-1">
            <input
              type="checkbox"
              id="jobAgreeGuidelines"
              className="mt-0.5 w-4 h-4"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "I confirm this opening has zero fees or diploma withholding, and understand Admins may take down violating listings."
                : "Saya memastikan lowongan ini bebas pungutan biaya/tahan ijazah, dan paham Admin berhak men-take down loker yang melanggar aturan."}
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
              {isEn ? "Publish Job" : "Tayangkan Loker"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
