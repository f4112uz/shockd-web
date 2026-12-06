"use client";

import React, { useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import { formatRupiah } from "@/data/content";

export function RunwaySection() {
  const { lang, t, switchPage, lastCalculatedSeverance } = useShockd();
  const isEn = lang === "en";

  const [tabungan, setTabungan] = useState(10000000);
  const [kost, setKost] = useState(2500000);
  const [makan, setMakan] = useState(3000000);
  const [cicilan, setCicilan] = useState(1500000);
  const [gayaHidup, setGayaHidup] = useState(2000000);

  const totalKas = Math.round(lastCalculatedSeverance + Math.max(0, tabungan));
  const burnNormal = Math.max(100000, Math.max(0, kost) + Math.max(0, makan) + Math.max(0, cicilan) + Math.max(0, gayaHidup));
  const burnSaver = Math.max(
    100000,
    Math.max(0, kost) + Math.max(0, makan) + Math.max(0, cicilan) + Math.round(Math.max(0, gayaHidup) * 0.25)
  );

  const rawNormal = totalKas / burnNormal;
  const rawSaver = totalKas / burnSaver;
  const bulanNormal = rawNormal.toFixed(1).replace(".", isEn ? "." : ",");
  const bulanSaver = rawSaver.toFixed(1).replace(".", isEn ? "." : ",");
  const selisih = (rawSaver - rawNormal).toFixed(1).replace(".", isEn ? "." : ",");

  const normalPct = Math.min(100, Math.round((rawNormal / 12) * 100));
  const saverPct = Math.min(100, Math.round((rawSaver / 12) * 100));

  const adviceText =
    rawNormal >= 6
      ? isEn
        ? "Safe Buffer: With 6+ months of runway, you have enough breathing room to target healthy companies without panicking into lowball offers."
        : "Kondisi Aman: Dengan ketahanan kas di atas 6 bulan, kamu punya ruang waktu yang sehat untuk memilih peluang kerja terbaik tanpa terburu-buru."
      : rawNormal >= 3
        ? isEn
          ? "Caution Zone: Your runway is 3 to 6 months. Switch to Lean Survival mode and claim JKP BPJS Ketenagakerjaan immediately to extend your buffer."
          : "Kondisi Siaga: Ketahanan kasmu berkisar 3 hingga 6 bulan. Mulai terapkan Mode Hemat dan segera ajukan klaim JKP BPJS Ketenagakerjaan untuk memperpanjang cadangan dana."
        : isEn
          ? "Cash Emergency: Your runway is under 3 months. Prioritize negotiating your full statutory severance, pause non-essential subscriptions, and target fast-hiring roles."
          : "Perlu Perhatian Segera: Ketahanan kas di bawah 3 bulan. Prioritaskan pemenuhan hak pesangon penuh, pangkas pengeluaran non-esensial, dan fokus melamar ke posisi yang membuka rekrutmen cepat.";

  return (
    <section id="runway" className="page-section space-y-6" aria-labelledby="runway-heading">
      <div className="surface-muted p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {t.p1Label}
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="#kalkulator"
            onClick={(e) => {
              e.preventDefault();
              switchPage("kalkulator");
            }}
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p1CalcBack}
          </a>
          <a
            href="#runway"
            onClick={(e) => {
              e.preventDefault();
              switchPage("runway");
            }}
            className="btn-primary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p1RunwayActive}
          </a>
        </div>
      </div>

      <div className="editorial-rule flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="runway-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.runwayHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.runwaySub}
          </p>
        </div>
        <span className="badge-placeholder sticker-tilt">{t.runwayBadge}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 surface-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="runwayTabunganTambahan" className="block text-sm font-bold mb-1">
                {t.runwaySavLabel}
              </label>
              <input
                type="number"
                id="runwayTabunganTambahan"
                className="input-field"
                value={tabungan}
                min={0}
                step={500000}
                onChange={(e) => setTabungan(Number(e.target.value) || 0)}
              />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.runwaySavHint}
              </span>
            </div>
            <div>
              <label htmlFor="runwayKostListrik" className="block text-sm font-bold mb-1">
                {t.runwayRentLabel}
              </label>
              <input
                type="number"
                id="runwayKostListrik"
                className="input-field"
                value={kost}
                min={0}
                step={100000}
                onChange={(e) => setKost(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="runwayMakanHarian" className="block text-sm font-bold mb-1">
                {t.runwayFoodLabel}
              </label>
              <input
                type="number"
                id="runwayMakanHarian"
                className="input-field"
                value={makan}
                min={0}
                step={100000}
                onChange={(e) => setMakan(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label htmlFor="runwayCicilan" className="block text-sm font-bold mb-1">
                {t.runwayDebtLabel}
              </label>
              <input
                type="number"
                id="runwayCicilan"
                className="input-field"
                value={cicilan}
                min={0}
                step={100000}
                onChange={(e) => setCicilan(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="runwayGayaHidup" className="block text-sm font-bold mb-1">
              {t.runwayLifeLabel}
            </label>
            <input
              type="number"
              id="runwayGayaHidup"
              className="input-field"
              value={gayaHidup}
              min={0}
              step={100000}
              onChange={(e) => setGayaHidup(Number(e.target.value) || 0)}
            />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {t.runwayLifeHint}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 surface-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              {t.runwayTotalLabel}
            </span>
            <span className="font-display-fun text-xl font-extrabold tabular-nums-shockd" style={{ color: "var(--accent-primary)" }}>
              {formatRupiah(totalKas)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="surface-muted p-4 space-y-1">
              <div className="text-xs font-bold" style={{ color: "var(--text-secondary)" }}>
                {t.runwayNormalLabel}
              </div>
              <div className="font-serif-editorial text-3xl font-extrabold tabular-nums-shockd">
                {bulanNormal} {isEn ? "Months" : "Bulan"}
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                {isEn ? "Monthly Burn: " : "Pengeluaran: "}
                {formatRupiah(burnNormal)}
                {isEn ? "/mo" : "/bln"}
              </div>
            </div>

            <div className="p-4 rounded-xl border-2 space-y-1" style={{ backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)" }}>
              <div className="text-xs font-extrabold" style={{ color: "var(--green-badge-text)" }}>
                {t.runwayLeanLabel}
              </div>
              <div className="font-serif-editorial text-3xl font-extrabold tabular-nums-shockd" style={{ color: "var(--green-badge-text)" }}>
                {bulanSaver} {isEn ? "Months" : "Bulan"}
              </div>
              <div className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }}>
                {isEn ? `Adds +${selisih} extra months!` : `Nambah napas +${selisih} bulan!`}
              </div>
            </div>
          </div>

          <div className="surface-muted p-4 space-y-2.5 text-xs">
            <div className="font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              {t.runwayGaugeTitle}
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>{t.runwayNormalLabel}</span>
                  <span>
                    {bulanNormal} {isEn ? "mos" : "bln"}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden border" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-color)" }}>
                  <div className="h-full viz-bar-fill" style={{ width: `${normalPct}%`, backgroundColor: "var(--accent-primary)" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1" style={{ color: "var(--green-badge-text)" }}>
                  <span>{t.runwayLeanLabel}</span>
                  <span>
                    {bulanSaver} {isEn ? "mos" : "bln"}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden border" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--green-badge-text)" }}>
                  <div className="h-full viz-bar-fill" style={{ width: `${saverPct}%`, backgroundColor: "var(--green-badge-text)" }} />
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs p-3 surface-muted" style={{ color: "var(--text-secondary)" }}>
            {adviceText}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="#kalkulator"
          onClick={(e) => {
            e.preventDefault();
            switchPage("kalkulator");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnPrevCalc}
        </a>
        <a
          href="#kamus-hr"
          onClick={(e) => {
            e.preventDefault();
            switchPage("kamus-hr");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextKamus}
        </a>
      </div>
    </section>
  );
}
