"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { SHOW_XP_LEADERBOARD } from "@/src/lib/platform-config";

interface LeaderboardMissionNudgeProps {
  isVisible: boolean;
  rank: number | null;
}

/**
 * Soft post-mission strip · never a blocking modal.
 * Shows when learner finished a mission but did not get a rank-climb sheet.
 */
export function LeaderboardMissionNudge(props: LeaderboardMissionNudgeProps) {
  return SHOW_XP_LEADERBOARD ? <LeaderboardMissionNudgeView {...props} /> : null;
}

function LeaderboardMissionNudgeView({
  isVisible,
  rank,
}: LeaderboardMissionNudgeProps) {
  if (!isVisible) return null;

  return (
    <Link
      href="/leaderboard"
      className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-400/35 bg-gradient-to-r from-amber-400/15 to-sky-500/10 px-4 py-3.5 font-bengali transition hover:border-amber-400/55"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-amber-950">
        <Trophy className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-sm font-black text-foreground">
          লিডারবোর্ডে আপনার জায়গা দেখুন
        </span>
        <span className="block text-xs font-semibold text-muted-foreground">
          {rank != null
            ? `এখন আপনার র‍্যাঙ্ক #${rank} · এগিয়ে যেতে থাকুন`
            : "অন্য খেলোয়াড়দের সাথে তুলনা করুন"}
        </span>
      </span>
      <span className="text-xs font-black text-amber-800 dark:text-amber-200">Open</span>
    </Link>
  );
}
