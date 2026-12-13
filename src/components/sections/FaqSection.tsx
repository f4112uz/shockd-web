"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";
import type { PageId } from "@/types/shockd";

interface FaqItem {
  q: string;
  a: string;
  link?: { page: PageId; label: string };
}

const FAQ_ID: Array<{ group: string; items: FaqItem[] }> = [
  {
    group: "Tentang shockd",
    items: [
      {
        q: "Apa itu shockd?",
        a: "shockd adalah platform gratis untuk pekerja di Indonesia yang baru kena PHK atau layoff: kalkulator pesangon, simulasi dana darurat, generator surat bipartit, CV ramah ATS, serta komunitas berbagi cerita dan loker referral.",
      },
      {
        q: "Apakah shockd berbayar?",
        a: "Tidak. Semua alat di shockd bisa dipakai gratis tanpa perlu membuat akun.",
      },
      {
        q: "Apakah hasil shockd bisa dipakai sebagai nasihat hukum?",
        a: "Tidak. Semua hasil hitungan dan draf surat bersifat informasi awal berdasarkan standar minimum peraturan. Untuk kasus sengketa, konsultasikan dengan Disnaker setempat, serikat pekerja, LBH, atau advokat berlisensi.",
        link: { page: "ketentuan", label: "Baca Syarat & Ketentuan" },
      },
    ],
  },
  {
    group: "Kalkulator & Alat",
    items: [
      {
        q: "Dasar hukum apa yang dipakai kalkulator pesangon?",
        a: "Kalkulator mengacu pada standar minimum PP No. 35 Tahun 2021 dan ketentuan UU Ketenagakerjaan yang berlaku. Perjanjian kerja, peraturan perusahaan, atau PKB kamu bisa memberi hak lebih besar dari angka minimum ini.",
        link: { page: "uu-naker", label: "Lihat referensi pasal" },
      },
      {
        q: "Apakah data gaji saya dikirim ke server?",
        a: "Tidak. Kalkulator pesangon, Runway Tracker, generator CV ATS, dan generator surat bipartit berjalan sepenuhnya di browser kamu. Angka gaji dan isi CV tidak dikirim ke server shockd.",
        link: { page: "privasi", label: "Baca Kebijakan Privasi" },
      },
      {
        q: "Apakah kalkulator bisa dipakai untuk karyawan kontrak (PKWT)?",
        a: "Bisa. Di halaman Kalkulator kamu bisa memilih status PKWTT (karyawan tetap) atau PKWT (kontrak) untuk menghitung estimasi kompensasi masa kerja maupun sisa kontrak sesuai PP No. 35/2021.",
        link: { page: "kalkulator", label: "Buka kalkulator" },
      },
      {
        q: "Kenapa tidak boleh langsung tanda tangan surat resign sukarela?",
        a: "Mengajukan resign sukarela menggugurkan hak uang pesangon (UP & UPMK) sekaligus menggagalkan klaim tunai JKP BPJS Ketenagakerjaan (60% gaji selama maksimal 6 bulan). Minta Surat PHK resmi atau Perjanjian Bersama (PB).",
      },
      {
        q: "Hasil hitungan saya beda dengan yang ditawarkan perusahaan. Harus bagaimana?",
        a: "Catat selisihnya, minta rincian tertulis dari HR, lalu ajukan perundingan bipartit. Generator surat bipartit di shockd bisa membantu menyusun draf permohonannya.",
        link: { page: "hukum", label: "Buka generator surat bipartit" },
      },
    ],
  },
  {
    group: "Komunitas & Keamanan",
    items: [
      {
        q: "Apakah cerita di Spill aja! benar-benar anonim?",
        a: "Nama yang tampil hanya alias. Email yang kamu masukkan dipakai untuk verifikasi anti-bot dan tidak pernah ditampilkan ke publik. Sistem juga otomatis menyamarkan nomor telepon, email, dan detail yang berisiko doxing.",
        link: { page: "guidelines", label: "Baca Aturan Main" },
      },
      {
        q: "Saya menemukan konten yang melanggar atau menyebut identitas saya. Bagaimana melapor?",
        a: "Gunakan tombol laporkan di cerita tersebut, atau kirim pesan lewat halaman Hubungi Kami dengan topik \"Laporan konten\". Sertakan tautan atau judul konten agar cepat ditindaklanjuti.",
        link: { page: "kontak", label: "Hubungi Kami" },
      },
      {
        q: "Bagaimana cara menghapus data atau postingan saya?",
        a: "Kirim permintaan lewat halaman Hubungi Kami dengan topik \"Hapus data\" menggunakan email yang sama dengan yang kamu pakai saat mengirim. Kami akan memprosesnya sesuai Kebijakan Privasi.",
        link: { page: "kontak", label: "Kirim permintaan" },
      },
    ],
  },
];

const FAQ_EN: Array<{ group: string; items: FaqItem[] }> = [
  {
    group: "About shockd",
    items: [
      {
        q: "What is shockd?",
        a: "shockd is a free platform for workers in Indonesia who were just laid off: a severance calculator, savings runway tracker, bipartite letter generator, ATS-friendly CV builder, plus a community for stories and referral jobs.",
      },
      {
        q: "Does shockd cost anything?",
        a: "No. Every tool on shockd is free to use and does not require an account.",
      },
      {
        q: "Can I treat shockd results as legal advice?",
        a: "No. All calculations and letter drafts are a starting point based on the legal minimum standards. For disputes, consult your local Disnaker office, a labor union, a legal aid institute (LBH), or a licensed lawyer.",
        link: { page: "ketentuan", label: "Read the Terms of Use" },
      },
    ],
  },
  {
    group: "Calculators & Tools",
    items: [
      {
        q: "Which regulations does the severance calculator use?",
        a: "It follows the minimum standards in Government Regulation (PP) No. 35/2021 and the applicable Manpower Law. Your employment contract, company regulations, or collective agreement may entitle you to more than these minimums.",
        link: { page: "uu-naker", label: "See the law references" },
      },
      {
        q: "Is my salary data sent to a server?",
        a: "No. The severance calculator, Runway Tracker, ATS CV builder, and bipartite letter generator run entirely in your browser. Salary figures and CV content are never sent to shockd's servers.",
        link: { page: "privasi", label: "Read the Privacy Policy" },
      },
      {
        q: "Does the calculator work for contract workers (PKWT)?",
        a: "Yes. You can switch between PKWTT (permanent) and PKWT (contract) inside the calculator to estimate both end-of-contract compensation and remaining-period rules under PP No. 35/2021.",
        link: { page: "kalkulator", label: "Open the calculator" },
      },
      {
        q: "Why shouldn't I sign a voluntary resignation letter during a layoff?",
        a: "A voluntary resignation forfeits statutory severance (UP + UPMK) and blocks eligibility for the JKP BPJS Ketenagakerjaan cash benefit (60% of salary for up to 6 months). Ask for a formal termination letter or a Mutual Agreement (PB) instead.",
      },
      {
        q: "My result differs from what my company offered. What should I do?",
        a: "Note the difference, ask HR for a written breakdown, then request a bipartite negotiation. The shockd bipartite letter generator can help you draft the request.",
        link: { page: "hukum", label: "Open the letter generator" },
      },
    ],
  },
  {
    group: "Community & Safety",
    items: [
      {
        q: "Are Spill aja! stories really anonymous?",
        a: "Only an alias is shown. The email you enter is used for anti-bot verification and is never shown publicly. The system also automatically masks phone numbers, emails, and other details that could lead to doxing.",
        link: { page: "guidelines", label: "Read the Community Guidelines" },
      },
      {
        q: "I found content that breaks the rules or identifies me. How do I report it?",
        a: "Use the report button on that story, or send a message through the Contact Us page with the topic \"Content report\". Include the link or title so we can act quickly.",
        link: { page: "kontak", label: "Contact Us" },
      },
      {
        q: "How do I delete my data or posts?",
        a: "Send a request through the Contact Us page with the topic \"Delete my data\", using the same email you submitted with. We will process it as described in the Privacy Policy.",
        link: { page: "kontak", label: "Send a request" },
      },
    ],
  },
];

export function FaqSection() {
  const { lang, switchPage } = useShockd();
  const isEn = lang === "en";
  const groups = isEn ? FAQ_EN : FAQ_ID;

  return (
    <section id="faq" className="page-section space-y-6" aria-labelledby="faq-heading">
      <div className="editorial-rule">
        <h2 id="faq-heading" className="font-serif-editorial text-3xl md:text-4xl font-extrabold">
          {isEn ? "Frequently Asked Questions" : "Pertanyaan Umum (FAQ)"}
        </h2>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {isEn
            ? "Quick answers about how shockd works, your data, and the community."
            : "Jawaban singkat seputar cara kerja shockd, keamanan data, dan komunitas."}
        </p>
      </div>

      {groups.map((group) => (
        <div key={group.group} className="space-y-3">
          <h3 className="font-display-fun text-lg font-extrabold">{group.group}</h3>
          <div className="space-y-2">
            {group.items.map((item) => (
              <details key={item.q} className="surface-card p-4 group">
                <summary className="cursor-pointer font-bold text-sm flex items-start justify-between gap-3 list-none">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45 text-lg leading-none">
                    +
                  </span>
                </summary>
                <p className="text-sm mt-3" style={{ color: "var(--text-secondary)" }}>
                  {item.a}
                </p>
                {item.link && (
                  <a
                    href={`/${item.link.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      switchPage(item.link!.page);
                    }}
                    className="inline-block mt-2 text-xs font-bold underline"
                  >
                    {item.link.label} →
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      ))}

      <div className="surface-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-sm font-bold">
          {isEn ? "Didn't find your answer?" : "Pertanyaanmu belum terjawab?"}
        </p>
        <button type="button" className="btn-primary tap-target text-sm" onClick={() => switchPage("kontak")}>
          {isEn ? "Contact us" : "Hubungi kami"}
        </button>
      </div>
    </section>
  );
}
