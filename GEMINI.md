# shockd (Indonesian Post-Layoff Career & Labor Rights Platform)

## Project Overview
**shockd** is a bilingual (ID | EN), dark/light-mode Indonesian post-layoff survival and career recovery web platform engineered for a Rp0/month free-tier stack (Next.js 15 + TypeScript + Supabase + Vercel).

## Stack & Repository Layout
- `public/app.html`: Complete self-contained frontend SPA (served via `src/app/page.tsx`) with hybrid Kinetic Editorial UI, dark/light theme, and ID/EN i18n.
- `public/logo-shockd.png`: Official shockd logo.
- `src/app/api/spill/route.ts`: Anonymous story publishing (`POST` instant-publish with post-moderation, `GET` public whitelist without `submitter_email`).
- `src/app/api/jobs/route.ts`: Internal referral job board (`Loker Jalur Orang Dalem`).
- `src/app/api/talents/route.ts`: 0-Day Notice Talent Pool (`Bursa Talent Siap Kerja`).
- `src/app/api/report/route.ts`: Proactive community moderation reporting.
- `src/app/api/waitlist/route.ts`: Waitlist capture.
- `src/lib/security.ts`: Per-IP sliding-window rate limiter, strict `Origin`/`Referer` verification, bounded JSON reader (`readBoundedJson`), honeypot check, and optional Cloudflare Turnstile check.
- `src/lib/antiDoxing.ts`: Per-field HTML stripping and company/individual anti-doxing masking.
- `supabase/supabase_schema.sql`: PostgreSQL schema and RLS policies (`profiles`, `stories`, `comments`, `jobs`, `talents`, `waitlist_leads`, `story_reports`) using `SECURITY DEFINER` `is_admin()` and a role-escalation prevention trigger.
- `next.config.ts`: Strict CSP and HTTP security headers.

## Core Domain Rules (Indonesian Labor Law)
- **UU No. 27 Tahun 2026** (effective 28 Oct 2026): Severance multipliers `0.5x` and `0.75x` are abolished (minimum `1x UP`); retirement raised to `2x UP`; PKWT max 4 years; ban on PKWT probation; 30-day mandatory bipartite; ban on diploma withholding (Pasal 78).
- **PP No. 35 Tahun 2021** & **JKP BPJS Ketenagakerjaan** (60% wage capped Rp5M for max 6 months).

## Priority Polish & Next Steps for Antigravity
1. **Clean up Beranda redundancy (`#beranda` in `public/app.html`):** Remove the redundant 3-card strip (`01`, `02`, `03`) below the marquee and streamline duplicate Hero/Header CTA buttons.
2. **Optional Auth Upgrade:** Currently the unified sign-up gate (`#spillSignUpModal`) stores `{ email, username }` in `localStorage` and validates email on API routes; upgrade to real Supabase Auth (Magic Link / OTP) when ready for public launch.
3. **Optional Component Modularization:** Refactor `public/app.html` into Next.js App Router React components if desired, while preserving all existing features, ID/EN translations, dark/light themes, and security headers.
