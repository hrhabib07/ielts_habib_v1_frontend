import type { MetadataRoute } from "next";
import { getPublishedBlogPosts, isNoindexBlogSlug } from "@/lib/blog-data";
import { PROGRAM_SEO_PAGES } from "@/lib/seo-data";
import { PROGRAM_PAGE_META } from "@/lib/program-page-meta";
import { SITE_URL } from "@/lib/gamlish-canonical";

/** Refresh so newly dated blog posts enter the sitemap without a full redeploy. */
export const revalidate = 300;

const RELEASE_DAY = new Date("2026-12-08T00:00:00.000Z");

const KEPT_SLUGS = new Set([
  "gamlish-ki",
  "khelar-chhole-ingreji-shekha",
  "bangla-medium-ingreji-grammar",
  "ingreji-shekhar-app-bangla",
  "learn-english-by-playing-bangla",
  "gamified-english-learning-bangladesh",
  "english-foundations-levels-gamlish",
]);

/** Public marketing, blog, and legal pages only. No auth, dashboard, API, or player routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/about`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/pricing`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/blog`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/tools`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/tools/listening-spelling`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/verify`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/grammar-before-ielts`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/privacy-policy`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/terms`, lastModified: RELEASE_DAY },
    { url: `${SITE_URL}/refund-policy`, lastModified: RELEASE_DAY },
  ];

  const programmatic: MetadataRoute.Sitemap = PROGRAM_SEO_PAGES.filter((page) => {
    if (!KEPT_SLUGS.has(page.slug)) return false;
    return PROGRAM_PAGE_META[page.slug]?.noindex !== true;
  }).map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: page.lastModified ? new Date(`${page.lastModified}T00:00:00.000Z`) : RELEASE_DAY,
  }));

  const blogPosts: MetadataRoute.Sitemap = getPublishedBlogPosts()
    .filter((post) => !isNoindexBlogSlug(post.slug))
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.updatedAt}T00:00:00.000Z`),
    }));

  return [...staticRoutes, ...programmatic, ...blogPosts];
}
