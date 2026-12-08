import type { Metadata } from "next";
import { getCurrentUser } from "@/src/lib/auth-server";
import { getPublicPricing, type PublicPricing } from "@/src/lib/api/pricing";
import { PricingContent } from "./PricingContent";
import { JsonLdScript } from "@/src/components/seo/JsonLdScript";
import { buildMetadata } from "@/src/lib/seo/build-metadata";
import { courseAdvancedNode } from "@/src/lib/seo/schema-nodes";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Pricing: Levels 1-10 Free, Advanced Levels 11-21 - GAMLISH",
  description:
    "Levels 1-10 are free. Advanced Levels 11-21 (pre-order) cost ৳590 within 7 days of account creation, then ৳690. Certificate only ৳500. Pay by bKash.",
  path: "/pricing",
});
export default async function PricingPage() {
  const initialUser = await getCurrentUser();

  let initialPricing: PublicPricing | null = null;
  try {
    initialPricing = await getPublicPricing();
  } catch {
    initialPricing = null;
  }

  return (
    <>
      <JsonLdScript nodes={[courseAdvancedNode()]} />
      <PricingContent initialUser={initialUser} initialPricing={initialPricing} />
    </>
  );
}
