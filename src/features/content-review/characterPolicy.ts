/**
 * Gamlish character policy (Habib · Dec 2026).
 * Islamic names and a clean BD learning environment.
 * Do not preach religion in notes. Do not use haram scenes
 * (dancing, singing as entertainment, alcohol, dating, clubs).
 *
 * Male-first: most examples use men / brothers / friends.
 * Female examples only when teaching she / her / sister / mother, or when needed.
 */

/** Fixed primary male name · use this first in almost every scene. */
export const NAME_MALE_PRIMARY = "Abdullah";

/** Fixed primary female name · use only when a she-example is required. */
export const NAME_FEMALE_PRIMARY = "Aisha";

/** Extra male names when a second or third person is needed. */
export const NAMES_MALE = [
  "Abdullah",
  "Abdur Rahman",
  "Yusuf",
  "Yousuf",
  "Ibrahim",
  "Omar",
  "Hamza",
  "Bilal",
  "Hasan",
  "Usman",
  "Zayd",
] as const;

/** Extra female names when more than one she-example is required. */
export const NAMES_FEMALE = ["Aisha", "Maryam", "Fatima", "Khadija", "Zainab"] as const;

/** Safe everyday scenes for BD IELTS learners. */
export const SAFE_SCENE_HINTS = [
  "school / college / IELTS class",
  "home / family (respectful)",
  "mosque / prayer time (light, not preachy)",
  "market / bazar / rickshaw / Dhaka streets",
  "cricket / football / walking / reading / studying",
  "brothers / friends helping each other",
] as const;

/** Do not use these themes in learner-facing copy. */
export const FORBIDDEN_THEMES = [
  "dancing / nightclub / concert entertainment",
  "singing as a lifestyle scene (verb drills: prefer read / help / study)",
  "alcohol / bars / pubs",
  "dating / boyfriend / girlfriend / romance",
  "gambling / casino",
  "random Western textbook names (John, Sarah, Emma…)",
  "female-led examples when a male example would teach the same grammar",
] as const;

export function isFemaleExampleNeeded(purpose: "she" | "her" | "hers" | "sister" | "mother" | "aunt" | "other"): boolean {
  return purpose !== "other";
}
