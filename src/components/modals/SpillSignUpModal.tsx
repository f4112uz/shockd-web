"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { signInWithGoogle } from "@/lib/authClient";

export function SpillSignUpModal() {
  const { lang, signUpTarget, setSignUpTarget, setActiveFormModal, saveSpillUser, authEmail, clearSpillUser } = useShockd();
  const isEn = lang === "en";

  const [username, setUsername] = useState("");
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!signUpTarget) return null;

  let title = isEn ? "Sign Up First to Spill Your Story!" : "Daftar Dulu Biar Bisa Spill!";
  let desc: React.ReactNode = isEn ? (
    <>
      To share your story on <strong>Spill aja!</strong>, sign up briefly with Google and an anonymous{" "}
      <strong>@username</strong>. Your email is never shown publicly and your story publishes immediately.
    </>
  ) : (
    <>
      Untuk mulai menceritakan pengalamanmu di <strong>Spill aja!</strong>, silakan daftar singkat pakai akun Google
      dan buat <strong>@username</strong> anonim. Emailmu tidak akan pernah ditampilkan ke publik, dan setelah daftar
      ceritamu bisa langsung tayang.
    </>
  );
  let submitLabel = isEn ? "Sign Up & Spill Now ->" : "Daftar & Lanjut Spill ->";

  if (signUpTarget === "job") {
    title = isEn ? "Sign Up First to Post a Referral Job!" : "Daftar Dulu Biar Bisa Titip Loker!";
    desc = isEn ? (
      <>
        To share an internal referral job on <strong>Loker Jalur Orang Dalem</strong>, sign up briefly with Google and
        email and a handle. Your email stays 100% private and your listing publishes immediately.
      </>
    ) : (
      <>
        Untuk menitipkan lowongan di <strong>Loker Jalur Orang Dalem</strong>, daftar singkat dulu pakai akun Google
        dan buat <strong>@username</strong>. Emailmu 100% privat, tidak tampil ke publik, dan loker langsung tayang.
      </>
    );
    submitLabel = isEn ? "Sign Up & Post Job ->" : "Daftar & Lanjut Titip Loker ->";
  } else if (signUpTarget === "comment") {
    title = isEn ? "Sign Up First to Reply!" : "Daftar Dulu Biar Bisa Balas!";
    desc = isEn ? (
      <>
        To reply in <strong>Spill aja!</strong>, sign up briefly with Google and an anonymous{" "}
        <strong>@username</strong>. Your email is never shown publicly.
      </>
    ) : (
      <>
        Untuk membalas cerita di <strong>Spill aja!</strong>, daftar singkat dulu pakai akun Google dan buat{" "}
        <strong>@username</strong> anonim. Emailmu tidak akan pernah ditampilkan ke publik.
      </>
    );
    submitLabel = isEn ? "Sign Up & Reply ->" : "Daftar & Lanjut Balas ->";
  } else if (signUpTarget === "account") {
    title = isEn ? "Sign Up or Sign In to shockd" : "Masuk atau Daftar ke shockd";
    desc = isEn ? (
      <>
        Sign in with Google and pick an anonymous <strong>@username</strong> to share stories, reply, post referral
        jobs and join the talent pool. Your email is never shown publicly.
      </>
    ) : (
      <>
        Masuk pakai akun Google dan buat <strong>@username</strong> anonim untuk spill cerita, membalas, titip loker
        dan gabung bursa talent. Emailmu tidak akan pernah ditampilkan ke publik.
      </>
    );
    submitLabel = isEn ? "Save Username ->" : "Simpan Username ->";
  } else if (signUpTarget === "talent") {
    title = isEn ? "Sign Up First to Join Talent Pool!" : "Daftar Dulu Biar Bisa Gabung Bursa Talent!";
    desc = isEn ? (
      <>
        To list your profile in <strong>0-Day Notice Talent Pool</strong>, sign up briefly with Google and a
        handle. Your email stays private and your profile goes live immediately.
      </>
    ) : (
      <>
        Untuk memajang profilmu di <strong>Bursa Talent 0-Day Notice</strong>, daftar singkat dulu pakai akun Google dan
        buat <strong>@username</strong>. Emailmu 100% privat dan profilmu langsung tayang.
      </>
    );
    submitLabel = isEn ? "Sign Up & Join Talent Pool ->" : "Daftar & Lanjut Pajang Profil ->";
  }

  const handleGoogle = async () => {
    setError(null);
    setRedirecting(true);
    try {
      localStorage.setItem("shockd_pending_target", signUpTarget);
    } catch {
      // Ignore storage errors
    }
    const err = await signInWithGoogle();
    if (err) {
      setRedirecting(false);
      setError(isEn ? "Google sign-in is not available right now. Please try again later." : "Login Google sedang tidak tersedia. Coba lagi nanti.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    const cleanHandle = username.trim().replace(/[^a-zA-Z0-9._-]/g, "").replace(/^@+/, "");
    if (cleanHandle.length < 3) {
      setError(
        isEn
          ? "Choose an anonymous username of at least 3 characters (letters, numbers, . _ -)."
          : "Buat username anonim minimal 3 karakter (huruf, angka, . _ -)."
      );
      return;
    }
    setError(null);
    saveSpillUser({ email: authEmail, username: "@" + cleanHandle.slice(0, 23) });
    const nextTarget = signUpTarget;
    setUsername("");
    setSignUpTarget(null);
    if (nextTarget !== "comment" && nextTarget !== "account") setActiveFormModal(nextTarget);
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

        {!authEmail ? (
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={redirecting}
              className="btn-secondary tap-target w-full text-sm gap-2.5"
            >
              <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
              </svg>
              {redirecting ? (isEn ? "Opening Google..." : "Membuka Google...") : isEn ? "Continue with Google" : "Lanjut dengan Google"}
            </button>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {isEn
                ? "Google only confirms your email is real. Your email and Google name are never shown publicly; you'll pick an anonymous username next."
                : "Google hanya memastikan emailmu asli. Email dan nama Google-mu tidak pernah ditampilkan ke publik; setelah ini kamu memilih username anonim."}
            </p>
            {error && (
              <div
                className="text-xs font-bold p-2 rounded-lg"
                style={{ backgroundColor: "var(--danger-bg)", color: "var(--danger-text)" }}
                role="alert"
              >
                {error}
              </div>
            )}
          </div>
        ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            {isEn ? "Signed in privately as " : "Masuk secara privat sebagai "}
            <strong>{authEmail}</strong>{" "}
            <button
              type="button"
              onClick={() => clearSpillUser()}
              className="underline"
              style={{ background: "none", border: "none", padding: 0, color: "var(--text-muted)" }}
            >
              {isEn ? "(switch account)" : "(ganti akun)"}
            </button>
          </p>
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
        )}
      </div>
    </div>
  );
}
