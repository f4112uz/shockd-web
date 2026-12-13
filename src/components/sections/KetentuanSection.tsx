"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";
import { LegalDoc, type LegalBlock } from "@/components/legal/LegalDoc";

const ID: LegalBlock[] = [
  {
    heading: "Penerimaan ketentuan",
    paragraphs: ["Dengan menggunakan shockd, kamu menyetujui Syarat & Ketentuan ini dan Kebijakan Privasi kami."],
  },
  {
    heading: "Bukan nasihat hukum",
    paragraphs: [
      "Hasil kalkulator, draf surat, dan referensi peraturan di shockd bersifat informasi umum berdasarkan standar minimum peraturan, bukan nasihat hukum, keuangan, atau profesional. Untuk keputusan penting atau sengketa, konsultasikan dengan Disnaker, serikat pekerja, LBH, atau advokat berlisensi.",
    ],
  },
  {
    heading: "Konten dari pengguna",
    paragraphs: ["Kamu bertanggung jawab atas cerita, loker, profil, dan pesan yang kamu kirim. Kamu dilarang mengirim konten yang:"],
    bullets: [
      "Menyebut nama lengkap, kontak, atau identitas orang lain (doxing).",
      "Mengandung fitnah, ujaran kebencian, ancaman, atau pelecehan.",
      "Melanggar hukum, termasuk UU ITE, atau hak kekayaan intelektual pihak lain.",
      "Berisi spam, penipuan, atau lowongan kerja palsu.",
    ],
  },
  {
    heading: "Moderasi",
    paragraphs: [
      "Konten tertentu ditayangkan otomatis setelah penyaringan sistem dan dapat ditinjau ulang. Kami berhak menyunting, menyembunyikan, atau menghapus konten yang melanggar Aturan Main atau ketentuan ini tanpa pemberitahuan sebelumnya.",
    ],
  },
  {
    heading: "Lisensi atas konten",
    paragraphs: [
      "Dengan mengirim konten ke shockd, kamu memberi kami izin non-eksklusif dan bebas royalti untuk menampilkannya di platform shockd. Kamu dapat meminta penghapusan kapan saja lewat halaman Hubungi Kami.",
    ],
  },
  {
    heading: "Batasan tanggung jawab",
    paragraphs: [
      "shockd disediakan \"sebagaimana adanya\". Kami berusaha menjaga informasi tetap akurat dan terbaru, tetapi tidak menjamin bebas dari kesalahan. shockd tidak bertanggung jawab atas kerugian yang timbul dari penggunaan informasi atau konten pengguna di situs ini.",
    ],
  },
  {
    heading: "Tautan pihak ketiga",
    paragraphs: ["Tautan ke situs pemerintah atau pihak lain disediakan untuk kemudahan. Kami tidak bertanggung jawab atas isi situs tersebut."],
  },
  {
    heading: "Hukum yang berlaku & perubahan",
    paragraphs: [
      "Ketentuan ini tunduk pada hukum Republik Indonesia. Kami dapat memperbarui ketentuan ini sewaktu-waktu; tanggal pembaruan terakhir tercantum di bagian atas halaman.",
    ],
  },
];

const EN: LegalBlock[] = [
  {
    heading: "Acceptance",
    paragraphs: ["By using shockd, you agree to these Terms of Use and our Privacy Policy."],
  },
  {
    heading: "Not legal advice",
    paragraphs: [
      "Calculator results, letter drafts, and regulation references on shockd are general information based on legal minimum standards, not legal, financial, or professional advice. For important decisions or disputes, consult Disnaker, a labor union, a legal aid institute (LBH), or a licensed lawyer.",
    ],
  },
  {
    heading: "User content",
    paragraphs: ["You are responsible for the stories, jobs, profiles, and messages you submit. You may not submit content that:"],
    bullets: [
      "Reveals another person's full name, contact details, or identity (doxing).",
      "Contains defamation, hate speech, threats, or harassment.",
      "Breaks the law, including Indonesia's ITE Law, or infringes others' intellectual property.",
      "Is spam, a scam, or a fake job listing.",
    ],
  },
  {
    heading: "Moderation",
    paragraphs: [
      "Some content is published automatically after system filtering and may be reviewed later. We may edit, hide, or remove content that breaks the Community Guidelines or these terms without prior notice.",
    ],
  },
  {
    heading: "License to your content",
    paragraphs: [
      "By submitting content to shockd, you grant us a non-exclusive, royalty-free permission to display it on the shockd platform. You can request removal at any time through the Contact Us page.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "shockd is provided \"as is\". We work to keep information accurate and current but do not guarantee it is error-free. shockd is not liable for losses arising from use of the information or user content on this site.",
    ],
  },
  {
    heading: "Third-party links",
    paragraphs: ["Links to government or other sites are provided for convenience. We are not responsible for their content."],
  },
  {
    heading: "Governing law & changes",
    paragraphs: [
      "These terms are governed by the laws of the Republic of Indonesia. We may update them from time to time; the last-updated date is shown at the top of this page.",
    ],
  },
];

export function KetentuanSection() {
  const { lang } = useShockd();
  const isEn = lang === "en";
  return (
    <LegalDoc
      id="ketentuan"
      title={isEn ? "Terms of Use" : "Syarat & Ketentuan"}
      updated={isEn ? "Last updated: 13 December 2026" : "Terakhir diperbarui: 13 Desember 2026"}
      intro={
        isEn
          ? "Please read these terms before using shockd's tools and community features."
          : "Mohon baca ketentuan ini sebelum menggunakan alat dan fitur komunitas shockd."
      }
      blocks={isEn ? EN : ID}
    />
  );
}
