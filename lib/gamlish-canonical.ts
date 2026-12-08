/**
 * Production hostname for canonicals, Open Graph, sitemap, robots, llms.txt, and JSON-LD.
 * Apex gamlish.com redirects to www. App-relative links in UI still use path-only hrefs.
 */
export const SITE_URL = "https://www.gamlish.com" as const;

export const GAMLISH_CANONICAL_ORIGIN = SITE_URL;

export function gamlishCanonicalUrlForSlug(slug: string): string {
  const trimmed = slug.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${GAMLISH_CANONICAL_ORIGIN}/${trimmed}` : GAMLISH_CANONICAL_ORIGIN;
}

export function gamlishDirectoryCanonicalUrl(): string {
  return `${GAMLISH_CANONICAL_ORIGIN}/directory`;
}
