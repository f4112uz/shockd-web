"use client";

import React from "react";
import { useShockd } from "@/context/ShockdContext";
import { LegalDoc, type LegalBlock } from "@/components/legal/LegalDoc";

const ID: LegalBlock[] = [
  {
    heading: "Data yang tidak kami kumpulkan",
    paragraphs: [
      "Kalkulator pesangon, Runway Tracker, generator CV ATS, dan generator surat bipartit berjalan sepenuhnya di browser kamu. Angka gaji, isi CV, dan isi surat tidak dikirim ke server shockd. shockd juga tidak memasang iklan maupun pelacak analitik pihak ketiga.",
    ],
  },
  {
    heading: "Data yang kami kumpulkan",
    paragraphs: ["Kami hanya menyimpan data yang kamu kirim secara sadar lewat formulir:"],
    bullets: [
      "Waitlist: email, bidang spesialisasi, dan minat fitur.",
      "Cerita (Spill aja!), loker referral, dan profil bursa talent: isi yang kamu tulis, alias, serta email untuk verifikasi anti-bot. Email tidak pernah ditampilkan ke publik.",
      "Laporan konten: alasan dan detail laporan.",
      "Formulir Hubungi Kami: nama (opsional), email, topik, dan isi pesan.",
      "Data teknis untuk mencegah spam: alamat IP diubah menjadi kode acak satu arah (hash) untuk pembatasan jumlah kiriman, dan dihapus otomatis setelah masa berlakunya lewat.",
    ],
  },
  {
    heading: "Untuk apa data dipakai",
    bullets: [
      "Menampilkan konten yang kamu kirim (tanpa email) di halaman komunitas.",
      "Mengabari kamu saat fitur waitlist dibuka, atau membalas pesanmu.",
      "Moderasi, pencegahan spam, dan menindaklanjuti laporan pelanggaran.",
    ],
    paragraphs: ["Kami tidak menjual atau menyewakan data pribadimu kepada siapa pun."],
  },
  {
    heading: "Penyimpanan di browser",
    paragraphs: [
      "Beberapa hal disimpan di penyimpanan lokal (localStorage) browsermu agar tidak perlu diisi ulang, misalnya email dan alias untuk fitur komunitas serta progres checklist 30 hari. Data ini tetap di perangkatmu dan bisa dihapus kapan saja lewat pengaturan browser.",
    ],
  },
  {
    heading: "Di mana data disimpan",
    paragraphs: [
      "Situs dihosting di Vercel dan basis data dikelola oleh Supabase (wilayah Singapura). Artinya data dapat diproses di luar Indonesia oleh penyedia layanan tersebut, yang menerapkan standar keamanan industri. Akses ke basis data dibatasi hanya untuk server shockd dan admin.",
    ],
  },
  {
    heading: "Berapa lama data disimpan",
    paragraphs: [
      "Data disimpan selama masih dibutuhkan untuk tujuan di atas, atau sampai kamu meminta penghapusan. Data pembatasan spam terhapus otomatis.",
    ],
  },
  {
    heading: "Hak kamu",
    paragraphs: [
      "Sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu berhak meminta akses, perbaikan, atau penghapusan data pribadimu, serta menarik persetujuan. Kirim permintaan lewat halaman Hubungi Kami dengan topik \"Hapus data saya\" menggunakan email yang sama dengan yang kamu kirimkan.",
    ],
  },
  {
    heading: "Perubahan kebijakan",
    paragraphs: [
      "Kebijakan ini dapat diperbarui sewaktu-waktu. Tanggal pembaruan terakhir selalu tercantum di bagian atas halaman ini.",
    ],
  },
];

const EN: LegalBlock[] = [
  {
    heading: "Data we don't collect",
    paragraphs: [
      "The severance calculator, Runway Tracker, ATS CV builder, and bipartite letter generator run entirely in your browser. Salary figures, CV content, and letter content are never sent to shockd's servers. shockd also runs no ads and no third-party analytics trackers.",
    ],
  },
  {
    heading: "Data we collect",
    paragraphs: ["We only store data you deliberately submit through a form:"],
    bullets: [
      "Waitlist: email, specialization, and feature interest.",
      "Stories (Spill aja!), referral jobs, and talent pool profiles: what you write, your alias, and an email for anti-bot verification. Emails are never shown publicly.",
      "Content reports: the reason and details of the report.",
      "Contact form: name (optional), email, topic, and message.",
      "Technical data to prevent spam: your IP address is turned into a one-way hash for rate limiting and is deleted automatically once it expires.",
    ],
  },
  {
    heading: "How we use it",
    bullets: [
      "To show the content you submit (without your email) on community pages.",
      "To notify you when waitlisted features open, or to reply to your message.",
      "For moderation, spam prevention, and handling reports.",
    ],
    paragraphs: ["We never sell or rent your personal data to anyone."],
  },
  {
    heading: "Browser storage",
    paragraphs: [
      "Some things are kept in your browser's local storage so you don't have to re-enter them, such as your email and alias for community features and your 30-day checklist progress. This stays on your device and can be cleared anytime in your browser settings.",
    ],
  },
  {
    heading: "Where data is stored",
    paragraphs: [
      "The site is hosted on Vercel and the database is managed by Supabase (Singapore region), so data may be processed outside Indonesia by these providers, which apply industry-standard security. Database access is restricted to shockd's servers and admins.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Data is kept as long as needed for the purposes above, or until you ask us to delete it. Spam-prevention data is deleted automatically.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Under Indonesia's Personal Data Protection Law (UU No. 27/2022), you may request access to, correction of, or deletion of your personal data, and withdraw consent. Send a request through the Contact Us page with the topic \"Delete my data\" using the same email you submitted with.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: ["This policy may be updated from time to time. The last-updated date is always shown at the top of this page."],
  },
];

export function PrivasiSection() {
  const { lang } = useShockd();
  const isEn = lang === "en";
  return (
    <LegalDoc
      id="privasi"
      title={isEn ? "Privacy Policy" : "Kebijakan Privasi"}
      updated={isEn ? "Last updated: 13 December 2026" : "Terakhir diperbarui: 13 Desember 2026"}
      intro={
        isEn
          ? "shockd is built to help people going through a layoff, so we collect as little data as possible. This page explains what we collect, why, and how you can control it."
          : "shockd dibuat untuk membantu orang yang sedang menghadapi PHK, jadi kami mengumpulkan data seminimal mungkin. Halaman ini menjelaskan data apa yang kami kumpulkan, untuk apa, dan bagaimana kamu bisa mengendalikannya."
      }
      blocks={isEn ? EN : ID}
    />
  );
}
