import type { Metadata } from "next";
import { PlacementClient } from "@/src/features/placement/components/PlacementClient";

export const metadata: Metadata = {
  title: "Find your English level · Gamlish",
  robots: { index: false, follow: false },
};

export default function PlacementPage() {
  return <PlacementClient />;
}
