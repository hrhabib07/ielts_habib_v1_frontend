import type { Metadata } from "next";
import { DownloadClient } from "@/src/features/release/components/DownloadClient";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Add GAMLISH to Your Home Screen - GAMLISH",
  description:
    "GAMLISH runs in the browser. Add it to your home screen. No app store download.",
  path: "/download",
});

export default function DownloadPage() {
  return <DownloadClient />;
}
