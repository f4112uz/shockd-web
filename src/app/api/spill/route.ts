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
    // Explicit column whitelist: submitter_email TIDAK PERNAH dikirim ke publik
    const { data, error } = await supabase
      .from("stories")
      .select("id, username, role_alias, category, title, body, likes_count, loves_count, laughs_count, hugs_count, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json({ error: "Gagal memuat daftar cerita." }, { status: 500 });
    }
    const ids = (data || []).map((s) => s.id);
    let comments: unknown[] = [];
    if (ids.length) {
      // submitter_email tidak pernah ikut dikirim
      const { data: cm } = await supabase
        .from("comments")
        .select("id, story_id, author_alias, vibe_tag, body, created_at")
        .in("story_id", ids)
        .eq("status", "approved")
        .order("created_at", { ascending: true })
        .limit(500);
      comments = cm || [];
    }
    return NextResponse.json({ stories: data || [], comments });
  } catch {
    return NextResponse.json({ error: "Layanan cerita sedang tidak tersedia." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`spill:${ip}`, 3, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak kiriman. Coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 10000);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const payload = parsed.data;

  if (isBotHoneypotTriggered(payload)) {
    return NextResponse.json({ ok: true, status: "approved" });
  }

  const turnstileOk = await verifyTurnstileIfConfigured(
    String(payload.turnstileToken || ""),
    ip
  );
  if (!turnstileOk) {
    return NextResponse.json(
      { error: "Verifikasi anti-bot gagal. Silakan muat ulang halaman." },
      { status: 403 }
    );
  }

  const email = (await getVerifiedEmail(req)) || "";
  const rawUser = stripHtmlTags(String(payload.username || "")).replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 24);
  const username = rawUser ? (rawUser.startsWith("@") ? rawUser : "@" + rawUser) : "@anonim";
  const rawRole = stripHtmlTags(String(payload.role || "")).slice(0, 80);
  const category = stripHtmlTags(String(payload.category || "Strategi Bangkit")).slice(0, 40);
  const rawTitle = stripHtmlTags(String(payload.title || "")).slice(0, 140);
  const rawBody = stripHtmlTags(String(payload.body || "")).slice(0, 2000);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Masuk dengan Google dulu untuk mengirim. / Please sign in with Google first." },
      { status: 401 }
    );
  }

  if (rawRole.length < 3 || rawTitle.length < 5 || rawBody.length < 20) {
    return NextResponse.json(
      { error: "Mohon lengkapi peran samaran, judul, dan isi cerita minimal 20 karakter." },
      { status: 400 }
    );
  }

  const roleCheck = checkAndSanitizeText(rawRole);
  const titleCheck = checkAndSanitizeText(rawTitle);
  const bodyCheck = checkAndSanitizeText(rawBody);
  const allReasons = Array.from(
    new Set([...roleCheck.reasons, ...titleCheck.reasons, ...bodyCheck.reasons])
  );

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("stories")
      .insert({
        submitter_email: email,
        username,
        role_alias: roleCheck.sanitized,
        category,
        title: titleCheck.sanitized,
        body: bodyCheck.sanitized,
        status: "approved",
        moderation_note:
          allReasons.length === 0 ? "Auto-published (post-moderation)" : "Auto-masked: " + allReasons.join("; "),
      })
      .select("id, username, role_alias, category, title, body, status")
      .single();

    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan cerita ke server." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data.id, status: data.status, story: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
