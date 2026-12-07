"use client";

import React, { useEffect, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { INITIAL_CHECKLIST_ITEMS } from "@/data/content";
import { pageToPath } from "@/lib/routes";
import type { ChecklistItem, PageId } from "@/types/shockd";

const CHECKLIST_STORAGE_KEY = "shockd_checklist_done";

export function PanduanSection() {
  const { lang, t, switchPage } = useShockd();
  const isEn = lang === "en";

  const [items, setItems] = useState<ChecklistItem[]>(INITIAL_CHECKLIST_ITEMS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const doneIds = new Set(parsed.filter((v): v is string => typeof v === "string"));
          setItems(INITIAL_CHECKLIST_ITEMS.map((it) => ({ ...it, done: doneIds.has(it.id) })));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const total = items.length;
  const completed = items.filter((i) => i.done).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const toggleItem = (id: string) => {
    setItems((prev) => {
      const next = prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it));
      try {
        localStorage.setItem(
          CHECKLIST_STORAGE_KEY,
          JSON.stringify(next.filter((it) => it.done).map((it) => it.id))
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const navSubPills: Array<{ id: PageId; label: string; active?: boolean }> = [
    { id: "kamus-hr", label: t.p2Kamus },
    { id: "hukum", label: t.p2Hukum },
    { id: "panduan", label: t.p2Panduan, active: true },
    { id: "uu-naker", label: t.p2LawRef },
  ];

  return (
    <section id="panduan" className="page-section space-y-6" aria-labelledby="guide-heading">
      <div className="surface-muted p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {t.p2Label}
        </div>
        <div className="flex flex-wrap gap-2">
          {navSubPills.map((p) => (
            <a
              key={p.id}
              href={pageToPath(p.id)}
              onClick={(e) => {
                e.preventDefault();
                switchPage(p.id);
              }}
              className={`${p.active ? "btn-primary" : "btn-secondary"} tap-target text-xs`}
              style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
            >
              {p.label}
            </a>
          ))}
        </div>
      </div>

      <div className="editorial-rule flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="guide-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.guideHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.guideSub}
          </p>
        </div>
        <div className="font-display-fun text-base font-extrabold">
          <span>{t.guideProgressLabel}</span>{" "}
          <span style={{ color: "var(--accent-primary)" }}>
            {completed} / {total} {isEn ? "Done" : "Beres"} ({pct}%)
          </span>
        </div>
      </div>

      <div
        className="w-full h-4 rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--bg-muted)", border: "1px solid var(--border-soft)" }}
      >
        <div
          className="h-full transition-all duration-200"
          style={{ width: `${pct}%`, backgroundColor: "var(--accent-primary)" }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="surface-card p-5 flex flex-col justify-between gap-3"
            style={{ backgroundColor: item.done ? "var(--bg-green-subtle)" : "var(--bg-surface)" }}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  {isEn ? item.phase_en : item.phase}
                </span>
                <span
                  className="badge-verified"
                  style={
                    item.done
                      ? undefined
                      : {
                          backgroundColor: "var(--bg-muted)",
                          color: "var(--text-secondary)",
                          borderColor: "var(--border-color)",
                        }
                  }
                >
                  {item.done ? (isEn ? "Done" : "Udah Beres") : isEn ? "Pending" : "Belum Nih"}
                </span>
              </div>
              <label htmlFor={item.id} className="flex items-start gap-2.5 font-display-fun font-bold text-base">
                <input
                  type="checkbox"
                  id={item.id}
                  className="mt-1 w-5 h-5"
                  checked={item.done}
                  onChange={() => toggleItem(item.id)}
                />
                <span className={item.done ? "line-through opacity-75" : ""}>
                  {isEn ? item.title_en : item.title}
                </span>
              </label>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {isEn ? item.desc_en : item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/cv-ats"
          onClick={(e) => {
            e.preventDefault();
            switchPage("cv-ats");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevCv}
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
