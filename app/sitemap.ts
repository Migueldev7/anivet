import type { MetadataRoute } from "next";
import { pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anivet.com.pt";
  return pages.flatMap((path) => [
    { url: `${base}${path === "/" ? "" : path}`, lastModified: new Date("2026-11-26") },
    { url: `${base}/en${path === "/" ? "" : path}`, lastModified: new Date("2026-11-26") },
  ]);
}
