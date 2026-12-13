"use client";

import React from "react";

export interface LegalBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function LegalDoc({
  id,
  title,
  updated,
  intro,
  blocks,
}: {
  id: string;
  title: string;
  updated: string;
  intro: string;
  blocks: LegalBlock[];
}) {
  return (
    <section id={id} className="page-section space-y-6" aria-labelledby={`${id}-heading`}>
      <div className="editorial-rule">
        <h2 id={`${id}-heading`} className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
          {title}
        </h2>
        <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
          {updated}
        </p>
      </div>
      <article className="surface-card p-5 md:p-8 space-y-6 text-sm leading-relaxed">
        <p>{intro}</p>
        {blocks.map((b, i) => (
          <div key={b.heading} className="space-y-2">
            <h3 className="font-display-fun text-base font-extrabold">
              {i + 1}. {b.heading}
            </h3>
            {b.paragraphs?.map((p) => (
              <p key={p} style={{ color: "var(--text-secondary)" }}>
                {p}
              </p>
            ))}
            {b.bullets && (
              <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-secondary)" }}>
                {b.bullets.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </article>
    </section>
  );
}
