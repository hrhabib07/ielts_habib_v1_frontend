import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LevelMapPage } from "@/src/features/learner/components/LevelPages";
import { isPlayableLevelId } from "@/src/features/learner/lib/levelCatalog";

export const metadata: Metadata = {
  title: "Level · Gamlish",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ levelId: string }> };

export default async function LevelMapRoute({ params }: Params) {
  const { levelId } = await params;
  if (levelId === "level-1") redirect("/player/mission-1");
  if (!isPlayableLevelId(levelId)) notFound();
  return (
    <Suspense fallback={null}>
      <LevelMapPage levelId={levelId} />
    </Suspense>
  );
}
