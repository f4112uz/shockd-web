import type {
  ChecklistItem,
  CvFormState,
  HrDecoderItem,
  JobItem,
  LaborLawArticle,
  StoryItem,
  TalentItem,
} from "@/types/shockd";

export interface LayoffReasonOption {
  value: string;
  up: number;
  upmk: number;
  pasal: string;
  labelId: string;
  labelEn: string;
}

export const LAYOFF_REASONS: LayoffReasonOption[] = [
  {
    value: "efisiensi_cegah_rugi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 43 ayat (2)",
    labelId: "Efisiensi biar ga rugi / restrukturisasi (1x UP + 1x UPMK + UPH)",
    labelEn: "Efficiency / Restructuring (not at a loss: 1x UP + 1x UPMK + UPH)",
  },
  {
    value: "efisiensi_rugi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 43 ayat (1)",
    labelId: "Efisiensi karena kantor beneran boncos/rugi (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Efficiency due to proven financial loss (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "tutup_bukan_rugi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 44 ayat (2)",
    labelId: "Kantor tutup tapi bukan karena rugi (1x UP + 1x UPMK + UPH)",
    labelEn: "Company closure not due to losses (1x UP + 1x UPMK + UPH)",
  },
  {
    value: "tutup_rugi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 44 ayat (1)",
    labelId: "Kantor tutup karena rugi 2 tahun / Force Majeure (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Company closure due to 2-yr loss / Force Majeure (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "force_majeure_buka",
    up: 1,
    upmk: 1,
    pasal: "Pasal 45 ayat (2)",
    labelId: "Force Majeure tapi kantor masih buka (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Force Majeure while company remains open (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "merger_akuisisi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 41 & Pasal 42 ayat (1)",
    labelId: "Merger, peleburan, atau diakuisisi (1x UP + 1x UPMK + UPH)",
    labelEn: "Merger, consolidation, or acquisition (1x UP + 1x UPMK + UPH)",
  },
  {
    value: "akuisisi_syarat_berubah",
    up: 1,
    upmk: 1,
    pasal: "Pasal 42 ayat (2)",
    labelId: "Diakuisisi, syarat kerja berubah & kamu ogah lanjut (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Acquisition with changed terms & you decline (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "pailit_pkpu_rugi",
    up: 1,
    upmk: 1,
    pasal: "Pasal 46 ayat (1) & Pasal 47",
    labelId: "Kantor PKPU karena merugi atau Pailit (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Bankruptcy or PKPU due to losses (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "pelanggaran_sp3",
    up: 1,
    upmk: 1,
    pasal: "Pasal 52 ayat (1)",
    labelId: "Kena SP-1, SP-2, SP-3 berturut-turut (1x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Sequential warning letters SP-1, SP-2, SP-3 (1x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "pensiun",
    up: 2,
    upmk: 1,
    pasal: "Pasal 56",
    labelId: "Masuk usia pensiun (2x UP + 1x UPMK + UPH [UU 27/2026])",
    labelEn: "Reaching retirement age (2x UP + 1x UPMK + UPH [Law 27/2026])",
  },
  {
    value: "sakit_berkepanjangan",
    up: 2,
    upmk: 1,
    pasal: "Pasal 55",
    labelId: "Sakit berkepanjangan >12 bulan / kecelakaan kerja (2x UP + 1x UPMK + UPH)",
    labelEn: "Prolonged illness >12 mos / work injury (2x UP + 1x UPMK + UPH)",
  },
];

export const INITIAL_CV_STATE_ID: CvFormState = {
  name: "Raka Pradana",
  role: "Product Operations & Data Analyst",
  email: "raka.pradana@email.id",
  phone: "+62 812-3456-7890",
  city: "Jakarta | linkedin.com/in/rakapradana",
  summary:
    "Biasa ngurusin operasional produk, benerin alur kerja tim yang berantakan, sama bikin laporan data bulanan biar komplain user turun.",
  expCompany: "PT Solusi Logistik Nusantara",
  expTitle: "Product Operations Specialist",
  expPeriod: "Jan 2022 - Okt 2026",
  expBullets: [
    "Ngerjain rekonsiliasi data transaksi harian dan benerin bug laporan keuangan.",
    "Bantu tim customer support cepetin bales tiket komplain dari 2 hari jadi 4 jam.",
    "Bikin dashboard otomatis pake SQL dan Excel buat pantau performa kurir.",
  ].join("\n"),
  edu: "S1 Sistem Informasi, Universitas Indonesia (2017 - 2021)",
  avail: "Immediately Available (Tanpa One-Month Notice)",
  skills:
    "SQL, Google BigQuery, Microsoft Excel, Jira, Stakeholder Management, Process Automation, SOP Documentation",
};

export const INITIAL_CV_STATE_EN: CvFormState = {
  name: "Raka Pradana",
  role: "Product Operations & Data Analyst",
  email: "raka.pradana@email.id",
  phone: "+62 812-3456-7890",
  city: "Jakarta | linkedin.com/in/rakapradana",
  summary:
    "Experienced in product operations, streamlining cross-team workflows, and building monthly data reports to reduce user complaints.",
  expCompany: "PT Solusi Logistik Nusantara",
  expTitle: "Product Operations Specialist",
  expPeriod: "Jan 2022 - Okt 2026",
  expBullets: [
    "Managed daily transaction data reconciliation and fixed financial reporting bugs.",
    "Helped customer support cut ticket response time from 2 days to 4 hours.",
    "Built automated SQL and Excel dashboards to monitor courier performance.",
  ].join("\n"),
  edu: "B.Sc. in Information Systems, Universitas Indonesia (2017 - 2021)",
  avail: "Immediately Available (Zero Notice Period)",
  skills:
    "SQL, Google BigQuery, Microsoft Excel, Jira, Stakeholder Management, Process Automation, SOP Documentation",
};

export const INITIAL_TALENTS: TalentItem[] = [
  {
    id: "tl-1",
    name: "Kandidat #KL-101 (Dimas A.)",
    role: "Senior Backend Engineer (5 Thn Pengalaman)",
    dept: "Teknologi & Data",
    pref: "Jakarta / Full Remote (0-Day Notice)",
    skills: "Go, Node.js, PostgreSQL, Docker, AWS",
    bio: "Sebelumnya memimpin tim pembayaran mikro di startup fintech regional. Terdampak restrukturisasi divisi dan siap langsung mulai kerja minggu ini.",
    isPlaceholder: true,
  },
  {
    id: "tl-2",
    name: "Kandidat #KL-102 (Nadia S.)",
    role: "Finance & Tax Accounting Lead (6 Thn Pengalaman)",
    dept: "Operasional & Finance",
    pref: "Tangerang / Jakarta Barat (Hybrid)",
    skills: "Brevet A/B, SAP, Rekonsiliasi Pajak, Audit Internal",
    bio: "Berpengalaman menangani pelaporan pajak bulanan/tahunan dan efisiensi kas operasional di industri FMCG & ritel modern.",
    isPlaceholder: true,
  },
  {
    id: "tl-3",
    name: "Kandidat #KL-103 (Kezia M.)",
    role: "Growth & Performance Marketing Specialist (3 Thn)",
    dept: "Kreatif & Marketing",
    pref: "Jakarta Selatan / Remote",
    skills: "Meta Ads, TikTok Shop Ads, Google Analytics 4, Copywriting",
    bio: "Terbiasa mengelola ROAS kampanye digital di atas 4.5x untuk brand D2C lokal. Siap langsung in-charge tanpa one-month notice.",
    isPlaceholder: true,
  },
];

export const INITIAL_STORIES: StoryItem[] = [
  {
    id: "st-1",
    username: "@kopi_hitam99",
    role: "Ex-Backend Dev di Startup Logistik (Kerja 4 Tahun)",
    category: "Negosiasi Hak",
    title: 'HR Minta Gua Resign Demi "Nama Baik CV", Gua Bales Pake Tabel Pasal 43',
    body: 'Pas dipanggil 1-on-1, HR bilang mending resign aja dikasih "uang terima kasih" 1 bulan gaji biar di background check aman. Untung gua udah baca PP 35/2021. Gua tolak sopan dan minta surat PHK efisiensi resmi. Akhirnya cair full sesuai rumus masa kerja plus bisa klaim JKP 6 bulan!',
    supportCount: 24,
    supported: false,
    reactions: { like: 19, love: 14, laugh: 8, hug: 24 },
    userReactions: { like: false, love: false, laugh: false, hug: false },
    comments: [
      {
        id: "cm-101",
        author: "Anonim • Eks-HR People Partner",
        vibe: "⚖️ Info Aturan",
        time: "2 jam lalu",
        text: "Valid banget! Sebagai eks-HR gua bocorin dikit: background check kantor baru hampir ga pernah masalahin layoff efisiensi kok, jadi jangan mau disuruh resign sukarela karena hak JKP BPJS langsung hangus.",
      },
      {
        id: "cm-102",
        author: "Survivor • QA Engineer (Batch Okt)",
        vibe: "💡 Kasih Strategi",
        time: "45 menit lalu",
        text: "Kemarin gua pake contekan Surat Bipartit dari web ini juga pas ditawarin tali asih doang, akhirnya HR ngajak duduk ulang dan naikin jadi sesuai PP 35/2021!",
      },
    ],
    isPlaceholder: true,
  },
  {
    id: "st-2",
    username: "@ops_survivor",
    role: "Ex-Operations Lead di Retail Modern (Kerja 6 Tahun)",
    category: "Strategi Bangkit",
    title: "Trik Ngatur Duit Pesangon Biar Tetep Waras Sambil Nunggu Offering",
    body: 'Hari pertama pesangon mendarat di rekening, langsung gua lempar ke rekening terpisah yang ga ada QRIS-nya. Tiap tanggal 25 baru gua transfer seukuran "gaji bertahan hidup" ke rekening harian. Cara ini bikin kepala jauh lebih tenang pas nego gaji di tempat baru karena ga kelihatan desperate.',
    supportCount: 31,
    supported: false,
    reactions: { like: 27, love: 18, laugh: 4, hug: 31 },
    userReactions: { like: false, love: false, laugh: false, hug: false },
    comments: [
      {
        id: "cm-201",
        author: "Survivor • Eks-Fintech Ops",
        vibe: "💡 Kasih Strategi",
        time: "3 jam lalu",
        text: "Trik rekening tanpa QRIS dan tanpa kartu debit fisik ini beneran nyelametin napas tabungan gua sampe bulan ke-5 sambil nunggu cair JKP bulanan!",
      },
    ],
    isPlaceholder: true,
  },
  {
    id: "st-3",
    username: "@kulkas2pintu",
    role: "Ex-Social Media Specialist di Agensi (Kerja 2 Tahun)",
    category: "Ruang Lega",
    title: "Minggu Pertama Rasanya Pengen Jadi Kulkas 2 Pintu Aja, Tapi Aman Kok Bestie",
    body: "Jujur hari ke-1 sampe ke-3 abis townhall dadakan tuh rasanya campur aduk antara kesel, kaget, sama bingung mau ngomong apa ke ortu. Buat lu yang baru kena hari ini: tidur dulu yang puas 3 hari, makan enak, baru abis itu buka laptop benerin CV pelan-pelan.",
    supportCount: 42,
    supported: false,
    reactions: { like: 15, love: 29, laugh: 22, hug: 42 },
    userReactions: { like: false, love: false, laugh: false, hug: false },
    comments: [
      {
        id: "cm-301",
        author: "Anonim • Pejuang Layoff Q4",
        vibe: "🫂 Senasib",
        time: "1 jam lalu",
        text: "Bagian pengen jadi kulkas 2 pintu relate parah wkwk. Peluk jauh bestie, minggu depan kita gas sebar CV ATS bareng-bareng!",
      },
    ],
    isPlaceholder: true,
  },
];

export const INITIAL_JOBS: JobItem[] = [
  {
    id: "jb-1",
    title: "Product Operations Specialist",
    company: "Fintech Pembayaran (Tim Masih Waras & Sehat)",
    dept: "Operasional & Finance",
    location: "Jaksel (Hybrid 3 Hari WFO)",
    referrer: "Alumni Layoff Batch 2025 (Anak Ops)",
    notes:
      "Butuh yang udah biasa ngurus rekonsiliasi atau operasional produk minimal 2 tahun. Manager gua welcome banget sama temen-temen eks-startup yang kena efisiensi.",
    isPlaceholder: true,
  },
  {
    id: "jb-2",
    title: "Fullstack TypeScript / Node.js Engineer",
    company: "Software House B2B (Klien Luar)",
    dept: "Teknologi & Data",
    location: "Full Remote (Bisa Kerja dari Kasur)",
    referrer: "Kontributor shockd.id",
    notes:
      "Ga pake drama live coding algoritma aneh-aneh, cukup take-home project singkat sama ngobrol bareng CTO. Prioritas buat yang bisa langsung masuk bulan ini.",
    isPlaceholder: true,
  },
  {
    id: "jb-3",
    title: "Performance Marketing & TikTok Ads Specialist",
    company: "Brand FMCG & Skincare Lokal",
    dept: "Kreatif & Marketing",
    location: "BSD / Tangerang (WFO Santai)",
    referrer: "Ex-E-Commerce Growth Lead",
    notes:
      "Biasa pegang Meta Ads & TikTok Shop Ads. Kuota internal referral gua bulan ini masih sisa 3 orang, langsung gas sebelum ditutup HR!",
    isPlaceholder: true,
  },
];

export const LABOR_LAW_ARTICLES: LaborLawArticle[] = [
  {
    id: "law-1",
    cat: "kontrak",
    catLabel: "Kontrak & PKWT",
    catLabelEn: "Contracts & PKWT",
    source: "UU No. 27 Tahun 2026 (Pasal 82, 85, 87)",
    url: "https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan",
    title: "Batas Maksimal Kontrak PKWT Kini 4 Tahun (Bukan 5 Tahun!)",
    titleEn: "PKWT Contract Cap Reduced to 4 Years Maximum (Effective 28 Oct 2026)",
    summary:
      "Efektif 28 Oktober 2026, PKWT hanya dapat dibuat paling lama 2 tahun dan diperpanjang paling banyak 2 kali masing-masing 1 tahun (total maksimal 4 tahun, Pasal 82 ayat 2). Rencana perpanjangan wajib diberitahukan tertulis H-7, dan PKWT untuk pekerjaan tetap demi hukum menjadi karyawan tetap (PKWTT, Pasal 87 ayat 5).",
    summaryEn:
      "Effective 28 Oct 2026, fixed-term contracts (PKWT) are capped at 2 years initial plus at most 2 extensions of 1 year each (4 years max total, Art. 82(2)). Employers must notify extensions 7 days in advance; PKWT used for permanent roles automatically converts to permanent status (Art. 87(5)).",
  },
  {
    id: "law-2",
    cat: "kontrak",
    catLabel: "Kontrak & PKWT",
    catLabelEn: "Contracts & PKWT",
    source: "UU No. 27 Tahun 2026 (Pasal 86, 88, 89)",
    url: "https://www.callmylawyer.id/artikel/aturan-pkwt-uu-27-2026",
    title: "Larangan Masa Percobaan PKWT & Wajib Uang Kompensasi",
    titleEn: "Ban on PKWT Probation & Mandatory Completion Compensation",
    summary:
      "Masa percobaan (probation) dalam kontrak PKWT batal demi hukum dan masa kerjanya tetap dihitung (Pasal 86). Saat PKWT berakhir atau diputus, pemberi kerja wajib membayar Uang Kompensasi sesuai masa kerja (Pasal 88), atau terancam sanksi penghentian sementara usaha (Pasal 89).",
    summaryEn:
      "Probation clauses inside PKWT contracts are void by law while service time still counts (Art. 86). Upon contract end or termination, employers must pay proportional Compensation Pay (Art. 88) or face administrative business suspension (Art. 89).",
  },
  {
    id: "law-3",
    cat: "prosedur",
    catLabel: "Prosedur PHK & Bipartit",
    catLabelEn: "Layoff Procedure & Bipartite",
    source: "UU No. 27 Tahun 2026 (Pasal 228)",
    url: "https://veritask.ai/id/artikel/reformasi-hukum-ketenagakerjaan-indonesia-memahami-uu-nomor-27-tahun-2026",
    title: "Wajib Bipartit Maks 30 Hari Kerja & PHK Sepihak Batal Demi Hukum",
    titleEn: "Mandatory 30-Day Bipartite Talks; Unilateral Layoff Is Void",
    summary:
      "Bila PHK tidak dapat dihindari, perusahaan wajib menempuh perundingan bipartit paling lama 30 hari kerja (Pasal 228). PHK tanpa kesepakatan bersama atau putusan PPHI yang berkekuatan hukum tetap dinyatakan batal demi hukum dan pekerja wajib dipekerjakan kembali.",
    summaryEn:
      "When termination cannot be avoided, employers must conduct Bipartite negotiations for up to 30 working days (Art. 228). Any layoff without mutual agreement or a binding Industrial Relations Court ruling is void by law.",
  },
  {
    id: "law-4",
    cat: "pesangon",
    catLabel: "Pesangon & Perlindungan",
    catLabelEn: "Severance & Protection",
    source: "UU No. 27 Tahun 2026 (Pasal 232 - 249)",
    url: "https://www.callmylawyer.id/artikel/pesangon-uu-27-2026",
    title: "Pengali 0,5x dan 0,75x Dihapus! Pesangon Tutup Rugi/Pailit Naik Jadi 1x UP",
    titleEn: "0.5x & 0.75x Multipliers Abolished! Minimum Severance Raised to 1x UP",
    summary:
      "Untuk PHK sejak 28 Oktober 2026, pengali 0,5x dan 0,75x resmi dihapus. Perusahaan tutup karena rugi, force majeure, PKPU, pailit, maupun pelanggaran SP-3 kini wajib membayar minimal 1x UP. Pensiun naik menjadi 2x UP (Pasal 247) dan sakit berkepanjangan >12 bulan mendapat 2x UPMK (Pasal 246).",
    summaryEn:
      "For layoffs effective 28 Oct 2026 onward, 0.5x and 0.75x multipliers are abolished. Closure due to losses, force majeure, bankruptcy/PKPU, and post-warning violations now require at least 1x UP; retirement rises to 2x UP (Art. 247).",
  },
  {
    id: "law-5",
    cat: "pesangon",
    catLabel: "Pesangon & Perlindungan",
    catLabelEn: "Severance & Protection",
    source: "UU No. 27 Tahun 2026 (Pasal 232 ayat 4 & Pasal 233)",
    url: "https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan",
    title: "Komponen UPH & Hak Baru Uang Pisah Minimal 1 Bulan Upah",
    titleEn: "UPH Components & New 1-Month Minimum Separation Pay",
    summary:
      "Uang Penggantian Hak (UPH) meliputi sisa cuti tahunan yang belum gugur dan ongkos pulang pekerja beserta keluarga ke tempat asal (Pasal 232 ayat 4). Bila perjanjian kerja atau PP/PKB belum mengatur Uang Pisah, besarnya ditetapkan paling sedikit 1 bulan upah (Pasal 233).",
    summaryEn:
      "Replacement Rights (UPH) cover unused annual leave and repatriation travel costs (Art. 232(4)). Where company rules do not specify Separation Pay (Uang Pisah), the minimum is set at 1 month wage (Art. 233).",
  },
  {
    id: "law-6",
    cat: "pesangon",
    catLabel: "Pesangon & Perlindungan",
    catLabelEn: "Severance & Protection",
    source: "UU No. 27 Tahun 2026 (Pasal 253, 295, 299)",
    url: "https://kumparan.com/kumparanbisnis/uu-pelindungan-ketenagakerjaan-wajibkan-pengusaha-siapkan-dana-cadangan-pesangon-28XYTrbTguX",
    title: "Dana Cadangan Pesangon & Sanksi Pidana Jika Sengaja Tidak Bayar",
    titleEn: "Severance Reserve Fund & Criminal Sanctions for Non-Payment",
    summary:
      "Pengusaha (selain usaha mikro/kecil) wajib menyiapkan dana cadangan pesangon (Pasal 253). Hak pekerja yang belum dibayar menjadi utang yang dijamin seluruh aset pemberi kerja (Pasal 299), dan pengusaha yang sengaja tidak membayar pesangon terancam pidana penjara maks 4 tahun (Pasal 295).",
    summaryEn:
      "Employers (outside micro/small enterprises) must maintain a severance reserve fund (Art. 253). Unpaid severance becomes a debt backed by all employer assets (Art. 299), with up to 4 years imprisonment for willful non-payment (Art. 295).",
  },
  {
    id: "law-7",
    cat: "prosedur",
    catLabel: "Prosedur PHK & Bipartit",
    catLabelEn: "Layoff Procedure & Bipartite",
    source: "UU No. 27 Tahun 2026 (Pasal 78 ayat 1)",
    url: "https://veritask.ai/id/artikel/reformasi-hukum-ketenagakerjaan-indonesia-memahami-uu-nomor-27-tahun-2026",
    title: "Larangan Keras Menahan Ijazah & Dokumen Pribadi Pekerja",
    titleEn: "Strict Ban on Withholding Diplomas or Personal Documents",
    summary:
      "Pasal 78 ayat (1) UU No. 27 Tahun 2026 secara tegas melarang pemberi kerja mensyaratkan atau menahan ijazah asli dan dokumen pribadi pekerja sebagai jaminan kerja maupun saat proses keluar.",
    summaryEn:
      "Article 78(1) of Law No. 27/2026 strictly prohibits employers from requiring or withholding original diplomas or personal identity documents as collateral.",
  },
  {
    id: "law-8",
    cat: "prosedur",
    catLabel: "Prosedur PHK & Bipartit",
    catLabelEn: "Layoff Procedure & Bipartite",
    source: "BPJS Ketenagakerjaan (Program JKP)",
    url: "https://www.bpjsketenagakerjaan.go.id/jaminan-kehilangan-pekerjaan.html",
    title: "Syarat Klaim Uang Tunai JKP 60% Upah (Maksimal 6 Bulan)",
    titleEn: "Eligibility for 60% Wage JKP Cash Benefit (Up to 6 Months)",
    summary:
      "Untuk mencairkan manfaat tunai JKP sebesar 60% dari upah yang dilaporkan (plafon Rp5 juta) selama maksimal 6 bulan, pekerja tidak boleh berstatus mengundurkan diri (resign) dan wajib mengajukan klaim paling lambat 6 bulan sejak tanggal PHK di portal jkp.go.id.",
    summaryEn:
      "To claim JKP cash benefits (60% of BPJS-reported wage capped at Rp 5M for up to 6 months), termination must not be voluntary resignation and the claim must be filed within 6 months at jkp.go.id.",
  },
];

export const HR_DECODER_ITEMS: HrDecoderItem[] = [
  {
    badge: "JEBAKAN KLASIK PAS 1-ON-1",
    badge_en: "CLASSIC 1-ON-1 HR TRAP",
    quote:
      '"Kamu tanda tangan surat resign aja ya biar nama baik dan background check kamu di kantor baru tetap bersih."',
    quote_en:
      '"Just sign a voluntary resignation letter so your reputation and background check at your next company stay clean."',
    meaning:
      "Arti Sebenarnya: Kantor lagi berusaha menghindari kewajiban bayar Uang Pesangon (UP) dan UPMK menurut PP 35/2021. Kalau kamu tanda tangan surat resign, secara hukum kamu keluar atas kemauan sendiri dan otomatis kehilangan hak pesangon maupun klaim uang tunai JKP BPJS 6 bulan.",
    meaning_en:
      "What It Actually Means: The company is trying to avoid paying statutory Severance Pay (UP) and Tenure Pay (UPMK) under PP 35/2021. Signing a resignation letter legally classifies your exit as voluntary, forfeiting both severance and 6 months of JKP cash benefits.",
    reply:
      "Halo Tim HR, terima kasih atas penjelasannya. Karena pengakhiran hubungan kerja ini berasal dari keputusan efisiensi perusahaan dan bukan atas kehendak pribadi saya, saya belum dapat menandatangani surat pengunduran diri (resign). Saya memohon agar perusahaan menerbitkan Surat Pemberitahuan PHK resmi dan draf Perjanjian Bersama sesuai ketentuan PP Nomor 35 Tahun 2021 agar hak normatif serta syarat klaim JKP BPJS Ketenagakerjaan saya tetap terpenuhi. Terima kasih.",
    reply_en:
      "Dear HR Team, thank you for the explanation. Since this termination of employment stems from a company efficiency decision rather than my personal initiative, I am unable to sign a voluntary resignation letter. I kindly request that the company issue an official Termination Notice and Mutual Agreement (Perjanjian Bersama) draft in accordance with Government Regulation (PP) No. 35/2021 so that my statutory severance rights and JKP BPJS Ketenagakerjaan eligibility remain protected. Thank you.",
  },
  {
    badge: "NEGO ANGKA PESANGON DISUNAT",
    badge_en: "LOWBALL SEVERANCE OFFER",
    quote:
      '"Karena kondisi efisiensi, perusahaan hanya bisa memberikan kompensasi kebijaksanaan sebesar 1 bulan gaji."',
    quote_en:
      '"Due to efficiency measures, the company can only offer a discretionary goodwill payout of 1 month salary."',
    meaning:
      "Arti Sebenarnya: Dalam PP Nomor 35 Tahun 2021 (Pasal 43), PHK karena efisiensi tetap wajib membayar Uang Pesangon (0,5x jika merugi atau 1x jika mencegah kerugian), ditambah 1x UPMK (bila masa kerja >= 3 tahun) dan UPH sisa cuti. Standar PP 35/2021 adalah batas minimum undang-undang.",
    meaning_en:
      "What It Actually Means: Under Article 43 of PP No. 35/2021, efficiency layoffs still legally require Severance Pay (0.5x if suffering proven losses, or 1x if preventing losses), plus 1x UPMK (for 3+ years tenure) and unused leave payout (UPH). PP 35/2021 is the statutory floor.",
    reply:
      "Halo Tim HR, saya memahami kondisi efisiensi yang sedang dihadapi perusahaan. Namun mengacu pada Pasal 40 dan Pasal 43 PP Nomor 35 Tahun 2021, perhitungan hak normatif pekerja atas PHK efisiensi meliputi komponen Uang Pesangon (UP), Uang Penghargaan Masa Kerja (UPMK), serta Uang Penggantian Hak (UPH) sisa cuti. Mohon kesediaannya untuk meninjau kembali rincian perhitungan kompensasi agar sesuai dengan batas minimum peraturan perundang-undangan yang berlaku.",
    reply_en:
      "Dear HR Team, I understand the efficiency challenges the company is facing. However, under Articles 40 and 43 of Government Regulation (PP) No. 35/2021, the statutory entitlement for efficiency layoffs includes Severance Pay (UP), Tenure Appreciation Pay (UPMK), and Unused Leave Payout (UPH). I kindly ask that the compensation breakdown be reviewed to align with the statutory minimum under Indonesian labor law.",
  },
  {
    badge: "TEMPLATE JAPRI ORANG DALEM",
    badge_en: "INTERNAL REFERRAL OUTREACH",
    quote: "Cara Chat Senior / Teman Buat Minta Internal Referral Tanpa Kelihatan Ngemis",
    quote_en: "How to Message a Former Colleague or Senior for an Internal Referral Professionally",
    meaning:
      'Kunci Utama: Jangan cuma kirim "Bro ada loker ga?". Langsung sebut posisi spesifik yang lagi buka di kantornya, cantumin 2 kalimat pencapaian kamu, dan lampirkan CV ATS yang udah rapi.',
    meaning_en:
      'Key Strategy: Never just ask "Any jobs open?". Name the exact open role at their company, highlight 2 concrete achievements, and attach your clean ATS-friendly CV.',
    reply:
      "Halo Kak/Bro [Nama], semoga sehat dan lancar terus di [Nama Kantor]! Gua kebetulan baru terdampak efisiensi tim di tempat lama dan lihat di LinkedIn kalau tim [Nama Kantor] lagi buka posisi [Nama Posisi]. Selama [X] tahun terakhir gua biasa pegang [Sebut 2 Skill Utama], jadi bisa langsung in-charge tanpa perlu one-month notice. Kalau berkenan, bolehkah gua titip CV versi ATS gua buat masuk jalur internal referral? Makasih banyak sebelumnya!",
    reply_en:
      "Hi [Name], hope things are going great for you at [Company Name]! My role was recently impacted by team restructuring, and I noticed on LinkedIn that [Company Name] is hiring for [Role Title]. Over the past [X] years I have led [2 Key Skills/Metrics], and I am immediately available with zero notice period. Would you be open to referring my ATS CV through your internal portal? Really appreciate your time!",
  },
  {
    badge: "CONTEKAN INTERVIEW HR BARU",
    badge_en: "INTERVIEW ANSWER SCRIPT",
    quote: 'Cara Jawab Pertanyaan: "Kenapa Kamu Keluar dari Perusahaan Sebelumnya?"',
    quote_en: 'How to Answer: "Why Did You Leave Your Previous Company?"',
    meaning:
      "Kunci Utama: Jawab dengan tenang, singkat, tanpa menjelekkan kantor lama, lalu langsung belokkan pembicaraan ke kesiapan kamu bekerja (Immediately Available) dan pencapaian kamu.",
    meaning_en:
      "Key Strategy: Keep it calm, brief, and objective without badmouthing your former employer, then pivot immediately to your past results and zero-notice availability.",
    reply:
      '"Perusahaan sebelumnya melakukan restrukturisasi organisasi dan efisiensi divisi pada kuartal ini sehingga posisi saya beserta beberapa rekan tim ikut terdampak. Sisi positifnya, seluruh tanggung jawab proyek saya telah diserahterimakan dengan baik, dan saat ini saya berstatus Immediately Available sehingga bisa langsung berkontribusi penuh di posisi ini tanpa perlu menunggu one-month notice."',
    reply_en:
      '"My previous company underwent organizational restructuring and division-wide efficiency cuts this quarter, which impacted my role along with several teammates. On the bright side, all of my projects were handed over cleanly, and I am now immediately available to contribute from day one without a one-month notice period."',
  },
];

export const INITIAL_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "chk-1",
    phase: "Minggu 1: Rem Tangan Dulu!",
    phase_en: "Week 1: Hit the Brakes First!",
    title: "Jangan Mau Disuruh Tulis Surat Resign Kalau Sebenernya Di-Layoff",
    title_en: "Never Sign a Voluntary Resignation Letter If You Are Being Laid Off",
    desc: "Ini jebakan paling klasik. Pastikan dokumennya tertulis Surat Pemberitahuan PHK atau Perjanjian Bersama (PB), bukan pengunduran diri sukarela biar pesangon & JKP 6 bulan kamu aman.",
    desc_en:
      "Make sure the document is an official Termination Notice or Mutual Agreement (PB), never a voluntary resignation, so your severance and 6-month JKP cash benefits stay protected.",
    done: true,
  },
  {
    id: "chk-2",
    phase: "Minggu 1: Rem Tangan Dulu!",
    phase_en: "Week 1: Hit the Brakes First!",
    title: "Selamatkan Slip Gaji, Kontrak, & Bukti Sisa Cuti ke HP Pribadi",
    title_en: "Back Up Payslips, Employment Contract & Leave Balances to Your Personal Device",
    desc: "Sebelum akun email kantor dan HRIS kamu tiba-tiba ke-lock pas kelar meeting, download semua PDF slip gaji 6 bulan terakhir dan kontrak kerja kamu.",
    desc_en:
      "Before your work email and HRIS portal get locked after the meeting, download your last 6 months of PDF payslips, contract, and remaining leave balance.",
    done: true,
  },
  {
    id: "chk-3",
    phase: "Minggu 2: Cairin Hak Negara",
    phase_en: "Week 2: Secure Statutory Benefits",
    title: "Tagih Tanda Terima Laporan PHK Disnaker dari HR",
    title_en: "Request the Disnaker Termination Report Receipt from HR",
    desc: "Buat nyairin uang saku JKP BPJS Ketenagakerjaan, kamu wajib punya bukti PHK plus tanda terima laporan PHK dari Disnaker atau Akta Perjanjian Bersama.",
    desc_en:
      "To claim JKP BPJS Ketenagakerjaan monthly cash benefits, you need formal proof of termination plus the Manpower Office (Disnaker) report receipt or signed Mutual Agreement.",
    done: false,
  },
  {
    id: "chk-4",
    phase: "Minggu 2: Cairin Hak Negara",
    phase_en: "Week 2: Secure Statutory Benefits",
    title: "Klaim Uang Saku JKP (60% Gaji x 6 Bulan) di Portal SIAPkerja",
    title_en: "Claim Your JKP Cash Benefit (60% Wage x 6 Months) on SIAPkerja",
    desc: "Gas buka jkp.go.id sebelum lewat 6 bulan sejak PHK. Lumayan banget dapet cash bulanan sama kursus gratis buat nambah amunisi portofolio.",
    desc_en:
      "Submit your claim on jkp.go.id within 6 months of termination to receive monthly cash benefits and free job-training access.",
    done: false,
  },
  {
    id: "chk-5",
    phase: "Minggu 3 - 4: Mode Bertahan Hidup",
    phase_en: "Weeks 3 - 4: Cashflow Defense Mode",
    title: "Pisahin Rekening Pesangon dari Rekening Jajan Kopi & Paylater",
    title_en: "Separate Your Severance Fund from Your Daily Spending Account",
    desc: "Pecah dana pesangon jadi pos biaya hidup bulanan. Jangan gatel dipake lunasin cicilan bunga rendah sekaligus kalau belum dapet offering baru.",
    desc_en:
      "Park your severance in a separate account without QRIS/debit card access and transfer a fixed monthly survival budget to your daily account.",
    done: false,
  },
  {
    id: "chk-6",
    phase: "Minggu 3 - 4: Mode Bertahan Hidup",
    phase_en: "Weeks 3 - 4: Cashflow Defense Mode",
    title: "Poles CV & Berburu Loker Jalur Orang Dalem",
    title_en: "Polish Your ATS CV & Tap Into Internal Referral Networks",
    desc: "Ga usah malu pasang status Open to Work atau japri temen komunitas. Kena efisiensi itu masalah bisnis kantor, bukan karena skill kamu jelek!",
    desc_en:
      "Do not hesitate to reach out to former colleagues for internal referrals. Being impacted by company restructuring reflects business conditions, not your capabilities.",
    done: false,
  },
];

export function formatRupiah(num: number): string {
  const clean = Math.max(0, Math.round(Number(num) || 0));
  return "Rp " + clean.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function getBulanUP(tahunMasaKerja: number): number {
  const t = Math.max(0, Math.floor(Number(tahunMasaKerja) || 0));
  if (t < 1) return 1;
  if (t < 2) return 2;
  if (t < 3) return 3;
  if (t < 4) return 4;
  if (t < 5) return 5;
  if (t < 6) return 6;
  if (t < 7) return 7;
  if (t < 8) return 8;
  return 9;
}

export function getBulanUPMK(tahunMasaKerja: number): number {
  const t = Math.max(0, Math.floor(Number(tahunMasaKerja) || 0));
  if (t < 3) return 0;
  if (t < 6) return 2;
  if (t < 9) return 3;
  if (t < 12) return 4;
  if (t < 15) return 5;
  if (t < 18) return 6;
  if (t < 21) return 7;
  if (t < 24) return 8;
  return 10;
}

export function sanitizeSensitiveText(text: string): string {
  return String(text || "")
    .replace(/\bPT\.?\s+[A-Z][a-zA-Z0-9\s]{2,25}/g, "[Perusahaan Disamarkan] ")
    .replace(/\b(Pak|Bu|Ibu|Bapak|Sdr)\s+[A-Z][a-z]{2,15}\b/g, "[Oknum Manajemen Disamarkan]")
    .replace(/\b(HRD\s+bernama\s+[A-Z][a-z]+)\b/gi, "oknum HRD")
    .replace(/\b(penipu|maling|bangsat|anjing|bajingan)\b/gi, "[kata disensor]");
}

export function detectContentRisk(text: string): string[] {
  const raw = String(text || "");
  const issues: string[] = [];
  if (/\bPT\.?\s+[A-Z]/i.test(raw)) {
    issues.push("Menyebut nama spesifik PT (disarankan pakai samaran industri agar aman UU ITE)");
  }
  if (/\b(Pak|Bu|Ibu|Bapak)\s+[A-Z][a-z]+/.test(raw) || /HRD\s+bernama/i.test(raw)) {
    issues.push("Menyebut nama individu tertentu (potensi doxing)");
  }
  if (/\b(biaya\s+admin|transfer\s+uang|uang\s+seragam|uang\s+training|tebus\s+materai)\b/i.test(raw)) {
    issues.push("Terdeteksi frasa pungutan biaya/pungli (indikasi loker scam)");
  }
  if (/\b(penipu|maling|korupsi|rampok)\b/i.test(raw)) {
    issues.push("Mengandung tuduhan pidana langsung yang berisiko delik Pasal 27A UU ITE");
  }
  return issues;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === "undefined") return false;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}
