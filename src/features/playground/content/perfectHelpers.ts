import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { Slip } from "./continuousHelpers.ts";

const HAVE_FORMS = ["have", "has"] as const;

const HAVE_AGREE: Bilingual = {
  en: "Match the helper to the Subject: I, you, we, they have. He, she, it has.",
  bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have। He, she, it has।",
};

const HAVE_MISSING: Bilingual = {
  en: "Do not drop the helper. Present Perfect needs have or has before the V3 word.",
  bn: "সাহায্যকারী শব্দ বাদ দেবেন না। Present Perfect-এ V3 শব্দের আগে have বা has লাগে।",
};

const NOT_PAST_HELPER: Bilingual = {
  en: "This is Present Perfect. Use have or has, not had or did.",
  bn: "এটি Present Perfect। had বা did নয়, have বা has ব্যবহার করুন।",
};

const PASTP_HELPER: Bilingual = {
  en: "The earlier past action takes had + V3 for every Subject. Not have, has, was or did.",
  bn: "আগের অতীত কাজে সব Subject-এর জন্য had + V3। have, has, was বা did নয়।",
};

const PASTP_MISSING: Bilingual = {
  en: "Do not drop the helper. Past Perfect needs had before the V3 word.",
  bn: "সাহায্যকারী শব্দ বাদ দেবেন না। Past Perfect-এ V3 শব্দের আগে had লাগে।",
};

const FUTURE_NEEDS_HAVE: Bilingual = {
  en: "Future Perfect is will + have + V3. Do not forget have after will.",
  bn: "Future Perfect হলো will + have + V3। will-এর পরে have ভুলবেন না।",
};

const FUTURE_AFTER_WILL: Bilingual = {
  en: "After will always use have: will have. Not will has, will had or will be.",
  bn: "will-এর পরে সবসময় have: will have। will has, will had বা will be নয়।",
};

const FUTURE_NEEDS_WILL: Bilingual = {
  en: "Start with will. The pattern is will + have + V3 for every Subject.",
  bn: "will দিয়ে শুরু করুন। সব Subject-এর জন্য প্যাটার্ন will + have + V3।",
};

const FINISHED_TIME: Bilingual = {
  en: "A finished time (yesterday, last week, ago) needs Past Simple, not have or has.",
  bn: "শেষ হওয়া সময় (yesterday, last week, ago) থাকলে Past Simple, have বা has নয়।",
};

/** Present Perfect openers: wrong have form, a past helper, or the helper dropped. */
export const presentPerfSlips = (subject: string, helper: string): readonly Slip[] => [
  { texts: HAVE_FORMS.filter((form) => form !== helper).map((form) => `${subject} ${form}`), hint: HAVE_AGREE },
  { texts: [`${subject} had`, `${subject} did`, `${subject} will have`], hint: NOT_PAST_HELPER },
  { texts: [subject], hint: HAVE_MISSING },
];

/** Past Perfect openers: have, has, was, did, or the helper dropped. */
export const pastPerfSlips = (subject: string): readonly Slip[] => [
  { texts: [`${subject} have`, `${subject} has`, `${subject} was`, `${subject} were`, `${subject} did`], hint: PASTP_HELPER },
  { texts: [subject], hint: PASTP_MISSING },
];

/** Future Perfect openers: will without have, a wrong word after will, or will dropped. */
export const futurePerfSlips = (subject: string): readonly Slip[] => [
  { texts: [`${subject} will`], hint: FUTURE_NEEDS_HAVE },
  { texts: [`${subject} will has`, `${subject} will had`, `${subject} will be`], hint: FUTURE_AFTER_WILL },
  { texts: [`${subject} have`, `${subject} has`, `${subject} had`, subject], hint: FUTURE_NEEDS_WILL },
];

/** Past Simple openers after a finished time: have, has or had by mistake. */
export const pastSimpleSlips = (subject: string): readonly Slip[] => [
  { texts: [`${subject} have`, `${subject} has`, `${subject} had`], hint: FINISHED_TIME },
];
