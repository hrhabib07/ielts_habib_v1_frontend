import type { Metadata } from "next";
import { AdvancedDiagnosticClient } from "@/src/features/placement/components/AdvancedDiagnosticClient";

export const metadata: Metadata = {
  title: "Advanced English check · GAMLISH",
  robots: { index: false, follow: false },
};

export default function AdvancedPlacementPage() {
  return <AdvancedDiagnosticClient />;
}
