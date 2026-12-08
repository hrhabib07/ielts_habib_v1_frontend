import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const PRODUCTION_API =
  "https://ieltshabibv1backend-production.up.railway.app/api";
const PRODUCTION_APP_URL = "https://www.gamlish.com";

/** This package folder. Parent `ielts_habib_v1` also has a lockfile (backend). */
const frontendRoot = path.dirname(fileURLToPath(import.meta.url));

function resolveUpstreamApiBase(): string {
  const raw =
    process.env.API_UPSTREAM_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:5000/api";
  }
  return PRODUCTION_API;
}

const apiBase = resolveUpstreamApiBase();
const apiOrigin = apiBase.replace(/\/api\/?$/, "");

const nextConfig: NextConfig = {
  outputFileTracingRoot: frontendRoot,
  turbopack: {
    root: frontendRoot,
  },
  /** Keep scheduled blog markdown available if any route still reads content/blog. */
  outputFileTracingIncludes: {
    "/blog": ["./content/blog/**/*", "./lib/blog/**/*"],
    "/blog/[slug]": ["./content/blog/**/*", "./lib/blog/**/*"],
    "/sitemap.xml": ["./lib/blog/**/*"],
  },
  /**
   * Production public URL fallbacks when Vercel env was only set on Preview.
   * JWT_SECRET remains optional (sync can validate via Railway API).
   */
  env:
    process.env.NODE_ENV === "production"
      ? {
          NEXT_PUBLIC_API_BASE_URL:
            process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || PRODUCTION_API,
          NEXT_PUBLIC_APP_URL:
            process.env.NEXT_PUBLIC_APP_URL?.trim() || PRODUCTION_APP_URL,
        }
      : {},
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/api/backend/health", destination: `${apiOrigin}/health` },
        { source: "/api/backend/:path*", destination: `${apiBase}/:path*` },
      ],
    };
  },
  async redirects() {
    return [
      // Retired test/demo funnels → live guest play / checkout.
      { source: "/demo", destination: "/register?next=/player", permanent: false },
      { source: "/demo/:path*", destination: "/register?next=/player", permanent: false },
      { source: "/pricing/demo", destination: "/pricing", permanent: false },
      { source: "/pricing/demo/:path*", destination: "/pricing", permanent: false },
      { source: "/checkout/demo", destination: "/checkout", permanent: false },
      { source: "/checkout/demo/:path*", destination: "/checkout", permanent: false },
      { source: "/player/mission-zero", destination: "/register?next=/player", permanent: false },
      { source: "/player/mission-zero-test", destination: "/register?next=/player", permanent: false },
      {
        source: "/dashboard/admin/demo-feedback",
        destination: "/dashboard/admin/conversion-funnel",
        permanent: false,
      },
      {
        source: "/dashboard/admin/demo-conversion",
        destination: "/dashboard/admin/conversion-funnel",
        permanent: false,
      },
      {
        source: "/score-guarantee",
        destination: "/",
        permanent: true,
      },
      {
        source: "/profile/score-guarantee",
        destination: "/profile",
        permanent: true,
      },
      {
        source: "/how-it-works",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/test-landing",
        destination: "/",
        permanent: true,
      },
      {
        source: "/nickname",
        destination: "/username",
        permanent: false,
      },
      {
        source: "/claim-username",
        destination: "/username",
        permanent: false,
      },
      {
        source: "/choose-username",
        destination: "/username",
        permanent: false,
      },
      {
        source: "/set-username",
        destination: "/username",
        permanent: false,
      },
      // Retired IELTS Reading SEO landings → current English Foundations SEO
      {
        source: "/ielts-reading-matching-headings",
        destination: "/english-foundations-missions-gamlish",
        permanent: true,
      },
      {
        source: "/best-ielts-reading-modules-platform-bangladesh",
        destination: "/gamified-english-learning-bangladesh",
        permanent: true,
      },
      {
        source: "/game-of-english-gamlish-ielts",
        destination: "/game-of-english-gamlish",
        permanent: true,
      },
      {
        source: "/game-of-ielts-reading-writing-gamlish",
        destination: "/english-foundations-missions-gamlish",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
