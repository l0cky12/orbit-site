import type { Metadata } from "next";
import { site } from "@/lib/site";

// Vercel sets this on every deployment, previews included. The fallback covers builds outside Vercel.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || "orbit-site-seven.vercel.app";

export const siteUrl = `https://${productionHost}`;

export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Orbit. Your agents live on this machine.",
};

type PageMetadata = {
  path: `/${string}`;
  title?: string;
  description?: string;
};

/** Next.js merges metadata shallowly, so every page sets its own complete social tags. */
export function pageMetadata({ path, title, description = site.description }: PageMetadata): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : site.title;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
