"use client";

import React, { useEffect, useState } from "react";
import { useShockd } from "@/context/ShockdContext";
import {
  copyToClipboard,
  formatRupiah,
  getBulanUP,
  getBulanUPMK,
  LAYOFF_REASONS,
} from "@/data/content";

export function KalkulatorSection() {
  const { lang, t, switchPage, setLastCalculatedSeverance } = useShockd();
  const isEn = lang === "en";

  const [calcMode, setCalcMode] = useState<"PKWTT" | "PKWT">("PKWTT");
  const [gajiPokok, setGajiPokok] = useState(8000000);
  const [tunjanganTetap, setTunjanganTetap] = useState(2000000);
  const [masaKerjaTahun, setMasaKerjaTahun] = useState(4);
  const [masaKerjaBulan, setMasaKerjaBulan] = useState(6);
  const [alasanPhk, setAlasanPhk] = useState(LAYOFF_REASONS[0].value);
  const [pkwtBulanJalani, setPkwtBulanJalani] = useState(8);
  const [pkwtSisaKontrak, setPkwtSisaKontrak] = useState(4);
  const [sisaCuti, setSisaCuti] = useState(5);
  const [pembagiHari, setPembagiHari] = useState(21);
  const [hrOffer, setHrOffer] = useState(15000000);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const upahDasar = Math.max(0, gajiPokok) + Math.max(0, tunjanganTetap);
  const nilaiUPHCuti = (Math.max(0, sisaCuti) / Math.max(1, pembagiHari)) * upahDasar;
  const dasarUpahJKP = Math.min(upahDasar, 5000000);
  const nilaiJKPBulanan = Math.round(dasarUpahJKP * 0.6);

  const selectedReason = LAYOFF_REASONS.find((r) => r.value === alasanPhk) || LAYOFF_REASONS[0];
  const tahun = Math.max(0, Math.floor(masaKerjaTahun || 0));
  const bulan = Math.max(0, Math.min(11, Math.floor(masaKerjaBulan || 0)));

  const bulanUP = getBulanUP(tahun);
  const bulanUPMK = getBulanUPMK(tahun);
  const nilaiUP = bulanUP * selectedReason.up * upahDasar;
  const nilaiUPMK = bulanUPMK * selectedReason.upmk * upahDasar;
  const totalPKWTT = nilaiUP + nilaiUPMK + nilaiUPHCuti;

  const bulanJalani = Math.max(0, pkwtBulanJalani || 0);
  const sisaKontrak = Math.max(0, pkwtSisaKontrak || 0);
  const uangKompensasi = bulanJalani >= 1 ? (bulanJalani / 12) * upahDasar : 0;
  const gantiRugiSisaKontrak = sisaKontrak * upahDasar;
  const totalPKWT = uangKompensasi + gantiRugiSisaKontrak + nilaiUPHCuti;

  const totalHak = calcMode === "PKWTT" ? totalPKWTT : totalPKWT;

  useEffect(() => {
    setLastCalculatedSeverance(totalHak);
  }, [totalHak, setLastCalculatedSeverance]);

  const pasalBadgeText =
    calcMode === "PKWTT"
      ? `${selectedReason.pasal} PP 35/2021`
      : isEn
        ? "Art. 15-17 PP 35/2021 & Art. 62 Labor Law"
        : "Pasal 15-17 PP 35/2021 & Pasal 62 UUK";

  const jkpDisplayText = `${formatRupiah(nilaiJKPBulanan)}${
    isEn ? " / month (6-Month Total: " : " / bulan (Total 6 Bulan: "
  }${formatRupiah(nilaiJKPBulanan * 6)})`;

  const cleanOffer = Math.max(0, hrOffer || 0);
  const gap = Math.max(0, totalHak - cleanOffer);
  const offerPct = totalHak > 0 ? Math.min(100, Math.round((cleanOffer / totalHak) * 100)) : 0;

  const handleCopy = async () => {
    const summaryText = `Simulasi Hak Normatif PHK (shockd.vercel.app)\nStatus: ${calcMode}\nDasar Hukum: ${pasalBadgeText}\nTotal Estimasi Hak Normatif: ${formatRupiah(totalHak)}\nEstimasi Manfaat JKP BPJS: ${jkpDisplayText}`;
    await copyToClipboard(summaryText);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 3500);
  };

  const handleReset = () => {
    setGajiPokok(8000000);
    setTunjanganTetap(2000000);
    setMasaKerjaTahun(4);
    setMasaKerjaBulan(6);
    setAlasanPhk(LAYOFF_REASONS[0].value);
    setPkwtBulanJalani(8);
    setPkwtSisaKontrak(4);
    setSisaCuti(5);
    setPembagiHari(21);
    setHrOffer(15000000);
  };

  return (
    <section id="kalkulator" className="page-section space-y-6" aria-labelledby="calc-heading">
      <div className="surface-muted p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          {t.p1Label}
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/kalkulator"
            onClick={(e) => {
              e.preventDefault();
              switchPage("kalkulator");
            }}
            className="btn-primary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p1CalcActive}
          </a>
          <a
            href="/runway"
            onClick={(e) => {
              e.preventDefault();
              switchPage("runway");
            }}
            className="btn-secondary tap-target text-xs"
            style={{ minHeight: "34px", padding: "0.25rem 0.75rem" }}
          >
            {t.p1RunwayLink}
          </a>
        </div>
      </div>

      <div className="editorial-rule flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="calc-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
            {t.calcHeading}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.calcSub1}{" "}
            <a
              href="https://peraturan.bpk.go.id/Download/154582/PP%20Nomor%2035%20Tahun%202021.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              {t.calcLawLink1}
            </a>{" "}
            {t.calcSub2}{" "}
            <a
              href="https://www.bpjsketenagakerjaan.go.id/jaminan-kehilangan-pekerjaan.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              {t.calcLawLink2}
            </a>
            .
          </p>
        </div>
        <span className="badge-verified">{t.calcTopPasalBadge}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 surface-card p-6 space-y-5">
          <div>
            <span className="block text-sm font-bold mb-2">{t.calcContractLabel}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Pilih status perjanjian kerja">
              <button
                type="button"
                onClick={() => setCalcMode("PKWTT")}
                className={`btn-secondary tap-target text-sm ${calcMode === "PKWTT" ? "active-tab" : ""}`}
              >
                {t.calcPkwttBtn}
              </button>
              <button
                type="button"
                onClick={() => setCalcMode("PKWT")}
                className={`btn-secondary tap-target text-sm ${calcMode === "PKWT" ? "active-tab" : ""}`}
              >
                {t.calcPkwtBtn}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="gajiPokokInput" className="block text-sm font-bold mb-1">
                {t.calcBaseSalaryLabel}
              </label>
              <input
                type="number"
                id="gajiPokokInput"
                className="input-field"
                value={gajiPokok}
                min={0}
                step={100000}
                onChange={(e) => setGajiPokok(Number(e.target.value) || 0)}
              />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.calcBaseHint}
              </span>
            </div>
            <div>
              <label htmlFor="tunjanganTetapInput" className="block text-sm font-bold mb-1">
                {t.calcAllowLabel}
              </label>
              <input
                type="number"
                id="tunjanganTetapInput"
                className="input-field"
                value={tunjanganTetap}
                min={0}
                step={100000}
                onChange={(e) => setTunjanganTetap(Number(e.target.value) || 0)}
              />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.calcAllowHint}
              </span>
            </div>
          </div>

          {calcMode === "PKWTT" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="masaKerjaTahun" className="block text-sm font-bold mb-1">
                    {t.calcYearsLabel}
                  </label>
                  <input
                    type="number"
                    id="masaKerjaTahun"
                    className="input-field"
                    value={masaKerjaTahun}
                    min={0}
                    max={45}
                    onChange={(e) => setMasaKerjaTahun(Number(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label htmlFor="masaKerjaBulan" className="block text-sm font-bold mb-1">
                    {t.calcMonthsLabel}
                  </label>
                  <input
                    type="number"
                    id="masaKerjaBulan"
                    className="input-field"
                    value={masaKerjaBulan}
                    min={0}
                    max={11}
                    onChange={(e) => setMasaKerjaBulan(Number(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="alasanPhkSelect" className="block text-sm font-bold mb-1">
                  {t.calcReasonLabel}
                </label>
                <select
                  id="alasanPhkSelect"
                  className="input-field"
                  value={alasanPhk}
                  onChange={(e) => setAlasanPhk(e.target.value)}
                >
                  {LAYOFF_REASONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {isEn ? opt.labelEn : opt.labelId}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pkwtBulanJalani" className="block text-sm font-bold mb-1">
                    {t.calcPkwtElapsedLabel}
                  </label>
                  <input
                    type="number"
                    id="pkwtBulanJalani"
                    className="input-field"
                    value={pkwtBulanJalani}
                    min={1}
                    max={60}
                    onChange={(e) => setPkwtBulanJalani(Number(e.target.value) || 0)}
                  />
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t.calcPkwtElapsedHint}
                  </span>
                </div>
                <div>
                  <label htmlFor="pkwtSisaKontrak" className="block text-sm font-bold mb-1">
                    {t.calcPkwtRemLabel}
                  </label>
                  <input
                    type="number"
                    id="pkwtSisaKontrak"
                    className="input-field"
                    value={pkwtSisaKontrak}
                    min={0}
                    max={60}
                    onChange={(e) => setPkwtSisaKontrak(Number(e.target.value) || 0)}
                  />
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t.calcPkwtRemHint}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t-2" style={{ borderColor: "var(--border-soft)" }}>
            <div>
              <label htmlFor="sisaCutiInput" className="block text-sm font-bold mb-1">
                {t.calcLeaveLabel}
              </label>
              <input
                type="number"
                id="sisaCutiInput"
                className="input-field"
                value={sisaCuti}
                min={0}
                max={30}
                onChange={(e) => setSisaCuti(Number(e.target.value) || 0)}
              />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.calcLeaveHint}
              </span>
            </div>
            <div>
              <label htmlFor="pembagiHariKerja" className="block text-sm font-bold mb-1">
                {t.calcWorkdaysLabel}
              </label>
              <select
                id="pembagiHariKerja"
                className="input-field"
                value={pembagiHari}
                onChange={(e) => setPembagiHari(Number(e.target.value) || 21)}
              >
                <option value={21}>{t.opt21Days}</option>
                <option value={25}>{t.opt25Days}</option>
              </select>
            </div>
          </div>

          <div className="pt-2 border-t-2" style={{ borderColor: "var(--border-soft)" }}>
            <label htmlFor="hrOfferInput" className="block text-sm font-bold mb-1">
              {t.calcHrOfferLabel}
            </label>
            <input
              type="number"
              id="hrOfferInput"
              className="input-field"
              value={hrOffer}
              min={0}
              step={500000}
              onChange={(e) => setHrOffer(Number(e.target.value) || 0)}
            />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {t.calcHrOfferHint}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 surface-card p-6 space-y-4" style={{ backgroundColor: "var(--bg-accent-subtle)" }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
              {t.calcResultTag}
            </span>
            <button
              type="button"
              onClick={() => switchPage("uu-naker")}
              className="badge-verified cursor-pointer"
              title="Klik untuk baca referensi pasal"
            >
              {pasalBadgeText}
            </button>
          </div>

          <div>
            <div className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
              {t.calcResultTitle}
            </div>
            <div
              className="font-serif-editorial text-4xl md:text-5xl font-extrabold mt-1 tabular-nums-shockd"
              style={{ color: "var(--accent-primary)" }}
            >
              {formatRupiah(totalHak)}
            </div>
            <div className="text-xs font-medium mt-1" style={{ color: "var(--text-muted)" }}>
              {isEn ? "Base Wage (Base Salary + Fixed Allowances): " : "Upah Dasar (Gaji Pokok + Tunjangan Tetap): "}
              {formatRupiah(upahDasar)}
              {isEn ? " / month" : " / bulan"}
            </div>
          </div>

          <div className="surface-card p-4 space-y-2.5 text-xs" style={{ boxShadow: "none" }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-extrabold uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
                {t.calcCompTitle}
              </span>
              <span className={gap > 0 ? "badge-danger" : "badge-verified"}>
                {gap > 0
                  ? `${isEn ? "Short by " : "Kurang "}${formatRupiah(gap)}`
                  : isEn
                    ? "Meets Statutory Minimum!"
                    : "Sesuai Standar Minimum!"}
              </span>
            </div>
            <div className="space-y-1.5">
              <div>
                <div className="flex justify-between font-bold mb-0.5 tabular-nums-shockd">
                  <span>{t.calcBarLaw}</span>
                  <span>{formatRupiah(totalHak)}</span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden border" style={{ backgroundColor: "var(--bg-muted)", borderColor: "var(--border-color)" }}>
                  <div className="h-full viz-bar-fill" style={{ width: "100%", backgroundColor: "var(--green-badge-text)" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-bold mb-0.5 tabular-nums-shockd">
                  <span>{t.calcBarOffer}</span>
                  <span>{formatRupiah(cleanOffer)}</span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden border" style={{ backgroundColor: "var(--bg-muted)", borderColor: "var(--border-color)" }}>
                  <div className="h-full viz-bar-fill" style={{ width: `${offerPct}%`, backgroundColor: "var(--accent-primary)" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="surface-card p-4 space-y-2.5 text-sm tabular-nums-shockd" style={{ boxShadow: "none" }}>
            {calcMode === "PKWTT" ? (
              <>
                <div className="flex justify-between gap-2 border-b pb-2" style={{ borderColor: "var(--border-soft)" }}>
                  <span>
                    <strong>{isEn ? "Severance Pay (UP):" : "Uang Pesangon (UP):"}</strong> {bulanUP}{" "}
                    {isEn ? "mos" : "bln"} &times; {selectedReason.up}x {isEn ? "multiplier" : "pengali"}
                  </span>
                  <span className="font-bold">{formatRupiah(nilaiUP)}</span>
                </div>
                <div className="flex justify-between gap-2 border-b pb-2" style={{ borderColor: "var(--border-soft)" }}>
                  <span>
                    <strong>{isEn ? "Tenure Appreciation Pay (UPMK):" : "Uang Penghargaan Masa Kerja (UPMK):"}</strong>{" "}
                    {bulanUPMK} {isEn ? "mos" : "bln"} &times; {selectedReason.upmk}x
                  </span>
                  <span className="font-bold">{formatRupiah(nilaiUPMK)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>
                    <strong>{isEn ? "Unused Leave Payout (UPH):" : "Uang Cuti Belum Dipake (UPH):"}</strong> {sisaCuti}/
                    {pembagiHari} {isEn ? "days" : "hari"}
                  </span>
                  <span className="font-bold">{formatRupiah(nilaiUPHCuti)}</span>
                </div>
                <div className="text-xs pt-2" style={{ color: "var(--text-muted)" }}>
                  {isEn
                    ? `Key Note: Your tenure is ${tahun} yrs ${bulan} mos. Under Art. 40(3) of PP 35/2021, UPMK applies once you reach at least 3 full years of service.`
                    : `Catatan: Masa kerjamu ${tahun} tahun ${bulan} bulan. Menurut Pasal 40 ayat (3) PP 35/2021, UPMK baru cair kalau masa kerja udah tembus minimal 3 tahun penuh.`}
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between gap-2 border-b pb-2" style={{ borderColor: "var(--border-soft)" }}>
                  <span>
                    <strong>{isEn ? "PKWT Compensation Pay (Art. 16):" : "Uang Kompensasi PKWT (Pasal 16):"}</strong> (
                    {bulanJalani}/12 {isEn ? "mos" : "bln"}) &times; {isEn ? "Wage" : "Upah"}
                  </span>
                  <span className="font-bold">{formatRupiah(uangKompensasi)}</span>
                </div>
                <div className="flex justify-between gap-2 border-b pb-2" style={{ borderColor: "var(--border-soft)" }}>
                  <span>
                    <strong>
                      {isEn ? "Remaining Contract Indemnity (Art. 62):" : "Ganti Rugi Sisa Kontrak (Pasal 62 UUK):"}
                    </strong>{" "}
                    {sisaKontrak} {isEn ? "mos left" : "bln sisa"}
                  </span>
                  <span className="font-bold">{formatRupiah(gantiRugiSisaKontrak)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>
                    <strong>{isEn ? "Unused Leave Payout:" : "Uang Cuti Belum Dipake:"}</strong> {sisaCuti}/
                    {pembagiHari} {isEn ? "days" : "hari"}
                  </span>
                  <span className="font-bold">{formatRupiah(nilaiUPHCuti)}</span>
                </div>
                <div className="text-xs pt-2" style={{ color: "var(--text-muted)" }}>
                  {isEn
                    ? "Don't walk away empty-handed! Contract workers (PKWT) terminated early are entitled to proportional Compensation Pay (Art. 17 PP 35/2021) plus full pay for remaining contract months (Art. 62)."
                    : "Catatan: Pekerja kontrak (PKWT) yang diputus sebelum masa kontrak berakhir berhak atas Uang Kompensasi proporsional (Pasal 17 PP 35/2021) ditambah bayaran penuh sisa bulan kontraknya (Pasal 62 UU Ketenagakerjaan)."}
                </div>
              </>
            )}
          </div>

          <div
            className="p-4 rounded-xl border-2"
            style={{ backgroundColor: "var(--bg-green-subtle)", borderColor: "var(--green-badge-text)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase" style={{ color: "var(--green-badge-text)" }}>
                {t.calcJkpTitle}
              </span>
              <a
                href="https://jkp.go.id/peserta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs underline font-bold"
                style={{ color: "var(--green-badge-text)" }}
              >
                {t.calcJkpLink}
              </a>
            </div>
            <div className="font-display-fun text-lg font-extrabold mt-1 tabular-nums-shockd" style={{ color: "var(--green-badge-text)" }}>
              {jkpDisplayText}
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              {isEn ? (
                <>
                  As long as you do not sign a voluntary <em>resignation</em> letter, you are entitled to claim 60% of
                  your BPJS-reported wage (up to a Rp 5M cap) for up to 6 months while job hunting!
                </>
              ) : (
                <>
                  Selama kamu gak tanda tangan surat <em>resign</em>, kamu berhak klaim uang tunai 60% dari upah yang
                  dilaporin ke BPJS (plafon upah Rp 5 juta) selama maksimal 6 bulan sambil nyari gawean baru!
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button type="button" onClick={handleCopy} className="btn-primary tap-target w-full sm:w-auto flex-1 text-sm">
              {t.calcCopyBtn}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary tap-target text-sm">
              Reset
            </button>
          </div>
          {copyFeedback && (
            <div className="text-xs font-bold" style={{ color: "var(--green-badge-text)" }} role="status" aria-live="polite">
              {isEn
                ? "Copied! Bring these figures to your HR negotiation meeting."
                : "Sip! Rincian hitungan udah ke-copy, siap dibawa pas meeting bareng HR."}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            switchPage("beranda");
          }}
          className="btn-secondary tap-target text-xs"
        >
          {t.btnBackHomeShort}
        </a>
        <a
          href="/runway"
          onClick={(e) => {
            e.preventDefault();
            switchPage("runway");
          }}
          className="btn-primary tap-target text-xs"
        >
          {t.btnNextRunway}
        </a>
      </div>
    </section>
  );
}
