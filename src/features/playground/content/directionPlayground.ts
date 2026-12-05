import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";

type Direction = "to" | "from";

const DIR_OPTIONS: readonly Direction[] = ["to", "from"];

const DIR_TRAP: Readonly<Record<Direction, Bilingual>> = {
  to: {
    en: "Is this the place being headed for, or the one who receives it? Then to.",
    bn: "এটি কি গন্তব্য, বা যে গ্রহণ করে সে? তাহলে to।",
  },
  from: {
    en: "Is this where the trip starts, or who gave it? Then from.",
    bn: "এটি কি যাত্রার শুরু, বা যে দিয়েছে সে? তাহলে from।",
  },
};

function pick(id: string, before: string, answer: Direction, after: string, bn: string, why: Bilingual): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: DIR_OPTIONS,
    answer,
    bn,
    why,
    trap: DIR_TRAP[answer],
  };
}

const DIR_PICK: NameSwapItem[] = [
  pick("walk-school", "Abdullah walks", "to", "school every day.", "আবদুল্লাহ প্রতিদিন স্কুলে হাঁটে।", {
    en: "School is where he is heading: to school.",
    bn: "স্কুল তার গন্তব্য: to school।",
  }),
  pick("bus-sylhet", "The bus comes", "from", "Sylhet.", "বাসটি সিলেট থেকে আসে।", {
    en: "Sylhet is where the bus started: from Sylhet.",
    bn: "সিলেট থেকে বাসটি শুরু করেছে: from Sylhet।",
  }),
  pick("home-school", "Abdullah goes from home", "to", "school.", "আবদুল্লাহ বাসা থেকে স্কুলে যায়।", {
    en: "School is the end of the trip: to school.",
    bn: "স্কুল যাত্রার শেষ: to school।",
  }),
  pick("mirpur", "This rickshaw goes", "from", "Mirpur to Gulshan.", "এই রিকশা মিরপুর থেকে গুলশানে যায়।", {
    en: "Mirpur is the start: from Mirpur.",
    bn: "মিরপুর শুরু: from Mirpur।",
  }),
  pick("gift-father", "Aisha gets a gift", "from", "her father.", "আয়শা তার বাবার কাছ থেকে একটি উপহার পায়।", {
    en: "Her father is the giver, the start of the gift: from her father.",
    bn: "বাবা যে দিয়েছেন, উপহারের শুরু: from her father।",
  }),
  pick("letter-uncle", "Abdullah sends a letter", "to", "his uncle.", "আবদুল্লাহ তার চাচাকে চিঠি পাঠায়।", {
    en: "His uncle receives it: to his uncle.",
    bn: "চাচা এটি পায়: to his uncle।",
  }),
  pick("flight", "Aisha flies from Dhaka", "to", "Cox's Bazar.", "আয়শা ঢাকা থেকে কক্সবাজারে যায়।", {
    en: "Cox's Bazar is where she lands: to Cox's Bazar.",
    bn: "কক্সবাজারে সে পৌঁছায়: to Cox's Bazar।",
  }),
  pick("khulna", "Aisha's cousin comes", "from", "Khulna.", "আয়েশার কাজিন খুলনা থেকে আসে।", {
    en: "Khulna is where he starts: comes from Khulna.",
    bn: "খুলনা থেকে সে শুরু করে: comes from Khulna।",
  }),
  pick("bazar-run", "Abdullah runs", "to", "the bus stop.", "আবদুল্লাহ বাস স্টপের দিকে দৌড়ায়।", {
    en: "The bus stop is where he is heading: to the bus stop.",
    bn: "বাস স্টপ তার গন্তব্য: to the bus stop।",
  }),
  pick("mango-farm", "Yusuf carries mangoes", "from", "the farm to the bazar.", "ইউসুফ খামার থেকে বাজারে আম বয়ে নিয়ে যায়।", {
    en: "The farm is the start: from the farm.",
    bn: "খামার শুরু: from the farm।",
  }),
  pick("message", "Aisha writes a message", "to", "her teacher.", "আয়শা তার শিক্ষককে একটি বার্তা লেখে।", {
    en: "Her teacher receives it: to her teacher.",
    bn: "শিক্ষক এটি পান: to her teacher।",
  }),
  pick("train", "The train runs", "from", "Dhaka to Rajshahi.", "ট্রেনটি ঢাকা থেকে রাজশাহী যায়।", {
    en: "Dhaka is the start: from Dhaka.",
    bn: "ঢাকা শুরু: from Dhaka।",
  }),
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

const MISSING_TO: Bilingual = {
  en: "Bangla hides to inside স্কুলে. English must say it: go to school.",
  bn: "বাংলায় to লুকিয়ে থাকে স্কুলে-র ভেতরে। ইংরেজিতে বলতেই হয়: go to school।",
};

const EXTRA_TO: Bilingual = {
  en: "Home is special. We say go home, with no to.",
  bn: "Home বিশেষ। আমরা বলি go home, to ছাড়া।",
};

const DIR_TRAP_DOCTOR: DoctorItem[] = [
  doctor("go-school", "আমি প্রতিদিন স্কুলে যাই।", "I go school every day.", "form", [
    "I go to school every day.",
    "I go in school every day.",
    "I goes to school every day.",
  ], MISSING_TO),
  doctor("come-dhaka", "আয়েশার কাজিন ঢাকায় আসে।", "Aisha's cousin comes Dhaka.", "form", [
    "Aisha's cousin comes to Dhaka.",
    "Aisha's cousin come to Dhaka.",
    "Aisha's cousin comes from Dhaka.",
  ], MISSING_TO),
  doctor("go-home", "আবদুল্লাহ ক্লাসের পর বাসায় যায়।", "Abdullah goes to home after class.", "extra", [
    "Abdullah goes home after class.",
    "Abdullah goes in home after class.",
    "Abdullah go home after class.",
  ], EXTRA_TO),
  doctor("walk-bazar", "আয়শা বাজারে হেঁটে যায়।", "Aisha walks bazar.", "form", [
    "Aisha walks to the bazar.",
    "Aisha walk to the bazar.",
    "Aisha walks from the bazar.",
  ], MISSING_TO),
  doctor("come-home", "বাবা সন্ধ্যায় বাসায় আসেন।", "Father comes to home in the evening.", "extra", [
    "Father comes home in the evening.",
    "Father come home in the evening.",
    "Father comes in home in the evening.",
  ], EXTRA_TO),
  doctor("go-mosque", "আমরা শুক্রবারে মসজিদে যাই।", "We go mosque on Friday.", "form", [
    "We go to the mosque on Friday.",
    "We goes to the mosque on Friday.",
    "We go in the mosque on Friday.",
  ], MISSING_TO),
  doctor("go-park", "আবদুল্লাহ বিকেলে পার্কে যায়।", "Abdullah goes park in the afternoon.", "form", [
    "Abdullah goes to the park in the afternoon.",
    "Abdullah go to the park in the afternoon.",
    "Abdullah goes from the park in the afternoon.",
  ], MISSING_TO),
  doctor("reach-home", "আয়শা সাতটায় বাসায় পৌঁছায়।", "Aisha arrives to home at seven.", "extra", [
    "Aisha gets home at seven.",
    "Aisha arrives in home at seven.",
    "Aisha get home at seven.",
  ], EXTRA_TO),
  doctor("fly-sylhet", "তারা সিলেটে উড়ে যায়।", "They fly Sylhet.", "form", [
    "They fly to Sylhet.",
    "They flies to Sylhet.",
    "They fly from Sylhet.",
  ], MISSING_TO),
  doctor("go-bank", "আমার বাবা ব্যাংকে যান।", "My father goes bank.", "form", [
    "My father goes to the bank.",
    "My father go to the bank.",
    "My father goes from the bank.",
  ], MISSING_TO),
];

const NOT_A_ROUTE: Bilingual = {
  en: "Start with from, then the start, then to, then the end. For example: from home to school.",
  bn: "from দিয়ে শুরু করুন, তারপর শুরুর জায়গা, তারপর to, তারপর শেষ জায়গা। যেমন: from home to school।",
};

const START_FIRST: Bilingual = {
  en: "Start with from, then to. Say where it starts, then where it ends.",
  bn: "from দিয়ে শুরু করুন, তারপর to। আগে বলুন কোথা থেকে শুরু, তারপর কোথায় শেষ।",
};

function talk(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  wrong: readonly { text: string; hint: Bilingual }[],
): TalkItem {
  return { id, question, frame: { after }, accepts: "any", allowSelf: false, selfHint: NOT_A_ROUTE, cards, traps: wrong };
}

const DIR_TALK: TalkItem[] = [
  talk(
    "bus-route",
    { en: "Which route does the bus take? Type from + a city + to + a city.", bn: "বাসটি কোন পথে যায়? from + একটি শহর + to + আরেকটি শহর লিখুন।" },
    "the bus runs every day.",
    ["From Dhaka to Sylhet", "From Dhaka to Chattogram", "From Khulna to Dhaka", "From Dhaka to Rajshahi"],
    [
      { text: "dhaka to sylhet", hint: START_FIRST },
      { text: "to dhaka from sylhet", hint: START_FIRST },
    ],
  ),
  talk(
    "Abdullah-school",
    { en: "How does Abdullah get to school? Type from + a place + to + a place.", bn: "আবদুল্লাহ কীভাবে স্কুলে পৌঁছায়? from + একটি জায়গা + to + আরেকটি জায়গা লিখুন।" },
    "Abdullah walks every morning.",
    ["From home to school", "From the bus stop to school", "From the bazar to school", "From his house to the school"],
    [
      { text: "home to school", hint: START_FIRST },
      { text: "to school from home", hint: START_FIRST },
    ],
  ),
  talk(
    "Aisha-walk",
    { en: "Where does Aisha walk? Type from + a place + to + a place.", bn: "আয়শা কোথায় হাঁটে? from + একটি জায়গা + to + আরেকটি জায়গা লিখুন।" },
    "Aisha walks every evening.",
    ["From home to the park", "From school to home", "From the park to the lake", "From her house to the bazar"],
    [
      { text: "home to the park", hint: START_FIRST },
      { text: "to the park from home", hint: START_FIRST },
    ],
  ),
  talk(
    "rickshaw-way",
    { en: "Which way does the rickshaw go? Type from + a place + to + a place.", bn: "রিকশাটি কোন পথে যায়? from + একটি জায়গা + to + আরেকটি জায়গা লিখুন।" },
    "the rickshaw goes fast.",
    ["From Mirpur to Gulshan", "From Mirpur to Uttara", "From Gulshan to Banani", "From Dhanmondi to Motijheel"],
    [
      { text: "mirpur to gulshan", hint: START_FIRST },
      { text: "to gulshan from mirpur", hint: START_FIRST },
    ],
  ),
  talk(
    "mango-carry",
    { en: "Where does Yusuf carry mangoes? Type from + a place + to + a place.", bn: "ইউসুফ আম কোথা থেকে কোথায় নিয়ে যায়? from + একটি জায়গা + to + আরেকটি জায়গা লিখুন।" },
    "Yusuf carries mangoes.",
    ["From the farm to the bazar", "From the garden to the shop", "From the village to the city", "From Rajshahi to Dhaka"],
    [
      { text: "the farm to the bazar", hint: START_FIRST },
      { text: "to the bazar from the farm", hint: START_FIRST },
    ],
  ),
  talk(
    "eid-trip",
    { en: "How does Aisha's family travel for Eid? Type from + a place + to + a place.", bn: "ঈদে আয়েশার পরিবার কোথা থেকে কোথায় যায়? from + একটি জায়গা + to + আরেকটি জায়গা লিখুন।" },
    "Aisha's family travels for Eid.",
    ["From the city to the village", "From Dhaka to Barishal", "From Dhaka to Comilla", "From Dhaka to her village"],
    [
      { text: "the city to the village", hint: START_FIRST },
      { text: "to the village from the city", hint: START_FIRST },
    ],
  ),
];

export const DIRECTION_PLAYGROUND: Playground = {
  id: "level-4-playground-direction",
  afterStepId: "level-4-step-direction",
  title: { en: "To · From Playground", bn: "To · From প্লেগ্রাউন্ড" },
  topic: { en: "To · From", bn: "To · From" },
  rounds: [
    {
      id: "dir-pick",
      kind: "name-swap",
      title: { en: "To or From?", bn: "To নাকি From?" },
      goal: {
        en: "Where does the trip start? Where does it end? Pick the small word.",
        bn: "যাত্রা কোথা থেকে শুরু? কোথায় শেষ? ছোট শব্দটি বেছে নিন।",
      },
      instruction: { en: "Pick to or from.", bn: "to নাকি from বেছে নিন।" },
      rule: {
        text: { en: "from = the start · to = the end or the receiver.", bn: "from = শুরু · to = শেষ বা যে গ্রহণ করে।" },
        example: "The bus goes from Dhaka to Sylhet.",
        mark: "from",
      },
      pick: 6,
      items: DIR_PICK,
    },
    {
      id: "dir-trap",
      kind: "sentence-doctor",
      title: { en: "Go To Doctor", bn: "Go To ডাক্তার" },
      goal: {
        en: "Bangla hides to inside স্কুলে. Cure the sick sentence. Watch out: home skips to.",
        bn: "বাংলায় to লুকিয়ে থাকে স্কুলে-র ভেতরে। অসুস্থ বাক্যটি সারান। খেয়াল রাখুন: home-এ to লাগে না।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "go to school, come to Dhaka. But go home, with no to.",
          bn: "go to school, come to Dhaka। কিন্তু go home, to ছাড়া।",
        },
        example: "I go to school every day.",
        mark: "to",
      },
      pick: 6,
      items: DIR_TRAP_DOCTOR,
    },
    {
      id: "dir-talk",
      kind: "talk",
      title: { en: "From … To Talk", bn: "From … To নিয়ে কথা" },
      goal: {
        en: "Say where the trip starts and where it ends. Start with from.",
        bn: "যাত্রা কোথা থেকে শুরু আর কোথায় শেষ বলুন। from দিয়ে শুরু করুন।",
      },
      instruction: { en: "Type from + a place + to + a place.", bn: "from + জায়গা + to + জায়গা লিখুন।" },
      rule: {
        text: {
          en: "Type the whole route. The rest of the sentence is ready.",
          bn: "পুরো পথটি লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "From home to school Abdullah walks every morning.",
        mark: "From home to school",
      },
      pick: 4,
      items: DIR_TALK,
    },
  ],
  learned: [
    { en: "from = where it starts. to = where it ends.", bn: "from = যেখানে শুরু। to = যেখানে শেষ।" },
    { en: "go to school, come to Dhaka, walk to the bazar.", bn: "go to school, come to Dhaka, walk to the bazar।" },
    { en: "Home skips to: go home, come home.", bn: "Home-এ to লাগে না: go home, come home।" },
    { en: "Into means moving inside: jump into the box.", bn: "Into মানে ভেতরে ঢোকা: jump into the box।" },
  ],
  realLifeTip: {
    en: "{name}, describe your trip today: I go from home to school. My uncle comes from Khulna.",
    bn: "{name}, আজ নিজের যাত্রা বর্ণনা করুন: I go from home to school. My uncle comes from Khulna।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Trip Sentences", bn: "আমার যাত্রার বাক্য" },
    sub: { en: "Routes from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার পথ!" },
  },
};
