"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { authJsonHeaders } from "@/lib/authClient";

interface AlertItem {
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
}

const EMOJI_GLYPH: Record<string, string> = { like: "👍", love: "❤️", laugh: "😂", hug: "🫂" };

/** Bell next to the signed-in member's name: replies and emojis on their own Spill aja stories. */
export function NotificationBell() {
  const { lang, authEmail, switchPage } = useShockd();
  const isEn = lang === "en";
  const [items, setItems] = useState<AlertItem[]>([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    if (!authEmail) return;
    try {
      const headers = await authJsonHeaders();
      const r = await fetch("/api/notifications", { headers, cache: "no-store" });
      if (!r.ok) return;
      const data = await r.json();
      setItems(Array.isArray(data.items) ? data.items : []);
      setUnread(Number(data.unread) || 0);
    } catch {
      // ignore
    }
  }, [authEmail]);

  useEffect(() => {
    if (!authEmail) {
      setItems([]);
      setUnread(0);
      setOpen(false);
      return;
    }
    load();
    const timer = window.setInterval(load, 60_000);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [authEmail, load]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!authEmail) return null;

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) {
      setUnread(0);
      try {
        const headers = await authJsonHeaders();
        await fetch("/api/notifications", { method: "POST", headers, body: "{}" });
      } catch {
        // ignore
      }
    }
  };

  const goToStory = (storyId: string) => {
    setOpen(false);
    setItems((prev) => prev.map((it) => ({ ...it, unread: false })));
    switchPage("cerita");
    window.setTimeout(() => {
      document.getElementById(`story-${storyId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 400);
  };

  const describe = (it: AlertItem) => {
    const title = it.storyTitle ? `"${it.storyTitle}"` : isEn ? "your story" : "ceritamu";
    if (it.kind === "reply") {
      return isEn ? `${it.actor || "@anonim"} replied to ${title}` : `${it.actor || "@anonim"} membalas ${title}`;
    }
    const glyph = EMOJI_GLYPH[it.emoji || ""] || "";
    if (isEn) return `${it.count} ${it.count > 1 ? "people" : "person"} reacted ${glyph} to ${title}`;
    return `${it.count} orang memberi ${glyph} ke ${title}`;
  };

  const label = isEn
    ? unread > 0
      ? `${unread} new alerts`
      : "Alerts"
    : unread > 0
      ? `${unread} notifikasi baru`
      : "Notifikasi";

  return (
    <div ref={boxRef} className="relative inline-flex">
      <button
        type="button"
        onClick={toggle}
        className="btn-secondary tap-target relative flex items-center justify-center"
        style={{ minHeight: "36px", minWidth: "38px", padding: "0.25rem 0.55rem" }}
        aria-label={label}
        aria-expanded={open}
        title={label}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unread > 0 && (
          <span
            className="absolute text-[10px] font-extrabold rounded-full flex items-center justify-center"
            style={{
              top: "-4px",
              right: "-4px",
              minWidth: "18px",
              height: "18px",
              padding: "0 4px",
              backgroundColor: "var(--danger-text)",
              color: "#fff",
            }}
          >
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          className="surface-card absolute right-0 z-50 p-3 space-y-2 text-xs"
          style={{ top: "calc(100% + 6px)", width: "min(320px, 85vw)", maxHeight: "60vh", overflowY: "auto" }}
          role="dialog"
          aria-label={isEn ? "Alerts on your stories" : "Notifikasi ceritamu"}
        >
          <div className="font-extrabold text-sm">{isEn ? "Alerts on your stories" : "Notifikasi ceritamu"}</div>
          {items.length === 0 ? (
            <p style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "Nothing yet. You'll see replies and emojis on your Spill aja stories here."
                : "Belum ada. Balasan dan emoji di cerita Spill aja-mu akan muncul di sini."}
            </p>
          ) : (
            <ul className="space-y-1.5">
              {items.map((it) => (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => goToStory(it.storyId)}
                    className="w-full text-left rounded-lg p-2 hover:opacity-80"
                    style={{
                      backgroundColor: it.unread ? "var(--bg-accent-subtle)" : "transparent",
                      border: "1px solid var(--border-soft)",
                    }}
                  >
                    <div className="font-bold" style={{ color: "var(--text-primary)" }}>
                      {describe(it)}
                    </div>
                    {it.kind === "reply" && it.snippet && (
                      <div className="mt-0.5 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                        {it.snippet}
                      </div>
                    )}
                    <div className="mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {new Date(it.createdAt).toLocaleString(isEn ? "en-GB" : "id-ID", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
