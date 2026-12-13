import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getVerifiedEmail } from "@/lib/requireUser";
import { checkAndSanitizeText, stripHtmlTags } from "@/lib/antiDoxing";
import {
  checkRateLimit,
  getClientIp,
  isAllowedPostOrigin,
  isBotHoneypotTriggered,
  readBoundedJson,
  verifyTurnstileIfConfigured,
} from "@/lib/security";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function GET() {
  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("jobs")
      .select("id, title, company, dept, location, referrer_alias, notes, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json({ error: "Gagal memuat daftar lowongan." }, { status: 500 });
    }
    return NextResponse.json({ jobs: data || [] });
  } catch {
    return NextResponse.json({ error: "Layanan lowongan sedang tidak tersedia." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`jobs:${ip}`, 3, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak kiriman lowongan. Coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 8000);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const payload = parsed.data;

  if (isBotHoneypotTriggered(payload)) {
    return NextResponse.json({ ok: true, status: "approved" });
  }

  const turnstileOk = await verifyTurnstileIfConfigured(String(payload.turnstileToken || ""), ip);
  if (!turnstileOk) {
    return NextResponse.json({ error: "Verifikasi anti-bot gagal." }, { status: 403 });
  }

  const email = (await getVerifiedEmail(req)) || "";
  const rawTitle = stripHtmlTags(String(payload.title || "")).slice(0, 120);
  const company = stripHtmlTags(String(payload.company || "")).slice(0, 120);
  const dept = stripHtmlTags(String(payload.dept || "Teknologi & Data")).slice(0, 60);
  const rawLocation = stripHtmlTags(String(payload.location || "")).slice(0, 100);
  const rawReferrer = stripHtmlTags(String(payload.referrer || "")).slice(0, 80);
  const rawNotes = stripHtmlTags(String(payload.notes || "")).slice(0, 1500);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Masuk dengan Google dulu untuk mengirim. / Please sign in with Google first." },
      { status: 401 }
    );
  }
  if (!rawTitle || !company || !rawLocation || !rawReferrer || rawNotes.length < 10) {
    return NextResponse.json({ error: "Lengkapi seluruh data lowongan terlebih dahulu." }, { status: 400 });
  }

  const titleCheck = checkAndSanitizeText(rawTitle);
  const locationCheck = checkAndSanitizeText(rawLocation);
  const referrerCheck = checkAndSanitizeText(rawReferrer);
  const notesCheck = checkAndSanitizeText(rawNotes);
  const allReasons = Array.from(
    new Set([...titleCheck.reasons, ...locationCheck.reasons, ...referrerCheck.reasons, ...notesCheck.reasons])
  );

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("jobs")
      .insert({
        submitter_email: email,
        title: titleCheck.sanitized,
        company,
        dept,
        location: locationCheck.sanitized,
        referrer_alias: referrerCheck.sanitized,
        notes: notesCheck.sanitized,
        status: "approved",
        moderation_note:
          allReasons.length === 0 ? "Auto-published (post-moderation)" : "Auto-masked: " + allReasons.join("; "),
      })
      .select("id, title, company, dept, location, referrer_alias, notes, status")
      .single();

    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan lowongan ke server." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, id: data.id, status: data.status, job: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
