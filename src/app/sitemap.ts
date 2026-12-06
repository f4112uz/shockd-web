import type { MetadataRoute } from "next";
import { PAGE_PATHS, SITE_URL } from "@/lib/routes";
import type { PageId } from "@/types/shockd";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = Object.entries(PAGE_PATHS) as Array<[PageId, string]>;
  return entries.map(([pageId, path]) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: pageId === "cerita" || pageId === "loker" || pageId === "talent-pool" ? "daily" : "weekly",
    priority: pageId === "beranda" ? 1 : pageId === "kalkulator" || pageId === "cv-ats" || pageId === "cerita" ? 0.9 : 0.8,
  }));
}
