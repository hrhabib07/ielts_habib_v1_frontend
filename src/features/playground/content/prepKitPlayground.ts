import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const PREP_KIT_PLAYGROUND_ID = "level-4-playground-word-kit";

type Kind = "Place" | "Time" | "Direction" | "Way · Tool · Purpose";

const KIT_OPTIONS: readonly Kind[] = ["Place", "Time", "Direction", "Way · Tool · Purpose"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  Place: {
    en: "Place words show where: in Dhaka, on the roof, at the bus stop.",
    bn: "স্থানের শব্দ দেখায় কোথায়: in Dhaka, on the roof, at the bus stop।",
  },
  Time: {
    en: "Time words show when: on Friday, in June, at 9 o'clock.",
    bn: "সময়ের শব্দ দেখায় কখন: on Friday, in June, at 9 o'clock।",
  },
  Direction: {
    en: "Direction words show the start or the end: from Dhaka, to school.",
    bn: "দিকের শব্দ দেখায় শুরু বা শেষ: from Dhaka, to school।",
  },
  "Way · Tool · Purpose": {
    en: "These show how, with what, or for whom: by bus, with a pen, for my mother.",
    bn: "এরা দেখায় কীভাবে, কী দিয়ে, বা কার জন্য: by bus, with a pen, for my mother।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  Place: (word) => ({
    en: `${word} shows where something is: a Place word.`,
    bn: `${word} দেখায় কিছু কোথায় আছে: স্থানের শব্দ।`,
  }),
  Time: (word) => ({
    en: `${word} shows when something happens: a Time word.`,
    bn: `${word} দেখায় কিছু কখন ঘটে: সময়ের শব্দ।`,
  }),
  Direction: (word) => ({
    en: `${word} shows the start or the end of a move: a Direction word.`,
    bn: `${word} দেখায় যাত্রার শুরু বা শেষ: দিকের শব্দ।`,
  }),
  "Way · Tool · Purpose": (word) => ({
    en: `${word} shows how, with what, or for whom: a Way, Tool or Purpose word.`,
    bn: `${word} দেখায় কীভাবে, কী দিয়ে, বা কার জন্য: উপায়, হাতিয়ার বা উদ্দেশ্যের শব্দ।`,
  }),
};

function sort(id: string, words: readonly string[], focus: number, answer: Kind, bn: string): NameSwapItem {
  const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  return {
    id,
    words,
    focus,
    options: KIT_OPTIONS,
    answer,
    bn,
    why: KIND_WHY[answer](word),
    trap: KIND_TRAP[answer],
    mode: "label",
  };
}

const KIT_SORT: NameSwapItem[] = [
  sort("in-dhaka", ["Abdullah", "lives", "in", "Dhaka."], 2, "Place", "আবদুল্লাহ ঢাকায় থাকে।"),
  sort("on-friday", ["We", "play", "cricket", "on", "Friday."], 3, "Time", "আমরা শুক্রবারে ক্রিকেট খেলি।"),
  sort("to-sylhet", ["The", "bus", "goes", "from", "Dhaka", "to", "Sylhet."], 5, "Direction", "বাসটি ঢাকা থেকে সিলেটে যায়।"),
  sort("by-rickshaw", ["Aisha", "goes", "to", "school", "by", "rickshaw."], 4, "Way · Tool · Purpose", "আয়শা রিকশায় স্কুলে যায়।"),
  sort("with-pen", ["Abdullah", "writes", "with", "a", "pen."], 2, "Way · Tool · Purpose", "আবদুল্লাহ কলম দিয়ে লেখে।"),
  sort("at-stop", ["Aisha", "waits", "at", "the", "bus", "stop."], 2, "Place", "আয়শা বাস স্টপে অপেক্ষা করে।"),
  sort("at-nine", ["Class", "starts", "at", "9", "o'clock."], 2, "Time", "ক্লাস ৯টায় শুরু হয়।"),
  sort("in-june", ["Mangoes", "are", "sweet", "in", "June."], 3, "Time", "জুনে আম মিষ্টি হয়।"),
  sort("for-mother", ["This", "gift", "is", "for", "my", "mother."], 3, "Way · Tool · Purpose", "এই উপহার আমার মায়ের জন্য।"),
  sort("from-father", ["Aisha", "gets", "a", "gift", "from", "her", "father."], 4, "Direction", "আয়শা তার বাবার কাছ থেকে একটি উপহার পায়।"),
  sort("on-table", ["The", "book", "is", "on", "the", "table."], 3, "Place", "বইটি টেবিলের ওপর আছে।"),
  sort("for-exam", ["Abdullah", "studies", "for", "the", "exam."], 2, "Way · Tool · Purpose", "আবদুল্লাহ পরীক্ষার জন্য পড়ে।"),
  sort("at-night", ["Stars", "shine", "at", "night."], 2, "Time", "রাতে তারা জ্বলে।"),
  sort("to-bazar", ["Aisha", "walks", "to", "the", "bazar."], 2, "Direction", "আয়শা বাজারে হেঁটে যায়।"),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(
  id: string,
  bangla: string,
  sick: string,
  diagnosis: Extract<DoctorItem["diagnosis"], "form" | "extra">,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return { id, bangla, sick, diagnosis, cures, cure, why };
}

const KIT_FIX: DoctorItem[] = [
  doctor("day-on", "আবদুল্লাহ শুক্রবারে ক্রিকেট খেলে।", "Abdullah plays cricket in Friday.", "form", [
    "Abdullah plays cricket on Friday.",
    "Abdullah plays cricket at Friday.",
    "Abdullah play cricket on Friday.",
  ], {
    en: "A day takes on: on Friday.",
    bn: "বারের সঙ্গে on: on Friday।",
  }),
  doctor("go-to", "আমি প্রতিদিন স্কুলে যাই।", "I go school every day.", "form", [
    "I go to school every day.",
    "I go in school every day.",
    "I goes to school every day.",
  ], {
    en: "Bangla hides to inside স্কুলে. English must say it: go to school.",
    bn: "বাংলায় to লুকিয়ে থাকে স্কুলে-র ভেতরে। ইংরেজিতে বলতেই হয়: go to school।",
  }),
  doctor("by-rickshaw", "আয়শা রিকশায় স্কুলে যায়।", "Aisha goes to school with rickshaw.", "form", [
    "Aisha goes to school by rickshaw.",
    "Aisha goes to school by a rickshaw.",
    "Aisha goes to school for rickshaw.",
  ], {
    en: "A vehicle takes by, with no a / an: by rickshaw.",
    bn: "যানবাহনের সঙ্গে by, a / an ছাড়া: by rickshaw।",
  }),
  doctor("stop-at", "আবদুল্লাহ বাস স্টপে অপেক্ষা করে।", "Abdullah waits in the bus stop.", "form", [
    "Abdullah waits at the bus stop.",
    "Abdullah waits on the bus stop.",
    "Abdullah wait at the bus stop.",
  ], {
    en: "A bus stop is one exact spot: at the bus stop.",
    bn: "বাস স্টপ একটি নির্দিষ্ট বিন্দু: at the bus stop।",
  }),
  doctor("good-at", "আয়শা ইংরেজিতে ভালো।", "Aisha is good in English.", "form", [
    "Aisha is good at English.",
    "Aisha is good on English.",
    "Aisha are good at English.",
  ], {
    en: "The fixed pair is good at.",
    bn: "স্থির জোড়া good at।",
  }),
  doctor("noon-at", "আমরা দুপুরে খাই।", "We eat lunch in noon.", "form", [
    "We eat lunch at noon.",
    "We eat lunch on noon.",
    "We eats lunch at noon.",
  ], {
    en: "Noon is one exact moment: at noon.",
    bn: "Noon একটি নির্দিষ্ট মুহূর্ত: at noon।",
  }),
  doctor("home-extra", "আবদুল্লাহ ক্লাসের পর বাসায় যায়।", "Abdullah goes to home after class.", "extra", [
    "Abdullah goes home after class.",
    "Abdullah goes in home after class.",
    "Abdullah go home after class.",
  ], {
    en: "Home is special. We say go home, with no to.",
    bn: "Home বিশেষ। আমরা বলি go home, to ছাড়া।",
  }),
  doctor("table-on", "বইটি টেবিলের ওপর আছে।", "The book is in the table.", "form", [
    "The book is on the table.",
    "The book is at the table.",
    "The book are on the table.",
  ], {
    en: "A table top is a surface: on the table.",
    bn: "টেবিলের ওপরটা একটি তল: on the table।",
  }),
  doctor("interested-in", "আবদুল্লাহ ক্রিকেটে আগ্রহী।", "Abdullah is interested on cricket.", "form", [
    "Abdullah is interested in cricket.",
    "Abdullah is interested at cricket.",
    "Abdullah are interested in cricket.",
  ], {
    en: "The fixed pair is interested in.",
    bn: "স্থির জোড়া interested in।",
  }),
  doctor("with-pen", "আবদুল্লাহ কলম দিয়ে লেখে।", "Abdullah writes by a pen.", "form", [
    "Abdullah writes with a pen.",
    "Abdullah writes for a pen.",
    "Abdullah write with a pen.",
  ], {
    en: "A tool you use takes with: with a pen.",
    bn: "ব্যবহার করা হাতিয়ারের সঙ্গে with: with a pen।",
  }),
  doctor("gift-for", "এই উপহার আমার মায়ের জন্য।", "This gift is with my mother.", "form", [
    "This gift is for my mother.",
    "This gift is by my mother.",
    "This gift are for my mother.",
  ], {
    en: "The person it is meant for takes for: for my mother.",
    bn: "যার উদ্দেশে তার সঙ্গে for: for my mother।",
  }),
  doctor("depend-on", "শিশুরা বাবা-মায়ের ওপর নির্ভর করে।", "Children depend of their parents.", "form", [
    "Children depend on their parents.",
    "Children depend at their parents.",
    "Children depends on their parents.",
  ], {
    en: "The fixed pair is depend on.",
    bn: "স্থির জোড়া depend on।",
  }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "lives-dhaka",
    time: HOME,
    bangla: "আবদুল্লাহ ঢাকায় থাকে।",
    accepted: ["Abdullah lives in Dhaka."],
    hint: { en: "Abdullah + lives + in + Dhaka. A city is an area: in.", bn: "Abdullah + lives + in + Dhaka। শহর একটি এলাকা: in।" },
  },
  {
    id: "stop-wait",
    time: ROAD,
    bangla: "আয়শা বাস স্টপে অপেক্ষা করছে।",
    accepted: ["Aisha waits at the bus stop.", "Aisha is waiting at the bus stop."],
    hint: { en: "Aisha + waits + at + the bus stop. One exact spot: at.", bn: "Aisha + waits + at + the bus stop। একটি নির্দিষ্ট বিন্দু: at।" },
  },
  {
    id: "friday-cricket",
    time: HOME,
    bangla: "আমরা শুক্রবারে ক্রিকেট খেলি।",
    accepted: ["We play cricket on Friday.", "On Friday we play cricket."],
    hint: { en: "We + play + cricket + on Friday. A day takes on.", bn: "We + play + cricket + on Friday। বারের সঙ্গে on।" },
  },
  {
    id: "class-nine",
    time: CLASS,
    bangla: "ক্লাস ৯টায় শুরু হয়।",
    accepted: [
      "Class starts at 9.",
      "The class starts at 9.",
      "Class starts at 9 o'clock.",
      "The class starts at 9 o'clock.",
    ],
    hint: { en: "Class + starts + at + 9. A clock time takes at.", bn: "Class + starts + at + 9। ঘড়ির সময়ের সঙ্গে at।" },
  },
  {
    id: "rickshaw-school",
    time: ROAD,
    bangla: "আমি রিকশায় স্কুলে যাই।",
    accepted: ["I go to school by rickshaw.", "By rickshaw I go to school."],
    hint: { en: "I + go + to school + by rickshaw. No a / an after by.", bn: "I + go + to school + by rickshaw। by-এর পরে a / an নেই।" },
  },
  {
    id: "book-table",
    time: HOME,
    bangla: "বইটি টেবিলের ওপর আছে।",
    accepted: ["The book is on the table."],
    hint: { en: "The book + is + on + the table. A surface takes on.", bn: "The book + is + on + the table। তলের সঙ্গে on।" },
  },
  {
    id: "pen-write",
    time: CLASS,
    bangla: "আবদুল্লাহ কলম দিয়ে লেখে।",
    accepted: ["Abdullah writes with a pen."],
    hint: { en: "Abdullah + writes + with + a pen. A tool takes with.", bn: "Abdullah + writes + with + a pen। হাতিয়ারের সঙ্গে with।" },
  },
  {
    id: "gift-mother",
    time: HOME,
    bangla: "এই উপহার আমার মায়ের জন্য।",
    accepted: ["This gift is for my mother."],
    hint: { en: "This gift + is + for + my mother. The person it is meant for takes for.", bn: "This gift + is + for + my mother। যার উদ্দেশে তার সঙ্গে for।" },
  },
  {
    id: "good-english",
    time: CLASS,
    bangla: "আয়শা ইংরেজিতে ভালো।",
    accepted: ["Aisha is good at English."],
    hint: { en: "Aisha + is + good at + English. The pair is good at.", bn: "Aisha + is + good at + English। জোড়াটি good at।" },
  },
  {
    id: "mango-june",
    time: BAZAR,
    bangla: "জুনে আম মিষ্টি হয়।",
    accepted: ["Mangoes are sweet in June.", "In June mangoes are sweet."],
    hint: { en: "Mangoes + are + sweet + in June. A month takes in.", bn: "Mangoes + are + sweet + in June। মাসের সঙ্গে in।" },
  },
  {
    id: "bus-sylhet",
    time: ROAD,
    bangla: "বাসটি ঢাকা থেকে সিলেটে যায়।",
    accepted: ["The bus goes from Dhaka to Sylhet."],
    hint: { en: "The bus + goes + from Dhaka + to Sylhet. Start with from, end with to.", bn: "The bus + goes + from Dhaka + to Sylhet। from শুরু, to শেষ।" },
  },
  {
    id: "interested-cricket",
    time: CLASS,
    bangla: "আবদুল্লাহ ক্রিকেটে আগ্রহী।",
    accepted: ["Abdullah is interested in cricket."],
    hint: { en: "Abdullah + is + interested in + cricket. The pair is interested in.", bn: "Abdullah + is + interested in + cricket। জোড়াটি interested in।" },
  },
];

export const PREP_KIT_PLAYGROUND: Playground = {
  id: PREP_KIT_PLAYGROUND_ID,
  afterStepId: "level-4-step-pairs",
  title: { en: "Prep Kit", bn: "Prep কিট" },
  topic: { en: "Prep Kit", bn: "Prep কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Prep Kit has four parts: Place, Time, Direction, and Way · Tool · Purpose. Sort the coloured word.",
        bn: "আপনার Prep কিটে চারটি অংশ: স্থান, সময়, দিক, আর উপায় · হাতিয়ার · উদ্দেশ্য। রঙিন শব্দটি সাজান।",
      },
      instruction: { en: "What does this small word show?", bn: "এই ছোট শব্দটি কী দেখায়?" },
      rule: {
        text: {
          en: "Place: in, on, at. Time: in, on, at. Direction: to, from. Way, Tool, Purpose: by, with, for.",
          bn: "স্থান: in, on, at। সময়: in, on, at। দিক: to, from। উপায়, হাতিয়ার, উদ্দেশ্য: by, with, for।",
        },
        example: "Aisha goes to school by rickshaw.",
        mark: "by",
      },
      pick: 6,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed errors: in Friday, go school, with rickshaw, in the bus stop, good in. Cure each one.",
        bn: "মিশ্র ভুল: in Friday, go school, with rickshaw, in the bus stop, good in। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the small word: place, time, direction, or a fixed pair.",
          bn: "ছোট শব্দটি দেখুন: স্থান, সময়, দিক, বা স্থির জোড়া।",
        },
        example: "I go to school on Friday.",
        mark: "to",
      },
      pick: 6,
      items: KIT_FIX,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself with the right small word in each place.",
        bn: "{name}, প্রতিটি জায়গায় সঠিক ছোট শব্দ বসিয়ে পুরো বাক্যটি নিজে বানান।",
      },
      instruction: { en: "Tap the words in English order.", bn: "শব্দগুলো ইংরেজি ক্রমে ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Small word + Noun: in Dhaka, on Friday, at 9, to school, by bus.",
          bn: "ছোট শব্দ + Noun: in Dhaka, on Friday, at 9, to school, by bus।",
        },
        example: "Abdullah lives in Dhaka.",
        mark: "in Dhaka",
      },
      pick: 4,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Prepositions sit before a Noun and show place, time, direction, or how.", bn: "Preposition Noun-এর আগে বসে এবং দেখায় স্থান, সময়, দিক, বা কীভাবে।" },
    { en: "in / on / at: area, surface, spot for place. Month, day, clock for time.", bn: "in / on / at: স্থানের জন্য এলাকা, তল, বিন্দু। সময়ের জন্য মাস, বার, ঘড়ি।" },
    { en: "go to school, from Dhaka to Sylhet, by bus, with a pen, for my mother.", bn: "go to school, from Dhaka to Sylhet, by bus, with a pen, for my mother।" },
    { en: "Bangla traps: in Friday, go school, with rickshaw, good in.", bn: "বাংলা ফাঁদ: in Friday, go school, with rickshaw, good in।" },
  ],
  realLifeTip: {
    en: "{name}, write three lines about your day today. Use in, on, at, to and by at least once each.",
    bn: "{name}, আজ নিজের দিন নিয়ে তিনটি লাইন লিখুন। in, on, at, to আর by অন্তত একবার করে ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Preposition Sentences", bn: "আমার Preposition বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
