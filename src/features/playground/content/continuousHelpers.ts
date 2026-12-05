import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { Diagnosis, DoctorItem, TalkItem } from "@/src/features/playground/types";
import { mixAnswer, talkItem, trapList } from "./tenseHelpers.ts";

/** Sentence Doctor item for Level 6: the diagnosis may also be a missing Verb (a dropped be). */
export function fix(
  id: string,
  bangla: string,
  sick: string,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
  diagnosis: Extract<Diagnosis, "verb" | "form" | "extra"> = "form",
): DoctorItem {
  return { id, bangla, sick, diagnosis, cures: mixAnswer(id, cure, [wrongA, wrongB]), cure, why };
}

/** The be form that goes with a Subject in the Present: I am, he · she · it is, you · we · they are. */
export function beFor(subject: string): "am" | "is" | "are" {
  const lower = subject.toLowerCase();
  if (lower === "i") return "am";
  if (lower === "we" || lower === "you" || lower === "they" || lower.includes(" and ")) return "are";
  return "is";
}

/** `[Subject, helper]` such as `["Abdullah", "is"]`, `["We", "were"]` or `["I", "will be"]`. */
export type HelperPair = readonly [subject: string, helper: string];

/** Expected typed slips (any case) that share one hint. */
export type Slip = { texts: readonly string[]; hint: Bilingual };

/**
 * Talk item whose cards are `Subject + helper` openers (am, is, was, will be...). The app finishes the
 * sentence with `after` (the -ing part). Slips are built per pair so typed mistakes get a friendly nudge.
 */
export function helperTalk(
  id: string,
  question: Bilingual,
  after: string,
  pairs: readonly HelperPair[],
  slipsFor: (subject: string, helper: string) => readonly Slip[],
): TalkItem {
  return talkItem(
    id,
    question,
    after,
    pairs.map(([subject, helper]) => `${subject} ${helper}`),
    pairs.flatMap(([subject, helper]) =>
      slipsFor(subject, helper).flatMap(({ texts, hint }) =>
        trapList(
          hint,
          texts.map((text) => text.toLowerCase()),
        ),
      ),
    ),
  );
}

const PRESENT_BE = ["am", "is", "are"] as const;
const PAST_BE = ["was", "were"] as const;

const PRESENT_AGREE: Bilingual = {
  en: "Match be to the Subject: I am, he · she · it is, you · we · they are.",
  bn: "be-কে Subject-এর সঙ্গে মেলান: I am, he · she · it is, you · we · they are।",
};

const PRESENT_MISSING: Bilingual = {
  en: "Do not drop be. Continuous needs am, is or are before the -ing word.",
  bn: "be বাদ দেবেন না। Continuous-এ -ing শব্দের আগে am, is বা are লাগে।",
};

const PAST_AGREE: Bilingual = {
  en: "Past of be: I, he, she, it say was. You, we, they say were.",
  bn: "be-এর Past: I, he, she, it বলে was। You, we, they বলে were।",
};

const PAST_MISSING: Bilingual = {
  en: "Do not drop be. Past Continuous needs was or were before the -ing word.",
  bn: "be বাদ দেবেন না। Past Continuous-এ -ing শব্দের আগে was বা were লাগে।",
};

const PAST_NOW: Bilingual = {
  en: "This is in the past. Use was or were, not am, is or are.",
  bn: "এটি অতীতের কথা। am, is, are নয়, was বা were ব্যবহার করুন।",
};

const FUTURE_NEEDS_BE: Bilingual = {
  en: "Future Continuous is will + be + -ing. Do not forget be after will.",
  bn: "Future Continuous হলো will + be + -ing। will-এর পরে be ভুলবেন না।",
};

const FUTURE_NEEDS_WILL: Bilingual = {
  en: "Start with will. The pattern is will + be + -ing for every Subject.",
  bn: "will দিয়ে শুরু করুন। সব Subject-এর জন্য প্যাটার্ন will + be + -ing।",
};

const STATIVE_SLIP: Bilingual = {
  en: "This Verb shows a state, not an action. Keep it Simple, with no be and no -ing.",
  bn: "এই Verb অবস্থা দেখায়, কাজ নয়। এটি Simple রাখুন, be আর -ing ছাড়া।",
};

/** Present Continuous openers: wrong be form, or be dropped. */
export const presentSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: PRESENT_BE.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: PRESENT_AGREE },
  { texts: [subject], hint: PRESENT_MISSING },
];

/** Past Continuous openers: wrong be form, a Present be, or be dropped. */
export const pastSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: PAST_BE.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: PAST_AGREE },
  { texts: PRESENT_BE.map((form) => `${subject} ${form}`), hint: PAST_NOW },
  { texts: [subject], hint: PAST_MISSING },
];

/** Future Continuous openers: will without be, or be without will. */
export const futureSlips = (subject: string): readonly Slip[] => [
  { texts: [`${subject} will`, `${subject} will being`], hint: FUTURE_NEEDS_BE },
  { texts: [`${subject} be`, `${subject} is`, `${subject} am`, `${subject} are`, subject], hint: FUTURE_NEEDS_WILL },
];

/** Stative openers: the learner adds be and -ing by mistake. */
export const stativeSlips =
  (ing: string) =>
  (subject: string): readonly Slip[] => [
    { texts: [`${subject} ${beFor(subject)} ${ing}`, `${subject} ${ing}`], hint: STATIVE_SLIP },
  ];
