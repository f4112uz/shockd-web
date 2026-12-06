"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";

export function BreadcrumbBar() {
  const { activePage, switchPage, pageTitle, t } = useShockd();
  if (activePage === "beranda") return null;

  return (
    <div className="max-w-6xl w-full mx-auto px-4 pt-5">
      <div className="surface-muted px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              switchPage("beranda");
            }}
            className="underline"
            style={{ color: "var(--accent-primary)" }}
          >
            {t.navHome}
          </a>
          <span>/</span>
          <span style={{ color: "var(--text-primary)" }}>{pageTitle}</span>
        </div>
        <span style={{ color: "var(--text-muted)" }}>{t.bcHint}</span>
      </div>
    </div>
  );
}
