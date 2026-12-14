import { getAdminSupabase } from "@/lib/supabase";

/**
 * Alerts for story authors (Spill aja). Best effort: a failure here never
 * blocks the reply or reaction that triggered it.
 */
async function getStoryAuthor(storyId: string): Promise<string | null> {
  const { data } = await getAdminSupabase()
    .from("stories")
    .select("submitter_email")
    .eq("id", storyId)
    .maybeSingle();
  const email = typeof data?.submitter_email === "string" ? data.submitter_email.toLowerCase() : "";
  return email || null;
}

export async function notifyReply(storyId: string, actorEmail: string, actorAlias: string, body: string) {
  try {
    const author = await getStoryAuthor(storyId);
    if (!author || author === actorEmail.toLowerCase()) return;
    await getAdminSupabase().from("notifications").insert({
      recipient_email: author,
      story_id: storyId,
      kind: "reply",
      actor_alias: actorAlias,
      snippet: body.slice(0, 120),
    });
  } catch {
    // ignore
  }
}

export async function notifyReaction(storyId: string, emoji: string, delta: number, actorEmail: string | null) {
  try {
    const author = await getStoryAuthor(storyId);
    if (!author || (actorEmail && author === actorEmail.toLowerCase())) return;
    const supabase = getAdminSupabase();
    if (delta > 0) {
      await supabase.from("notifications").insert({
        recipient_email: author,
        story_id: storyId,
        kind: "reaction",
        emoji,
      });
      return;
    }
    // Reaction taken back: drop one matching unread alert so taps on and off don't pile up.
    const { data } = await supabase
      .from("notifications")
      .select("id")
      .eq("recipient_email", author)
      .eq("story_id", storyId)
      .eq("kind", "reaction")
      .eq("emoji", emoji)
      .is("read_at", null)
      .order("created_at", { ascending: false })
      .limit(1);
    const id = data?.[0]?.id;
    if (id) await supabase.from("notifications").delete().eq("id", id);
  } catch {
    // ignore
  }
}
