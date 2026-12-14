export type Lang = "id" | "en";
export type Theme = "light" | "dark";

export type PageId =
  | "beranda"
  | "kalkulator"
  | "runway"
  | "kamus-hr"
  | "cv-ats"
  | "panduan"
  | "komunitas-waitlist"
  | "cerita"
  | "loker"
  | "talent-pool"
  | "hukum"
  | "guidelines"
  | "uu-naker"
  | "faq"
  | "kontak"
  | "privasi"
  | "ketentuan";

export type GatedModalTarget = "story" | "job" | "talent" | "comment" | "account";

export interface SpillUser {
  email: string;
  username: string;
}

export interface StoryComment {
  id: string;
  author: string;
  vibe: string;
  time: string;
  text: string;
}

export interface StoryReactions {
  like: number;
  love: number;
  laugh: number;
  hug: number;
}

export interface StoryUserReactions {
  like: boolean;
  love: boolean;
  laugh: boolean;
  hug: boolean;
}

export interface StoryItem {
  id: string;
  username: string;
  role: string;
  category: string;
  title: string;
  body: string;
  supportCount: number;
  supported: boolean;
  reactions: StoryReactions;
  userReactions: StoryUserReactions;
  comments: StoryComment[];
  isPlaceholder: boolean;
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  dept: string;
  location: string;
  referrer: string;
  notes: string;
  isPlaceholder: boolean;
}

export interface TalentItem {
  id: string;
  name: string;
  role: string;
  dept: string;
  pref: string;
  skills: string;
  bio: string;
  isPlaceholder: boolean;
}

export interface ChecklistItem {
  id: string;
  phase: string;
  phase_en: string;
  title: string;
  title_en: string;
  desc: string;
  desc_en: string;
  done: boolean;
}

export interface HrDecoderItem {
  badge: string;
  badge_en: string;
  quote: string;
  quote_en: string;
  meaning: string;
  meaning_en: string;
  reply: string;
  reply_en: string;
}

export interface LaborLawArticle {
  id: string;
  cat: "kontrak" | "prosedur" | "pesangon";
  catLabel: string;
  catLabelEn: string;
  source: string;
  url: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
}

export interface CvFormState {
  name: string;
  role: string;
  email: string;
  phone: string;
  city: string;
  summary: string;
  expCompany: string;
  expTitle: string;
  expPeriod: string;
  expBullets: string;
  edu: string;
  avail: string;
  skills: string;
}

export interface TalentPrefill {
  name: string;
  role: string;
  pref: string;
  skills: string;
  bio: string;
}

export interface JobDetailModalData {
  kind: "fast-track" | "job" | "talent";
  title: string;
  subtitle: string;
  meta?: string;
  bodyTitle: string;
  body: string;
  footerNote: string;
}

export interface ReportTarget {
  storyId: string;
  title: string;
  targetType?: "story" | "job" | "talent" | "comment";
}
