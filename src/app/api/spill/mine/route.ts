import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getVerifiedEmail } from "@/lib/requireUser";
import { checkRateLimit, getClientIp, isAllowedPostOrigin, readBoundedJson } from "@/lib/security";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Ids of the stories written by the signed-in user. Emails never leave the server. */
export async function GET(req: NextRequest) {
  const email = await getVerifiedEmail(req);
  if (!email) return NextResponse.json({ ids: [] });
  try {
    const { data, error } = await getAdminSupabase()
      .from("stories")
      .select("id")
      .eq("submitter_email", email)
      .limit(500);
    if (error) return NextResponse.json({ ids: [] }, { status: 500 });
    return NextResponse.json({ ids: (data || []).map((s) => String(s.id)) });
  } catch {
    return NextResponse.json({ ids: [] }, { status: 500 });
  }
}

/**
 * Deletes one story, only when the signed-in user wrote it.
 * The author check runs here on the server: the delete matches both the story id
 * and the verified email, so nobody can delete someone else's story.
 * Replies on the story are removed with it (comments cascade on delete).
 */
export async function DELETE(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }

  const email = await getVerifiedEmail(req);
  if (!email) {
    return NextResponse.json(
      { error: "Masuk dengan Google dulu. / Please sign in with Google first." },
      { status: 401 }
    );
  }

  const limit = await checkRateLimit(`spill-delete:${getClientIp(req)}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const parsed = await readBoundedJson(req, 1000);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const storyId = String(parsed.data.storyId || "");
  if (!UUID_RE.test(storyId)) {
    return NextResponse.json({ error: "Cerita tidak ditemukan." }, { status: 404 });
  }

  try {
    const { data, error } = await getAdminSupabase()
      .from("stories")
      .delete()
      .eq("id", storyId)
      .eq("submitter_email", email)
      .select("id");
    if (error) {
      return NextResponse.json({ error: "Gagal menghapus cerita." }, { status: 500 });
    }
    if (!data || data.length === 0) {
      return NextResponse.json(
        { error: "Kamu hanya bisa menghapus ceritamu sendiri. / You can only delete your own story." },
        { status: 403 }
      );
    }
    return NextResponse.json({ ok: true, id: storyId });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
