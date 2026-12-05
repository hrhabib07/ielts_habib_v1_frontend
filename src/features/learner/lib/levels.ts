import type { Bilingual } from "@/src/features/chat-lesson/types";

export const LEVEL_ONE_TITLE: Bilingual = {
  en: "How English sentences work",
  bn: "ইংরেজি বাক্য কীভাবে তৈরি হয়",
};

export const LEVEL_TWO_TITLE: Bilingual = {
  en: "Meet the Words",
  bn: "শব্দের সাথে পরিচয়",
};

export const LEVEL_THREE_TITLE: Bilingual = {
  en: "Articles & Determiners",
  bn: "Article ও Determiner",
};

export const LEVEL_FOUR_TITLE: Bilingual = {
  en: "Prepositions",
  bn: "প্রিপোজিশন",
};

export const LEVEL_FIVE_TITLE: Bilingual = {
  en: "Simple Tense Engine",
  bn: "সিম্পল টেনস ইঞ্জিন",
};

export const LEVEL_SIX_TITLE: Bilingual = {
  en: "Continuous Engine",
  bn: "কন্টিনিউয়াস ইঞ্জিন",
};

export const LEVEL_SEVEN_TITLE: Bilingual = {
  en: "Perfect Engine",
  bn: "পারফেক্ট ইঞ্জিন",
};

export const LEVEL_EIGHT_TITLE: Bilingual = {
  en: "Perfect Continuous Engine",
  bn: "পারফেক্ট কন্টিনিউয়াস ইঞ্জিন",
};

export const LEVEL_NINE_TITLE: Bilingual = {
  en: "Mixed Tense Boss",
  bn: "মিক্সড টেনস বস",
};

export const FINAL_TEST_STEP_ID = "level-1-final-test";
export const LEVEL_TWO_FINAL_TEST_ID = "level-2-final-test";
export const LEVEL_THREE_FINAL_TEST_ID = "level-3-final-test";
export const LEVEL_FOUR_FINAL_TEST_ID = "level-4-final-test";
export const LEVEL_FIVE_FINAL_TEST_ID = "level-5-final-test";
export const LEVEL_SIX_FINAL_TEST_ID = "level-6-final-test";
export const LEVEL_SEVEN_FINAL_TEST_ID = "level-7-final-test";
export const LEVEL_EIGHT_FINAL_TEST_ID = "level-8-final-test";
export const LEVEL_NINE_FINAL_TEST_ID = "level-9-final-test";
/** Soft unlock uses any submit; this mark is for graduate messaging / Final Test pass (70% = 7/10). */
export const FINAL_TEST_PASS_MARK = 0.7;

export type LevelTopic = {
  stepId: string;
  title: Bilingual;
  /** Topic stays open until these playgrounds are saved (games prove the lesson). */
  gameIds?: readonly string[];
};

/** Level 2 map stops for /player home progress. */
export const LEVEL_TWO_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-2-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  { stepId: "level-2-step-nouns", gameIds: ["level-2-playground-nouns"], title: { en: "Nouns", bn: "নাউন" } },
  {
    stepId: "level-2-step-pronouns",
    gameIds: ["level-2-playground-pronouns"],
    title: { en: "Pronouns", bn: "সর্বনাম" },
  },
  { stepId: "level-2-step-be", gameIds: ["level-2-playground-be"], title: { en: "Am · Is · Are", bn: "Am · Is · Are" } },
  {
    stepId: "level-2-step-agreement",
    gameIds: ["level-2-playground-agreement", "level-2-playground-word-kit"],
    title: { en: "Agreement", bn: "অ্যাগ্রিমেন্ট" },
  },
  { stepId: LEVEL_TWO_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 3 map stops for /player home progress. */
export const LEVEL_THREE_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-3-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  { stepId: "level-3-step-a-an", gameIds: ["level-3-playground-a-an"], title: { en: "A · An", bn: "A · An" } },
  { stepId: "level-3-step-the", gameIds: ["level-3-playground-the"], title: { en: "The", bn: "The" } },
  {
    stepId: "level-3-step-demonstratives",
    gameIds: ["level-3-playground-demonstratives"],
    title: { en: "This · That · These · Those", bn: "This · That · These · Those" },
  },
  {
    stepId: "level-3-step-possessives",
    gameIds: ["level-3-playground-possessives", "level-3-playground-word-kit"],
    title: { en: "My · His · Their", bn: "My · His · Their" },
  },
  { stepId: LEVEL_THREE_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 4 map stops for /player home progress. */
export const LEVEL_FOUR_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-4-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-4-step-place",
    gameIds: ["level-4-playground-place"],
    title: { en: "Place · in on at", bn: "স্থান · in on at" },
  },
  {
    stepId: "level-4-step-time",
    gameIds: ["level-4-playground-time"],
    title: { en: "Time · in on at", bn: "সময় · in on at" },
  },
  {
    stepId: "level-4-step-direction",
    gameIds: ["level-4-playground-direction"],
    title: { en: "To · From", bn: "To · From" },
  },
  {
    stepId: "level-4-step-pairs",
    gameIds: ["level-4-playground-pairs", "level-4-playground-word-kit"],
    title: { en: "By · With · For", bn: "By · With · For" },
  },
  { stepId: LEVEL_FOUR_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 5 map stops for /player home progress. */
export const LEVEL_FIVE_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-5-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-5-step-present",
    gameIds: ["level-5-playground-present"],
    title: { en: "Present Simple", bn: "Present Simple" },
  },
  {
    stepId: "level-5-step-he-she-s",
    gameIds: ["level-5-playground-he-she-s"],
    title: { en: "He · She · -s", bn: "He · She · -s" },
  },
  {
    stepId: "level-5-step-do-does",
    gameIds: ["level-5-playground-do-does"],
    title: { en: "Do · Does · Don't", bn: "Do · Does · Don't" },
  },
  {
    stepId: "level-5-step-past",
    gameIds: ["level-5-playground-past", "level-5-playground-word-kit"],
    title: { en: "Past Simple", bn: "Past Simple" },
  },
  { stepId: LEVEL_FIVE_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 6 map stops for /player home progress. */
export const LEVEL_SIX_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-6-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-6-step-present-cont",
    gameIds: ["level-6-playground-present-cont"],
    title: { en: "Present Continuous", bn: "Present Continuous" },
  },
  {
    stepId: "level-6-step-past-cont",
    gameIds: ["level-6-playground-past-cont"],
    title: { en: "Past Continuous", bn: "Past Continuous" },
  },
  {
    stepId: "level-6-step-future-cont",
    gameIds: ["level-6-playground-future-cont"],
    title: { en: "Future Continuous", bn: "Future Continuous" },
  },
  {
    stepId: "level-6-step-stative",
    gameIds: ["level-6-playground-stative", "level-6-playground-word-kit"],
    title: { en: "Stative · No -ing", bn: "Stative · No -ing" },
  },
  { stepId: LEVEL_SIX_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 7 map stops for /player home progress. */
export const LEVEL_SEVEN_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-7-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-7-step-present-perf",
    gameIds: ["level-7-playground-present-perf"],
    title: { en: "Present Perfect", bn: "Present Perfect" },
  },
  {
    stepId: "level-7-step-past-perf",
    gameIds: ["level-7-playground-past-perf"],
    title: { en: "Past Perfect", bn: "Past Perfect" },
  },
  {
    stepId: "level-7-step-future-perf",
    gameIds: ["level-7-playground-future-perf"],
    title: { en: "Future Perfect", bn: "Future Perfect" },
  },
  {
    stepId: "level-7-step-vs-past",
    gameIds: ["level-7-playground-vs-past", "level-7-playground-word-kit"],
    title: { en: "Perfect · vs Past", bn: "Perfect · vs Past" },
  },
  { stepId: LEVEL_SEVEN_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 8 map stops for /player home progress. */
export const LEVEL_EIGHT_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-8-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-8-step-present-pc",
    gameIds: ["level-8-playground-present-pc"],
    title: { en: "Present Perfect Cont.", bn: "Present Perfect Cont." },
  },
  {
    stepId: "level-8-step-since-for",
    gameIds: ["level-8-playground-since-for"],
    title: { en: "Since · For", bn: "Since · For" },
  },
  {
    stepId: "level-8-step-past-pc",
    gameIds: ["level-8-playground-past-pc"],
    title: { en: "Past Perfect Cont.", bn: "Past Perfect Cont." },
  },
  {
    stepId: "level-8-step-vs-simple",
    gameIds: ["level-8-playground-vs-simple", "level-8-playground-word-kit"],
    title: { en: "Duration · vs Perfect", bn: "Duration · vs Perfect" },
  },
  { stepId: LEVEL_EIGHT_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 9 map stops for /player home progress. */
export const LEVEL_NINE_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "level-9-step-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-9-step-anchors",
    gameIds: ["level-9-playground-anchors"],
    title: { en: "Five Anchors", bn: "পাঁচটি অ্যাঙ্কর" },
  },
  {
    stepId: "level-9-step-story-mix",
    gameIds: ["level-9-playground-story-mix"],
    title: { en: "Story Mix", bn: "Story Mix" },
  },
  {
    stepId: "level-9-step-essay-mix",
    gameIds: ["level-9-playground-essay-mix"],
    title: { en: "Essay Mix", bn: "Essay Mix" },
  },
  {
    stepId: "level-9-step-pressure",
    gameIds: ["level-9-playground-pressure", "level-9-playground-word-kit"],
    title: { en: "Pressure Traps", bn: "প্রেশার ফাঁদ" },
  },
  { stepId: LEVEL_NINE_FINAL_TEST_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

/** Level 1 stops in map order. Kept separate from lesson content so /player stays light. */
export const LEVEL_ONE_TOPICS: ReadonlyArray<LevelTopic> = [
  { stepId: "mission-1-step-1-intro", title: { en: "Start Here", bn: "এখান থেকে শুরু" } },
  {
    stepId: "level-1-step-3-subject",
    gameIds: ["level-1-playground-subject"],
    title: { en: "Subject", bn: "সাবজেক্ট" },
  },
  {
    stepId: "level-1-step-4-number",
    gameIds: ["level-1-playground-number"],
    title: { en: "Number", bn: "নাম্বার" },
  },
  {
    stepId: "level-1-step-5-person",
    gameIds: ["level-1-playground-person"],
    title: { en: "Person", bn: "পারসন" },
  },
  {
    stepId: "level-1-step-6-number-person",
    gameIds: ["level-1-playground-decode"],
    title: { en: "Number & Person", bn: "নাম্বার ও পারসন" },
  },
  {
    stepId: "level-1-step-7-verb",
    gameIds: ["level-1-playground-verb"],
    title: { en: "Verb", bn: "ভার্ব" },
  },
  {
    stepId: "level-1-step-8-object",
    gameIds: ["level-1-playground-object"],
    title: { en: "Object", bn: "অবজেক্ট" },
  },
  {
    stepId: "level-1-step-9-word-order",
    gameIds: ["level-1-playground-word-order"],
    title: { en: "Word Order", bn: "শব্দের ক্রম" },
  },
  { stepId: FINAL_TEST_STEP_ID, title: { en: "Final Test", bn: "ফাইনাল টেস্ট" } },
];

export type RoadmapLevel = {
  number: number;
  title: string;
  access: "free" | "paid";
  boss?: boolean;
};

/**
 * Flat Level 1-21 roadmap. No camps.
 * Levels 6-21 chat content is coming soon until each level ships.
 */
export const ROADMAP_LEVELS: readonly RoadmapLevel[] = [
  { number: 1, title: "Sentence Machine", access: "free" },
  { number: 2, title: "Meet the Words", access: "free" },
  { number: 3, title: "Articles & Determiners", access: "free" },
  { number: 4, title: "Prepositions", access: "free" },
  { number: 5, title: "Simple Tense Engine", access: "free" },
  { number: 6, title: "Continuous Engine", access: "free" },
  { number: 7, title: "Perfect Engine", access: "free" },
  { number: 8, title: "Perfect Continuous Engine", access: "free" },
  { number: 9, title: "Mixed Tense Boss", access: "free", boss: true },
  { number: 10, title: "Tense Graduation", access: "free", boss: true },
  { number: 11, title: "Modals", access: "paid" },
  { number: 12, title: "Describe & Compare", access: "paid" },
  { number: 13, title: "Passive Voice", access: "paid" },
  { number: 14, title: "Verb Patterns (Gerunds / Infinitives)", access: "paid" },
  { number: 15, title: "Conditionals", access: "paid" },
  { number: 16, title: "Sentence Building (+ repair basics)", access: "paid" },
  { number: 17, title: "Relative Clauses", access: "paid" },
  { number: 18, title: "Noun Clauses & Reported Speech", access: "paid" },
  { number: 19, title: "Advanced Compression", access: "paid" },
  { number: 20, title: "Academic Style", access: "paid" },
  { number: 21, title: "IELTS Final Pitch", access: "paid", boss: true },
];
