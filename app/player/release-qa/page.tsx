import type { Metadata } from "next";
import { ReleaseQaClient } from "@/src/features/release/components/ReleaseQaClient";

export const metadata: Metadata = {
  title: "Release QA · Gamlish",
  robots: { index: false, follow: false },
};

export default function ReleaseQaPage() {
  return <ReleaseQaClient />;
}
