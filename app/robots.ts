import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/gamlish-canonical";

/** Paths that must stay out of search indexes. Rules are identical, so one group is enough. */
const DISALLOW_SENSITIVE = [
  "/api/",
  "/admin/",
  "/dashboard/",
  "/lab",
  "/lab/",
  "/profile/",
  "/onboarding",
  "/onboarding/",
  "/quiz/",
  "/player/",
  "/checkout",
  "/checkout/",
  "/payment/",
  "/auth/",
  "/login",
  "/register",
  "/forgot-password",
  "/verify-otp",
  "/verify-reset-otp",
  "/reset-password",
  "/username",
  "/feedback/",
  "/squad/",
  "/test-landing",
  "/test-landing/",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...DISALLOW_SENSITIVE],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
