import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPacks } from "@/lib/packs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/features",
    "/customize",
    "/works-with",
    "/store",
    "/download",
    "/docs",
    "/changelog",
    "/faq",
    "/privacy",
    "/terms",
    "/refunds",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: route === "" || route === "/store" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/store" || route === "/download" ? 0.9 : 0.7,
  }));

  const packRoutes = getAllPacks().map((pack) => ({
    url: `${siteConfig.url}/store/${pack.slug}`,
    lastModified: new Date(pack.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...packRoutes];
}
