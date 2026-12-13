import type { Metadata } from "next";
import type { PageId } from "@/types/shockd";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://shockd.vercel.app").replace(/\/+$/, "");

export const PAGE_PATHS: Record<PageId, string> = {
  beranda: "/",
  kalkulator: "/kalkulator",
  runway: "/runway",
  "kamus-hr": "/kamus-hr",
  "cv-ats": "/cv-ats",
  panduan: "/panduan",
  "komunitas-waitlist": "/komunitas-waitlist",
  cerita: "/cerita",
  loker: "/loker",
  "talent-pool": "/talent-pool",
  hukum: "/hukum",
  guidelines: "/guidelines",
  "uu-naker": "/uu-naker",
  faq: "/faq",
  kontak: "/kontak",
  privasi: "/privasi",
  ketentuan: "/ketentuan",
};

const PATH_TO_PAGE_MAP: Record<string, PageId> = Object.entries(PAGE_PATHS).reduce(
  (acc, [page, path]) => {
    acc[path] = page as PageId;
    return acc;
  },
  {} as Record<string, PageId>
);

export const VALID_PAGE_IDS = new Set<PageId>(Object.keys(PAGE_PATHS) as PageId[]);

export function pageToPath(page: PageId): string {
  return PAGE_PATHS[page] || "/";
}

export function pathToPage(pathname: string | null | undefined): PageId {
  const normalized = !pathname || pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return PATH_TO_PAGE_MAP[normalized] || "beranda";
}

interface RouteSeoEntry {
  title: string;
  description: string;
  keywords: string[];
}

export const ROUTE_SEO: Record<PageId, RouteSeoEntry> = {
  beranda: {
    title: "shockd | Panduan Hak PHK, Kalkulator Pesangon UU 27/2026 & CV ATS",
    description:
      "Platform pemulihan karier dan panduan hak pekerja pasca-layoff di Indonesia: kalkulator pesangon UU No. 27/2026, simulasi dana darurat, surat bipartit, CV ATS, dan komunitas Spill aja!.",
    keywords: ["kalkulator pesangon", "UU 27/2026", "PP 35/2021", "panduan PHK", "CV ATS gratis", "shockd"],
  },
  kalkulator: {
    title: "Kalkulator Pesangon PHK & Kompensasi PKWT (UU 27/2026) | shockd",
    description:
      "Hitung estimasi Uang Pesangon (UP), UPMK, penggantian hak, kompensasi PKWT, dan klaim JKP BPJS Ketenagakerjaan langsung di browser tanpa mengirim data gaji ke server.",
    keywords: ["kalkulator pesangon", "hitung pesangon PHK", "kompensasi PKWT", "UU 27/2026", "JKP BPJS"],
  },
  runway: {
    title: "Simulasi Ketahanan Tabungan (Runway Tracker) Pasca-Layoff | shockd",
    description:
      "Hitung berapa bulan dana darurat dan pesangonmu dapat menopang biaya hidup di Mode Normal vs Mode Hemat langsung di browser.",
    keywords: ["dana darurat PHK", "runway tracker", "simulasi tabungan layoff", "budget pasca PHK"],
  },
  "kamus-hr": {
    title: "Kamus Istilah HR & Template Balasan Negosiasi PHK | shockd",
    description:
      "Pahami arti hukum di balik istilah HR saat meeting 1-on-1 PHK lengkap dengan template balasan profesional siap salin.",
    keywords: ["kamus istilah HR", "template balasan HR", "tolak resign sukarela", "negosiasi PHK"],
  },
  "cv-ats": {
    title: "Generator CV Ramah ATS Gratis & Ekspor PDF Instan | shockd",
    description:
      "Buat CV 1 kolom ramah ATS secara gratis langsung di browser kamu. Lengkapi pengalaman, metrik pencapaian, dan ekspor ke PDF tanpa watermark.",
    keywords: ["CV ATS gratis", "generator CV ATS", "template CV ATS Indonesia", "ekspor CV PDF"],
  },
  panduan: {
    title: "Checklist Penyelamatan 30 Hari Pertama Pasca-Layoff | shockd",
    description:
      "Panduan langkah demi langkah minggu ke-1 hingga ke-4 setelah terdampak PHK: amankan bukti kerja, klaim JKP SIAPkerja, atur kas, dan cari kerja baru.",
    keywords: ["checklist pasca layoff", "cara klaim JKP", "panduan 30 hari PHK", "SIAPkerja"],
  },
  "komunitas-waitlist": {
    title: "Waitlist Komunitas, Loker Referral & Bursa Talent | shockd",
    description:
      "Daftar untuk mendapatkan update akses komunitas pemulihan karier, lowongan referral, dan bursa talent Indonesia.",
    keywords: ["komunitas layoff Indonesia", "waitlist loker referral", "bursa talent"],
  },
  cerita: {
    title: "Spill aja! Ruang Cerita Anonim & Strategi Bangkit PHK | shockd",
    description:
      "Baca cerita anonim negosiasi pesangon dan strategi bangkit dari sesama pekerja terdampak layoff di Indonesia, lengkap dengan filter anti-doxing.",
    keywords: ["cerita PHK anonim", "spill HR Indonesia", "pengalaman negosiasi pesangon", "komunitas layoff"],
  },
  loker: {
    title: "Loker Jalur Orang Dalem (Referral Komunitas) | shockd",
    description:
      "Daftar lowongan kerja referral yang dibagikan langsung oleh rekan industri dan alumni perusahaan untuk membantu talenta terdampak layoff.",
    keywords: ["loker referral", "lowongan kerja jalur dalam", "loker startup Indonesia"],
  },
  "talent-pool": {
    title: "Bursa Talent Siap Kerja (0-Day Notice) | shockd",
    description:
      "Direktori kandidat berpengalaman siap bergabung tanpa masa tunggu satu bulan bagi perusahaan yang sedang membuka rekrutmen.",
    keywords: ["bursa talent 0 day notice", "kandidat siap kerja", "talent pool Indonesia"],
  },
  hukum: {
    title: "Generator Kronologi & Surat Perundingan Bipartit PHK | shockd",
    description:
      "Susun draf surat permohonan perundingan bipartit dan kronologi resmi berdasar UU No. 27/2026 & PP 35/2021 langsung di browser.",
    keywords: ["surat bipartit PHK", "contoh surat perundingan bipartit", "kronologi perselisihan PHK"],
  },
  guidelines: {
    title: "Aturan Main Komunitas & Anti-Doxing (Guidelines) | shockd",
    description:
      "Standar keamanan komunikasi di shockd agar berbagi cerita dan lowongan tetap aman dari risiko doxing dan pelanggaran UU ITE.",
    keywords: ["aturan main shockd", "anti doxing", "etika komunitas kerja"],
  },
  "uu-naker": {
    title: "Referensi Pasal Kritis PHK & UU No. 27/2026 | shockd",
    description:
      "Rangkuman pasal krusial UU No. 27/2026, PP No. 35/2021, aturan notice H-14, batas PKWT, hingga larangan penahanan ijazah.",
    keywords: ["pasal PHK UU 27 2026", "PP 35 2021", "larangan tahan ijazah", "aturan pesangon"],
  },
  faq: {
    title: "FAQ: Pertanyaan Umum Seputar shockd, Pesangon & Privasi | shockd",
    description:
      "Jawaban singkat untuk pertanyaan yang paling sering ditanyakan tentang shockd: cara kerja kalkulator pesangon, keamanan data, cerita anonim, loker referral, dan cara menghubungi tim.",
    keywords: ["FAQ shockd", "pertanyaan pesangon", "cara pakai kalkulator pesangon", "shockd aman"],
  },
  kontak: {
    title: "Hubungi Kami | shockd",
    description:
      "Kirim pertanyaan, masukan, laporan konten, atau permintaan hapus data ke tim shockd lewat formulir kontak.",
    keywords: ["kontak shockd", "hubungi shockd", "laporan konten", "hapus data"],
  },
  privasi: {
    title: "Kebijakan Privasi | shockd",
    description:
      "Data apa saja yang dikumpulkan shockd, untuk apa dipakai, di mana disimpan, dan bagaimana kamu bisa meminta akses atau penghapusan data.",
    keywords: ["kebijakan privasi shockd", "UU PDP", "perlindungan data pribadi"],
  },
  ketentuan: {
    title: "Syarat & Ketentuan Penggunaan | shockd",
    description:
      "Aturan penggunaan shockd: sifat informasi (bukan nasihat hukum), konten pengguna, larangan doxing, dan batasan tanggung jawab.",
    keywords: ["syarat ketentuan shockd", "terms of use shockd"],
  },
};

export function buildPageMetadata(page: PageId): Metadata {
  const seo = ROUTE_SEO[page];
  const path = pageToPath(page);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: path,
      siteName: "shockd",
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}
