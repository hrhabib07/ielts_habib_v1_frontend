"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getChatMissionState } from "@/src/lib/api/chatMission";
import { getDecodedTokenClient, hydrateAccessTokenFromCookie } from "@/src/lib/auth";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

type Gate = "checking" | "allow" | "hide";

/**
 * Hides January outliers (weakness, labs, etc.) from release learners who never used camp.
 * Learners with legacyCampAccess keep the page.
 */
export function ReleaseOutlierGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [gate, setGate] = useState<Gate>(RELEASE_V2_UI_ENABLED ? "checking" : "allow");

  useEffect(() => {
    if (!RELEASE_V2_UI_ENABLED) return;
    let cancelled = false;
    (async () => {
      if (!getDecodedTokenClient()) await hydrateAccessTokenFromCookie();
      if (!getDecodedTokenClient()) return "hide" as const;
      const state = await getChatMissionState();
      return state.legacyCampAccess ? ("allow" as const) : ("hide" as const);
    })()
      .catch(() => "hide" as const)
      .then((next) => {
        if (cancelled) return;
        setGate(next);
        if (next === "hide") router.replace("/player");
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (gate === "allow") return <>{children}</>;
  return (
    <div className="flex min-h-[60dvh] items-center justify-center" aria-busy>
      <span className="size-9 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" aria-hidden />
    </div>
  );
}
