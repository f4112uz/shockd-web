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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`waitlist:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Silakan coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 4000);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const payload = parsed.data;

  if (isBotHoneypotTriggered(payload)) {
    return NextResponse.json({ ok: true, message: "Berhasil masuk daftar waitlist." });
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

  const email = stripHtmlTags(String(payload.email || "")).toLowerCase().slice(0, 120);
  const role = stripHtmlTags(String(payload.role || "")).slice(0, 100);
  const interest = stripHtmlTags(String(payload.interest || "loker_talent")).slice(0, 60);

  if (!EMAIL_RE.test(email) || role.length < 2) {
    return NextResponse.json(
      { error: "Masukkan email aktif yang valid dan bidang spesialisasi kamu terlebih dahulu." },
      { status: 400 }
    );
  }

  try {
    const supabase = getAdminSupabase();
    const { error } = await supabase.from("waitlist_leads").upsert(
      { email, role_focus: role, interest_area: interest },
      { onConflict: "email" }
    );

    if (error) {
      return NextResponse.json({ error: "Gagal menyimpan data waitlist." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, message: "Berhasil masuk daftar prioritas waitlist shockd." });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
