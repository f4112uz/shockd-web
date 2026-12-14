"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { pageToPath } from "@/lib/routes";
import { NotificationBell } from "@/components/NotificationBell";
import type { PageId } from "@/types/shockd";

interface NavPillDef {
  target: PageId;
  pillars: PageId[];
  labelKey: "navHome" | "navCalc" | "navLegal" | "navCv" | "navSpill" | "navJobsTalent";
  icon: React.ReactNode;
}

const NAV_PILLS: NavPillDef[] = [
  {
    target: "beranda",
    pillars: ["beranda"],
    labelKey: "navHome",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    target: "kalkulator",
    pillars: ["kalkulator", "runway"],
    labelKey: "navCalc",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="16" y1="14" x2="16" y2="18" />
        <path d="M16 10h.01" />
        <path d="M12 10h.01" />
        <path d="M8 10h.01" />
        <path d="M12 14h.01" />
        <path d="M8 14h.01" />
        <path d="M12 18h.01" />
        <path d="M8 18h.01" />
      </svg>
    ),
  },
  {
    target: "kamus-hr",
    pillars: ["kamus-hr", "hukum", "panduan", "uu-naker"],
    labelKey: "navLegal",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    target: "cv-ats",
    pillars: ["cv-ats"],
    labelKey: "navCv",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    target: "cerita",
    pillars: ["cerita"],
    labelKey: "navSpill",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    target: "loker",
    pillars: ["loker", "talent-pool"],
    labelKey: "navJobsTalent",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export function Header() {
  const {
    lang,
    toggleLang,
    t,
    theme,
    toggleTheme,
    activePage,
    switchPage,
    spillUser,
    authEmail,
    signOutMember,
    setSignUpTarget,
  } = useShockd();
  const isSignedIn = Boolean(spillUser || authEmail);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, target: PageId) => {
    e.preventDefault();
    switchPage(target);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: "var(--bg-header)",
        backdropFilter: "blur(12px)",
        borderColor: "var(--border-soft)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-2.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <a
              href="/"
              onClick={(e) => handleNav(e, "beranda")}
              className="inline-flex items-center gap-3"
              style={{ textDecoration: "none" }}
              aria-label="shockd Beranda"
            >
              <img
                src="/logo-shockd.png"
                alt="shockd Official Logo"
                style={{
                  height: "40px",
                  width: "auto",
                  borderRadius: "10px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.14)",
                  display: "block",
                }}
              />
              <span
                className="hidden sm:inline-block text-xs font-semibold pl-2.5 border-l"
                style={{ color: "var(--text-muted)", borderColor: "var(--border-soft)" }}
              >
                {t.brandTagline}
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              className="btn-secondary tap-target text-xs font-extrabold"
              style={{
                minHeight: "36px",
                padding: "0.25rem 0.65rem",
                backgroundColor: "var(--bg-accent-subtle)",
                color: "var(--accent-primary)",
              }}
              aria-label="Switch language between ID and EN"
            >
              {lang === "en" ? (
                <>
                  <span style={{ opacity: 0.55 }}>ID</span> | <span style={{ textDecoration: "underline" }}>EN</span>
                </>
              ) : (
                <>
                  <span style={{ textDecoration: "underline" }}>ID</span> | <span style={{ opacity: 0.55 }}>EN</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="btn-secondary tap-target flex items-center justify-center"
              style={{ minHeight: "36px", minWidth: "38px", padding: "0.25rem 0.55rem" }}
              aria-label="Toggle dark or light mode"
              title="Toggle Dark / Light Mode"
            >
              {theme === "light" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              )}
            </button>

            <a
              href="/guidelines"
              onClick={(e) => handleNav(e, "guidelines")}
              className="hidden sm:inline-flex items-center text-xs font-bold px-2 hover:underline underline-offset-2"
              style={{ minHeight: "36px", color: "var(--text-secondary)" }}
            >
              {t.btnGuidelines}
            </a>

            {isSignedIn && (
              <span className="inline-flex items-center gap-1.5">
                <NotificationBell />
                {spillUser?.username && (
                  <span
                    className="hidden sm:inline text-xs font-bold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {spillUser.username}
                  </span>
                )}
                <button
                  type="button"
                  onClick={signOutMember}
                  className="btn-secondary tap-target text-xs font-bold"
                  style={{ minHeight: "36px", padding: "0.25rem 0.65rem" }}
                  aria-label={lang === "en" ? "Sign out" : "Keluar dari akun"}
                >
                  {lang === "en" ? "Sign out" : "Keluar"}
                </button>
              </span>
            )}

            {!isSignedIn && (
              <button
                type="button"
                onClick={() => setSignUpTarget("account")}
                className="btn-primary tap-target text-xs font-bold"
                style={{ minHeight: "36px", padding: "0.25rem 0.75rem" }}
              >
                {lang === "en" ? "Sign in / Sign up" : "Masuk / Daftar"}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="btn-secondary tap-target md:hidden"
              style={{ minHeight: "38px", padding: "0.35rem 0.85rem" }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mainNav"
              aria-label="Buka menu navigasi"
            >
              Menu
            </button>
          </div>
        </div>

        <nav
          id="mainNav"
          className={`${mobileMenuOpen ? "flex flex-col" : "hidden"} md:flex md:flex-row flex-wrap items-stretch md:items-center gap-1.5 pt-1.5 border-t`}
          style={{ borderColor: "var(--border-soft)" }}
          aria-label="Kategori Halaman Utama"
        >
          {NAV_PILLS.map((pill) => {
            const isActive = pill.target === activePage || pill.pillars.includes(activePage);
            return (
              <a
                key={pill.target}
                href={pageToPath(pill.target)}
                onClick={(e) => handleNav(e, pill.target)}
                aria-current={isActive ? "page" : undefined}
                className={`cat-nav-pill ${isActive ? "active-page-pill" : ""}`}
              >
                <span className="pill-icon-box" aria-hidden="true">
                  {pill.icon}
                </span>
                <span>{t[pill.labelKey]}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
