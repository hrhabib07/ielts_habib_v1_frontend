import type { Bilingual } from "@/src/features/chat-lesson/types";

export type FinalTestSectionKey =
  | "subject"
  | "number"
  | "person"
  | "decode"
  | "verb"
  | "object"
  | "order"
  | "doctor"
  | "nouns"
  | "pronouns"
  | "be"
  | "agreement"
  | "a-an"
  | "the"
  | "demonstratives"
  | "possessives"
  | "place"
  | "time"
  | "direction"
  | "pairs"
  | "present"
  | "heshes"
  | "dodoes"
  | "past"
  | "present-cont"
  | "past-cont"
  | "future-cont"
  | "stative"
  | "present-perf"
  | "past-perf"
  | "future-perf"
  | "vs-past"
  | "present-pc"
  | "since-for"
  | "past-pc"
  | "vs-simple"
  | "anchors"
  | "story-mix"
  | "essay-mix"
  | "pressure"
  | "word-kit"
  | "bangla-traps"
  | "build";

export type FinalTestSection = {
  key: FinalTestSectionKey;
  title: Bilingual;
  /** Playground (or lesson step) id to practise this topic after the test. */
  practiceId: string;
};

type QuestionBase = {
  id: string;
  section: FinalTestSectionKey;
  prompt: Bilingual;
  /** English sentence the question is about. */
  sentence?: string;
  /** Bangla sentence to turn into English. */
  sourceBn?: string;
  why: Bilingual;
  /**
   * Source level number (1-9) when this question is reused in placement,
   * test-out, or Level 10 graduation. Lets us show weak levels later.
   */
  sourceLevel?: number;
  /** Stable topic tag for January topic-only mode (defaults to `section`). */
  topic?: string;
};

/**
 * One multiple-choice line. `en` is stored/scored; `bn` is a beginner gloss in the UI.
 * Plain strings are still allowed for older tests (treated as English-only).
 */
export type FinalTestChoiceOption = {
  en: string;
  bn?: string;
};

export type FinalTestChoiceOptionInput = string | FinalTestChoiceOption;

/**
 * `choice`: `answer` is the English (`en`) text of the correct option.
 * `arrange`: `options` are the tiles; `answer` is the finished sentence.
 * `type`: `answer` is the model answer; `accepted` are other correct sentences.
 */
export type FinalTestQuestion =
  | (QuestionBase & { kind: "choice"; options: readonly FinalTestChoiceOptionInput[]; answer: string })
  | (QuestionBase & { kind: "arrange"; options: readonly string[]; answer: string })
  | (QuestionBase & { kind: "type"; answer: string; accepted?: readonly string[] });

export type FinalTest = {
  id: string;
  title: Bilingual;
  minutes: number;
  /** Share of marks needed to pass, e.g. 0.6. */
  passMark: number;
  /**
   * How many questions each attempt draws from `questions` (the pool).
   * Defaults to the full pool length.
   */
  questionsPerAttempt?: number;
  /**
   * How many official attempts a learner may take before the test locks.
   * Defaults to 1. Level 1 uses 3 with a soft unlock after the first submit.
   */
  maxOfficialAttempts?: number;
  /**
   * Level 10 graduation: ~70% questions from sourceLevel 5-9 (tenses),
   * ~30% from sourceLevel 1-4 (basics).
   */
  drawProfile?: "tense-graduation";
  sections: readonly FinalTestSection[];
  /** Full question pool. Each attempt may use a subset via `questionsPerAttempt`. */
  questions: readonly FinalTestQuestion[];
};

export type SectionScore = { score: number; max: number };

export type FinalTestResult = {
  score: number;
  max: number;
  sections: Partial<Record<FinalTestSectionKey, SectionScore>>;
  answers: Record<string, string>;
  submittedAt: number;
  timedOut: boolean;
  /** Question ids scored on this attempt (subset of the pool). */
  order?: string[];
};

/** One attempt in progress: the question order and option order are fixed when it starts. */
export type FinalTestAttempt = {
  startedAt: number;
  deadline: number;
  order: string[];
  optionOrder: Record<string, string[]>;
  answers: Record<string, string>;
};
