import type { Metadata } from "next";
import { SITE_URL } from "@/lib/gamlish-canonical";

export const OG_SITE_NAME = "GAMLISH - The Game of English";

export type BuildMetadataInput = {
  title: string;
  description: string;
  /** Path beginning with `/`. Use `/` for the homepage. */
  path: string;
  /** Only a real 1200x630 asset. Omit when none exists. */
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  locale?: string;
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: readonly string[];
};

/** Absolute canonical. Homepage keeps a trailing slash. Other paths do not. */
export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

/** Inner pages end with ` - GAMLISH`. The home title keeps the full brand lockup. */
export function innerPageTitle(title: string): string {
  const cleaned = title.replace(/\s*\|\s*/g, " - ").replace(/\s+/g, " ").trim();
  if (cleaned.endsWith(" - GAMLISH")) return cleaned;
  if (cleaned.startsWith("GAMLISH - The Game of English")) return cleaned;
  return `${cleaned} - GAMLISH`;
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const url = canonicalUrl(input.path);
  const images = input.image ? [{ url: input.image }] : undefined;
  const openGraphBase = {
    title: input.title,
    description: input.description,
    url,
    siteName: OG_SITE_NAME,
    locale: input.locale ?? "bn_BD",
    ...(images ? { images } : {}),
  };

  const openGraph: Metadata["openGraph"] =
    input.type === "article"
      ? {
          ...openGraphBase,
          type: "article",
          ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
          ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
        }
      : {
          ...openGraphBase,
          type: "website",
        };

  return {
    title: { absolute: input.title },
    description: input.description,
    ...(input.keywords ? { keywords: [...input.keywords] } : {}),
    alternates: { canonical: url },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      ...(input.image ? { images: [input.image] } : {}),
    },
    robots: input.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}
