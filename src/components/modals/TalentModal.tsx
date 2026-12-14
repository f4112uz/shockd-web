"use client";

import React, { useEffect, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { authJsonHeaders } from "@/lib/authClient";

export function TalentModal() {
  const {
    lang,
    activeFormModal,
    setActiveFormModal,
    spillUser,
    switchMemberAccount,
    signOutMember,
    openGatedModal,
    setTalents,
    setTalentNotice,
    talentPrefill,
    setTalentPrefill,
  } = useShockd();
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [dept, setDept] = useState("Teknologi & Data");
  const [pref, setPref] = useState("");
  const [skills, setSkills] = useState("");
  const [bio, setBio] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (talentPrefill) {
      setName(talentPrefill.name);
      setRole(talentPrefill.role);
      setPref(talentPrefill.pref);
      setSkills(talentPrefill.skills);
      setBio(talentPrefill.bio);
      setTalentPrefill(null);
    }
  }, [talentPrefill, setTalentPrefill]);

  if (activeFormModal !== "talent") return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spillUser) {
      setActiveFormModal(null);
      openGatedModal("talent");
      return;
    }

    if (!name.trim() || !role.trim() || !pref.trim() || !skills.trim() || bio.trim().length < 15) {
      setError(
        isEn
          ? "Please complete all candidate profile fields (bio min 15 characters)."
          : "Mohon lengkapi seluruh kolom profil kandidat (ringkasan minimal 15 karakter)."
      );
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/talents", {
        method: "POST",
        headers: await authJsonHeaders(),
        body: JSON.stringify({
          email: spillUser.email,
          name: name.trim(),
          role: role.trim(),
          dept,
          pref: pref.trim(),
          skills: skills.trim(),
          bio: bio.trim(),
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan profil kandidat.");

      const pub = data.talent || {
        id: data.id || `tl-${Date.now()}`,
        candidate_alias: name.trim(),
        role_title: role.trim(),
        dept,
        work_pref: pref.trim(),
        skills: skills.trim(),
        bio: bio.trim(),
      };

      setTalents((prev) => [
        {
          id: pub.id,
          name: pub.candidate_alias || name.trim(),
          role: pub.role_title || role.trim(),
          dept: pub.dept || dept,
          pref: pub.work_pref || pref.trim(),
          skills: pub.skills || skills.trim(),
          bio: pub.bio || bio.trim(),
          isPlaceholder: false,
        },
        ...prev,
      ]);

      setName("");
      setRole("");
      setPref("");
      setSkills("");
      setBio("");
      setActiveFormModal(null);
      setTalentNotice(
        isEn
          ? "Published! Your profile is now live in the 0-Day Notice Talent Pool."
          : "Langsung tayang! Profilmu sudah tampil di Bursa Talent 0-Day Notice."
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
      aria-labelledby="talentModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveFormModal(null);
      }}
    >
      <div className="surface-card p-6 w-full max-w-lg space-y-4 my-6">
        <div className="flex items-center justify-between">
          <h2 id="talentModalTitle" className="font-serif-editorial text-2xl font-extrabold">
            {isEn ? "Publish Profile to 0-Day Notice Talent Pool" : "Pajang Profil di Bursa Talent (0-Day Notice)"}
          </h2>
          <button
            type="button"
            onClick={() => setActiveFormModal(null)}
            className="btn-secondary tap-target text-xs"
            aria-label="Tutup jendela bursa talent"
          >
            {isEn ? "Close (Esc)" : "Tutup (Esc)"}
          </button>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs"
          style={{ backgroundColor: "var(--bg-green-subtle)", color: "var(--green-badge-text)" }}
        >
          <span>
            {isEn ? "Active account:" : "Akun aktif:"} <strong>{spillUser?.username || "@anonim"}</strong> (
            {isEn ? "private email, never shown" : "email privat, tidak ditampilkan"})
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => switchMemberAccount("talent")}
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

        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          {isEn
            ? "Your profile goes live immediately so recruiters can discover your skills. Your email remains private."
            : "Profil singkatmu langsung tampil di direktori kandidat siap kerja agar perekrut dapat melihat keahlianmu. Emailmu tetap privat dan Admin berhak men-take down profil yang melanggar aturan."}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="talentNameInput" className="block text-xs font-bold mb-1">
                {isEn ? "Candidate Name / Alias" : "Nama / Kode Samaran Kandidat"}
              </label>
              <input
                type="text"
                id="talentNameInput"
                className="input-field text-sm"
                placeholder="Contoh: Raka P. (atau Kandidat #KL-209)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="talentRoleInput" className="block text-xs font-bold mb-1">
                {isEn ? "Role / Primary Specialization" : "Posisi / Spesialisasi Utama"}
              </label>
              <input
                type="text"
                id="talentRoleInput"
                className="input-field text-sm"
                placeholder="Contoh: Senior Data Analyst (4 Thn)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="talentDeptInput" className="block text-xs font-bold mb-1">
                {isEn ? "Primary Division" : "Divisi Utama"}
              </label>
              <select
                id="talentDeptInput"
                className="input-field text-sm"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
              >
                <option value="Teknologi & Data">Teknologi &amp; Data</option>
                <option value="Operasional & Finance">Operasional &amp; Finance</option>
                <option value="Kreatif & Marketing">Kreatif &amp; Marketing</option>
              </select>
            </div>
            <div>
              <label htmlFor="talentPrefInput" className="block text-xs font-bold mb-1">
                {isEn ? "Location & Work Preference" : "Preferensi Lokasi & Mode Kerja"}
              </label>
              <input
                type="text"
                id="talentPrefInput"
                className="input-field text-sm"
                placeholder="Contoh: Jakarta / Remote (Siap Join Besok)"
                value={pref}
                onChange={(e) => setPref(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="talentSkillsInput" className="block text-xs font-bold mb-1">
              {isEn ? "Top 4 Skills & Tools" : "Top 4 Skill & Tools Andalan"}
            </label>
            <input
              type="text"
              id="talentSkillsInput"
              className="input-field text-sm"
              placeholder="Contoh: SQL, Python, Looker Studio, Financial Modeling"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="talentBioInput" className="block text-xs font-bold mb-1">
              {isEn ? "Short Achievement Summary (1-2 Sentences)" : "Ringkasan Pencapaian Singkat (1-2 Kalimat)"}
            </label>
            <textarea
              id="talentBioInput"
              rows={2}
              className="input-field text-sm"
              placeholder="Contoh: Biasa mengelola pipeline data harian 2 juta transaksi di startup logistik, siap langsung in-charge tanpa one-month notice."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              required
            />
          </div>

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
              {isEn ? "Publish to Talent Pool" : "Tayangkan di Bursa Talent"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
