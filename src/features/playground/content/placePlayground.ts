import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";

const ONLY_PREPS: Bilingual = {
  en: "That is not the small place word. Find the word that links the Verb to the place.",
  bn: "এটি স্থানের ছোট শব্দ নয়। Verb-কে জায়গার সঙ্গে জোড়া শব্দটি খুঁজুন।",
};

const SMALL_BEFORE: Bilingual = {
  en: "That word belongs to the place Noun. The preposition sits before it.",
  bn: "এই শব্দ জায়গার Noun-এর অংশ। Preposition এর আগে বসে।",
};

const NAMES_PLACE: Bilingual = {
  en: "That is the place itself, a Noun. The preposition comes right before it.",
  bn: "এটি জায়গাটির নাম, একটি Noun। Preposition এর ঠিক আগে বসে।",
};

const PLACE_HELPERS = new Set(["the", "a", "an", "my", "his", "her", "our", "their", "your"]);

/** Every wrong word gets a place-preposition hint, never the Verb hint of the Level 1 spotlight. */
function spot(
  id: string,
  words: readonly string[],
  prep: number,
  nouns: readonly number[],
  bn: string,
  why: Bilingual,
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((word, index) => {
    if (index === prep) return [];
    const bare = word.toLowerCase().replace(/[.,!?]+$/, "");
    const hint = PLACE_HELPERS.has(bare) ? SMALL_BEFORE : nouns.includes(index) ? NAMES_PLACE : ONLY_PREPS;
    return [{ index, hint }];
  });
  return { id, words, verb: prep, bn, why, traps, role: "Preposition" };
}

const PLACE_SPOT: SpotlightItem[] = [
  spot("Abdullah-dhaka", ["Abdullah", "lives", "in", "Dhaka."], 2, [3], "আবদুল্লাহ ঢাকায় থাকে।", {
    en: "In sits before the place Dhaka.",
    bn: "In বসেছে জায়গা Dhaka-র আগে।",
  }),
  spot("book-table", ["The", "book", "is", "on", "the", "table."], 3, [1, 5], "বইটি টেবিলের ওপর আছে।", {
    en: "On sits before the place the table.",
    bn: "On বসেছে জায়গা the table-এর আগে।",
  }),
  spot("Aisha-stop", ["Aisha", "waits", "at", "the", "bus", "stop."], 2, [5], "আয়শা বাস স্টপে অপেক্ষা করে।", {
    en: "At sits before the place the bus stop.",
    bn: "At বসেছে জায়গা the bus stop-এর আগে।",
  }),
  spot("karim-roof", ["Yusuf", "sits", "on", "the", "roof."], 2, [4], "ইউসুফ ছাদে বসে আছে।", {
    en: "On sits before the place the roof.",
    bn: "On বসেছে জায়গা the roof-এর আগে।",
  }),
  spot("students-class", ["We", "are", "in", "the", "classroom."], 2, [4], "আমরা শ্রেণিকক্ষে আছি।", {
    en: "In sits before the place the classroom.",
    bn: "In বসেছে জায়গা the classroom-এর আগে।",
  }),
  spot("uncle-bank", ["My", "uncle", "works", "at", "a", "bank."], 3, [1, 5], "আমার চাচা একটি ব্যাংকে কাজ করেন।", {
    en: "At sits before the place a bank.",
    bn: "At বসেছে জায়গা a bank-এর আগে।",
  }),
  spot("pen-bag", ["Aisha", "has", "a", "pen", "in", "her", "bag."], 4, [3, 6], "আয়েশার ব্যাগে একটি কলম আছে।", {
    en: "In sits before the place her bag.",
    bn: "In বসেছে জায়গা her bag-এর আগে।",
  }),
  spot("rickshaw-road", ["Rickshaws", "run", "on", "the", "road."], 2, [0, 4], "রিকশা রাস্তায় চলে।", {
    en: "On sits before the place the road.",
    bn: "On বসেছে জায়গা the road-এর আগে।",
  }),
  spot("Aisha-room", ["Aisha", "sleeps", "in", "her", "room."], 2, [4], "আয়শা তার ঘরে ঘুমায়।", {
    en: "In sits before the place her room.",
    bn: "In বসেছে জায়গা her room-এর আগে।",
  }),
  spot("cat-bed", ["The", "cat", "sits", "on", "my", "bed."], 3, [1, 5], "বিড়ালটি আমার বিছানায় বসে আছে।", {
    en: "On sits before the place my bed.",
    bn: "On বসেছে জায়গা my bed-এর আগে।",
  }),
  spot("Abdullah-station", ["Abdullah", "waits", "at", "the", "station."], 2, [4], "আবদুল্লাহ স্টেশনে অপেক্ষা করে।", {
    en: "At sits before the place the station.",
    bn: "At বসেছে জায়গা the station-এর আগে।",
  }),
  spot("grandparents-bd", ["My", "grandparents", "live", "in", "Bangladesh."], 3, [1, 4], "আমার দাদা-দাদি বাংলাদেশে থাকেন।", {
    en: "In sits before the place Bangladesh.",
    bn: "In বসেছে জায়গা Bangladesh-এর আগে।",
  }),
];

const IN_TRAP: Bilingual = {
  en: "Is it inside an area, a room, a city or a country? Then in.",
  bn: "এটি কি কোনো এলাকা, ঘর, শহর বা দেশের ভেতরে? তাহলে in।",
};

const ON_TRAP: Bilingual = {
  en: "Is it touching the top of a surface, like a roof, table, wall or road? Then on.",
  bn: "এটি কি ছাদ, টেবিল, দেয়াল বা রাস্তার মতো তলের ওপরে? তাহলে on।",
};

const AT_TRAP: Bilingual = {
  en: "Is it one exact spot, like a stop, door or station? Then at.",
  bn: "এটি কি বাস স্টপ, দরজা বা স্টেশনের মতো একটি নির্দিষ্ট বিন্দু? তাহলে at।",
};

type PlacePrep = "in" | "on" | "at";

const PLACE_OPTIONS: readonly PlacePrep[] = ["in", "on", "at"];
const PLACE_TRAP: Readonly<Record<PlacePrep, Bilingual>> = { in: IN_TRAP, on: ON_TRAP, at: AT_TRAP };

function placePick(id: string, before: string, answer: PlacePrep, after: string, bn: string, why: Bilingual): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: PLACE_OPTIONS,
    answer,
    bn,
    why,
    trap: PLACE_TRAP[answer],
  };
}

const PLACE_PICK: NameSwapItem[] = [
  placePick("dhaka", "Abdullah lives", "in", "Dhaka.", "আবদুল্লাহ ঢাকায় থাকে।", {
    en: "A city is an area: in Dhaka.",
    bn: "শহর একটি এলাকা: in Dhaka।",
  }),
  placePick("table", "The phone is", "on", "the table.", "ফোনটি টেবিলের ওপর আছে।", {
    en: "A table top is a surface: on the table.",
    bn: "টেবিলের ওপরটা একটি তল: on the table।",
  }),
  placePick("stop", "Aisha waits", "at", "the bus stop.", "আয়শা বাস স্টপে অপেক্ষা করে।", {
    en: "A bus stop is one exact spot: at the bus stop.",
    bn: "বাস স্টপ একটি নির্দিষ্ট বিন্দু: at the bus stop।",
  }),
  placePick("roof", "Yusuf flies a kite", "on", "the roof.", "ইউসুফ ছাদে ঘুড়ি ওড়ায়।", {
    en: "A roof is a surface: on the roof.",
    bn: "ছাদ একটি তল: on the roof।",
  }),
  placePick("classroom", "The students are", "in", "the classroom.", "শিক্ষার্থীরা শ্রেণিকক্ষে আছে।", {
    en: "A classroom has walls around it: in the classroom.",
    bn: "শ্রেণিকক্ষের চারপাশে দেয়াল আছে: in the classroom।",
  }),
  placePick("door", "My father is", "at", "the door.", "আমার বাবা দরজায় আছেন।", {
    en: "A door is one exact spot: at the door.",
    bn: "দরজা একটি নির্দিষ্ট বিন্দু: at the door।",
  }),
  placePick("road", "There are many rickshaws", "on", "the road.", "রাস্তায় অনেক রিকশা আছে।", {
    en: "A road is a surface: on the road.",
    bn: "রাস্তা একটি তল: on the road।",
  }),
  placePick("village", "My cousin lives", "in", "a small village.", "আমার কাজিন একটি ছোট গ্রামে থাকে।", {
    en: "A village is an area: in a small village.",
    bn: "গ্রাম একটি এলাকা: in a small village।",
  }),
  placePick("wall", "Aisha's picture is", "on", "the wall.", "আয়েশার ছবিটি দেয়ালে আছে।", {
    en: "A wall is a surface: on the wall.",
    bn: "দেয়াল একটি তল: on the wall।",
  }),
  placePick("station", "Abdullah is", "at", "the station.", "আবদুল্লাহ স্টেশনে আছে।", {
    en: "A station is one exact spot: at the station.",
    bn: "স্টেশন একটি নির্দিষ্ট বিন্দু: at the station।",
  }),
  placePick("room", "Abdullah sleeps", "in", "his room.", "আবদুল্লাহ তার ঘরে ঘুমায়।", {
    en: "A room is a closed space: in his room.",
    bn: "ঘর একটি বন্ধ জায়গা: in his room।",
  }),
  placePick("gate", "Aisha is waiting", "at", "the school gate.", "আয়শা স্কুলের গেটে অপেক্ষা করছে।", {
    en: "A gate is one exact spot: at the school gate.",
    bn: "গেট একটি নির্দিষ্ট বিন্দু: at the school gate।",
  }),
  placePick("chair", "Abdullah's bag is", "on", "the chair.", "আবদুল্লাহর ব্যাগ চেয়ারের ওপর আছে।", {
    en: "A chair seat is a surface: on the chair.",
    bn: "চেয়ারের আসন একটি তল: on the chair।",
  }),
];

const NOT_A_PERSON: Bilingual = {
  en: "Start with in, on or at, then the place. For example: in Dhaka.",
  bn: "in, on বা at দিয়ে শুরু করুন, তারপর জায়গা। যেমন: in Dhaka।",
};

const WRONG_PLACE: Bilingual = {
  en: "Check the shape of the place: area = in, surface = on, exact spot = at.",
  bn: "জায়গার আকার দেখুন: এলাকা = in, তল = on, নির্দিষ্ট বিন্দু = at।",
};

const CITY_IN: Bilingual = {
  en: "A city or country is a big area. It takes in.",
  bn: "শহর বা দেশ বড় এলাকা। এর সঙ্গে in।",
};

const SPOT_AT: Bilingual = {
  en: "A stop, a gate or a corner is one exact spot. It takes at.",
  bn: "স্টপ, গেট বা মোড় একটি নির্দিষ্ট বিন্দু। এর সঙ্গে at।",
};

const SURFACE_ON: Bilingual = {
  en: "A roof, a field or a beach is a surface. It takes on.",
  bn: "ছাদ, মাঠ বা সৈকত একটি তল। এর সঙ্গে on।",
};

/** `cards` are the tap-to-fill answers. `wrong` lists the exact preposition slips we expect. */
function talk(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  wrong: readonly { text: string; hint: Bilingual }[],
): TalkItem {
  return {
    id,
    question,
    frame: { after },
    accepts: "any",
    allowSelf: false,
    selfHint: NOT_A_PERSON,
    cards,
    traps: wrong,
  };
}

const PLACE_TALK: TalkItem[] = [
  talk(
    "hot-city",
    { en: "Where is it very hot in summer? Type in + a city or country.", bn: "গ্রীষ্মে কোথায় খুব গরম পড়ে? in + একটি শহর বা দেশ লিখুন।" },
    "it is very hot in summer.",
    ["In Dhaka", "In Khulna", "In Bangladesh", "In Rajshahi"],
    [
      { text: "on dhaka", hint: CITY_IN },
      { text: "at dhaka", hint: CITY_IN },
      { text: "at bangladesh", hint: CITY_IN },
      { text: "on bangladesh", hint: CITY_IN },
    ],
  ),
  talk(
    "wait-bus",
    { en: "Where do you wait for a bus? Type at + the place.", bn: "বাসের জন্য কোথায় অপেক্ষা করেন? at + জায়গাটি লিখুন।" },
    "I wait for my bus.",
    ["At the bus stop", "At the station", "At the gate", "At the corner"],
    [
      { text: "in the bus stop", hint: SPOT_AT },
      { text: "on the bus stop", hint: SPOT_AT },
      { text: "in the station", hint: SPOT_AT },
    ],
  ),
  talk(
    "fly-kite",
    { en: "Where does Abdullah fly his kite? Type on + the place.", bn: "আবদুল্লাহ কোথায় ঘুড়ি ওড়ায়? on + জায়গাটি লিখুন।" },
    "Abdullah flies his kite.",
    ["On the roof", "On the field", "On the beach", "On the rooftop"],
    [
      { text: "in the roof", hint: SURFACE_ON },
      { text: "at the roof", hint: SURFACE_ON },
      { text: "in the beach", hint: SURFACE_ON },
    ],
  ),
  talk(
    "keep-books",
    { en: "Where do you keep your books? Type in or on + the place.", bn: "আপনার বই কোথায় রাখেন? in বা on + জায়গাটি লিখুন।" },
    "I keep my books.",
    ["In my bag", "On my desk", "On the shelf", "In my room"],
    [
      { text: "at my bag", hint: WRONG_PLACE },
      { text: "in the shelf", hint: WRONG_PLACE },
      { text: "in my desk", hint: WRONG_PLACE },
    ],
  ),
  talk(
    "study-english",
    { en: "Where does Aisha study English? Type in + the place.", bn: "আয়শা কোথায় ইংরেজি পড়ে? in + জায়গাটি লিখুন।" },
    "Aisha studies English.",
    ["In her room", "In the library", "In the classroom", "In the park"],
    [
      { text: "on her room", hint: WRONG_PLACE },
      { text: "at her room", hint: WRONG_PLACE },
      { text: "on the library", hint: WRONG_PLACE },
    ],
  ),
  talk(
    "sell-fish",
    { en: "Where does Yusuf sell fish? Type in or at + the place.", bn: "ইউসুফ কোথায় মাছ বিক্রি করে? in বা at + জায়গাটি লিখুন।" },
    "Yusuf sells fish.",
    ["In the bazar", "At the market", "At the bazar", "In Mirpur"],
    [
      { text: "on the bazar", hint: WRONG_PLACE },
      { text: "on the market", hint: WRONG_PLACE },
      { text: "on mirpur", hint: CITY_IN },
    ],
  ),
];

export const PLACE_PLAYGROUND: Playground = {
  id: "level-4-playground-place",
  afterStepId: "level-4-step-place",
  title: { en: "Place Playground", bn: "স্থান প্লেগ্রাউন্ড" },
  topic: { en: "Place · in on at", bn: "স্থান · in on at" },
  rounds: [
    {
      id: "place-spot",
      kind: "verb-spotlight",
      title: { en: "Place Spotlight", bn: "স্থানের ছোট শব্দে আলো ফেলুন" },
      goal: {
        en: "Every sentence has a small place word. Find it before the place.",
        bn: "প্রতিটি বাক্যে স্থানের একটি ছোট শব্দ আছে। জায়গার আগে বসা শব্দটি খুঁজুন।",
      },
      instruction: { en: "Tap the preposition.", bn: "Preposition-এ ট্যাপ করুন।" },
      rule: {
        text: {
          en: "A preposition sits before the place Noun: in, on or at.",
          bn: "Preposition জায়গার Noun-এর আগে বসে: in, on বা at।",
        },
        example: "Abdullah lives in Dhaka.",
        mark: "in",
      },
      pick: 6,
      items: PLACE_SPOT,
    },
    {
      id: "place-pick",
      kind: "name-swap",
      title: { en: "In, On or At?", bn: "In, On নাকি At?" },
      goal: {
        en: "Picture the place. Inside an area, on a surface, or at one spot?",
        bn: "জায়গাটির ছবি ভাবুন। এলাকার ভেতরে, তলের ওপরে, নাকি একটি বিন্দুতে?",
      },
      instruction: { en: "Pick in, on or at.", bn: "in, on নাকি at বেছে নিন।" },
      rule: {
        text: { en: "in = inside · on = surface · at = exact spot.", bn: "in = ভেতরে · on = তল · at = নির্দিষ্ট বিন্দু।" },
        example: "Aisha waits at the bus stop.",
        mark: "at",
      },
      pick: 6,
      items: PLACE_PICK,
    },
    {
      id: "place-talk",
      kind: "talk",
      title: { en: "Place Talk", bn: "স্থান নিয়ে কথা" },
      goal: {
        en: "Answer with the small word and the place. Bangla hides the word, so say it out loud.",
        bn: "ছোট শব্দ আর জায়গা দিয়ে উত্তর দিন। বাংলায় শব্দটি লুকিয়ে থাকে, তাই জোরে বলুন।",
      },
      instruction: { en: "Type in / on / at + the place.", bn: "in / on / at + জায়গা লিখুন।" },
      rule: {
        text: {
          en: "Type the small word and the place. The rest of the sentence is ready.",
          bn: "ছোট শব্দ আর জায়গা লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "In Dhaka it is very hot in summer.",
        mark: "In Dhaka",
      },
      pick: 4,
      items: PLACE_TALK,
    },
  ],
  learned: [
    { en: "A preposition sits before a Noun and shows where.", bn: "Preposition Noun-এর আগে বসে এবং দেখায় কোথায়।" },
    { en: "in = area or room · on = surface · at = exact spot.", bn: "in = এলাকা বা ঘর · on = তল · at = নির্দিষ্ট বিন্দু।" },
    { en: "Bangla uses one ending (-এ). English must choose: in Dhaka, on the roof, at the stop.", bn: "বাংলায় একটি প্রত্যয় (-এ)। ইংরেজিতে বেছে নিতে হয়: in Dhaka, on the roof, at the stop।" },
    { en: "Fixed chunks: at home, in bed.", bn: "স্থির প্রয়োগ: at home, in bed।" },
  ],
  realLifeTip: {
    en: "{name}, name three places around you today. Say: I am in my room. My phone is on the bed. Abdullah is at the door.",
    bn: "{name}, আজ আশেপাশের তিনটি জায়গার নাম বলুন: I am in my room. My phone is on the bed. Abdullah is at the door।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Place Sentences", bn: "আমার স্থানের বাক্য" },
    sub: { en: "Places from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার জায়গা!" },
  },
};
