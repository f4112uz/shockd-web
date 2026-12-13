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
    // submitter_email dijaga privat di server agar tidak di-scrape bot
    const { data, error } = await supabase
      .from("talents")
      .select("id, candidate_alias, role_title, dept, work_pref, skills, bio, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json({ error: "Gagal memuat daftar bursa talent." }, { status: 500 });
    }
    return NextResponse.json({ talents: data || [] });
  } catch {
    return NextResponse.json({ error: "Layanan bursa talent sedang tidak tersedia." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`talents:${ip}`, 3, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan pendaftaran kandidat. Coba lagi nanti." },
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
  const rawName = stripHtmlTags(String(payload.name || "")).slice(0, 80);
  const rawRole = stripHtmlTags(String(payload.role || "")).slice(0, 120);
  const dept = stripHtmlTags(String(payload.dept || "Teknologi & Data")).slice(0, 60);
  const rawPref = stripHtmlTags(String(payload.pref || "")).slice(0, 100);
  const rawSkills = stripHtmlTags(String(payload.skills || "")).slice(0, 240);
  const rawBio = stripHtmlTags(String(payload.bio || "")).slice(0, 1000);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Masuk dengan Google dulu untuk mengirim. / Please sign in with Google first." },
      { status: 401 }
    );
  }
  if (!rawName || !rawRole || !rawPref || !rawSkills || rawBio.length < 15) {
    return NextResponse.json({ error: "Lengkapi seluruh kolom profil kandidat terlebih dahulu." }, { status: 400 });
  }

  const nameCheck = checkAndSanitizeText(rawName);
  const roleCheck = checkAndSanitizeText(rawRole);
  const prefCheck = checkAndSanitizeText(rawPref);
  const skillsCheck = checkAndSanitizeText(rawSkills);
  const bioCheck = checkAndSanitizeText(rawBio);
  const allReasons = Array.from(
    new Set([
      ...nameCheck.reasons,
      ...roleCheck.reasons,
      ...prefCheck.reasons,
      ...skillsCheck.reasons,
      ...bioCheck.reasons,
    ])
  );

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("talents")
      .insert({
        submitter_email: email,
        candidate_alias: nameCheck.sanitized,
        role_title: roleCheck.sanitized,
        dept,
        work_pref: prefCheck.sanitized,
        skills: skillsCheck.sanitized,
        bio: bioCheck.sanitized,
        status: "approved",
        moderation_note:
          allReasons.length === 0 ? "Auto-published (post-moderation)" : "Auto-masked: " + allReasons.join("; "),
      })
      .select("id, candidate_alias, role_title, dept, work_pref, skills, bio, status")
      .single();

    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan profil kandidat ke server." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, id: data.id, status: data.status, talent: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
