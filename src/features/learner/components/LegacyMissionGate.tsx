"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getChatMissionState } from "@/src/lib/api/chatMission";
import { getDecodedTokenClient, hydrateAccessTokenFromCookie } from "@/src/lib/auth";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

type Gate = "checking" | "legacy" | "moved";

/**
 * Old mission / camp routes.
 * Release mode: only accounts that already used the camp keep access; new learners go to /player.
 * Outside release: chat Mission 1 live → /player; otherwise the old page shows.
 */
export function LegacyMissionGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [gate, setGate] = useState<Gate>("checking");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!getDecodedTokenClient()) await hydrateAccessTokenFromCookie();
      if (!getDecodedTokenClient()) return "legacy" as const;
      const state = await getChatMissionState();
      if (RELEASE_V2_UI_ENABLED) {
        return state.legacyCampAccess ? ("legacy" as const) : ("moved" as const);
      }
      return state.enabled ? ("moved" as const) : ("legacy" as const);
    })()
      .catch(() => "legacy" as const)
      .then((next) => {
        if (cancelled) return;
        setGate(next);
        if (next === "moved") router.replace("/player");
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (gate === "legacy") return <>{children}</>;
  return (
    <div className="flex min-h-[60dvh] items-center justify-center" aria-busy>
      <span className="size-9 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" aria-hidden />
    </div>
  );
}
