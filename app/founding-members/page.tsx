import type { Metadata } from "next";
import { FoundingMembersWallContent } from "@/src/components/founding-member/FoundingMembersWallContent";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Founders Wall - GAMLISH",
  description:
    "Wall for learners who joined GAMLISH early. This page is not part of the public product story.",
  path: "/founding-members",
  noindex: true,
});

export default function FoundingMembersPage() {
  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-background">
      <FoundingMembersWallContent />
    </main>
  );
}
