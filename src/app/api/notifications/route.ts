import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getVerifiedEmail } from "@/lib/requireUser";
import { isAllowedPostOrigin } from "@/lib/security";

export const dynamic = "force-dynamic";

interface Row {
  id: string;
  story_id: string;
  kind: "reply" | "reaction";
  emoji: string | null;
  actor_alias: string | null;
  snippet: string | null;
  read_at: string | null;
  created_at: string;
}

/** Alerts for the signed-in author: replies one by one, emoji grouped per story and emoji. */
export async function GET(req: NextRequest) {
  const email = await getVerifiedEmail(req);
  if (!email) return NextResponse.json({ error: "Belum masuk." }, { status: 401 });

  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("notifications")
      .select("id, story_id, kind, emoji, actor_alias, snippet, read_at, created_at")
      .eq("recipient_email", email)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) return NextResponse.json({ items: [], unread: 0 });
    const rows = (data || []) as Row[];

    const storyIds = Array.from(new Set(rows.map((r) => r.story_id)));
    const titles: Record<string, string> = {};
    if (storyIds.length) {
      const { data: st } = await supabase.from("stories").select("id, title").in("id", storyIds);
      for (const s of st || []) titles[String(s.id)] = String(s.title || "");
    }

    const items: Array<{
      id: string;
      storyId: string;
      storyTitle: string;
      kind: "reply" | "reaction";
      emoji: string | null;
      count: number;
      actor: string | null;
      snippet: string | null;
      unread: boolean;
      createdAt: string;
    }> = [];
    const grouped = new Map<string, (typeof items)[number]>();
    for (const r of rows) {
      const unread = !r.read_at;
      if (r.kind === "reaction") {
        const key = `${r.story_id}:${r.emoji}:${unread ? "u" : "r"}`;
        const g = grouped.get(key);
        if (g) {
          g.count += 1;
          continue;
        }
        const item = {
          id: r.id,
          storyId: r.story_id,
          storyTitle: titles[r.story_id] || "",
          kind: r.kind,
          emoji: r.emoji,
          count: 1,
          actor: null,
          snippet: null,
          unread,
          createdAt: r.created_at,
        };
        grouped.set(key, item);
        items.push(item);
      } else {
        items.push({
          id: r.id,
          storyId: r.story_id,
          storyTitle: titles[r.story_id] || "",
          kind: r.kind,
          emoji: null,
          count: 1,
          actor: r.actor_alias,
          snippet: r.snippet,
          unread,
          createdAt: r.created_at,
        });
      }
    }
    const unread = rows.filter((r) => !r.read_at).length;
    return NextResponse.json({ items: items.slice(0, 30), unread });
  } catch {
    return NextResponse.json({ items: [], unread: 0 });
  }
}

/** Marks all of the signed-in author's alerts as read. */
export async function POST(req: NextRequest) {
  if (!isAllowedPostOrigin(req)) {
    return NextResponse.json({ error: "Permintaan ditolak (Origin tidak valid)." }, { status: 403 });
  }
  const email = await getVerifiedEmail(req);
  if (!email) return NextResponse.json({ error: "Belum masuk." }, { status: 401 });
  try {
    await getAdminSupabase()
      .from("notifications")
      .update({ read_at: new Date().toISOString() })
      .eq("recipient_email", email)
      .is("read_at", null);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal terhubung ke server." }, { status: 500 });
  }
}
