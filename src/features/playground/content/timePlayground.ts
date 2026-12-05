import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";

type TimePrep = "in" | "on" | "at";

const TIME_OPTIONS: readonly TimePrep[] = ["in", "on", "at"];

const TIME_TRAP: Readonly<Record<TimePrep, Bilingual>> = {
  in: {
    en: "Is it a month, a year, a season or a part of the day? Then in.",
    bn: "এটি কি মাস, বছর, ঋতু বা দিনের অংশ? তাহলে in।",
  },
  on: {
    en: "Is it a day of the week or a date? Then on.",
    bn: "এটি কি সপ্তাহের বার বা তারিখ? তাহলে on।",
  },
  at: {
    en: "Is it a clock time or one exact moment, like noon or night? Then at.",
    bn: "এটি কি ঘড়ির সময় বা নির্দিষ্ট মুহূর্ত, যেমন noon বা night? তাহলে at।",
  },
};

function pick(id: string, before: string, answer: TimePrep, after: string, bn: string, why: Bilingual): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: TIME_OPTIONS,
    answer,
    bn,
    why,
    trap: TIME_TRAP[answer],
  };
}

const TIME_PICK: NameSwapItem[] = [
  pick("friday", "We play cricket", "on", "Friday.", "আমরা শুক্রবারে ক্রিকেট খেলি।", {
    en: "A day takes on: on Friday.",
    bn: "বারের সঙ্গে on: on Friday।",
  }),
  pick("six", "Abdullah wakes up", "at", "6 o'clock.", "আবদুল্লাহ ৬টায় ঘুম থেকে ওঠে।", {
    en: "Clock time takes at: at 6 o'clock.",
    bn: "ঘড়ির সময়ের সঙ্গে at: at 6 o'clock।",
  }),
  pick("june", "Mangoes are sweet", "in", "June.", "জুনে আম মিষ্টি হয়।", {
    en: "A month takes in: in June.",
    bn: "মাসের সঙ্গে in: in June।",
  }),
  pick("victory", "Victory Day is", "on", "16 December.", "বিজয় দিবস ১৬ ডিসেম্বর।", {
    en: "A date takes on: on 16 December.",
    bn: "তারিখের সঙ্গে on: on 16 December।",
  }),
  pick("year", "Aisha was born", "in", "2008.", "আয়শা ২০০৮ সালে জন্মেছে।", {
    en: "A year takes in: in 2008.",
    bn: "বছরের সঙ্গে in: in 2008।",
  }),
  pick("noon", "We eat lunch", "at", "noon.", "আমরা দুপুরে খাই।", {
    en: "Noon is one exact moment: at noon.",
    bn: "Noon একটি নির্দিষ্ট মুহূর্ত: at noon।",
  }),
  pick("winter", "It is cold in Dhaka", "in", "winter.", "শীতকালে ঢাকায় ঠান্ডা পড়ে।", {
    en: "A season takes in: in winter.",
    bn: "ঋতুর সঙ্গে in: in winter।",
  }),
  pick("sunday", "We have English class", "on", "Sunday.", "আমাদের রবিবারে ইংরেজি ক্লাস আছে।", {
    en: "A day takes on: on Sunday.",
    bn: "বারের সঙ্গে on: on Sunday।",
  }),
  pick("evening", "Abdullah plays football", "in", "the evening.", "আবদুল্লাহ সন্ধ্যায় ফুটবল খেলে।", {
    en: "A part of the day takes in: in the evening.",
    bn: "দিনের অংশের সঙ্গে in: in the evening।",
  }),
  pick("night", "Stars shine", "at", "night.", "রাতে তারা জ্বলে।", {
    en: "Night is the exception: at night.",
    bn: "Night ব্যতিক্রম: at night।",
  }),
  pick("nine", "Aisha's class starts", "at", "9 o'clock.", "আয়েশার ক্লাস ৯টায় শুরু হয়।", {
    en: "Clock time takes at: at 9 o'clock.",
    bn: "ঘড়ির সময়ের সঙ্গে at: at 9 o'clock।",
  }),
  pick("feb", "We celebrate Language Day", "on", "21 February.", "আমরা ২১ ফেব্রুয়ারি ভাষা দিবস পালন করি।", {
    en: "A date takes on: on 21 February.",
    bn: "তারিখের সঙ্গে on: on 21 February।",
  }),
  pick("rainy", "It rains a lot", "in", "the monsoon.", "বর্ষাকালে অনেক বৃষ্টি হয়।", {
    en: "A season takes in: in the monsoon.",
    bn: "ঋতুর সঙ্গে in: in the monsoon।",
  }),
  pick("fri-morning", "Abdullah visits his uncle", "on", "Friday morning.", "আবদুল্লাহ শুক্রবার সকালে তার চাচার সঙ্গে দেখা করে।", {
    en: "A day plus a part of the day takes on: on Friday morning.",
    bn: "বার আর দিনের অংশ একসঙ্গে থাকলে on: on Friday morning।",
  }),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(
  id: string,
  bangla: string,
  sick: string,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return { id, bangla, sick, diagnosis: "form", cures, cure, why };
}

const DAY_ON: Bilingual = {
  en: "Bangla uses -এ for every time: শুক্রবারে. English uses on for a day or a date.",
  bn: "বাংলায় সব সময়ে -এ: শুক্রবারে। ইংরেজিতে বার বা তারিখের সঙ্গে on।",
};

const CLOCK_AT: Bilingual = {
  en: "Bangla uses -য় for clock time: ৬টায়. English uses at for a clock time.",
  bn: "বাংলায় ঘড়ির সময়ে -য়: ৬টায়। ইংরেজিতে ঘড়ির সময়ের সঙ্গে at।",
};

const MONTH_IN: Bilingual = {
  en: "Bangla uses -এ for a month: জুনে. English uses in for a month, year or season.",
  bn: "বাংলায় মাসে -এ: জুনে। ইংরেজিতে মাস, বছর বা ঋতুর সঙ্গে in।",
};

const PART_IN: Bilingual = {
  en: "A part of the day takes in: in the morning, in the evening. Night is the exception: at night.",
  bn: "দিনের অংশের সঙ্গে in: in the morning, in the evening। Night ব্যতিক্রম: at night।",
};

const TIME_TRAP_DOCTOR: DoctorItem[] = [
  doctor(
    "play-friday",
    "আমরা শুক্রবারে ক্রিকেট খেলি।",
    "We play cricket in Friday.",
    ["We play cricket on Friday.", "We play cricket at Friday.", "We plays cricket on Friday."],
    DAY_ON,
  ),
  doctor(
    "wake-six",
    "আবদুল্লাহ ৬টায় ঘুম থেকে ওঠে।",
    "Abdullah wakes up in 6 o'clock.",
    ["Abdullah wakes up at 6 o'clock.", "Abdullah wakes up on 6 o'clock.", "Abdullah wake up at 6 o'clock."],
    CLOCK_AT,
  ),
  doctor(
    "mango-june",
    "জুনে আম মিষ্টি হয়।",
    "Mangoes are sweet on June.",
    ["Mangoes are sweet in June.", "Mangoes are sweet at June.", "Mango are sweet in June."],
    MONTH_IN,
  ),
  doctor(
    "victory-date",
    "বিজয় দিবস ১৬ ডিসেম্বর।",
    "Victory Day is in 16 December.",
    ["Victory Day is on 16 December.", "Victory Day is at 16 December.", "Victory Day are on 16 December."],
    DAY_ON,
  ),
  doctor(
    "study-evening",
    "আয়শা সন্ধ্যায় পড়ে।",
    "Aisha studies on the evening.",
    ["Aisha studies in the evening.", "Aisha studies at the evening.", "Aisha study in the evening."],
    PART_IN,
  ),
  doctor(
    "stars-night",
    "রাতে তারা জ্বলে।",
    "Stars shine in night.",
    ["Stars shine at night.", "Stars shine on night.", "Star shines at night."],
    PART_IN,
  ),
  doctor(
    "class-nine",
    "ক্লাস ৯টায় শুরু হয়।",
    "The class starts on 9 o'clock.",
    ["The class starts at 9 o'clock.", "The class starts in 9 o'clock.", "The class start at 9 o'clock."],
    CLOCK_AT,
  ),
  doctor(
    "born-year",
    "আয়শা ২০০৮ সালে জন্মেছে।",
    "Aisha was born on 2008.",
    ["Aisha was born in 2008.", "Aisha was born at 2008.", "Aisha were born in 2008."],
    MONTH_IN,
  ),
  doctor(
    "sunday-class",
    "আমাদের রবিবারে ইংরেজি ক্লাস আছে।",
    "We have English class at Sunday.",
    ["We have English class on Sunday.", "We have English class in Sunday.", "We has English class on Sunday."],
    DAY_ON,
  ),
  doctor(
    "winter-cold",
    "শীতকালে ঢাকায় ঠান্ডা পড়ে।",
    "It is cold in Dhaka on winter.",
    ["It is cold in Dhaka in winter.", "It is cold in Dhaka at winter.", "It are cold in Dhaka in winter."],
    MONTH_IN,
  ),
  doctor(
    "noon-lunch",
    "আমরা দুপুরে খাই।",
    "We eat lunch in noon.",
    ["We eat lunch at noon.", "We eat lunch on noon.", "We eats lunch at noon."],
    CLOCK_AT,
  ),
  doctor(
    "eid-friday",
    "ঈদ এ বছর শুক্রবারে।",
    "Eid is in Friday this year.",
    ["Eid is on Friday this year.", "Eid is at Friday this year.", "Eid are on Friday this year."],
    DAY_ON,
  ),
];

const NOT_A_TIME: Bilingual = {
  en: "Start with in, on or at, then the time. For example: on Friday.",
  bn: "in, on বা at দিয়ে শুরু করুন, তারপর সময়। যেমন: on Friday।",
};

/** Only exact, clearly wrong slips are listed. Everything else is judged normally. */
function talk(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  wrong: readonly { text: string; hint: Bilingual }[],
): TalkItem {
  return { id, question, frame: { after }, accepts: "any", allowSelf: false, selfHint: NOT_A_TIME, cards, traps: wrong };
}

const TIME_TALK: TalkItem[] = [
  talk(
    "class-start",
    { en: "When does Aisha's class start? Type at + a clock time.", bn: "আয়েশার ক্লাস কখন শুরু হয়? at + ঘড়ির সময় লিখুন।" },
    "Aisha's class starts.",
    ["At 9 o'clock", "At 8 o'clock", "At 10 o'clock", "At noon"],
    [
      { text: "in o'clock", hint: TIME_TRAP.at },
      { text: "on o'clock", hint: TIME_TRAP.at },
    ],
  ),
  talk(
    "weekend-day",
    { en: "Which day do many people in Bangladesh rest? Type on + a day.", bn: "বাংলাদেশে কোন বারে অনেকে বিশ্রাম নেয়? on + একটি বার লিখুন।" },
    "many people rest.",
    ["On Friday", "On Saturday", "On Sunday", "On Thursday"],
    [
      { text: "in friday", hint: TIME_TRAP.on },
      { text: "at friday", hint: TIME_TRAP.on },
    ],
  ),
  talk(
    "play-cricket",
    { en: "When does Abdullah play cricket? Type in + a part of the day or a season.", bn: "আবদুল্লাহ কখন ক্রিকেট খেলে? in + দিনের অংশ বা ঋতু লিখুন।" },
    "Abdullah plays cricket.",
    ["In the evening", "In the afternoon", "In winter", "In summer"],
    [
      { text: "on the evening", hint: PART_IN },
      { text: "at the evening", hint: PART_IN },
      { text: "on winter", hint: TIME_TRAP.in },
    ],
  ),
  talk(
    "eat-mango",
    { en: "When do many Bangladeshis eat mangoes? Type in + a month or season.", bn: "বাংলাদেশিরা কখন বেশি আম খায়? in + একটি মাস বা ঋতু লিখুন।" },
    "many Bangladeshis eat mangoes.",
    ["In June", "In summer", "In May", "In July"],
    [
      { text: "on june", hint: TIME_TRAP.in },
      { text: "at june", hint: TIME_TRAP.in },
      { text: "at summer", hint: TIME_TRAP.in },
    ],
  ),
  talk(
    "victory-day",
    { en: "When do we celebrate Victory Day? Type on + the date.", bn: "আমরা বিজয় দিবস কবে পালন করি? on + তারিখ লিখুন।" },
    "we celebrate Victory Day.",
    ["On 16 December", "On December 16", "On 16th December", "On the 16th of December"],
    [
      { text: "in december", hint: TIME_TRAP.on },
      { text: "at december", hint: TIME_TRAP.on },
    ],
  ),
  talk(
    "go-sleep",
    { en: "When do you go to sleep? Type at + a clock time.", bn: "আপনি কখন ঘুমাতে যান? at + ঘড়ির সময় লিখুন।" },
    "I go to sleep.",
    ["At 10 o'clock", "At 9 o'clock", "At 11 o'clock", "At midnight"],
    [
      { text: "in o'clock", hint: TIME_TRAP.at },
      { text: "on midnight", hint: TIME_TRAP.at },
    ],
  ),
];

export const TIME_PLAYGROUND: Playground = {
  id: "level-4-playground-time",
  afterStepId: "level-4-step-time",
  title: { en: "Time Playground", bn: "সময় প্লেগ্রাউন্ড" },
  topic: { en: "Time · in on at", bn: "সময় · in on at" },
  rounds: [
    {
      id: "time-pick",
      kind: "name-swap",
      title: { en: "In, On or At?", bn: "In, On নাকি At?" },
      goal: {
        en: "Look at the time word. Long time, one day, or one exact moment?",
        bn: "সময়ের শব্দটি দেখুন। লম্বা সময়, একটি দিন, নাকি নির্দিষ্ট মুহূর্ত?",
      },
      instruction: { en: "Pick in, on or at.", bn: "in, on নাকি at বেছে নিন।" },
      rule: {
        text: {
          en: "in = month, year, season, part of day · on = day, date · at = clock time.",
          bn: "in = মাস, বছর, ঋতু, দিনের অংশ · on = বার, তারিখ · at = ঘড়ির সময়।",
        },
        example: "We play cricket on Friday.",
        mark: "on",
      },
      pick: 6,
      items: TIME_PICK,
    },
    {
      id: "time-trap",
      kind: "sentence-doctor",
      title: { en: "শুক্রবারে Doctor", bn: "শুক্রবারে ডাক্তার" },
      goal: {
        en: "Bangla uses -এ for every time. English must choose. Cure the sick sentence.",
        bn: "বাংলায় সব সময়ে -এ। ইংরেজিতে বেছে নিতে হয়। অসুস্থ বাক্যটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "শুক্রবারে → on Friday. জুনে → in June. ৬টায় → at 6.",
          bn: "শুক্রবারে → on Friday। জুনে → in June। ৬টায় → at 6।",
        },
        example: "Abdullah plays on Friday.",
        mark: "on Friday",
      },
      pick: 6,
      items: TIME_TRAP_DOCTOR,
    },
    {
      id: "time-talk",
      kind: "talk",
      title: { en: "Time Talk", bn: "সময় নিয়ে কথা" },
      goal: {
        en: "Answer with the small word and the time. Say it out loud as you type.",
        bn: "ছোট শব্দ আর সময় দিয়ে উত্তর দিন। লেখার সময় জোরে বলুন।",
      },
      instruction: { en: "Type in / on / at + the time.", bn: "in / on / at + সময় লিখুন।" },
      rule: {
        text: {
          en: "Type the small word and the time. The rest of the sentence is ready.",
          bn: "ছোট শব্দ আর সময় লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "On Friday many people rest.",
        mark: "On Friday",
      },
      pick: 4,
      items: TIME_TALK,
    },
  ],
  learned: [
    { en: "in = month, year, season, part of the day.", bn: "in = মাস, বছর, ঋতু, দিনের অংশ।" },
    { en: "on = day of the week or a date.", bn: "on = সপ্তাহের বার বা তারিখ।" },
    { en: "at = clock time, noon, night.", bn: "at = ঘড়ির সময়, noon, night।" },
    { en: "Bangla -এ covers all times. English chooses: on Friday, in June, at 6.", bn: "বাংলার -এ সব সময়ের জন্য। ইংরেজিতে বেছে নিতে হয়: on Friday, in June, at 6।" },
  ],
  realLifeTip: {
    en: "{name}, say your day in English today: I wake up at 6. I study in the evening. On Friday I rest.",
    bn: "{name}, আজ নিজের দিনটি ইংরেজিতে বলুন: I wake up at 6. I study in the evening. On Friday I rest।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Time Sentences", bn: "আমার সময়ের বাক্য" },
    sub: { en: "Sentences you fixed yourself, {name}!", bn: "{name}, নিজের হাতে ঠিক করা বাক্য!" },
  },
};
