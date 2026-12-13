"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";
import type { PageId } from "@/types/shockd";

export function BerandaSection() {
  const { lang, t, switchPage } = useShockd();

  const trustPillars =
    lang === "en"
      ? [
          {
            badge: "LOCAL-FIRST TOOLS",
            title: "Salary & CV stay in your browser",
            desc: "Severance calculator, runway gauge, bipartite letters, and CV ATS export run 100% locally. Salary numbers never leave your device.",
          },
          {
            badge: "ANTI-DOXING FILTER",
            title: "Safe anonymous Spill & Job Board",
            desc: "Community posts strip company names, personal names, and job-scam phrases automatically, backed by community flagging.",
          },
          {
            badge: "ZERO EMAIL EXPOSURE",
            title: "Private member identity",
            desc: "Member email stays hidden for moderation and rate limiting only, and is never returned in any public feed or API payload.",
          },
        ]
      : [
          {
            badge: "PROSES DI BROWSER",
            title: "Gaji & CV tetap di perangkat kamu",
            desc: "Kalkulator pesangon, simulasi tabungan, surat bipartit, dan ekspor CV ATS berjalan 100% di browser tanpa mengirim nominal gaji ke server.",
          },
          {
            badge: "FILTER ANTI-DOXING",
            title: "Spill & Loker aman dari UU ITE",
            desc: "Setiap cerita dan loker disaring otomatis dari nama PT spesifik, nama individu, dan indikasi pungutan scam, plus tombol lapor komunitas.",
          },
          {
            badge: "TANPA EKSPOS EMAIL",
            title: "Privasi identitas terjaga",
            desc: "Email member disimpan terpisah khusus untuk moderasi dan tidak pernah muncul di halaman publik maupun respons API mana pun.",
          },
        ];

  const handleNav = (e: React.MouseEvent, target: PageId) => {
    e.preventDefault();
    switchPage(target);
  };

  const hubItems: Array<{
    target: PageId;
    title: string;
    desc: string;
    badge: string;
    bg: string;
    color: string;
    accentBadge?: boolean;
    icon: React.ReactNode;
  }> = [
    {
      target: "kalkulator",
      title: t.card1Title,
      desc: t.card1Desc,
      badge: t.card1Badge,
      bg: "var(--bg-accent-subtle)",
      color: "var(--accent-primary)",
      accentBadge: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
      target: "runway",
      title: t.card2Title,
      desc: t.card2Desc,
      badge: t.card2Badge,
      bg: "var(--bg-green-subtle)",
      color: "var(--green-badge-text)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      target: "kamus-hr",
      title: t.card3Title,
      desc: t.card3Desc,
      badge: t.card3Badge,
      bg: "var(--bg-muted)",
      color: "var(--text-primary)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      target: "cv-ats",
      title: t.card4Title,
      desc: t.card4Desc,
      badge: t.card4Badge,
      bg: "var(--bg-warn-subtle)",
      color: "var(--warn-badge-text)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
    {
      target: "hukum",
      title: t.card5Title,
      desc: t.card5Desc,
      badge: t.card5Badge,
      bg: "var(--bg-muted)",
      color: "var(--text-primary)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
          <path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
        </svg>
      ),
    },
    {
      target: "cerita",
      title: t.card6Title,
      desc: t.card6Desc,
      badge: t.card6Tag,
      bg: "var(--bg-accent-subtle)",
      color: "var(--accent-primary)",
      accentBadge: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      target: "loker",
      title: t.card7Title,
      desc: t.card7Desc,
      badge: t.card7Tag,
      bg: "var(--bg-green-subtle)",
      color: "var(--green-badge-text)",
      accentBadge: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      target: "talent-pool",
      title: t.card8Title,
      desc: t.card8Desc,
      badge: t.card8Tag,
      bg: "var(--bg-warn-subtle)",
      color: "var(--warn-badge-text)",
      accentBadge: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
  ];

  const pasal37Link = (
    <a
      href="https://jdih.kemnaker.go.id/berita/detail/pelindungan-hak-pekerja-oleh-sebab-penolakan-mutasi-membuat-perusahaan-melakukan-pemutusan-hubungan-kerja"
      target="_blank"
      rel="noopener noreferrer"
      className="underline font-bold"
    >
      {lang === "en" ? "Art. 37 PP 35/2021" : "Pasal 37 PP 35/2021"}
    </a>
  );

  const heroSteps: Array<{ title: string; body: React.ReactNode }> =
    lang === "en"
      ? [
          {
            title: "Don't sign a voluntary resignation",
            body: "If you're asked to resign during efficiency layoffs, you lose your severance and the 6-month JKP cash benefit.",
          },
          {
            title: "Check the 14-day notice",
            body: <>Under {pasal37Link}, written notice is due at least 14 working days before your last day (7 during probation).</>,
          },
          {
            title: "Back up your documents now",
            body: "Download your contract, last 6 payslips, and leave balance before email or HRIS access is cut.",
          },
        ]
      : [
          {
            title: "Jangan tanda tangan resign sukarela",
            body: "Kalau diminta resign saat efisiensi, hak pesangon dan manfaat tunai JKP 6 bulan otomatis gugur.",
          },
          {
            title: "Cek pemberitahuan H-14",
            body: <>Menurut {pasal37Link}, surat PHK wajib diberikan minimal 14 hari kerja sebelum hari terakhir (7 hari saat probation).</>,
          },
          {
            title: "Amankan dokumen sekarang",
            body: "Unduh kontrak kerja, 6 slip gaji terakhir, dan bukti sisa cuti sebelum akses email atau HRIS ditutup.",
          },
        ];

  const toolGroups: Array<{ title: string; targets: PageId[] }> =
    lang === "en"
      ? [
          { title: "Calculate your rights", targets: ["kalkulator", "runway"] },
          { title: "Prepare documents", targets: ["cv-ats", "hukum", "kamus-hr"] },
          { title: "Community", targets: ["cerita", "loker", "talent-pool"] },
        ]
      : [
          { title: "Hitung hakmu", targets: ["kalkulator", "runway"] },
          { title: "Siapkan dokumen", targets: ["cv-ats", "hukum", "kamus-hr"] },
          { title: "Komunitas", targets: ["cerita", "loker", "talent-pool"] },
        ];

  const marqueeItems =
    lang === "en"
      ? [
          "LAW NO. 27/2026 EFFECTIVE 28 OCT 2026",
          "0.5X & 0.75X MULTIPLIERS ABOLISHED (MIN. 1X UP)",
          "PKWT CONTRACT CAP 4 YEARS MAX",
          "DIPLOMA WITHHOLDING BANNED (ART. 78)",
          "100% LOCAL BROWSER PRIVACY",
        ]
      : [
          "UU NO. 27/2026 EFEKTIF 28 OKT 2026",
          "PENGALI 0,5X & 0,75X DIHAPUS (MIN. 1X UP)",
          "BATAS PKWT MAKSIMAL 4 TAHUN",
          "LARANGAN TAHAN IJAZAH (PASAL 78)",
          "100% PRIVASI DI BROWSER",
        ];

  return (
    <section id="beranda" className="page-section space-y-10" aria-labelledby="hero-heading">
      <div className="surface-card hero-card-emphasis p-6 md:p-10" style={{ background: "var(--hero-bg)", borderRadius: "24px" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-verified sticker-tilt">{t.heroBadge}</span>
            </div>
            <h1
              id="hero-heading"
              className="font-serif-editorial font-extrabold"
              style={{ fontSize: "clamp(2.4rem, 5.2vw, 4.35rem)", lineHeight: 0.98, letterSpacing: "-0.035em" }}
            >
              <span className="reveal-mask">
                <span className="reveal-line">{t.heroL1}</span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-line d2">
                  <em className="font-editorial-italic">{t.heroL2}</em>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-line d3">{t.heroL3}</span>
              </span>
            </h1>
            <p className="text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="/kalkulator" onClick={(e) => handleNav(e, "kalkulator")} className="btn-primary tap-target">
                <span>{t.heroCtaCalc}</span>
              </a>
              <a href="/cv-ats" onClick={(e) => handleNav(e, "cv-ats")} className="btn-secondary tap-target">
                <span>{t.heroCtaCv}</span>
              </a>
              <a
                href="/panduan"
                onClick={(e) => handleNav(e, "panduan")}
                className="text-xs font-extrabold underline ml-1"
                style={{ color: "var(--accent-primary)" }}
              >
                {t.heroChecklistLink}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 surface-muted p-5 md:p-6 space-y-4" style={{ borderColor: "var(--border-soft)" }}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display-fun text-lg font-extrabold">{t.starterPackTitle}</h2>
              <svg className="float-illustration shrink-0" width="52" height="44" viewBox="0 0 80 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="6" y="14" width="44" height="36" rx="8" fill="#FFFFFF" stroke="#292524" strokeWidth="2.5" />
                <path d="M14 26H38M14 34H30" stroke="#292524" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="56" cy="24" r="14" fill="#DCFCE7" stroke="#14532D" strokeWidth="2.5" />
                <path d="M50 24L54 28L62 19" stroke="#14532D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="44" y="42" width="24" height="18" rx="5" fill="#FEF08A" stroke="#292524" strokeWidth="2.5" />
                <path d="M68 46H72C74.2 46 76 47.8 76 50V52C76 54.2 74.2 56 72 56H68" stroke="#292524" strokeWidth="2.5" />
              </svg>
            </div>
            <ol className="space-y-4">
              {heroSteps.map((step, i) => (
                <li key={i} className="flex gap-3.5">
                  <span
                    className="font-display-fun font-extrabold text-2xl leading-none shrink-0 w-7"
                    style={{ color: "var(--accent-primary)" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-sm leading-snug">{step.title}</p>
                    <p className="text-[13px] leading-relaxed mt-1" style={{ color: "var(--text-secondary)" }}>
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="swiss-marquee" aria-label="Sorotan UU Ketenagakerjaan 27/2026">
        <div className="swiss-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <React.Fragment key={idx}>
              <span>{text}</span>
              <span style={{ color: "var(--accent-primary)" }}>&#9670;</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="editorial-rule flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-editorial text-2xl md:text-3xl font-extrabold">{t.hubTitle}</h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {t.hubSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {toolGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="meta-caps">{group.title}</h3>
              {group.targets.map((target) => {
                const item = hubItems.find((h) => h.target === target)!;
                const featured = target === "kalkulator";
                return (
                  <button
                    key={target}
                    type="button"
                    onClick={() => switchPage(target)}
                    className={`surface-card tool-card ${featured ? "tool-card-featured md:flex-1" : ""}`}
                    style={featured ? { minHeight: "190px", justifyContent: "space-between" } : undefined}
                  >
                    <span
                      className="tool-icon"
                      style={
                        featured
                          ? { backgroundColor: "rgba(255,255,255,0.18)", color: "var(--accent-text)" }
                          : { backgroundColor: item.bg, color: item.color }
                      }
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="block">
                      <span className={`font-display-fun font-extrabold block ${featured ? "text-2xl" : "text-lg"}`}>
                        {item.title} <span aria-hidden="true">&rarr;</span>
                      </span>
                      <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {item.desc}
                      </p>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="editorial-rule flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-editorial text-2xl md:text-3xl font-extrabold">
              {lang === "en" ? "How shockd Protects Your Privacy" : "Cara shockd Menjaga Privasimu"}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {lang === "en"
                ? "Built so you can check numbers and prepare documents safely before talking to HR."
                : "Dirancang supaya kamu bisa hitung hak dan siapkan dokumen dengan tenang sebelum negosiasi dengan HR."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {trustPillars.map((pillar) => (
            <div key={pillar.badge} className="surface-card p-5 space-y-2">
              <span className="meta-caps" style={{ color: "var(--accent-primary)" }}>
                {pillar.badge}
              </span>
              <h3 className="font-display-fun text-lg font-extrabold">{pillar.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="surface-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{ background: "var(--ticker-bg)", color: "var(--ticker-ink)", borderColor: "transparent" }}
      >
        <div className="space-y-1">
          <h2 className="font-serif-editorial text-2xl md:text-3xl font-extrabold">
            {lang === "en" ? "Start by knowing what you're owed." : "Mulai dari tahu hakmu."}
          </h2>
          <p className="text-sm" style={{ opacity: 0.8 }}>
            {lang === "en"
              ? "Free, no login, and your salary never leaves your device."
              : "Gratis, tanpa login, dan nominal gajimu tidak pernah keluar dari perangkatmu."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a href="/kalkulator" onClick={(e) => handleNav(e, "kalkulator")} className="btn-primary tap-target">
            {lang === "en" ? "Calculate severance" : "Hitung pesangon"}
          </a>
          <a href="/faq" onClick={(e) => handleNav(e, "faq")} className="text-sm font-bold underline">
            {lang === "en" ? "Read the FAQ" : "Baca FAQ"}
          </a>
        </div>
      </div>
    </section>
  );
}
