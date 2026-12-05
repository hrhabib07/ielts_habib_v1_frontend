import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, TalkItem } from "@/src/features/playground/types";
import { talkItem, trapList, swapItem } from "./tenseHelpers.ts";

/** Shared slip hints for Level 9 mixed-tense talk rounds. */
export const MIX_HINTS = {
  finishedTime: {
    en: "A finished time (yesterday, last year, in 2022) takes Past Simple. Not have or has + V3, and not the present.",
    bn: "শেষ হওয়া সময় (yesterday, last year, in 2022) Past Simple নেয়। have বা has + V3 নয়, present-ও নয়।",
  },
  linkToNow: {
    en: "Since, for, yet and so far link the past to now. Use have or has (+ V3 or been + V-ing), not am, is, are or a past form.",
    bn: "Since, for, yet আর so far অতীতকে এখনের সঙ্গে জোড়ে। have বা has (+ V3 বা been + V-ing) ব্যবহার করুন, am, is, are বা অতীত রূপ নয়।",
  },
  storyPast: {
    en: "The story is in the past. Keep every event past until the time truly changes.",
    bn: "গল্পটি অতীতে। সময় সত্যিই না বদলানো পর্যন্ত প্রতিটি ঘটনা অতীত রাখুন।",
  },
  background: {
    en: "A background action in progress in the past takes was or were + V-ing.",
    bn: "অতীতে চলমান পটভূমির কাজে was বা were + V-ing।",
  },
  earlier: {
    en: "Something earlier than the story takes had + V3.",
    bn: "গল্পের আগের কিছুতে had + V3।",
  },
  futurePlan: {
    en: "A plan or result later takes will or going to, not a past or plain present form.",
    bn: "পরের পরিকল্পনা বা ফলাফলে will বা going to, অতীত বা সাধারণ present নয়।",
  },
  ifPresent: {
    en: "After if or when for the future, use the present: If it rains. Never if it will rain.",
    bn: "ভবিষ্যতের if বা when-এর পরে present: If it rains। if it will rain কখনো নয়।",
  },
  opinionNow: {
    en: "An opinion or truth now takes the Present Simple.",
    bn: "এখনের মত বা সত্যে Present Simple।",
  },
  nowInProgress: {
    en: "Happening now or around now takes am, is or are + V-ing.",
    bn: "এখন বা এই সময়ে চলমান কাজে am, is বা are + V-ing।",
  },
  agreeHave: {
    en: "Match the helper to the Subject: I, you, we, they have. He, she, it has.",
    bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have। He, she, it has।",
  },
  agreeBe: {
    en: "Match be to the Subject: I am, he, she, it is, we, you, they are. In the past: was or were.",
    bn: "be-কে Subject-এর সঙ্গে মেলান: I am, he, she, it is, we, you, they are। অতীতে: was বা were।",
  },
  agreeS: {
    en: "In the Present Simple, he, she, it and a single name take -s: He works. Plural Subjects do not.",
    bn: "Present Simple-এ he, she, it আর একজনের নামে -s: He works। বহুবচন Subject-এ নয়।",
  },
} as const satisfies Record<string, Bilingual>;

export type MixSlip = { texts: readonly string[]; hint: Bilingual };

/** One shared hint for several expected wrong openers. */
export const slip = (hint: Bilingual, ...texts: string[]): MixSlip => ({ texts, hint });

/** Talk item with tap-to-fill openers (`I went`, `It was`) and friendly hints for expected typed slips. */
export function mixTalk(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  slips: readonly MixSlip[],
): TalkItem {
  return talkItem(
    id,
    question,
    after,
    cards,
    slips.flatMap(({ texts, hint }) =>
      trapList(
        hint,
        texts.map((text) => text.toLowerCase()),
      ),
    ),
  );
}

export type PickGuide = { why: Bilingual; trap: Bilingual };

export type PickRow<K extends string> = {
  id: string;
  before: string;
  answer: string;
  wrong: readonly [string, string];
  after: string;
  kind: K;
  bn: string;
};

/** Name-swap pick builder: each kind of line shares one explanation and one trap hint. */
export function pickBuilder<K extends string>(guides: Readonly<Record<K, PickGuide>>) {
  return ({ id, before, answer, wrong, after, kind, bn }: PickRow<K>): NameSwapItem => {
    const guide = guides[kind];
    return swapItem(id, before, answer, wrong, after, bn, guide.why, guide.trap);
  };
}

export type LabelGuide = { trap: Bilingual; why: (word: string) => Bilingual };

/** Label sort builder: the learner names the anchor or kit part of the highlighted words. */
export function labelBuilder<K extends string>(kinds: readonly K[], guides: Readonly<Record<K, LabelGuide>>) {
  return (id: string, words: readonly string[], focus: number, answer: K, bn: string): NameSwapItem => {
    const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
    const guide = guides[answer];
    return { id, words, focus, options: kinds, answer, bn, why: guide.why(word), trap: guide.trap, mode: "label" };
  };
}
