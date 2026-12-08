import type { Metadata } from "next";
import { PrivacyContent } from "../privacy/PrivacyContent";
import { PRIVACY_SEO } from "@/src/lib/privacy-page-copy";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy - GAMLISH",
  description: PRIVACY_SEO.description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <PrivacyContent />;
}
