import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildMetadata } from "@/src/lib/seo/build-metadata";
import { HomeFaqJsonLd } from "@/src/components/seo/HomeFaqJsonLd";
import { JsonLdScript } from "@/src/components/seo/JsonLdScript";
import { courseFreeNode } from "@/src/lib/seo/schema-nodes";
import { HomeHero } from "@/src/components/home/HomeHero";
import {
  getBearerTokenFromCookie,
  getCurrentUser,
} from "@/src/lib/auth-server";
import { resolveHomeEntryRedirect } from "@/src/lib/home-entry-redirect";

/**
 * Signed-in visits leave before the guest homepage renders.
 * Middleware does the same redirect when it runs. This page check stays
 * so a student still leaves even if middleware does not run.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "GAMLISH - The Game of English: Grammar Before IELTS, Levels 1-10 Free",
  description:
    "Fix your English grammar before IELTS: 21 game levels in Bangla and English. Levels 1-10 are free. Made by IELTS instructor Md Habibur Rahman.",
  path: "/",
});

export default async function HomePage() {
  const initialUser = await getCurrentUser();
  if (initialUser) {
    const token = await getBearerTokenFromCookie();
    const destination = await resolveHomeEntryRedirect({
      role: initialUser.role,
      token,
    });
    if (destination) redirect(destination);
  }

  return (
    <>
      <HomeFaqJsonLd />
      <JsonLdScript nodes={[courseFreeNode()]} />
      <HomeHero />
    </>
  );
}
