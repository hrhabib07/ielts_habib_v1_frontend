import type { Metadata } from "next";
import { PlacementClient } from "@/src/features/placement/components/PlacementClient";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Find Your English Level - GAMLISH",
  description:
    "Sign in with Google, then take the GAMLISH placement test. It builds a personal path through the free levels.",
  path: "/placement",
  noindex: true,
});

export default function PlacementPage() {
  return <PlacementClient />;
}
