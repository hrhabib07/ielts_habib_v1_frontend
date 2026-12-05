export const MISSION_BASE = "/player/mission-1";

export const missionHref = (stepId: string) => `${MISSION_BASE}/${stepId}`;

/** In-chat payment (and free unlock for learners who paid before v2). */
export const UNLOCK_HREF = `${MISSION_BASE}/unlock`;

/** Every topic's notes as reading only. */
export const NOTES_HREF = `${MISSION_BASE}/notes`;

export const LEVEL_2_BASE = "/player/level/level-2";
export const LEVEL_3_BASE = "/player/level/level-3";
export const LEVEL_4_BASE = "/player/level/level-4";
export const LEVEL_5_BASE = "/player/level/level-5";
export const LEVEL_6_BASE = "/player/level/level-6";
export const LEVEL_7_BASE = "/player/level/level-7";
export const LEVEL_8_BASE = "/player/level/level-8";
export const LEVEL_9_BASE = "/player/level/level-9";
export const LEVEL_10_BASE = "/player/level/level-10";

export const level2Href = (stepId: string) => `${LEVEL_2_BASE}/${stepId}`;
export const level3Href = (stepId: string) => `${LEVEL_3_BASE}/${stepId}`;
export const level4Href = (stepId: string) => `${LEVEL_4_BASE}/${stepId}`;
export const level5Href = (stepId: string) => `${LEVEL_5_BASE}/${stepId}`;
export const level6Href = (stepId: string) => `${LEVEL_6_BASE}/${stepId}`;
export const level7Href = (stepId: string) => `${LEVEL_7_BASE}/${stepId}`;
export const level8Href = (stepId: string) => `${LEVEL_8_BASE}/${stepId}`;
export const level9Href = (stepId: string) => `${LEVEL_9_BASE}/${stepId}`;
export const level10Href = (stepId: string) => `${LEVEL_10_BASE}/${stepId}`;

export function levelBaseHref(levelId: string): string {
  if (levelId === "level-10") return LEVEL_10_BASE;
  if (levelId === "level-9") return LEVEL_9_BASE;
  if (levelId === "level-8") return LEVEL_8_BASE;
  if (levelId === "level-7") return LEVEL_7_BASE;
  if (levelId === "level-6") return LEVEL_6_BASE;
  if (levelId === "level-5") return LEVEL_5_BASE;
  if (levelId === "level-4") return LEVEL_4_BASE;
  if (levelId === "level-3") return LEVEL_3_BASE;
  if (levelId === "level-2") return LEVEL_2_BASE;
  return MISSION_BASE;
}

export function levelStepHref(levelId: string, stepId: string): string {
  return `${levelBaseHref(levelId)}/${stepId}`;
}
