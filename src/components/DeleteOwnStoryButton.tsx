"use client";

import React, { useEffect, useState } from "react";
import { authJsonHeaders, getAccessToken } from "@/lib/authClient";
import type { StoryItem } from "@/types/shockd";

/**
 * Ids of the stories the signed-in user wrote, asked from the server so emails stay private.
 * Re-checks when the user signs in or out, and when the list of stories changes (e.g. a new post).
 */
export function useMyStoryIds(authEmail: string | null, stories: StoryItem[]): Set<string> {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const storyKey = stories
    .filter((st) => !st.isPlaceholder)
    .map((st) => st.id)
    .join(",");

  useEffect(() => {
    if (!authEmail) {
      setIds(new Set());
      return;
    }
    let cancelled = false;
    (async () => {
      const token = await getAccessToken();
      if (!token) return;
      const res = await fetch("/api/spill/mine", { headers: { Authorization: `Bearer ${token}` } }).catch(() => null);
      const data = res && res.ok ? await res.json().catch(() => null) : null;
      if (!cancelled && Array.isArray(data?.ids)) setIds(new Set(data.ids.map(String)));
    })();
    return () => {
      cancelled = true;
    };
  }, [authEmail, storyKey]);

  return ids;
}

/** "Hapus" button shown only on the author's own story. The server checks authorship again. */
export function DeleteOwnStoryButton({
  storyId,
  isEn,
  onDeleted,
}: {
  storyId: string;
  isEn: boolean;
  onDeleted: (storyId: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  const handleDelete = async () => {
    if (busy) return;
    const ok = window.confirm(
      isEn
        ? "Delete this story? Its replies will be deleted too, and this can't be undone."
        : "Hapus cerita ini? Balasan di cerita ini juga ikut terhapus, dan tidak bisa dikembalikan."
    );
    if (!ok) return;
    setBusy(true);
    try {
      const res = await fetch("/api/spill/mine", {
        method: "DELETE",
        headers: await authJsonHeaders(),
        body: JSON.stringify({ storyId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || (isEn ? "Failed to delete the story." : "Gagal menghapus cerita."));
      }
      onDeleted(storyId);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : isEn ? "Unable to reach the server." : "Gagal terhubung ke server.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={busy}
      className="underline hover:opacity-80"
      style={{ color: "var(--danger-text)", background: "none", border: "none", padding: 0, fontSize: "0.72rem" }}
    >
      {busy ? "..." : isEn ? "Delete" : "Hapus"}
    </button>
  );
}
