import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LevelStepPage } from "@/src/features/learner/components/LevelPages";
import { isPlayableLevelId } from "@/src/features/learner/lib/levelCatalog";

export const metadata: Metadata = {
  title: "Level · Gamlish",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ levelId: string; stepId: string }> };

export default async function LevelStepRoute({ params }: Params) {
  const { levelId, stepId } = await params;
  if (levelId === "level-1") redirect(`/player/mission-1/${encodeURIComponent(stepId)}`);
  if (!isPlayableLevelId(levelId)) notFound();
  return (
    <Suspense fallback={null}>
      <LevelStepPage levelId={levelId} stepId={stepId} />
    </Suspense>
  );
}
