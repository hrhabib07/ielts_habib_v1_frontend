import type { Metadata } from "next";
import { getCurrentUser } from "@/src/lib/auth-server";
import { getPublicPricing, type PublicPricing } from "@/src/lib/api/pricing";
import { GAMLISH_CANONICAL_ORIGIN } from "@/lib/gamlish-canonical";
import { PricingContent } from "./PricingContent";

export const dynamic = "force-dynamic";

const pricingUrl = `${GAMLISH_CANONICAL_ORIGIN}/pricing`;

const PRICING_TITLE = "GAMLISH Pricing: Levels 1-10 Free, Advanced Levels 11-21";
const PRICING_DESCRIPTION =
  "Levels 1-10 are free. Tense Graduation Certificate + Advanced Levels 11-21 for ৳590 within 7 days, then ৳690. Certificate only ৳500. Pay by bKash 01612098484.";

export const metadata: Metadata = {
  title: { absolute: PRICING_TITLE },
  description: PRICING_DESCRIPTION,
  alternates: { canonical: pricingUrl },
  openGraph: {
    title: PRICING_TITLE,
    description: PRICING_DESCRIPTION,
    url: pricingUrl,
    type: "website",
    siteName: "GAMLISH",
    locale: "bn_BD",
  },
  twitter: {
    card: "summary",
    title: PRICING_TITLE,
    description: PRICING_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};
export default async function PricingPage() {
  const initialUser = await getCurrentUser();

  let initialPricing: PublicPricing | null = null;
  try {
    initialPricing = await getPublicPricing();
  } catch {
    initialPricing = null;
  }

  return (
    <PricingContent initialUser={initialUser} initialPricing={initialPricing} />
  );
}
