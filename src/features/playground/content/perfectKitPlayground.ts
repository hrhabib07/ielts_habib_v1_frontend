import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const PERFECT_KIT_PLAYGROUND_ID = "level-7-playground-word-kit";

type Kind = "Present Perfect" | "Past Perfect" | "Future Perfect" | "Past Simple";

const KIT_OPTIONS: readonly Kind[] = ["Present Perfect", "Past Perfect", "Future Perfect", "Past Simple"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  "Present Perfect": {
    en: "Present Perfect: have, has + V3. Life so far, since, for, ever, never, already, yet.",
    bn: "Present Perfect: have, has + V3। জীবনের এখন পর্যন্ত, since, for, ever, never, already, yet।",
  },
  "Past Perfect": {
    en: "Past Perfect: had + V3. The earlier of two past actions.",
    bn: "Past Perfect: had + V3। অতীতের দুটি কাজের আগেরটি।",
  },
  "Future Perfect": {
    en: "Future Perfect: will have + V3. Complete by a future time.",
    bn: "Future Perfect: will have + V3। ভবিষ্যতের একটি সময়ের মধ্যে সম্পূর্ণ।",
  },
  "Past Simple": {
    en: "Past Simple: one Verb in the past (V2) with a finished time: yesterday, last week, ago.",
    bn: "Past Simple: অতীতের একটি Verb (V2), সঙ্গে শেষ হওয়া সময়: yesterday, last week, ago।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  "Present Perfect": (word) => ({
    en: `${word} is Present Perfect: have or has + V3, linked to now.`,
    bn: `${word} Present Perfect: have বা has + V3, এখনের সঙ্গে যুক্ত।`,
  }),
  "Past Perfect": (word) => ({
    en: `${word} is Past Perfect: the action that happened first in the past.`,
    bn: `${word} Past Perfect: অতীতে যে কাজটি আগে ঘটেছিল।`,
  }),
  "Future Perfect": (word) => ({
    en: `${word} is Future Perfect: complete by a future time.`,
    bn: `${word} Future Perfect: ভবিষ্যতের একটি সময়ের মধ্যে সম্পূর্ণ।`,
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
  sort("Abdullah-finished", ["Abdullah", "has finished", "his", "homework."], 1, "Present Perfect", "আবদুল্লাহ তার হোমওয়ার্ক শেষ করেছে।"),
  sort("Aisha-cooked", ["Aisha", "had cooked", "rice", "before", "we", "arrived."], 1, "Past Perfect", "আমরা পৌঁছানোর আগেই আয়শা ভাত রান্না করেছিল।"),
  sort("friday-finish", ["By", "Friday,", "I", "will have finished", "the", "book."], 3, "Future Perfect", "শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।"),
  sort("we-visited", ["We", "visited", "Cox's Bazar", "last", "year."], 1, "Past Simple", "আমরা গত বছর কক্সবাজার গিয়েছিলাম।"),
  sort("i-never-seen", ["I", "have never seen", "snow."], 1, "Present Perfect", "আমি কখনো তুষার দেখিনি।"),
  sort("train-left", ["The", "train", "had left", "before", "we", "reached", "the", "station."], 2, "Past Perfect", "আমরা স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।"),
  sort("Aisha-saved", ["By", "2030,", "Aisha", "will have saved", "enough", "money."], 3, "Future Perfect", "২০৩০ সালের মধ্যে আয়শা যথেষ্ট টাকা জমিয়ে ফেলবে।"),
  sort("Abdullah-ate", ["Abdullah", "ate", "biryani", "last", "night."], 1, "Past Simple", "আবদুল্লাহ গত রাতে বিরিয়ানি খেয়েছিল।"),
  sort("we-lived", ["We", "have lived", "in", "Dhaka", "since", "2019."], 1, "Present Perfect", "আমরা ২০১৯ সাল থেকে ঢাকায় আছি।"),
  sort("rain-stopped", ["When", "I", "woke", "up,", "it", "had stopped", "raining."], 5, "Past Perfect", "আমি যখন ঘুম থেকে উঠলাম তখন বৃষ্টি থেমে গিয়েছিল।"),
  sort("noon-eaten", ["By", "noon,", "we", "will have eaten", "lunch."], 3, "Future Perfect", "দুপুরের মধ্যে আমরা দুপুরের খাবার খেয়ে ফেলব।"),
  sort("i-saw", ["I", "saw", "that", "film", "two", "days", "ago."], 1, "Past Simple", "আমি দুই দিন আগে সিনেমাটি দেখেছিলাম।"),
  sort("ever-been", ["Have you ever been", "to", "Sylhet?"], 0, "Present Perfect", "তুমি কি কখনো সিলেটে গিয়েছ?"),
  sort("they-finished", ["They", "had finished", "the", "game", "before", "it", "rained."], 1, "Past Perfect", "বৃষ্টির আগেই তারা খেলা শেষ করেছিল।"),
  sort("dinner-cooked", ["By", "the", "time", "you", "arrive,", "I", "will have cooked", "dinner."], 6, "Future Perfect", "তুমি পৌঁছানোর আগেই আমি রাতের খাবার রান্না করে ফেলব।"),
  sort("Aisha-wrote", ["Aisha", "wrote", "a", "letter", "yesterday."], 1, "Past Simple", "আয়শা গতকাল একটি চিঠি লিখেছিল।"),
  sort("Aisha-already", ["Aisha", "has already eaten", "lunch."], 1, "Present Perfect", "আয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে।"),
];

const KIT_FIX: DoctorItem[] = [
  fix("finished-yesterday", "আমি এটি গতকাল শেষ করেছি।", "I have finished it yesterday.", [
    "I finished it yesterday.",
    "I have finish it yesterday.",
    "I had finished it yesterday.",
  ], { en: "Yesterday is a finished time. Use Past Simple: I finished.", bn: "Yesterday শেষ হওয়া সময়। Past Simple: I finished।" }),
  fix("she-finished-already", "সে ইতিমধ্যে শেষ করেছে।", "She finished already.", [
    "She has finished already.",
    "She have finished already.",
    "She had finish already.",
  ], { en: "Already points to a result now. Do not drop has: She has finished.", bn: "Already এখনকার ফলাফল দেখায়। has বাদ দেবেন না: She has finished।" }, "verb"),
  fix("Abdullah-had-ate", "আমরা আসার আগেই আবদুল্লাহ খেয়েছিল।", "Abdullah had ate before we came.", [
    "Abdullah had eaten before we came.",
    "Abdullah had eat before we came.",
    "Abdullah has eaten before we came.",
  ], { en: "After had use V3: eaten, not ate.", bn: "had-এর পরে V3: eaten, ate নয়।" }),
  fix("friday-will-finished", "শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।", "By Friday, I will finished the book.", [
    "By Friday, I will have finished the book.",
    "By Friday, I will has finished the book.",
    "By Friday, I had finished the book.",
  ], { en: "A future deadline needs all three parts: will have + V3.", bn: "ভবিষ্যতের সময়সীমায় তিনটি অংশই লাগে: will have + V3।" }, "verb"),
  fix("live-since", "আমি ২০১৯ সাল থেকে এখানে আছি।", "I live here since 2019.", [
    "I have lived here since 2019.",
    "I lived here since 2019.",
    "I am live here since 2019.",
  ], { en: "Since links the past to now: I have lived.", bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: I have lived।" }),
  fix("he-have-completed", "সে কাজটি শেষ করেছে।", "He have completed the work.", [
    "He has completed the work.",
    "He had complete the work.",
    "He has complete the work.",
  ], { en: "He takes has: He has completed.", bn: "He-এর সঙ্গে has: He has completed।" }),
  fix("they-will-has", "দুপুরের মধ্যে তারা শেষ করে ফেলবে।", "They will has finished by noon.", [
    "They will have finished by noon.",
    "They will had finished by noon.",
    "They have finished by noon.",
  ], { en: "will goes with have for every Subject, never has.", bn: "will সব Subject-এর সঙ্গে have নেয়, has কখনো নয়।" }),
  fix("seen-last-night", "আমরা গত রাতে সিনেমাটি দেখেছিলাম।", "We have seen that film last night.", [
    "We saw that film last night.",
    "We have saw that film last night.",
    "We had seen that film last night.",
  ], { en: "Last night is a finished time. Use Past Simple: We saw.", bn: "Last night শেষ হওয়া সময়। Past Simple: We saw।" }),
  fix("train-has-left", "আমরা স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।", "When we arrived, the train has left.", [
    "When we arrived, the train had left.",
    "When we arrived, the train have left.",
    "When we arrived, the train had leave.",
  ], { en: "The train left earlier in the past: had left.", bn: "ট্রেন অতীতের আগের সময়ে ছেড়েছে: had left।" }),
  fix("have-went", "আমি সিলেটে গিয়েছি।", "I have went to Sylhet.", [
    "I have gone to Sylhet.",
    "I has gone to Sylhet.",
    "I have go to Sylhet.",
  ], { en: "After have use V3: gone, not went.", bn: "have-এর পরে V3: gone, went নয়।" }),
  fix("Aisha-had-finish", "রাতের খাবারের আগেই আয়শা হোমওয়ার্ক শেষ করেছিল।", "Aisha had finish her homework before dinner.", [
    "Aisha had finished her homework before dinner.",
    "Aisha had finishing her homework before dinner.",
    "Aisha has finished her homework before dinner.",
  ], { en: "After had use V3: finished.", bn: "had-এর পরে V3: finished।" }),
  fix("will-have-took", "২০৩০ সালের মধ্যে আমি IELTS পরীক্ষা দিয়ে ফেলব।", "By 2030, I will have took the IELTS test.", [
    "By 2030, I will have taken the IELTS test.",
    "By 2030, I will have take the IELTS test.",
    "By 2030, I will has taken the IELTS test.",
  ], { en: "After will have use V3: taken, not took.", bn: "will have-এর পরে V3: taken, took নয়।" }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "homework-done",
    time: CLASS,
    bangla: "আমি আমার হোমওয়ার্ক শেষ করেছি।",
    accepted: ["I have finished my homework.", "I have finished my homework", "I've finished my homework.", "I have done my homework.", "I have done my homework"],
    hint: { en: "I + have + finished + my homework. Present Perfect: have + V3.", bn: "I + have + finished + my homework। Present Perfect: have + V3।" },
  },
  {
    id: "Abdullah-snow",
    time: HOME,
    bangla: "আবদুল্লাহ কখনো তুষার দেখেনি।",
    accepted: ["Abdullah has never seen snow.", "Abdullah has never seen snow", "Abdullah has not seen snow.", "Abdullah hasn't seen snow."],
    hint: { en: "Abdullah + has + never + seen + snow. Abdullah takes has.", bn: "Abdullah + has + never + seen + snow। Abdullah-র সঙ্গে has।" },
  },
  {
    id: "dhaka-since",
    time: ROAD,
    bangla: "আমরা ২০১৯ সাল থেকে ঢাকায় আছি।",
    accepted: [
      "We have lived in Dhaka since 2019.",
      "We have lived in Dhaka since 2019",
      "We've lived in Dhaka since 2019.",
      "Since 2019 we have lived in Dhaka.",
      "Since 2019, we have lived in Dhaka.",
    ],
    hint: { en: "We + have lived + in Dhaka + since 2019. Since needs Present Perfect.", bn: "We + have lived + in Dhaka + since 2019। Since-এ Present Perfect লাগে।" },
  },
  {
    id: "Abdullah-homework-yesterday",
    time: HOME,
    bangla: "আবদুল্লাহ গতকাল হোমওয়ার্ক শেষ করেছে।",
    accepted: [
      "Abdullah finished his homework yesterday.",
      "Abdullah finished his homework yesterday",
      "Yesterday Abdullah finished his homework.",
      "Yesterday, Abdullah finished his homework.",
    ],
    hint: { en: "Abdullah + finished + his homework + yesterday. Yesterday is a finished time: Past Simple.", bn: "Abdullah + finished + his homework + yesterday। Yesterday শেষ হওয়া সময়: Past Simple।" },
  },
  {
    id: "shop-closed",
    time: BAZAR,
    bangla: "আমি বাজারে পৌঁছানোর আগেই দোকান বন্ধ হয়ে গিয়েছিল।",
    accepted: [
      "The shop had closed before I reached the bazar.",
      "The shop had closed before I got to the bazar.",
      "The shop had closed before I arrived at the bazar.",
      "Before I reached the bazar, the shop had closed.",
      "Before I got to the bazar, the shop had closed.",
    ],
    hint: { en: "The shop + had closed (earlier) + before I reached the bazar (later).", bn: "The shop + had closed (আগে) + before I reached the bazar (পরে)।" },
  },
  {
    id: "train-left",
    time: ROAD,
    bangla: "আমরা পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।",
    accepted: [
      "The train had left before we arrived.",
      "The train had left before we reached.",
      "The train had left before we got there.",
      "Before we arrived, the train had left.",
    ],
    hint: { en: "The train + had left + before we arrived. Earlier action: had + V3.", bn: "The train + had left + before we arrived। আগের কাজ: had + V3।" },
  },
  {
    id: "friday-book",
    time: CLASS,
    bangla: "শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।",
    accepted: [
      "I will have finished the book by Friday.",
      "I will have finished the book by Friday",
      "By Friday I will have finished the book.",
      "By Friday, I will have finished the book.",
      "I'll have finished the book by Friday.",
    ],
    hint: { en: "I + will have + finished + the book + by Friday.", bn: "I + will have + finished + the book + by Friday।" },
  },
  {
    id: "ielts-2030",
    time: CLASS,
    bangla: "২০৩০ সালের মধ্যে আবদুল্লাহ IELTS পরীক্ষা দিয়ে ফেলবে।",
    accepted: [
      "By 2030, Abdullah will have taken the IELTS test.",
      "By 2030 Abdullah will have taken the IELTS test.",
      "Abdullah will have taken the IELTS test by 2030.",
      "By 2030, Abdullah will have taken IELTS.",
    ],
    hint: { en: "By 2030 + Abdullah + will have taken + the IELTS test.", bn: "By 2030 + Abdullah + will have taken + the IELTS test।" },
  },
  {
    id: "ever-sylhet",
    time: ROAD,
    bangla: "তুমি কি কখনো সিলেটে গিয়েছ?",
    accepted: ["Have you ever been to Sylhet?", "Have you ever been to Sylhet", "Have you ever gone to Sylhet?"],
    hint: { en: "Have + you + ever + been + to Sylhet. Ever points to life so far.", bn: "Have + you + ever + been + to Sylhet। Ever জীবনের এখন পর্যন্ত সময় দেখায়।" },
  },
  {
    id: "exam-yet",
    time: CLASS,
    bangla: "সে এখনো পরীক্ষা শেষ করেনি।",
    accepted: [
      "She has not finished the exam yet.",
      "She hasn't finished the exam yet.",
      "She has not finished the exam yet",
      "She hasn't finished the exam yet",
    ],
    hint: { en: "She + has not + finished + the exam + yet. She takes has.", bn: "She + has not + finished + the exam + yet। She-র সঙ্গে has।" },
  },
  {
    id: "sylhet-last-week",
    time: ROAD,
    bangla: "আমি গত সপ্তাহে সিলেটে গিয়েছিলাম।",
    accepted: [
      "I went to Sylhet last week.",
      "I went to Sylhet last week",
      "Last week I went to Sylhet.",
      "Last week, I went to Sylhet.",
    ],
    hint: { en: "I + went + to Sylhet + last week. Last week is a finished time: Past Simple.", bn: "I + went + to Sylhet + last week। Last week শেষ হওয়া সময়: Past Simple।" },
  },
  {
    id: "Aisha-lunch",
    time: HOME,
    bangla: "আয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে।",
    accepted: [
      "Aisha has already eaten lunch.",
      "Aisha has eaten lunch already.",
      "Aisha has already eaten lunch",
      "Aisha has eaten lunch already",
      "Aisha's already eaten lunch.",
    ],
    hint: { en: "Aisha + has + already + eaten + lunch. Aisha takes has.", bn: "Aisha + has + already + eaten + lunch। Aisha-র সঙ্গে has।" },
  },
];

export const PERFECT_KIT_PLAYGROUND: Playground = {
  id: PERFECT_KIT_PLAYGROUND_ID,
  afterStepId: "level-7-step-vs-past",
  title: { en: "Perfect Kit", bn: "Perfect কিট" },
  topic: { en: "Perfect Kit", bn: "Perfect কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Perfect Kit has four parts: Present Perfect, Past Perfect, Future Perfect, and Past Simple. Sort the coloured words.",
        bn: "আপনার Perfect কিটে চারটি অংশ: Present Perfect, Past Perfect, Future Perfect আর Past Simple। রঙিন শব্দগুলো সাজান।",
      },
      instruction: { en: "Which part of the kit is this?", bn: "এটি কিটের কোন অংশ?" },
      rule: {
        text: {
          en: "Present Perfect: have, has + V3. Past Perfect: had + V3. Future Perfect: will have + V3. Past Simple: one past Verb with a finished time.",
          bn: "Present Perfect: have, has + V3। Past Perfect: had + V3। Future Perfect: will have + V3। Past Simple: শেষ হওয়া সময়ের সঙ্গে একটি অতীতের Verb।",
        },
        example: "By Friday, I will have finished the book.",
        mark: "will have finished",
      },
      pick: 8,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed slips: I have finished yesterday, She finished already, had ate, will finished. Cure each one.",
        bn: "মিশ্র ভুল: I have finished yesterday, She finished already, had ate, will finished। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the kit: finished time means Past Simple, keep the helper (have, has, had, will have), match have to the Subject, and use V3.",
          bn: "কিট দেখুন: শেষ হওয়া সময় মানে Past Simple, সাহায্যকারী শব্দ (have, has, had, will have) রাখুন, Subject-এর সঙ্গে have মেলান, আর V3 ব্যবহার করুন।",
        },
        example: "I finished it yesterday.",
        mark: "finished",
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
          en: "Life so far: have, has + V3. Earlier past: had + V3. By a future time: will have + V3. Finished time: Past Simple.",
          bn: "জীবনের এখন পর্যন্ত: have, has + V3। আগের অতীত: had + V3। ভবিষ্যতের সময়ের মধ্যে: will have + V3। শেষ হওয়া সময়: Past Simple।",
        },
        example: "I have finished my homework.",
        mark: "have finished",
      },
      pick: 5,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Present Perfect: have, has + V3 for life so far, since, for, already, yet.", bn: "Present Perfect: জীবনের এখন পর্যন্ত, since, for, already, yet-এ have, has + V3।" },
    { en: "Past Perfect: had + V3 for the earlier of two past actions.", bn: "Past Perfect: অতীতের দুটি কাজের আগেরটিতে had + V3।" },
    { en: "Future Perfect: will have + V3 for an action complete by a future time.", bn: "Future Perfect: ভবিষ্যতের সময়ের মধ্যে সম্পূর্ণ কাজে will have + V3।" },
    { en: "Bangla traps: I have finished yesterday, I live here since 2019, I have went, She finished already, He have completed.", bn: "বাংলা ফাঁদ: I have finished yesterday, I live here since 2019, I have went, She finished already, He have completed।" },
  ],
  realLifeTip: {
    en: "{name}, write four lines about your life. One thing you have done, one thing you did yesterday, one thing you had done before today, and one thing you will have done by next year.",
    bn: "{name}, নিজের জীবন নিয়ে চারটি লাইন লিখুন। আপনি যা করেছেন, গতকাল যা করেছিলেন, আজকের আগে যা করে ফেলেছিলেন, আর আগামী বছরের মধ্যে যা করে ফেলবেন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Perfect Sentences", bn: "আমার Perfect বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
