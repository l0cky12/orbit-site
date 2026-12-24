import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/docs", "/docs/install", "/docs/architecture", "/docs/skills", "/docs/security"];
  return routes.map((route) => ({
    url: `https://orbit-site.vercel.app${route}`,
    lastModified: new Date("2026-12-24"),
  }));
}
