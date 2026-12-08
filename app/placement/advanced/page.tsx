import type { Metadata } from "next";
import { AdvancedDiagnosticClient } from "@/src/features/placement/components/AdvancedDiagnosticClient";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Advanced English Check - GAMLISH",
  description:
    "Optional advanced check after the GAMLISH placement test. Sign in with Google first.",
  path: "/placement/advanced",
  noindex: true,
});

export default function AdvancedPlacementPage() {
  return <AdvancedDiagnosticClient />;
}
