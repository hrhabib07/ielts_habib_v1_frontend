import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { Slip } from "./continuousHelpers.ts";

const HAVE_BEEN = ["have been", "has been"] as const;
const HAVE_ONLY = ["have", "has"] as const;
const PRESENT_BE = ["am", "is", "are"] as const;

const AGREE: Bilingual = {
  en: "Match the helper to the Subject: I, you, we, they have been. He, she, it has been.",
  bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have been। He, she, it has been।",
};

const BEEN_MISSING: Bilingual = {
  en: "Do not drop been. Present Perfect Continuous is have, has + been + V-ing.",
  bn: "been বাদ দেবেন না। Present Perfect Continuous হলো have, has + been + V-ing।",
};

const NOT_BE: Bilingual = {
  en: "How long up to now needs have been or has been, not am, is or are.",
  bn: "এখন পর্যন্ত কতক্ষণ বোঝাতে have been বা has been লাগে, am, is বা are নয়।",
};

const NOT_PAST: Bilingual = {
  en: "This is up to now, so use have been or has been. Not had been, was or were.",
  bn: "এটি এখন পর্যন্ত, তাই have been বা has been ব্যবহার করুন। had been, was বা were নয়।",
};

const PAST_HELPER: Bilingual = {
  en: "The earlier past action takes had been + V-ing for every Subject. Not have, has, was or were.",
  bn: "আগের অতীত কাজে সব Subject-এর জন্য had been + V-ing। have, has, was বা were নয়।",
};

const PAST_BEEN_MISSING: Bilingual = {
  en: "Do not drop been. Past Perfect Continuous is had + been + V-ing.",
  bn: "been বাদ দেবেন না। Past Perfect Continuous হলো had + been + V-ing।",
};

const SIMPLE_NO_BEEN: Bilingual = {
  en: "This is a result, count or state. Use have or has + V3, with no been and no -ing.",
  bn: "এটি ফলাফল, সংখ্যা বা অবস্থা। have বা has + V3 ব্যবহার করুন, been আর -ing ছাড়া।",
};

const SIMPLE_AGREE: Bilingual = {
  en: "Match the helper to the Subject: I, you, we, they have. He, she, it has.",
  bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have। He, she, it has।",
};

const SINCE_FOR_DROP: Bilingual = {
  en: "Keep been after have or has. Not I have waiting.",
  bn: "have বা has-এর পরে been রাখুন। I have waiting নয়।",
};

/** Present Perfect Continuous openers: wrong have form, been dropped, a be, or a past helper. */
export const presentPcSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: HAVE_BEEN.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: AGREE },
  { texts: HAVE_ONLY.map((form) => `${subject} ${form}`), hint: BEEN_MISSING },
  { texts: PRESENT_BE.map((form) => `${subject} ${form}`), hint: NOT_BE },
  { texts: [`${subject} had been`, `${subject} was`, `${subject} were`], hint: NOT_PAST },
];

/** Past Perfect Continuous openers: have, has, was, were, or been dropped. */
export const pastPcSlips = (subject: string): readonly Slip[] => [
  { texts: [`${subject} have been`, `${subject} has been`, `${subject} was`, `${subject} were`], hint: PAST_HELPER },
  { texts: [`${subject} had`], hint: PAST_BEEN_MISSING },
];

/** Since and for answers use the Present Perfect Continuous opener with a friendlier drop hint. */
export const sinceForSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: HAVE_BEEN.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: AGREE },
  { texts: HAVE_ONLY.map((form) => `${subject} ${form}`), hint: SINCE_FOR_DROP },
  { texts: PRESENT_BE.map((form) => `${subject} ${form}`), hint: NOT_BE },
];

/** Perfect Simple openers (results, counts, statives): wrong have form, or been added by mistake. */
export const perfectSimpleSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: HAVE_ONLY.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: SIMPLE_AGREE },
  { texts: HAVE_BEEN.map((form) => `${subject} ${form}`), hint: SIMPLE_NO_BEEN },
];
