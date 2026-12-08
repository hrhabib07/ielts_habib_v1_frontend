import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Verify a GAMLISH Certificate - GAMLISH",
  description: "Check that a GAMLISH certificate is real by entering its certificate ID.",
  path: "/verify",
});

export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
