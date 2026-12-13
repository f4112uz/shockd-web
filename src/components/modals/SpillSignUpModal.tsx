"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function SpillSignUpModal() {
  const { lang, signUpTarget, setSignUpTarget, setActiveFormModal, saveSpillUser } = useShockd();
  const isEn = lang === "en";

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!signUpTarget) return null;

  let title = isEn ? "Sign Up First to Spill Your Story!" : "Daftar Dulu Biar Bisa Spill!";
  let desc: React.ReactNode = isEn ? (
    <>
      To share your story on <strong>Spill aja!</strong>, sign up briefly with your active email and an anonymous{" "}
      <strong>@username</strong>. Your email is never shown publicly and your story publishes immediately.
    </>
  ) : (
    <>
      Untuk mulai menceritakan pengalamanmu di <strong>Spill aja!</strong>, silakan daftar singkat pakai email aktif
      dan buat <strong>@username</strong> anonim. Emailmu tidak akan pernah ditampilkan ke publik, dan setelah daftar
      ceritamu bisa langsung tayang.
    </>
  );
  let submitLabel = isEn ? "Sign Up & Spill Now ->" : "Daftar & Lanjut Spill ->";

  if (signUpTarget === "job") {
    title = isEn ? "Sign Up First to Post a Referral Job!" : "Daftar Dulu Biar Bisa Titip Loker!";
    desc = isEn ? (
      <>
        To share an internal referral job on <strong>Loker Jalur Orang Dalem</strong>, sign up briefly with your active
        email and a handle. Your email stays 100% private and your listing publishes immediately.
      </>
    ) : (
      <>
        Untuk menitipkan lowongan di <strong>Loker Jalur Orang Dalem</strong>, daftar singkat dulu pakai email aktif
        dan buat <strong>@username</strong>. Emailmu 100% privat, tidak tampil ke publik, dan loker langsung tayang.
      </>
    );
    submitLabel = isEn ? "Sign Up & Post Job ->" : "Daftar & Lanjut Titip Loker ->";
  } else if (signUpTarget === "comment") {
    title = isEn ? "Sign Up First to Reply!" : "Daftar Dulu Biar Bisa Balas!";
    desc = isEn ? (
      <>
        To reply in <strong>Spill aja!</strong>, sign up briefly with your active email and an anonymous{" "}
        <strong>@username</strong>. Your email is never shown publicly.
      </>
    ) : (
      <>
        Untuk membalas cerita di <strong>Spill aja!</strong>, daftar singkat dulu pakai email aktif dan buat{" "}
        <strong>@username</strong> anonim. Emailmu tidak akan pernah ditampilkan ke publik.
      </>
    );
    submitLabel = isEn ? "Sign Up & Reply ->" : "Daftar & Lanjut Balas ->";
  } else if (signUpTarget === "talent") {
    title = isEn ? "Sign Up First to Join Talent Pool!" : "Daftar Dulu Biar Bisa Gabung Bursa Talent!";
    desc = isEn ? (
      <>
        To list your profile in <strong>0-Day Notice Talent Pool</strong>, sign up briefly with your active email and a
        handle. Your email stays private and your profile goes live immediately.
      </>
    ) : (
      <>
        Untuk memajang profilmu di <strong>Bursa Talent 0-Day Notice</strong>, daftar singkat dulu pakai email aktif dan
        buat <strong>@username</strong>. Emailmu 100% privat dan profilmu langsung tayang.
      </>
    );
    submitLabel = isEn ? "Sign Up & Join Talent Pool ->" : "Daftar & Lanjut Pajang Profil ->";
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const rawUser = username.trim().replace(/[^a-zA-Z0-9._@-]/g, "");
    const cleanHandle = rawUser.replace(/^@+/, "");

    if (!EMAIL_RE.test(cleanEmail) || cleanHandle.length < 3) {
      setError(
        isEn
          ? "Please enter a valid email and an anonymous username (min 3 characters)."
          : "Masukkan email aktif yang valid dan username anonim minimal 3 karakter."
      );
      return;
    }

    setError(null);
    const formattedUser = "@" + cleanHandle.slice(0, 23);
    saveSpillUser({ email: cleanEmail, username: formattedUser });
    const nextTarget = signUpTarget;
    setEmail("");
    setUsername("");
    setSignUpTarget(null);
    if (nextTarget !== "comment") setActiveFormModal(nextTarget);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spillSignUpTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSignUpTarget(null);
      }}
    >
      <div className="surface-card p-6 w-full max-w-md space-y-4 my-6">
        <div className="flex items-center justify-between gap-2">
          <h2 id="spillSignUpTitle" className="font-serif-editorial text-2xl font-extrabold">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => setSignUpTarget(null)}
            className="btn-secondary tap-target text-xs"
            aria-label="Tutup jendela daftar"
          >
            {isEn ? "Close (Esc)" : "Tutup (Esc)"}
          </button>
        </div>

        <div
          className="surface-muted p-3.5 text-xs space-y-1.5"
          style={{ borderStyle: "dashed", borderWidth: "1.5px", borderColor: "var(--border-color)" }}
        >
          <div className="font-bold" style={{ color: "var(--accent-primary)" }}>
            {isEn ? "100% Anonymous, Bot & Buzzer Free" : "Tetap 100% Anonim, Bebas Bot & Buzzer"}
          </div>
          <p style={{ color: "var(--text-secondary)" }}>{desc}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label htmlFor="spillAuthEmail" className="block text-xs font-bold mb-1">
              {isEn ? "Active Email (Private, Never Shown Publicly)" : "Email Aktif (Privat, Tidak Tampil ke Publik)"}
            </label>
            <input
              type="email"
              id="spillAuthEmail"
              className="input-field text-sm"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="spillAuthUsername" className="block text-xs font-bold mb-1">
              {isEn ? "Create Anonymous Username" : "Buat Username Anonim"}
            </label>
            <input
              type="text"
              id="spillAuthUsername"
              className="input-field text-sm"
              placeholder={isEn ? "e.g. @coffee_sachet or @q4_survivor" : "Contoh: @kopi_sachet atau @pejuang_q4"}
              maxLength={24}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {isEn ? "Only this username is visible to others." : "Hanya username ini yang terlihat oleh pengguna lain."}
            </span>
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
            <button type="button" onClick={() => setSignUpTarget(null)} className="btn-secondary tap-target text-sm">
              {isEn ? "Cancel" : "Batal"}
            </button>
            <button type="submit" className="btn-primary tap-target text-sm">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
