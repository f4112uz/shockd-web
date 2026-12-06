# Panduan Deploy shockd (Versi Hardened Security) Tanpa Coding

Paket ini sudah diperkeras keamanannya (Hardened Production Build) dan siap tayang dengan biaya **Rp0/bulan** di Free Tier GitHub, Supabase, dan Vercel.

## Lapisan Keamanan yang Sudah Terpasang di Codebase Ini
1. **Strict Content-Security-Policy (CSP) & Security Headers** (`next.config.ts`): memblokir skrip tak dikenal (XSS), *clickjacking*, dan mematikan `X-Powered-By`.
2. **Rate Limiter + Origin Check + Bot Honeypot** (`src/lib/security.ts`): membatasi jumlah kiriman per IP (429 Too Many Requests), memblokir pengiriman lintas situs, dan menjebak *bot spam* otomatis.
3. **Zero Hardcoded Admin PIN**: seluruh sisa kode PIN demo sudah dibersihkan dari frontend. Kurasi cerita dilakukan langsung dari dashboard Supabase yang dilindungi akun login kamu.
4. **Moderasi Aman UU ITE (Instant Publish + Post-Moderation):** semua kiriman baru di `/api/spill`, `/api/jobs`, dan `/api/talents` otomatis melewati penyaring anti-doxing & sensor kata sensitif di server (`src/lib/antiDoxing.ts`) sebelum langsung tayang (`status: approved`), disertai pelaporan komunitas ke tabel `story_reports` untuk peninjauan cepat.
5. **Row-Level Security (RLS) Ketat** (`supabase/supabase_schema.sql`): tabel `waitlist_leads` tertutup 100% dari akses baca publik.

## Langkah 1: Siapkan Database di Supabase (5 Menit)
1. Buka [supabase.com](https://supabase.com/) lalu masuk pakai akun Google.
2. Klik **New Project**, beri nama `shockd-prod`, pilih region **Singapore (ap-southeast-1)**.
3. Buka menu **SQL Editor** -> **New Query**, salin seluruh isi file `supabase/supabase_schema.sql`, lalu klik **Run**.
4. Buka **Project Settings** -> **API**, catat `Project URL`, `anon public`, dan `service_role secret`.

## Langkah 2: Upload Proyek ke GitHub (3 Menit)
1. Buka [github.com](https://github.com/), buat repositori **Private** bernama `shockd-web`.
2. Ekstrak ZIP ini, lalu unggah seluruh isi folder `shockd-antigravity` ke repositori tersebut.

## Langkah 3: Deploy Online di Vercel (3 Menit)
1. Buka [vercel.com](https://vercel.com/), masuk pakai GitHub, klik **Add New...** -> **Project** -> **Import** repo `shockd-web`.
2. Buka **Environment Variables** dan masukkan:
   - `NEXT_PUBLIC_SITE_URL` (isi link Vercel kamu dulu, nanti ubah ke `https://shockd.id` setelah beli domain)
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - *(Opsional)* `TURNSTILE_SECRET_KEY`: biarkan kosong dulu kecuali widget Cloudflare Turnstile sudah dipasang di `public/app.html`.
3. Klik **Deploy** dan tunggu sekitar 1 menit hingga situs *online*!

## Cara Kurasi Cerita Spill aja!, Loker & Talent (Post-Moderation Tanpa Risiko PIN Bocor)
1. Buka dashboard [supabase.com](https://supabase.com/) -> menu **Table Editor** -> pilih tabel `story_reports` untuk melihat kiriman yang dilaporkan komunitas (atau cek tabel `stories`, `jobs`, dan `talents` secara berkala).
2. Cek kolom `moderation_note` untuk melihat apakah penyaring anti-doxing otomatis menyamarkan nama PT/kontak/kata sensitif.
3. Jika sebuah kiriman perlu diturunkan, ubah kolom `status` dari `approved` menjadi `taken_down` atau `rejected` (atau hapus barisnya), lalu ubah status laporan di `story_reports` menjadi `resolved`.
