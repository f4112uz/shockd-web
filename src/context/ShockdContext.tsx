"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { INITIAL_JOBS, INITIAL_STORIES, INITIAL_TALENTS } from "@/data/content";
import { getAuthClient, signOutAuth } from "@/lib/authClient";
import { I18N, PAGE_TITLES } from "@/data/i18n";
import { pageToPath, pathToPage, VALID_PAGE_IDS } from "@/lib/routes";
import type {
  GatedModalTarget,
  JobDetailModalData,
  JobItem,
  Lang,
  PageId,
  ReportTarget,
  SpillUser,
  StoryItem,
  TalentItem,
  TalentPrefill,
  Theme,
} from "@/types/shockd";

interface ShockdContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof I18N)["id"] | (typeof I18N)["en"];
  theme: Theme;
  toggleTheme: () => void;
  activePage: PageId;
  switchPage: (page: PageId) => void;
  pageTitle: string;
  spillUser: SpillUser | null;
  authEmail: string | null;
  saveSpillUser: (user: SpillUser) => void;
  clearSpillUser: () => void;
  stories: StoryItem[];
  setStories: React.Dispatch<React.SetStateAction<StoryItem[]>>;
  jobs: JobItem[];
  setJobs: React.Dispatch<React.SetStateAction<JobItem[]>>;
  talents: TalentItem[];
  setTalents: React.Dispatch<React.SetStateAction<TalentItem[]>>;
  lastCalculatedSeverance: number;
  setLastCalculatedSeverance: (val: number) => void;
  signUpTarget: GatedModalTarget | null;
  setSignUpTarget: (target: GatedModalTarget | null) => void;
  activeFormModal: GatedModalTarget | null;
  setActiveFormModal: (target: GatedModalTarget | null) => void;
  openGatedModal: (target: GatedModalTarget) => void;
  switchMemberAccount: (fromTarget: GatedModalTarget) => void;
  signOutMember: () => void;
  jobDetail: JobDetailModalData | null;
  setJobDetail: (detail: JobDetailModalData | null) => void;
  reportTarget: ReportTarget | null;
  setReportTarget: (target: ReportTarget | null) => void;
  talentPrefill: TalentPrefill | null;
  setTalentPrefill: (prefill: TalentPrefill | null) => void;
  storyNotice: string | null;
  setStoryNotice: (msg: string | null) => void;
  jobNotice: string | null;
  setJobNotice: (msg: string | null) => void;
  talentNotice: string | null;
  setTalentNotice: (msg: string | null) => void;
}

const ShockdContext = createContext<ShockdContextValue | null>(null);

export function ShockdProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const activePage = pathToPage(pathname);

  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [spillUser, setSpillUser] = useState<SpillUser | null>(null);
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [stories, setStories] = useState<StoryItem[]>(INITIAL_STORIES);
  const [jobs, setJobs] = useState<JobItem[]>(INITIAL_JOBS);
  const [talents, setTalents] = useState<TalentItem[]>(INITIAL_TALENTS);
  const [lastCalculatedSeverance, setLastCalculatedSeverance] = useState<number>(72380952);
  const [signUpTarget, setSignUpTarget] = useState<GatedModalTarget | null>(null);
  const [activeFormModal, setActiveFormModal] = useState<GatedModalTarget | null>(null);
  const [jobDetail, setJobDetail] = useState<JobDetailModalData | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget | null>(null);
  const [talentPrefill, setTalentPrefill] = useState<TalentPrefill | null>(null);
  const [storyNotice, setStoryNotice] = useState<string | null>(null);
  const [jobNotice, setJobNotice] = useState<string | null>(null);
  const [talentNotice, setTalentNotice] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Google sign-in session (Supabase Auth). The public username is stored per email in this browser.
  useEffect(() => {
    try {
      localStorage.removeItem("shockd_spill_user");
    } catch {
      // Ignore storage errors
    }
    const client = getAuthClient();
    if (!client) return;

    const applySession = (email: string | null) => {
      setAuthEmail(email);
      if (!email) {
        setSpillUser(null);
        return;
      }
      let username = "";
      try {
        const map = JSON.parse(localStorage.getItem("shockd_usernames") || "{}");
        username = typeof map[email] === "string" ? map[email] : "";
      } catch {
        // Ignore storage errors
      }
      setSpillUser(username ? { email, username } : null);

      let pending: GatedModalTarget | null = null;
      try {
        pending = localStorage.getItem("shockd_pending_target") as GatedModalTarget | null;
        localStorage.removeItem("shockd_pending_target");
      } catch {
        // Ignore storage errors
      }
      if (pending) {
        if (!username) setSignUpTarget(pending);
        else if (pending !== "comment" && pending !== "account") setActiveFormModal(pending);
      }
    };

    client.auth.getSession().then(({ data }) => applySession(data.session?.user?.email?.toLowerCase() ?? null));
    const { data: sub } = client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
        applySession(session?.user?.email?.toLowerCase() ?? null);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {

    const syncLegacyHash = () => {
      if (window.location.pathname !== "/") return;
      const hash = window.location.hash.replace(/^#/, "") as PageId;
      if (hash && hash !== "beranda" && VALID_PAGE_IDS.has(hash)) {
        router.replace(pageToPath(hash));
      }
    };
    syncLegacyHash();
    window.addEventListener("hashchange", syncLegacyHash);

    Promise.allSettled([
      fetch("/api/spill").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/jobs").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/talents").then((r) => (r.ok ? r.json() : null)),
    ]).then(([spillRes, jobsRes, talentsRes]) => {
      if (spillRes.status === "fulfilled" && Array.isArray(spillRes.value?.stories) && spillRes.value.stories.length) {
        let savedReactions: Record<string, Partial<StoryItem["userReactions"]>> = {};
        try {
          savedReactions = JSON.parse(localStorage.getItem("shockd_reactions") || "{}");
        } catch {
          // ignore malformed storage
        }
        const rawComments: Array<Record<string, unknown>> = Array.isArray(spillRes.value?.comments)
          ? spillRes.value.comments
          : [];
        const commentsFor = (storyId: string) =>
          rawComments
            .filter((c) => String(c.story_id) === storyId)
            .map((c) => ({
              id: String(c.id),
              author: `${String(c.author_alias || "@anonim")} • Member`,
              vibe: String(c.vibe_tag || ""),
              time: new Date(String(c.created_at)).toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
              text: String(c.body || ""),
            }));
        const live: StoryItem[] = spillRes.value.stories.map((s: Record<string, unknown>) => ({
          id: String(s.id || ""),
          username: String(s.username || "@anonim"),
          role: String(s.role_alias || ""),
          category: String(s.category || "Strategi Bangkit"),
          title: String(s.title || ""),
          body: String(s.body || ""),
          supportCount: Number(s.hugs_count) || 1,
          supported: false,
          reactions: {
            like: Number(s.likes_count) || 0,
            love: Number(s.loves_count) || 0,
            laugh: Number(s.laughs_count) || 0,
            hug: Number(s.hugs_count) || 0,
          },
          userReactions: {
            like: Boolean(savedReactions[String(s.id)]?.like),
            love: Boolean(savedReactions[String(s.id)]?.love),
            laugh: Boolean(savedReactions[String(s.id)]?.laugh),
            hug: Boolean(savedReactions[String(s.id)]?.hug),
          },
          comments: commentsFor(String(s.id)),
          isPlaceholder: false,
        }));
        setStories([...live, ...INITIAL_STORIES]);
      }

      if (jobsRes.status === "fulfilled" && Array.isArray(jobsRes.value?.jobs) && jobsRes.value.jobs.length) {
        const live: JobItem[] = jobsRes.value.jobs.map((j: Record<string, unknown>) => ({
          id: String(j.id || ""),
          title: String(j.title || ""),
          company: String(j.company || ""),
          dept: String(j.dept || ""),
          location: String(j.location || ""),
          referrer: String(j.referrer_alias || ""),
          notes: String(j.notes || ""),
          isPlaceholder: false,
        }));
        setJobs([...live, ...INITIAL_JOBS]);
      }

      if (talentsRes.status === "fulfilled" && Array.isArray(talentsRes.value?.talents) && talentsRes.value.talents.length) {
        const live: TalentItem[] = talentsRes.value.talents.map((tl: Record<string, unknown>) => ({
          id: String(tl.id || ""),
          name: String(tl.candidate_alias || ""),
          role: String(tl.role_title || ""),
          dept: String(tl.dept || ""),
          pref: String(tl.work_pref || ""),
          skills: String(tl.skills || ""),
          bio: String(tl.bio || ""),
          isPlaceholder: false,
        }));
        setTalents([...live, ...INITIAL_TALENTS]);
      }
    });

    return () => window.removeEventListener("hashchange", syncLegacyHash);
  }, [router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSignUpTarget(null);
        setActiveFormModal(null);
        setJobDetail(null);
        setReportTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const switchPage = useCallback(
    (page: PageId) => {
      if (!VALID_PAGE_IDS.has(page)) return;
      const targetPath = pageToPath(page);
      if (pathname !== targetPath) {
        router.push(targetPath);
      }
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname, router]
  );

  const saveSpillUser = useCallback((user: SpillUser) => {
    setSpillUser(user);
    try {
      const map = JSON.parse(localStorage.getItem("shockd_usernames") || "{}");
      map[user.email] = user.username;
      localStorage.setItem("shockd_usernames", JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const clearSpillUser = useCallback(() => {
    setSpillUser(null);
    setAuthEmail(null);
    signOutAuth().catch(() => undefined);
  }, []);

  const openGatedModal = useCallback(
    (target: GatedModalTarget) => {
      if (!spillUser) {
        setSignUpTarget(target);
        return;
      }
      setActiveFormModal(target);
    },
    [spillUser]
  );

  const switchMemberAccount = useCallback(
    (fromTarget: GatedModalTarget) => {
      clearSpillUser();
      setActiveFormModal(null);
      setSignUpTarget(fromTarget);
    },
    [clearSpillUser]
  );

  const signOutMember = useCallback(() => {
    clearSpillUser();
    setActiveFormModal(null);
    setSignUpTarget(null);
  }, [clearSpillUser]);

  return (
    <ShockdContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: I18N[lang],
        theme,
        toggleTheme,
        activePage,
        switchPage,
        pageTitle: PAGE_TITLES[lang][activePage] || activePage,
        spillUser,
        authEmail,
        saveSpillUser,
        clearSpillUser,
        stories,
        setStories,
        jobs,
        setJobs,
        talents,
        setTalents,
        lastCalculatedSeverance,
        setLastCalculatedSeverance,
        signUpTarget,
        setSignUpTarget,
        activeFormModal,
        setActiveFormModal,
        openGatedModal,
        switchMemberAccount,
        signOutMember,
        jobDetail,
        setJobDetail,
        reportTarget,
        setReportTarget,
        talentPrefill,
        setTalentPrefill,
        storyNotice,
        setStoryNotice,
        jobNotice,
        setJobNotice,
        talentNotice,
        setTalentNotice,
      }}
    >
      {children}
    </ShockdContext.Provider>
  );
}

export function useShockd() {
  const ctx = useContext(ShockdContext);
  if (!ctx) throw new Error("useShockd must be used inside ShockdProvider");
  return ctx;
}
