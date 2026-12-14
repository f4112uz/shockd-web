import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getVerifiedEmail } from "@/lib/requireUser";
import { notifyReply } from "@/lib/notifications";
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
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VIBES = new Set(["💡 Kasih Strategi", "⚖️ Info Aturan", "🫂 Senasib"]);

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`comment:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak balasan. Coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 3000);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const payload = parsed.data;

  if (isBotHoneypotTriggered(payload)) {
    return NextResponse.json({ ok: true });
  }

  const turnstileOk = await verifyTurnstileIfConfigured(String(payload.turnstileToken || ""), ip);
  if (!turnstileOk) {
    return NextResponse.json({ error: "Verifikasi anti-bot gagal. Silakan muat ulang halaman." }, { status: 403 });
  }

  const storyId = String(payload.storyId || "");
  const email = (await getVerifiedEmail(req)) || "";
  const rawUser = stripHtmlTags(String(payload.username || "")).replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 24);
  const alias = rawUser ? "@" + rawUser : "@anonim";
  const vibeRaw = String(payload.vibe || "");
  const vibe = VIBES.has(vibeRaw) ? vibeRaw : "💡 Kasih Strategi";
  const rawBody = stripHtmlTags(String(payload.body || "")).slice(0, 600);

  if (!UUID_RE.test(storyId)) {
    return NextResponse.json({ error: "Cerita tidak ditemukan." }, { status: 404 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Masuk dengan Google dulu untuk mengirim. / Please sign in with Google first." },
      { status: 401 }
    );
  }
  if (rawBody.length < 5) {
    return NextResponse.json({ error: "Tulis balasan minimal 5 karakter." }, { status: 400 });
  }

  const bodyCheck = checkAndSanitizeText(rawBody);

  try {
    const supabase = getAdminSupabase();
    const { data: story } = await supabase
      .from("stories")
      .select("id")
      .eq("id", storyId)
      .eq("status", "approved")
      .maybeSingle();
    if (!story) {
      return NextResponse.json({ error: "Cerita tidak ditemukan." }, { status: 404 });
    }

    const { data, error } = await supabase
      .from("comments")
      .insert({
        story_id: storyId,
        submitter_email: email,
        author_alias: alias,
        vibe_tag: vibe,
        body: bodyCheck.sanitized,
        status: "approved",
      })
      .select("id, story_id, author_alias, vibe_tag, body, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan balasan." }, { status: 500 });
    }
    await notifyReply(storyId, email, alias, bodyCheck.sanitized);
    return NextResponse.json({ ok: true, comment: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
