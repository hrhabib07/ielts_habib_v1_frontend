import apiClient from "@/src/lib/api-client";
import { getAccessToken } from "@/src/lib/auth";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { habitSnapshotForSync, markHabitSynced } from "@/src/features/habit/lib/habitStore";

/** Milestone-only sync. Never call per answer. */
export async function syncHabitDailySummary(): Promise<void> {
  if (!RELEASE_V2_UI_ENABLED || !getAccessToken()) return;
  const snapshot = habitSnapshotForSync();
  try {
    await apiClient.post("/learner-progress/me/daily-summary", snapshot);
    markHabitSynced();
  } catch {
    /* local progress still valid */
  }
}

export async function syncHabitLevelComplete(level: number): Promise<void> {
  if (!RELEASE_V2_UI_ENABLED || !getAccessToken()) return;
  const snapshot = habitSnapshotForSync();
  try {
    await apiClient.post("/learner-progress/me/level-complete", { ...snapshot, level });
    markHabitSynced();
  } catch {
    /* ignore */
  }
}
