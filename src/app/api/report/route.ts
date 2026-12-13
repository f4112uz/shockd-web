import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { stripHtmlTags } from "@/lib/antiDoxing";
import {
  checkRateLimit,
  getClientIp,
  isAllowedPostOrigin,
  isBotHoneypotTriggered,
  readBoundedJson,
  verifyTurnstileIfConfigured,
} from "@/lib/security";

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`report:${ip}`, 6, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak laporan dalam waktu singkat. Coba lagi nanti." },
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

  const storyId = stripHtmlTags(String(payload.storyId || "")).slice(0, 80);
  const targetRaw = String(payload.targetType || "story");
  const targetType = ["story", "job", "talent", "comment"].includes(targetRaw) ? targetRaw : "story";
  const reason = stripHtmlTags(String(payload.reason || "")).slice(0, 100);
  const details = stripHtmlTags(String(payload.details || "")).slice(0, 500);

  if (!storyId || !reason) {
    return NextResponse.json({ error: "Pilih alasan pelaporan terlebih dahulu." }, { status: 400 });
  }

  try {
    const supabase = getAdminSupabase();
    const { error } = await supabase.from("story_reports").insert({
      story_id: storyId,
      target_type: targetType,
      reason,
      details,
      status: "open",
    });

    if (error) {
      return NextResponse.json({ error: "Gagal mengirim laporan ke server." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, message: "Laporan diterima. Tim moderator akan meninjau postingan ini." });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
