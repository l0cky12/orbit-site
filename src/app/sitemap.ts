import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { docsNav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = docsNav.flatMap((group) => group.items.map((item) => item.href));
  return ["/", ...docs].map((path) => ({ url: `${siteUrl}${path}` }));
}
