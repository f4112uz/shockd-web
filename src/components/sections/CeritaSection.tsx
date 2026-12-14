"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { authJsonHeaders } from "@/lib/authClient";
import { detectContentRisk } from "@/data/content";
import { DeleteOwnStoryButton, useMyStoryIds } from "@/components/DeleteOwnStoryButton";
import type { StoryUserReactions } from "@/types/shockd";

export function CeritaSection() {
  const { lang, t, switchPage, stories, setStories, openGatedModal, setReportTarget, storyNotice, spillUser, authEmail } =
    useShockd();
  const isEn = lang === "en";
  const myStoryIds = useMyStoryIds(authEmail, stories);
  const removeStory = (storyId: string) => setStories((prev) => prev.filter((st) => st.id !== storyId));

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [commentVibes, setCommentVibes] = useState<Record<string, string>>({});
  const [commentFeedbacks, setCommentFeedbacks] = useState<Record<string, { ok: boolean; text: string }>>({});

  const filtered = stories.filter((st) => {
    const matchCat = categoryFilter === "all" || st.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      st.title.toLowerCase().includes(q) ||
      st.body.toLowerCase().includes(q) ||
      st.role.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const handleToggleEmoji = (storyId: string, emoji: keyof StoryUserReactions) => {
    const target = stories.find((st) => st.id === storyId);
    if (!target) return;
    const willActivate = !target.userReactions[emoji];

    if (!target.isPlaceholder) {
      try {
        const saved = JSON.parse(localStorage.getItem("shockd_reactions") || "{}");
        saved[storyId] = { ...(saved[storyId] || {}), [emoji]: willActivate };
        localStorage.setItem("shockd_reactions", JSON.stringify(saved));
      } catch {
        // ignore storage errors
      }
      authJsonHeaders()
        .then((headers) =>
          fetch("/api/react", {
            method: "POST",
            headers,
            body: JSON.stringify({ storyId, emoji, delta: willActivate ? 1 : -1 }),
          })
        )
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data?.reactions) return;
          setStories((prev) =>
            prev.map((st) =>
              st.id === storyId
                ? { ...st, reactions: data.reactions, supportCount: data.reactions.hug }
                : st
            )
          );
        })
        .catch(() => {
          // keep optimistic state
        });
    }

    setStories((prev) =>
      prev.map((st) => {
        if (st.id !== storyId) return st;
        const nextActive = !st.userReactions[emoji];
        const nextVal = Math.max(0, st.reactions[emoji] + (nextActive ? 1 : -1));
        return {
          ...st,
          supported: emoji === "hug" ? nextActive : st.supported,
          supportCount: emoji === "hug" ? nextVal : st.supportCount,
          userReactions: { ...st.userReactions, [emoji]: nextActive },
          reactions: { ...st.reactions, [emoji]: nextVal },
        };
      })
    );
  };

  const [commentSending, setCommentSending] = useState<Record<string, boolean>>({});

  const handleCommentSubmit = async (storyId: string) => {
    if (!spillUser) {
      openGatedModal("comment");
      return;
    }
    if (commentSending[storyId]) return;
    const rawText = (commentInputs[storyId] || "").trim();
    if (rawText.length < 5) {
      setCommentFeedbacks((prev) => ({
        ...prev,
        [storyId]: {
          ok: false,
          text: isEn ? "Write a comment of at least 5 characters first." : "Tulis komentar minimal 5 karakter terlebih dahulu.",
        },
      }));
      return;
    }

    const safetyIssues = detectContentRisk(rawText);
    if (safetyIssues.length > 0) {
      setCommentFeedbacks((prev) => ({
        ...prev,
        [storyId]: {
          ok: false,
          text: isEn
            ? `Your reply triggered the anti-doxing filter (${safetyIssues.join(", ")}). Please remove company or personal names.`
            : `Komentarmu terdeteksi mengandung kata sensitif (${safetyIssues.join(", ")}). Mohon hindari menyebut nama PT atau individu demi keamanan UU ITE.`,
        },
      }));
      return;
    }

    const vibe = commentVibes[storyId] || "💡 Kasih Strategi";
    setCommentSending((prev) => ({ ...prev, [storyId]: true }));
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: await authJsonHeaders(),
        body: JSON.stringify({
          storyId,
          email: spillUser.email,
          username: spillUser.username.replace(/^@/, ""),
          vibe,
          body: rawText,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.comment) {
        throw new Error(data.error || (isEn ? "Failed to post reply." : "Gagal mengirim balasan."));
      }
      const cm = data.comment as Record<string, string>;
      setStories((prev) =>
        prev.map((st) =>
          st.id !== storyId
            ? st
            : {
                ...st,
                comments: [
                  ...st.comments,
                  {
                    id: cm.id,
                    author: `${cm.author_alias} • Member`,
                    vibe: cm.vibe_tag,
                    time: isEn ? "Just now" : "Baru saja",
                    text: cm.body,
                  },
                ],
              }
        )
      );
      setCommentInputs((prev) => ({ ...prev, [storyId]: "" }));
      setCommentFeedbacks((prev) => {
        const copy = { ...prev };
        delete copy[storyId];
        return copy;
      });
    } catch (err) {
      setCommentFeedbacks((prev) => ({
        ...prev,
        [storyId]: {
          ok: false,
          text: err instanceof Error ? err.message : isEn ? "Unable to reach the server." : "Gagal terhubung ke server.",
        },
      }));
    } finally {
      setCommentSending((prev) => ({ ...prev, [storyId]: false }));
    }
  };

  const categories = [
    { value: "all", label: t.spillFilterAll },
    { value: "Strategi Bangkit", label: t.spillFilterTips },
    { value: "Negosiasi Hak", label: t.spillFilterNego },
    { value: "Ruang Lega", label: t.spillFilterVent },
  ];

  return (
    <section id="cerita" className="page-section space-y-6" aria-labelledby="stories-heading">
      <div className="editorial-rule flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="stories-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.spillHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.spillSub}
          </p>
        </div>
        <button type="button" onClick={() => openGatedModal("story")} className="btn-primary tap-target text-sm">
          {t.spillAddBtn}
        </button>
      </div>

      <div
        className="surface-muted p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
        style={{ borderStyle: "dashed", borderWidth: "2px", borderColor: "var(--border-color)" }}
      >
        <div className="space-y-0.5">
          <div className="font-display-fun font-extrabold text-sm" style={{ color: "var(--accent-primary)" }}>
            {t.spillSafetyTitle}
          </div>
          <p style={{ color: "var(--text-secondary)" }}>{t.spillSafetyDesc}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/guidelines"
            onClick={(e) => {
              e.preventDefault();
              switchPage("guidelines");
            }}
            className="btn-secondary tap-target text-xs"
          >
            {t.spillGuidelinesBtn}
          </a>
        </div>
      </div>

      {storyNotice && (
        <div
          className="p-4 rounded-xl border-2 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)" }}
          role="status"
          aria-live="polite"
        >
          <strong style={{ color: "var(--green-badge-text)" }}>{storyNotice}</strong>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori cerita">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategoryFilter(cat.value)}
              className={`btn-secondary tap-target text-xs ${categoryFilter === cat.value ? "active-tab" : ""}`}
              role="tab"
              aria-selected={categoryFilter === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="storySearchInput" className="sr-only">
            Cari cerita komunitas
          </label>
          <input
            type="search"
            id="storySearchInput"
            className="input-field text-sm"
            placeholder={isEn ? "Search topic or role..." : "Cari topik atau role..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="surface-card p-8 md:col-span-2 text-center space-y-3">
            <h3 className="font-display-fun text-xl font-extrabold">
              {isEn ? "No Stories Found Here Yet" : "Masih Sepi Nih di Kategori Ini"}
            </h3>
            <p className="text-sm max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
              {isEn
                ? "Be the first to share your negotiation story or survival tip to help peers!"
                : "Jadilah orang pertama yang spill pengalaman nego pesangon atau trik ngatur duit darurat biar temen-temen lain kebantu!"}
            </p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => openGatedModal("story")} className="btn-primary tap-target text-xs">
                {isEn ? "+ Share First Story" : "+ Spill Cerita Pertama"}
              </button>
            </div>
          </div>
        ) : (
          filtered.map((st) => {
            const fb = commentFeedbacks[st.id];
            return (
              <article key={st.id} id={`story-${st.id}`} className="surface-card p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="badge-verified">{st.category}</span>
                    {st.isPlaceholder ? (
                      <span className="badge-placeholder">{isEn ? "Example" : "Contoh"}</span>
                    ) : (
                      <span className="badge-verified">{isEn ? "100% Anonymous" : "100% Anonim"}</span>
                    )}
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-extrabold leading-snug">{st.title}</h3>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold" style={{ color: "var(--text-muted)" }}>
                    <span>
                      <strong style={{ color: "var(--accent-primary)" }}>{st.username || "@anonim"}</strong> &middot;{" "}
                      {st.role}
                    </span>
                    {!st.isPlaceholder && (
                    <span className="flex items-center gap-3">
                    {myStoryIds.has(st.id) && (
                      <DeleteOwnStoryButton storyId={st.id} isEn={isEn} onDeleted={removeStory} />
                    )}
                    <button
                      type="button"
                      onClick={() => setReportTarget({ storyId: st.id, title: st.title, targetType: "story" })}
                      className="underline hover:opacity-80"
                      style={{ color: "var(--danger-text)", background: "none", border: "none", padding: 0, fontSize: "0.72rem" }}
                    >
                      {isEn ? "Report Post" : "Laporkan"}
                    </button>
                    </span>
                    )}
                  </div>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {st.body}
                  </p>
                </div>

                <div className="pt-3 border-t-2 space-y-3" style={{ borderColor: "var(--border-soft)" }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Reaksi Emoji Spill">
                      <button
                        type="button"
                        onClick={() => handleToggleEmoji(st.id, "like")}
                        className={`btn-secondary tap-target text-xs ${st.userReactions.like ? "active-tab" : ""}`}
                        style={{ minHeight: "34px", padding: "0.25rem 0.6rem" }}
                        aria-pressed={st.userReactions.like}
                      >
                        👍 Like ({st.reactions.like})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleEmoji(st.id, "love")}
                        className={`btn-secondary tap-target text-xs ${st.userReactions.love ? "active-tab" : ""}`}
                        style={{ minHeight: "34px", padding: "0.25rem 0.6rem" }}
                        aria-pressed={st.userReactions.love}
                      >
                        ❤️ Love ({st.reactions.love})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleEmoji(st.id, "laugh")}
                        className={`btn-secondary tap-target text-xs ${st.userReactions.laugh ? "active-tab" : ""}`}
                        style={{ minHeight: "34px", padding: "0.25rem 0.6rem" }}
                        aria-pressed={st.userReactions.laugh}
                      >
                        😂 Laugh ({st.reactions.laugh})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleEmoji(st.id, "hug")}
                        className={`btn-secondary tap-target text-xs ${st.userReactions.hug ? "active-tab" : ""}`}
                        style={{ minHeight: "34px", padding: "0.25rem 0.6rem" }}
                        aria-pressed={st.userReactions.hug}
                      >
                        🫂 {isEn ? "Hug" : "Peluk"} ({st.reactions.hug})
                      </button>
                    </div>
                    <span className="text-xs font-bold" style={{ color: "var(--text-muted)" }}>
                      💬 {st.comments.length} {isEn ? "Replies" : "Balasan"}
                    </span>
                  </div>

                  <div className="surface-muted p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
                        {isEn ? "Community Discussion" : "Diskusi & Balasan Komunitas"} ({st.comments.length})
                      </span>
                      <span className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }}>
                        {isEn ? "Anti-Doxing Filter Active" : "Auto-Filter Anti-Doxing Aktif"}
                      </span>
                    </div>

                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {st.comments.length === 0 ? (
                        <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
                          {isEn
                            ? "No replies yet. Be the first to share encouragement or tips!"
                            : "Belum ada balasan. Jadilah Member pertama yang kasih semangat atau solusi!"}
                        </p>
                      ) : (
                        st.comments.map((cm) => (
                          <div
                            key={cm.id}
                            className="p-2.5 rounded-lg border bg-white/80 dark:bg-black/20 space-y-1"
                            style={{ borderColor: "var(--border-soft)" }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <span className="text-xs font-extrabold" style={{ color: "var(--text-primary)" }}>
                                {cm.author}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="badge-verified" style={{ fontSize: "0.65rem", padding: "0.1rem 0.45rem" }}>
                                  {cm.vibe}
                                </span>
                                <span className="text-xs" style={{ color: "var(--text-muted)", fontSize: "0.68rem" }}>
                                  {cm.time}
                                </span>
                                {!st.isPlaceholder && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setReportTarget({ storyId: cm.id, title: cm.text.slice(0, 80), targetType: "comment" })
                                    }
                                    className="underline hover:opacity-80"
                                    style={{ color: "var(--danger-text)", background: "none", border: "none", padding: 0, fontSize: "0.68rem" }}
                                  >
                                    {isEn ? "Report" : "Laporkan"}
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                              {cm.text}
                            </p>
                          </div>
                        ))
                      )}
                    </div>

                    {st.isPlaceholder ? (
                      <p className="pt-2 border-t text-xs font-bold" style={{ borderColor: "var(--border-soft)", color: "var(--text-muted)" }}>
                        {isEn ? "This is an example story, so replies are turned off." : "Ini cerita contoh, jadi balasan dinonaktifkan."}
                      </p>
                    ) : (
                    <div className="pt-2 border-t space-y-2" style={{ borderColor: "var(--border-soft)" }}>
                      <div className="flex flex-wrap sm:flex-nowrap gap-1.5">
                        <select
                          aria-label="Pilih tipe balasan"
                          className="input-field text-xs sm:w-40"
                          style={{ padding: "0.35rem 0.5rem" }}
                          value={commentVibes[st.id] || "💡 Kasih Strategi"}
                          onChange={(e) => setCommentVibes((prev) => ({ ...prev, [st.id]: e.target.value }))}
                        >
                          <option value="💡 Kasih Strategi">💡 Kasih Strategi</option>
                          <option value="⚖️ Info Aturan">⚖️ Info Aturan</option>
                          <option value="🫂 Senasib">🫂 Senasib</option>
                        </select>
                        <input
                          type="text"
                          aria-label="Tulis komentar anonim"
                          className="input-field text-xs flex-1"
                          style={{ padding: "0.35rem 0.65rem" }}
                          placeholder={
                            isEn
                              ? "Write a supportive reply or tip (no company names)..."
                              : "Tulis balasan positif / tips (Tanpa sebut nama PT)..."
                          }
                          value={commentInputs[st.id] || ""}
                          onChange={(e) => setCommentInputs((prev) => ({ ...prev, [st.id]: e.target.value }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleCommentSubmit(st.id);
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleCommentSubmit(st.id)}
                          disabled={commentSending[st.id]}
                          className="btn-primary tap-target text-xs"
                          style={{ minHeight: "36px", padding: "0.35rem 0.75rem" }}
                        >
                          {commentSending[st.id] ? "..." : isEn ? "Post" : "Kirim"}
                        </button>
                      </div>
                      {fb && (
                        <div
                          className="text-xs font-bold p-2 rounded"
                          style={{
                            backgroundColor: fb.ok ? "var(--bg-green-subtle)" : "var(--danger-bg)",
                            color: fb.ok ? "var(--green-badge-text)" : "var(--danger-text)",
                          }}
                          role="status"
                          aria-live="polite"
                        >
                          {fb.text}
                        </div>
                      )}
                    </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/panduan"
          onClick={(e) => {
            e.preventDefault();
            switchPage("panduan");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevPanduan}
        </a>
        <a
          href="/loker"
          onClick={(e) => {
            e.preventDefault();
            switchPage("loker");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextLoker}
        </a>
      </div>
    </section>
  );
}
