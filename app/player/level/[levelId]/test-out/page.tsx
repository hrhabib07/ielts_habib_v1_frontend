import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestOutClient } from "@/src/features/placement/components/TestOutClient";
import type { SourceLevelNumber } from "@/src/features/final-test/lib/reuseFromLevels";

type Props = {
  params: Promise<{ levelId: string }>;
  searchParams: Promise<{ start?: string }>;
};

function parseLevel(levelId: string): SourceLevelNumber | null {
  const match = /^level-([1-9])$/.exec(levelId);
  if (!match) return null;
  return Number(match[1]) as SourceLevelNumber;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { levelId } = await params;
  const level = parseLevel(levelId);
  return {
    title: level ? `Level ${level} Test-Out · Gamlish` : "Test-Out · Gamlish",
    robots: { index: false, follow: false },
  };
}

export default async function TestOutPage({ params, searchParams }: Props) {
  const { levelId } = await params;
  const { start } = await searchParams;
  const level = parseLevel(levelId);
  if (!level) notFound();
  return <TestOutClient level={level} autoStart={start === "1"} />;
}
