import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";
import { type LabelGuide, labelBuilder } from "./mixHelpers.ts";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const MIX_KIT_PLAYGROUND_ID = "level-9-playground-word-kit";

type Kind = "Present Simple" | "Present Cont." | "Present Perfect" | "Past Simple";

const KIT_OPTIONS: readonly Kind[] = ["Present Simple", "Present Cont.", "Present Perfect", "Past Simple"];

const KIT_GUIDES: Readonly<Record<Kind, LabelGuide>> = {
  "Present Simple": {
    trap: {
      en: "Present Simple: a habit, a fact or a truth now. Signals: every day, always, usually.",
      bn: "Present Simple: অভ্যাস, সত্য বা এখনকার ঘটনা। সংকেত: every day, always, usually।",
    },
    why: (word) => ({
      en: `${word} is Present Simple: a habit or a truth now.`,
      bn: `${word} Present Simple: অভ্যাস বা এখনকার সত্য।`,
    }),
  },
  "Present Cont.": {
    trap: {
      en: "Present Cont.: am, is, are + V-ing. Happening now or around now. Signals: now, at the moment, these days.",
      bn: "Present Cont.: am, is, are + V-ing। এখন বা এই সময়ে চলছে। সংকেত: now, at the moment, these days।",
    },
    why: (word) => ({
      en: `${word} is Present Cont.: am, is, are + V-ing, happening around now.`,
      bn: `${word} Present Cont.: am, is, are + V-ing, এই সময়ে চলছে।`,
    }),
  },
  "Present Perfect": {
    trap: {
      en: "Present Perfect: have, has + V3. The past linked to now: since, for, so far, already, yet, just.",
      bn: "Present Perfect: have, has + V3। এখনের সঙ্গে যুক্ত অতীত: since, for, so far, already, yet, just।",
    },
    why: (word) => ({
      en: `${word} is Present Perfect: have or has + V3, linked to now.`,
      bn: `${word} Present Perfect: have বা has + V3, এখনের সঙ্গে যুক্ত।`,
    }),
  },
  "Past Simple": {
    trap: {
      en: "Past Simple: one Verb in the past (V2) with a finished time: yesterday, last week, in 2022, ago.",
      bn: "Past Simple: অতীতের একটি Verb (V2), সঙ্গে শেষ হওয়া সময়: yesterday, last week, in 2022, ago।",
    },
    why: (word) => ({
      en: `${word} is Past Simple: a finished action at a finished time.`,
      bn: `${word} Past Simple: শেষ হওয়া সময়ে শেষ হওয়া কাজ।`,
    }),
  },
};

const sort = labelBuilder(KIT_OPTIONS, KIT_GUIDES);

const KIT_SORT: NameSwapItem[] = [
  sort("Abdullah-plays", ["Abdullah", "plays", "cricket", "every", "Friday."], 1, "Present Simple", "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।"),
  sort("Aisha-cooking", ["Aisha", "is cooking", "rice", "now."], 1, "Present Cont.", "আয়শা এখন ভাত রান্না করছে।"),
  sort("we-lived", ["We", "have lived", "here", "since", "2019."], 1, "Present Perfect", "আমরা ২০১৯ সাল থেকে এখানে থাকি।"),
  sort("i-went", ["I", "went", "to", "school", "yesterday."], 1, "Past Simple", "আমি গতকাল স্কুলে গিয়েছিলাম।"),
  sort("sun-rises", ["The", "sun", "rises", "in", "the", "east."], 2, "Present Simple", "সূর্য পূর্ব দিকে ওঠে।"),
  sort("Abdullah-running", ["Look!", "Abdullah", "is running", "to", "the", "bus."], 2, "Present Cont.", "দেখো! আবদুল্লাহ বাসের দিকে দৌড়াচ্ছে।"),
  sort("Aisha-finished", ["Aisha", "has finished", "her", "homework", "already."], 1, "Present Perfect", "আয়শা ইতিমধ্যে তার হোমওয়ার্ক শেষ করেছে।"),
  sort("we-visited", ["We", "visited", "Dhaka", "in", "2022."], 1, "Past Simple", "আমরা ২০২২ সালে ঢাকা গিয়েছিলাম।"),
  sort("father-works", ["My", "father", "works", "in", "a", "bank."], 2, "Present Simple", "আমার বাবা ব্যাংকে কাজ করেন।"),
  sort("i-studying", ["I", "am studying", "for", "IELTS", "these", "days."], 1, "Present Cont.", "আমি আজকাল IELTS-এর জন্য পড়ছি।"),
  sort("i-read", ["I", "have read", "three", "chapters", "so", "far."], 1, "Present Perfect", "এ পর্যন্ত আমি তিনটি অধ্যায় পড়েছি।"),
  sort("it-rained", ["It", "rained", "heavily", "last", "night."], 1, "Past Simple", "গত রাতে ভারি বৃষ্টি হয়েছিল।"),
  sort("Abdullah-known", ["Abdullah", "has known", "Aisha", "for", "ten", "years."], 1, "Present Perfect", "আবদুল্লাহ দশ বছর ধরে আয়েশাকে চেনে।"),
  sort("they-waiting", ["They", "are waiting", "at", "the", "bus", "stop", "right", "now."], 1, "Present Cont.", "তারা এখন বাস স্টপে অপেক্ষা করছে।"),
  sort("Aisha-drinks", ["Aisha", "drinks", "tea", "every", "morning."], 1, "Present Simple", "আয়শা রোজ সকালে চা খায়।"),
  sort("we-watched", ["We", "watched", "the", "match", "on", "Sunday."], 1, "Past Simple", "আমরা রবিবার ম্যাচ দেখেছিলাম।"),
];

const KIT_FIX: DoctorItem[] = [
  fix("yesterday-go", "গতকাল আমি স্কুলে গিয়েছিলাম।", "Yesterday I go to school.", [
    "Yesterday I went to school.",
    "Yesterday I have gone to school.",
    "Yesterday I going to school.",
  ], { en: "Yesterday is finished: Past Simple, went.", bn: "Yesterday শেষ: Past Simple, went।" }),
  fix("finished-yesterday", "আমি গতকাল কাজটি শেষ করেছি।", "I have finished it yesterday.", [
    "I finished it yesterday.",
    "I finish it yesterday.",
    "I am finishing it yesterday.",
  ], { en: "A finished time takes Past Simple: I finished.", bn: "শেষ সময়ে Past Simple: I finished।" }),
  fix("live-since", "আমি ২০১৯ সাল থেকে এখানে থাকি।", "I live here since 2019.", [
    "I have lived here since 2019.",
    "I lived here since 2019.",
    "I am living here since 2019.",
  ], { en: "Since links the past to now: have lived.", bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: have lived।" }),
  fix("if-will-rain", "বৃষ্টি হলে আমরা বাসায় থাকব।", "If it will rain, we will stay home.", [
    "If it rains, we will stay home.",
    "If it rained, we will stay home.",
    "If it will rains, we will stay home.",
  ], { en: "After if, use the present: If it rains.", bn: "if-এর পরে present: If it rains।" }),
  fix("Abdullah-play", "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।", "Abdullah play cricket every Friday.", [
    "Abdullah plays cricket every Friday.",
    "Abdullah playing cricket every Friday.",
    "Abdullah played cricket every Friday.",
  ], { en: "Abdullah is one person: Present Simple needs -s, plays.", bn: "আবদুল্লাহ একজন: Present Simple-এ -s লাগে, plays।" }),
  fix("she-cook", "সে এখন ভাত রান্না করছে।", "She is cook rice now.", [
    "She is cooking rice now.",
    "She cooking rice now.",
    "She is cooked rice now.",
  ], { en: "After is use V-ing: cooking.", bn: "is-এর পরে V-ing: cooking।" }),
  fix("last-night-rains", "গত রাতে ভারি বৃষ্টি হয়েছিল।", "Last night it rains heavily.", [
    "Last night it rained heavily.",
    "Last night it has rained heavily.",
    "Last night it is raining heavily.",
  ], { en: "Last night is closed: Past Simple, rained.", bn: "Last night বন্ধ সময়: Past Simple, rained।" }),
  fix("am-knowing", "আমি উত্তরটি জানি।", "I am knowing the answer.", [
    "I know the answer.",
    "I have been knowing the answer.",
    "I am know the answer.",
  ], { en: "Know is a state Verb: no am, no -ing. I know.", bn: "Know অবস্থার Verb: am নয়, -ing নয়। I know।" }),
  fix("has-went", "আয়শা স্কুলে চলে গেছে।", "Aisha has went to school.", [
    "Aisha has gone to school.",
    "Aisha have gone to school.",
    "Aisha has go to school.",
  ], { en: "After has use V3: gone.", bn: "has-এর পরে V3: gone।" }),
  fix("arrived-sleeps", "আমরা পৌঁছালে আবদুল্লাহ ঘুমাচ্ছিল।", "When we arrived, Abdullah sleeps.", [
    "When we arrived, Abdullah was sleeping.",
    "When we arrived, Abdullah is sleeping.",
    "When we arrived, Abdullah has slept.",
  ], { en: "Background in progress in the past: was sleeping.", bn: "অতীতের চলমান পটভূমি: was sleeping।" }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "Abdullah-friday",
    time: HOME,
    bangla: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।",
    accepted: ["Abdullah plays cricket every Friday.", "Abdullah plays cricket every Friday", "Every Friday Abdullah plays cricket.", "Every Friday, Abdullah plays cricket."],
    hint: { en: "Abdullah + plays + cricket + every Friday. Abdullah takes -s.", bn: "Abdullah + plays + cricket + every Friday। Abdullah-র সঙ্গে -s।" },
  },
  {
    id: "Aisha-rice",
    time: HOME,
    bangla: "আয়শা এখন ভাত রান্না করছে।",
    accepted: ["Aisha is cooking rice now.", "Aisha is cooking rice now", "Aisha is cooking rice right now.", "Aisha is cooking rice at the moment.", "Now Aisha is cooking rice.", "Now, Aisha is cooking rice."],
    hint: { en: "Aisha + is + cooking + rice + now. Around now: is + V-ing.", bn: "Aisha + is + cooking + rice + now। এখন: is + V-ing।" },
  },
  {
    id: "lived-since",
    time: CLASS,
    bangla: "আমরা ২০১৯ সাল থেকে এখানে থাকি।",
    accepted: [
      "We have lived here since 2019.",
      "We have lived here since 2019",
      "We've lived here since 2019.",
      "We've lived here since 2019",
      "Since 2019 we have lived here.",
      "Since 2019, we have lived here.",
    ],
    hint: { en: "We + have lived + here + since 2019. Since links the past to now.", bn: "We + have lived + here + since 2019। Since অতীতকে এখনের সঙ্গে জোড়ে।" },
  },
  {
    id: "went-yesterday",
    time: ROAD,
    bangla: "আমি গতকাল স্কুলে গিয়েছিলাম।",
    accepted: ["I went to school yesterday.", "I went to school yesterday", "Yesterday I went to school.", "Yesterday, I went to school."],
    hint: { en: "I + went + to school + yesterday. Yesterday is finished: Past Simple.", bn: "I + went + to school + yesterday। Yesterday শেষ: Past Simple।" },
  },
  {
    id: "read-so-far",
    time: CLASS,
    bangla: "এ পর্যন্ত আমি তিনটি অধ্যায় পড়েছি।",
    accepted: [
      "I have read three chapters so far.",
      "I have read three chapters so far",
      "I've read three chapters so far.",
      "I've read three chapters so far",
      "I have read 3 chapters so far.",
      "So far I have read three chapters.",
      "So far, I have read three chapters.",
    ],
    hint: { en: "I + have read + three chapters + so far. A count takes have + V3.", bn: "I + have read + three chapters + so far। সংখ্যায় have + V3।" },
  },
  {
    id: "rained-last-night",
    time: ROAD,
    bangla: "গত রাতে ঢাকায় বৃষ্টি হয়েছিল।",
    accepted: ["It rained in Dhaka last night.", "It rained in Dhaka last night", "Last night it rained in Dhaka.", "Last night, it rained in Dhaka."],
    hint: { en: "It + rained + in Dhaka + last night. Last night is finished.", bn: "It + rained + in Dhaka + last night। Last night শেষ সময়।" },
  },
  {
    id: "Aisha-just",
    time: HOME,
    bangla: "আয়শা এইমাত্র তার হোমওয়ার্ক শেষ করেছে।",
    accepted: ["Aisha has just finished her homework.", "Aisha has just finished her homework", "Aisha has finished her homework just now.", "Aisha has just finished her homework now."],
    hint: { en: "Aisha + has just finished + her homework. Just links to now.", bn: "Aisha + has just finished + her homework। Just এখনের সঙ্গে জোড়ে।" },
  },
  {
    id: "studying-now",
    time: CLASS,
    bangla: "আমি এখন IELTS-এর জন্য পড়ছি।",
    accepted: [
      "I am studying for IELTS now.",
      "I am studying for IELTS now",
      "I am studying for IELTS right now.",
      "I am studying for IELTS at the moment.",
      "I am studying for IELTS these days.",
      "I'm studying for IELTS now.",
      "I'm studying for IELTS now",
      "Now I am studying for IELTS.",
      "Now, I am studying for IELTS.",
    ],
    hint: { en: "I + am studying + for IELTS + now. Around now: am + V-ing.", bn: "I + am studying + for IELTS + now। এখন: am + V-ing।" },
  },
  {
    id: "watched-sunday",
    time: BAZAR,
    bangla: "আমরা গত রবিবার ম্যাচ দেখেছিলাম।",
    accepted: ["We watched the match last Sunday.", "We watched the match last Sunday", "Last Sunday we watched the match.", "Last Sunday, we watched the match."],
    hint: { en: "We + watched + the match + last Sunday. Finished time: Past Simple.", bn: "We + watched + the match + last Sunday। শেষ সময়: Past Simple।" },
  },
  {
    id: "Abdullah-tea",
    time: HOME,
    bangla: "আবদুল্লাহ রোজ সকালে চা খায়।",
    accepted: ["Abdullah drinks tea every morning.", "Abdullah drinks tea every morning", "Every morning Abdullah drinks tea.", "Every morning, Abdullah drinks tea."],
    hint: { en: "Abdullah + drinks + tea + every morning. A habit takes Present Simple, with -s.", bn: "Abdullah + drinks + tea + every morning। অভ্যাসে Present Simple, -s সহ।" },
  },
];

export const MIX_KIT_PLAYGROUND: Playground = {
  id: MIX_KIT_PLAYGROUND_ID,
  afterStepId: "level-9-step-pressure",
  title: { en: "Mix Kit", bn: "Mix কিট" },
  topic: { en: "Mix Kit", bn: "Mix কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Mix Kit has four parts: Present Simple, Present Cont., Present Perfect and Past Simple. Sort the coloured words.",
        bn: "আপনার Mix কিটে চারটি অংশ: Present Simple, Present Cont., Present Perfect আর Past Simple। রঙিন শব্দগুলো সাজান।",
      },
      instruction: { en: "Which part of the kit is this?", bn: "এটি কিটের কোন অংশ?" },
      rule: {
        text: {
          en: "Present Simple: a habit or truth. Present Cont.: am, is, are + V-ing. Present Perfect: have, has + V3. Past Simple: one past Verb with a finished time.",
          bn: "Present Simple: অভ্যাস বা সত্য। Present Cont.: am, is, are + V-ing। Present Perfect: have, has + V3। Past Simple: শেষ হওয়া সময়ের সঙ্গে একটি অতীতের Verb।",
        },
        example: "We have lived here since 2019.",
        mark: "have lived",
      },
      pick: 8,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed slips: Yesterday I go, I have finished yesterday, I live since 2019, If it will rain, She is cook. Cure each one.",
        bn: "মিশ্র ভুল: Yesterday I go, I have finished yesterday, I live since 2019, If it will rain, She is cook। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the kit: a finished time means Past Simple, since or so far means have + V3, now means am, is, are + V-ing, and after if use the present.",
          bn: "কিট দেখুন: শেষ সময় মানে Past Simple, since বা so far মানে have + V3, now মানে am, is, are + V-ing, আর if-এর পরে present।",
        },
        example: "Yesterday I went to school.",
        mark: "went",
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
          en: "Habit: Present Simple. Now: am, is, are + V-ing. Linked to now: have, has + V3. Finished time: Past Simple.",
          bn: "অভ্যাস: Present Simple। এখন: am, is, are + V-ing। এখনের সঙ্গে যুক্ত: have, has + V3। শেষ সময়: Past Simple।",
        },
        example: "I went to school yesterday.",
        mark: "went",
      },
      pick: 5,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Name the time anchor first, then choose the kit part.", bn: "আগে সময়ের অ্যাঙ্কর বলুন, তারপর কিটের অংশ বাছুন।" },
    { en: "Present Simple for habits, Present Cont. for now, Present Perfect for linked to now, Past Simple for a finished time.", bn: "অভ্যাসে Present Simple, এখনে Present Cont., এখনের সঙ্গে যুক্তে Present Perfect, শেষ সময়ে Past Simple।" },
    { en: "Bonus: Perfect Continuous (have been + V-ing) and the Future (will) join the mix when the time asks for them.", bn: "বোনাস: সময় চাইলে Perfect Continuous (have been + V-ing) আর Future (will) মিশ্রণে যোগ হয়।" },
    { en: "Bangla traps: Yesterday I go, I have finished yesterday, I live since 2019, If it will rain, she is cook.", bn: "বাংলা ফাঁদ: Yesterday I go, I have finished yesterday, I live since 2019, If it will rain, she is cook।" },
  ],
  realLifeTip: {
    en: "{name}, write four lines about your day. One habit, one thing you are doing now, one thing you have finished, and one thing you did yesterday.",
    bn: "{name}, আপনার দিন নিয়ে চারটি লাইন লিখুন। একটি অভ্যাস, এখন যা করছেন, যা শেষ করেছেন, আর গতকাল যা করেছিলেন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Mix Sentences", bn: "আমার Mix বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
