import type { Metadata } from "next";
import { Level10BossClient } from "@/src/features/release/components/Level10BossClient";

export const metadata: Metadata = {
  title: "Level 10 · Tense Graduation · Gamlish",
  robots: { index: false, follow: false },
};

export default function Level10Page() {
  return <Level10BossClient />;
}
