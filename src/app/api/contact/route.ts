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
const TOPICS = new Set(["umum", "masukan", "laporan", "hapus_data", "kemitraan", "lainnya"]);

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`contact:${ip}`, 3, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pesan. Silakan coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 8000);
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

  const name = stripHtmlTags(String(payload.name || "")).trim().slice(0, 80);
  const email = stripHtmlTags(String(payload.email || "")).trim().toLowerCase().slice(0, 120);
  const topicRaw = String(payload.topic || "umum");
  const topic = TOPICS.has(topicRaw) ? topicRaw : "lainnya";
  const message = stripHtmlTags(String(payload.message || "")).trim().slice(0, 2000);

  if (!EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Masukkan email yang valid dan pesan minimal 10 karakter." },
      { status: 400 }
    );
  }

  try {
    const supabase = getAdminSupabase();
    const { error } = await supabase
      .from("contact_messages")
      .insert({ name: name || null, email, topic, message });
    if (error) {
      return NextResponse.json({ error: "Gagal mengirim pesan. Silakan coba lagi." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
