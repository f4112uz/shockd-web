import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getVerifiedEmail } from "@/lib/requireUser";
import { notifyReaction } from "@/lib/notifications";
import { checkRateLimit, getClientIp, isAllowedPostOrigin, readBoundedJson } from "@/lib/security";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMOJIS = new Set(["like", "love", "laugh", "hug"]);

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`react:${ip}`, 40, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak reaksi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 500);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const storyId = String(parsed.data.storyId || "");
  const emoji = String(parsed.data.emoji || "");
  const delta = Number(parsed.data.delta) > 0 ? 1 : -1;

  if (!UUID_RE.test(storyId) || !EMOJIS.has(emoji)) {
    return NextResponse.json({ error: "Data reaksi tidak valid." }, { status: 400 });
  }

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase.rpc("react_to_story", {
      p_story: storyId,
      p_emoji: emoji,
      p_delta: delta,
    });
    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan reaksi." }, { status: 500 });
    }
    if (!data) {
      return NextResponse.json({ error: "Cerita tidak ditemukan." }, { status: 404 });
    }
    await notifyReaction(storyId, emoji, delta, await getVerifiedEmail(req));
    return NextResponse.json({ ok: true, reactions: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
