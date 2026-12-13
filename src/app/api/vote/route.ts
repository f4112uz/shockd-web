import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { checkRateLimit, getClientIp, isAllowedPostOrigin, readBoundedJson } from "@/lib/security";

const FEATURES = new Set(["loker", "talent"]);

export async function GET() {
  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase.from("feature_votes").select("feature, votes");
    if (error) {
      return NextResponse.json({ error: "Gagal memuat hasil voting." }, { status: 500 });
    }
    const votes: Record<string, number> = { loker: 0, talent: 0 };
    for (const row of data || []) votes[row.feature] = row.votes;
    return NextResponse.json({ votes });
  } catch {
    return NextResponse.json({ error: "Layanan voting sedang tidak tersedia." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`vote:${ip}`, 4, 24 * 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Kamu sudah memberi suara. Terima kasih!" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 300);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const feature = String(parsed.data.feature || "");
  if (!FEATURES.has(feature)) {
    return NextResponse.json({ error: "Pilihan voting tidak valid." }, { status: 400 });
  }

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase.rpc("vote_feature", { p_feature: feature });
    if (error || typeof data !== "number") {
      return NextResponse.json({ error: "Gagal menyimpan suara." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, votes: data });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
