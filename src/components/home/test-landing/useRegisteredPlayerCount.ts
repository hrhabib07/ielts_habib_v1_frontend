"use client";

import { useEffect, useState } from "react";
import { loadRegisteredStudentCount } from "@/src/components/pricing/PaidLearnersProofChip";
import { resolvePlayersPlayingCount } from "@/src/lib/demo-social-proof";

/** Live registered-player count, never below the public proof floor. */
export function useRegisteredPlayerCount(): number {
  const [count, setCount] = useState(() => resolvePlayersPlayingCount(null));

  useEffect(() => {
    let alive = true;
    void loadRegisteredStudentCount().then((n) => {
      if (alive) setCount(n);
    });
    return () => {
      alive = false;
    };
  }, []);

  return count;
}
