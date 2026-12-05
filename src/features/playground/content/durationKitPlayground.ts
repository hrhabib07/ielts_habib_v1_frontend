import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const DURATION_KIT_PLAYGROUND_ID = "level-8-playground-word-kit";

type Kind = "Present Perfect Cont." | "Past Perfect Cont." | "Present Perfect" | "Past Simple";

const KIT_OPTIONS: readonly Kind[] = ["Present Perfect Cont.", "Past Perfect Cont.", "Present Perfect", "Past Simple"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  "Present Perfect Cont.": {
    en: "Present Perfect Cont.: have, has + been + V-ing. How long up to now, still going or just stopped.",
    bn: "Present Perfect Cont.: have, has + been + V-ing। এখন পর্যন্ত কতক্ষণ, এখনো চলছে বা এইমাত্র থেমেছে।",
  },
  "Past Perfect Cont.": {
    en: "Past Perfect Cont.: had been + V-ing. How long before a past moment.",
    bn: "Past Perfect Cont.: had been + V-ing। অতীতের একটি মুহূর্তের আগে কতক্ষণ।",
  },
  "Present Perfect": {
    en: "Present Perfect: have, has + V3. A count, a result or a state Verb linked to now.",
    bn: "Present Perfect: have, has + V3। এখনের সঙ্গে যুক্ত সংখ্যা, ফলাফল বা অবস্থার Verb।",
  },
  "Past Simple": {
    en: "Past Simple: one Verb in the past (V2) with a finished time: yesterday, last week, in 2022.",
    bn: "Past Simple: অতীতের একটি Verb (V2), সঙ্গে শেষ হওয়া সময়: yesterday, last week, in 2022।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  "Present Perfect Cont.": (word) => ({
    en: `${word} is Present Perfect Cont.: have or has + been + V-ing, how long up to now.`,
    bn: `${word} Present Perfect Cont.: have বা has + been + V-ing, এখন পর্যন্ত কতক্ষণ।`,
  }),
  "Past Perfect Cont.": (word) => ({
    en: `${word} is Past Perfect Cont.: had been + V-ing, the background before a past moment.`,
    bn: `${word} Past Perfect Cont.: had been + V-ing, অতীতের একটি মুহূর্তের আগের পটভূমি।`,
  }),
  "Present Perfect": (word) => ({
    en: `${word} is Present Perfect: have or has + V3, a count, result or state.`,
    bn: `${word} Present Perfect: have বা has + V3, সংখ্যা, ফলাফল বা অবস্থা।`,
  }),
  "Past Simple": (word) => ({
    en: `${word} is Past Simple: a finished action at a finished time.`,
    bn: `${word} Past Simple: শেষ হওয়া সময়ে শেষ হওয়া কাজ।`,
  }),
};

function sort(id: string, words: readonly string[], focus: number, answer: Kind, bn: string): NameSwapItem {
  const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  return { id, words, focus, options: KIT_OPTIONS, answer, bn, why: KIND_WHY[answer](word), trap: KIND_TRAP[answer], mode: "label" };
}

const KIT_SORT: NameSwapItem[] = [
  sort("Abdullah-playing", ["Abdullah", "has been playing", "cricket", "since", "morning."], 1, "Present Perfect Cont.", "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।"),
  sort("class-waiting", ["The", "class", "had been waiting", "for", "an", "hour", "when", "the", "teacher", "arrived."], 2, "Past Perfect Cont.", "শিক্ষক আসার সময় ক্লাস এক ঘণ্টা ধরে অপেক্ষা করছিল।"),
  sort("Aisha-cooked", ["Aisha", "has cooked", "three", "dishes", "today."], 1, "Present Perfect", "আয়শা আজ তিনটি পদ রান্না করেছে।"),
  sort("Abdullah-played", ["Abdullah", "played", "cricket", "yesterday."], 1, "Past Simple", "আবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।"),
  sort("i-waiting", ["I", "have been waiting", "for", "two", "hours."], 1, "Present Perfect Cont.", "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।"),
  sort("Abdullah-tired", ["Abdullah", "was", "tired", "because", "he", "had been running."], 5, "Past Perfect Cont.", "আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল।"),
  sort("we-known", ["We", "have known", "Abdullah", "for", "ten", "years."], 1, "Present Perfect", "আমরা দশ বছর ধরে আবদুল্লাহকে চিনি।"),
  sort("we-waited", ["We", "waited", "for", "two", "hours", "last", "night."], 1, "Past Simple", "আমরা গত রাতে দুই ঘণ্টা অপেক্ষা করেছিলাম।"),
  sort("Aisha-cooking", ["Aisha", "has been cooking", "all", "afternoon."], 1, "Present Perfect Cont.", "আয়শা সারা বিকেল রান্না করছে।"),
  sort("Aisha-had-cooking", ["Aisha", "had been cooking", "since", "morning", "when", "we", "arrived."], 1, "Past Perfect Cont.", "আমরা পৌঁছানোর সময় আয়শা সকাল থেকে রান্না করছিল।"),
  sort("i-written", ["I", "have written", "five", "emails", "this", "morning."], 1, "Present Perfect", "আজ সকালে আমি পাঁচটি ইমেইল লিখেছি।"),
  sort("i-learned", ["I", "learned", "English", "in", "2022."], 1, "Past Simple", "আমি ২০২২ সালে ইংরেজি শিখেছিলাম।"),
  sort("we-learning", ["We", "have been learning", "English", "since", "2022."], 1, "Present Perfect Cont.", "আমরা ২০২২ সাল থেকে ইংরেজি শিখছি।"),
  sort("boys-playing", ["The", "boys", "had been playing", "in", "the", "rain", "before", "it", "stopped."], 2, "Past Perfect Cont.", "বৃষ্টি থামার আগে ছেলেরা বৃষ্টিতে খেলছিল।"),
  sort("Abdullah-finished", ["Abdullah", "has finished", "his", "homework."], 1, "Present Perfect", "আবদুল্লাহ তার হোমওয়ার্ক শেষ করেছে।"),
  sort("Aisha-cooked-rice", ["Aisha", "cooked", "rice", "at", "six."], 1, "Past Simple", "আয়শা ছয়টায় ভাত রান্না করেছিল।"),
];

const KIT_FIX: DoctorItem[] = [
  fix("waiting-two-hours", "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।", "I am waiting for two hours.", [
    "I have been waiting for two hours.",
    "I waiting for two hours.",
    "I was waiting for two hours.",
  ], { en: "For two hours looks back to the past: I have been waiting.", bn: "For two hours অতীতের দিকে তাকায়: I have been waiting।" }),
  fix("she-cooking", "সে সকাল থেকে রান্না করছে।", "She has cooking since morning.", [
    "She has been cooking since morning.",
    "She have been cooking since morning.",
    "She had been cooking since morning.",
  ], { en: "Do not drop been: She has been cooking.", bn: "been বাদ দেবেন না: She has been cooking।" }, "verb"),
  fix("been-knowing", "আমি আবদুল্লাহকে অনেক দিন ধরে চিনি।", "I have been knowing Abdullah for years.", [
    "I have known Abdullah for years.",
    "I am knowing Abdullah for years.",
    "I have knew Abdullah for years.",
  ], { en: "Know is a state Verb: I have known.", bn: "Know অবস্থার Verb: I have known।" }),
  fix("since-three-years", "আমি তিন বছর ধরে এখানে কাজ করছি।", "I have been working here since three years.", [
    "I have been working here for three years.",
    "I am working here for three years.",
    "I have working here for three years.",
  ], { en: "Three years is a length: for three years.", bn: "Three years একটি দৈর্ঘ্য: for three years।" }),
  fix("she-waiting-before", "আমরা পৌঁছানোর আগে সে অপেক্ষা করছিল।", "She has been waiting before we arrived.", [
    "She had been waiting before we arrived.",
    "She had waiting before we arrived.",
    "She have been waiting before we arrived.",
  ], { en: "A past story takes had been: She had been waiting.", bn: "অতীতের গল্পে had been: She had been waiting।" }),
  fix("yesterday-waiting", "আমি গতকাল দুই ঘণ্টা অপেক্ষা করেছিলাম।", "I have been waiting for two hours yesterday.", [
    "I waited for two hours yesterday.",
    "I have waited for two hours yesterday.",
    "I had been waiting for two hours yesterday.",
  ], { en: "Yesterday is a finished time. Use Past Simple: I waited.", bn: "Yesterday শেষ হওয়া সময়। Past Simple: I waited।" }),
  fix("five-letters", "আমি পাঁচটি চিঠি লিখেছি।", "I have been writing five letters.", [
    "I have written five letters.",
    "I have been wrote five letters.",
    "I am writing five letters.",
  ], { en: "A count needs the result: I have written five letters.", bn: "সংখ্যায় ফলাফল লাগে: I have written five letters।" }),
  fix("for-2020", "সে ২০২০ সাল থেকে ঢাকায় আছে।", "She has been living in Dhaka for 2020.", [
    "She has been living in Dhaka since 2020.",
    "She has been living in Dhaka for 2020 years.",
    "She had been living in Dhaka for 2020.",
  ], { en: "2020 is a starting point: since 2020.", bn: "২০২০ একটি শুরুর সময়: since 2020।" }),
  fix("Abdullah-tired", "আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল।", "Abdullah was tired because he has been running.", [
    "Abdullah was tired because he had been running.",
    "Abdullah was tired because he had running.",
    "Abdullah was tired because he was been running.",
  ], { en: "The running came before the tiredness, both in the past: had been running.", bn: "দৌড়ানো ক্লান্তির আগে, দুটিই অতীতে: had been running।" }),
  fix("last-week-letter", "আয়শা গত সপ্তাহে একটি চিঠি লিখেছিল।", "Aisha has been writing a letter last week.", [
    "Aisha wrote a letter last week.",
    "Aisha has written a letter last week.",
    "Aisha had been writing a letter last week.",
  ], { en: "Last week is a finished time. Use Past Simple: Aisha wrote.", bn: "Last week শেষ হওয়া সময়। Past Simple: Aisha wrote।" }),
  fix("had-been-play", "তারা সারা সকাল খেলছিল।", "They had been play all morning.", [
    "They had been playing all morning.",
    "They had been played all morning.",
    "They have been playing all morning.",
  ], { en: "After had been use V-ing: playing.", bn: "had been-এর পরে V-ing: playing।" }),
  fix("been-rain", "সকাল থেকে বৃষ্টি হচ্ছে।", "It has been rain since morning.", [
    "It has been raining since morning.",
    "It has rain since morning.",
    "It is raining since morning.",
  ], { en: "After been use V-ing: raining.", bn: "been-এর পরে V-ing: raining।" }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "waiting-two-hours",
    time: BAZAR,
    bangla: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।",
    accepted: ["I have been waiting for two hours.", "I have been waiting for two hours", "I've been waiting for two hours.", "I've been waiting for two hours"],
    hint: { en: "I + have been + waiting + for two hours. Present Perfect Cont.", bn: "I + have been + waiting + for two hours। Present Perfect Cont.।" },
  },
  {
    id: "Abdullah-cricket",
    time: HOME,
    bangla: "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।",
    accepted: [
      "Abdullah has been playing cricket since morning.",
      "Abdullah has been playing cricket since morning",
      "Since morning Abdullah has been playing cricket.",
      "Since morning, Abdullah has been playing cricket.",
    ],
    hint: { en: "Abdullah + has been + playing + cricket + since morning. Abdullah takes has.", bn: "Abdullah + has been + playing + cricket + since morning। Abdullah-র সঙ্গে has।" },
  },
  {
    id: "english-since",
    time: CLASS,
    bangla: "আমরা ২০২২ সাল থেকে ইংরেজি শিখছি।",
    accepted: [
      "We have been learning English since 2022.",
      "We have been learning English since 2022",
      "We've been learning English since 2022.",
      "Since 2022 we have been learning English.",
      "Since 2022, we have been learning English.",
    ],
    hint: { en: "We + have been + learning + English + since 2022. 2022 is a starting point.", bn: "We + have been + learning + English + since 2022। ২০২২ একটি শুরুর সময়।" },
  },
  {
    id: "Aisha-hour",
    time: HOME,
    bangla: "আয়শা এক ঘণ্টা ধরে রান্না করছে।",
    accepted: ["Aisha has been cooking for an hour.", "Aisha has been cooking for an hour", "For an hour Aisha has been cooking.", "For an hour, Aisha has been cooking."],
    hint: { en: "Aisha + has been + cooking + for an hour. An hour is a length.", bn: "Aisha + has been + cooking + for an hour। এক ঘণ্টা একটি দৈর্ঘ্য।" },
  },
  {
    id: "teacher-late",
    time: CLASS,
    bangla: "শিক্ষক আসার আগে আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম।",
    accepted: [
      "We had been waiting for an hour before the teacher arrived.",
      "We had been waiting for an hour before the teacher came.",
      "Before the teacher arrived, we had been waiting for an hour.",
      "Before the teacher came, we had been waiting for an hour.",
    ],
    hint: { en: "We + had been + waiting + for an hour + before the teacher arrived.", bn: "We + had been + waiting + for an hour + before the teacher arrived।" },
  },
  {
    id: "Abdullah-tired",
    time: ROAD,
    bangla: "আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল।",
    accepted: ["Abdullah was tired because he had been running.", "Abdullah was tired because he had been running", "Abdullah was tired as he had been running."],
    hint: { en: "Abdullah was tired + because he had been running. The running came first.", bn: "Abdullah was tired + because he had been running। দৌড়ানো আগে।" },
  },
  {
    id: "known-Abdullah",
    time: CLASS,
    bangla: "আমি দশ বছর ধরে আবদুল্লাহকে চিনি।",
    accepted: [
      "I have known Abdullah for ten years.",
      "I have known Abdullah for ten years",
      "I've known Abdullah for ten years.",
      "I've known Abdullah for ten years",
      "For ten years I have known Abdullah.",
    ],
    hint: { en: "I + have known + Abdullah + for ten years. Know is a state Verb: no been, no -ing.", bn: "I + have known + Abdullah + for ten years। Know অবস্থার Verb: been নয়, -ing নয়।" },
  },
  {
    id: "Aisha-dishes",
    time: HOME,
    bangla: "আয়শা তিনটি পদ রান্না করেছে।",
    accepted: ["Aisha has cooked three dishes.", "Aisha has cooked three dishes", "Aisha has cooked 3 dishes."],
    hint: { en: "Aisha + has cooked + three dishes. A count takes have + V3.", bn: "Aisha + has cooked + three dishes। সংখ্যায় have + V3।" },
  },
  {
    id: "waited-yesterday",
    time: ROAD,
    bangla: "আমি গতকাল দুই ঘণ্টা অপেক্ষা করেছিলাম।",
    accepted: [
      "I waited for two hours yesterday.",
      "I waited for two hours yesterday",
      "Yesterday I waited for two hours.",
      "Yesterday, I waited for two hours.",
    ],
    hint: { en: "I + waited + for two hours + yesterday. Yesterday is a finished time: Past Simple.", bn: "I + waited + for two hours + yesterday। Yesterday শেষ হওয়া সময়: Past Simple।" },
  },
  {
    id: "raining-lately",
    time: ROAD,
    bangla: "ইদানীং বৃষ্টি হচ্ছে।",
    accepted: ["It has been raining lately.", "It has been raining lately", "Lately it has been raining.", "Lately, it has been raining."],
    hint: { en: "It + has been + raining + lately. It takes has.", bn: "It + has been + raining + lately। It-এর সঙ্গে has।" },
  },
  {
    id: "how-long",
    time: BAZAR,
    bangla: "তুমি কতক্ষণ ধরে অপেক্ষা করছ?",
    accepted: ["How long have you been waiting?", "How long have you been waiting", "How long have you been waiting here?"],
    hint: { en: "How long + have you been + waiting. You takes have.", bn: "How long + have you been + waiting। You-এর সঙ্গে have।" },
  },
  {
    id: "five-emails",
    time: CLASS,
    bangla: "আমি আজ পাঁচটি ইমেইল লিখেছি।",
    accepted: [
      "I have written five emails today.",
      "I have written five emails today",
      "I've written five emails today.",
      "Today I have written five emails.",
      "Today, I have written five emails.",
    ],
    hint: { en: "I + have written + five emails + today. A count takes have + V3.", bn: "I + have written + five emails + today। সংখ্যায় have + V3।" },
  },
];

export const DURATION_KIT_PLAYGROUND: Playground = {
  id: DURATION_KIT_PLAYGROUND_ID,
  afterStepId: "level-8-step-vs-simple",
  title: { en: "Duration Kit", bn: "Duration কিট" },
  topic: { en: "Duration Kit", bn: "Duration কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Duration Kit has four parts: Present Perfect Cont., Past Perfect Cont., Present Perfect, and Past Simple. Sort the coloured words.",
        bn: "আপনার Duration কিটে চারটি অংশ: Present Perfect Cont., Past Perfect Cont., Present Perfect আর Past Simple। রঙিন শব্দগুলো সাজান।",
      },
      instruction: { en: "Which part of the kit is this?", bn: "এটি কিটের কোন অংশ?" },
      rule: {
        text: {
          en: "Present Perfect Cont.: have, has + been + V-ing. Past Perfect Cont.: had been + V-ing. Present Perfect: have, has + V3. Past Simple: one past Verb with a finished time.",
          bn: "Present Perfect Cont.: have, has + been + V-ing। Past Perfect Cont.: had been + V-ing। Present Perfect: have, has + V3। Past Simple: শেষ হওয়া সময়ের সঙ্গে একটি অতীতের Verb।",
        },
        example: "I have been waiting for two hours.",
        mark: "have been waiting",
      },
      pick: 8,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed slips: I am waiting for two hours, since three years, I have been knowing, She has cooking. Cure each one.",
        bn: "মিশ্র ভুল: I am waiting for two hours, since three years, I have been knowing, She has cooking। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the kit: how long means been + V-ing, a count or state means V3, a finished time means Past Simple, and since needs a point while for needs a length.",
          bn: "কিট দেখুন: কতক্ষণ মানে been + V-ing, সংখ্যা বা অবস্থা মানে V3, শেষ হওয়া সময় মানে Past Simple, আর since-এ বিন্দু ও for-এ দৈর্ঘ্য লাগে।",
        },
        example: "I have been waiting for two hours.",
        mark: "have been waiting",
      },
      pick: 8,
      items: KIT_FIX,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself with the right part of the kit.",
        bn: "{name}, কিটের সঠিক অংশ দিয়ে পুরো বাক্যটি নিজে বানান।",
      },
      instruction: { en: "Write this sentence in English.", bn: "বাক্যটি ইংরেজিতে লিখুন।" },
      rule: {
        text: {
          en: "How long now: have, has + been + V-ing. How long before a past moment: had been + V-ing. Count or state: have + V3. Finished time: Past Simple.",
          bn: "এখন পর্যন্ত কতক্ষণ: have, has + been + V-ing। অতীতের মুহূর্তের আগে কতক্ষণ: had been + V-ing। সংখ্যা বা অবস্থা: have + V3। শেষ হওয়া সময়: Past Simple।",
        },
        example: "I have been waiting for two hours.",
        mark: "have been waiting",
      },
      pick: 5,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Present Perfect Cont.: have, has + been + V-ing for how long up to now.", bn: "Present Perfect Cont.: এখন পর্যন্ত কতক্ষণে have, has + been + V-ing।" },
    { en: "Past Perfect Cont.: had been + V-ing for how long before a past moment.", bn: "Past Perfect Cont.: অতীতের মুহূর্তের আগে কতক্ষণে had been + V-ing।" },
    { en: "Present Perfect: have, has + V3 for a count, a result or a state Verb. Past Simple: a finished time.", bn: "Present Perfect: সংখ্যা, ফলাফল বা অবস্থার Verb-এ have, has + V3। Past Simple: শেষ হওয়া সময়।" },
    { en: "Bonus: Future Perfect Continuous is will have been + V-ing, for example By June I will have been studying for a year.", bn: "বোনাস: Future Perfect Continuous হলো will have been + V-ing, যেমন By June I will have been studying for a year।" },
    { en: "Bangla traps: I am waiting for two hours, since three years, for 2020, I have studying, I have been knowing him.", bn: "বাংলা ফাঁদ: I am waiting for two hours, since three years, for 2020, I have studying, I have been knowing him।" },
  ],
  realLifeTip: {
    en: "{name}, write four lines about your day. One thing you have been doing for hours, one thing you had been doing before lunch, one thing you have finished, and one thing you did yesterday.",
    bn: "{name}, আপনার দিন নিয়ে চারটি লাইন লিখুন। যা কয়েক ঘণ্টা ধরে করছেন, দুপুরের আগে যা করছিলেন, যা শেষ করেছেন, আর গতকাল যা করেছিলেন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Duration Sentences", bn: "আমার Duration বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
