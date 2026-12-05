import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";

const NOT_A_NOUN: Bilingual = {
  en: "That word does not name a person, place or thing. Please find the naming word.",
  bn: "এই শব্দটি কোনো মানুষ, জায়গা বা জিনিসের নাম নয়। অনুগ্রহ করে নামের শব্দটি খুঁজুন।",
};

const IS_A_VERB: Bilingual = {
  en: "That is an action or link word. Please find the naming word.",
  bn: "এটি কাজের বা সংযোগের শব্দ। অনুগ্রহ করে নামের শব্দটি খুঁজুন।",
};

const DOES_NOT_NAME: Bilingual = {
  en: "That word only helps the Noun. It is not the name. Which word is the name?",
  bn: "এই শব্দটি শুধু Noun-কে সাহায্য করে। এটি নাম নয়। কোন শব্দটি নাম?",
};

const ONLY_DESCRIBES: Bilingual = {
  en: "That word only describes. It does not name. Please find the naming word.",
  bn: "এই শব্দটি শুধু বর্ণনা করে। এটি নাম বলে না। অনুগ্রহ করে নামের শব্দটি খুঁজুন।",
};

/** Every wrong word gets a Noun hint, never heavy grammar labels. */
function spot(
  id: string,
  words: readonly string[],
  noun: number,
  bn: string,
  why: Bilingual,
  hints: Readonly<Record<number, Bilingual>> = {},
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((_, index) =>
    index === noun ? [] : [{ index, hint: hints[index] ?? NOT_A_NOUN }],
  );
  return { id, words, verb: noun, bn, why, traps, role: "Noun" };
}

const NOUN_SPOT: SpotlightItem[] = [
  spot(
    "Abdullah-happy",
    ["Abdullah", "is", "happy."],
    0,
    "আবদুল্লাহ খুশি।",
    { en: "Abdullah is a Noun. It names a person.", bn: "Abdullah একটি Noun। এটি একজন মানুষের নাম।" },
    { 1: IS_A_VERB, 2: ONLY_DESCRIBES },
  ),
  spot(
    "she-lives-dhaka",
    ["She", "lives", "in", "Dhaka."],
    3,
    "সে ঢাকায় থাকে।",
    { en: "Dhaka is a Noun. It names a place.", bn: "Dhaka একটি Noun। এটি একটি জায়গার নাম।" },
    { 1: IS_A_VERB },
  ),
  spot(
    "tea-hot",
    ["The", "tea", "is", "hot."],
    1,
    "চা-টা গরম।",
    { en: "Tea is a Noun. It names a thing.", bn: "Tea একটি Noun। এটি একটি জিনিসের নাম।" },
    { 0: DOES_NOT_NAME, 2: IS_A_VERB, 3: ONLY_DESCRIBES },
  ),
  spot(
    "my-phone-new",
    ["My", "phone", "is", "new."],
    1,
    "আমার ফোনটি নতুন।",
    { en: "Phone is a Noun. It names a thing.", bn: "Phone একটি Noun। এটি একটি জিনিসের নাম।" },
    {
      0: {
        en: "“My” tells whose, not what. Which word names the thing?",
        bn: "“My” বলে কার, কী নয়। কোন শব্দটি জিনিসটির নাম?",
      },
      2: IS_A_VERB,
      3: ONLY_DESCRIBES,
    },
  ),
  spot(
    "they-play-cricket",
    ["They", "play", "cricket."],
    2,
    "তারা ক্রিকেট খেলে।",
    { en: "Cricket is a Noun. It names a thing: a game.", bn: "Cricket একটি Noun। এটি একটি জিনিসের নাম: একটি খেলা।" },
    {
      1: {
        en: "“play” is an action word. Which word names the game?",
        bn: "“play” কাজের শব্দ। কোন শব্দটি খেলার নাম?",
      },
    },
  ),
  spot(
    "bus-late",
    ["The", "bus", "is", "late."],
    1,
    "বাসটি দেরি করছে।",
    { en: "Bus is a Noun. It names a thing.", bn: "Bus একটি Noun। এটি একটি জিনিসের নাম।" },
    { 0: DOES_NOT_NAME, 2: IS_A_VERB, 3: ONLY_DESCRIBES },
  ),
  spot(
    "teacher-kind",
    ["My", "teacher", "is", "kind."],
    1,
    "আমার শিক্ষক দয়ালু।",
    { en: "Teacher is a Noun. It names a person.", bn: "Teacher একটি Noun। এটি একজন মানুষের নাম।" },
    {
      0: {
        en: "“My” tells whose, not who. Which word names the person?",
        bn: "“My” বলে কার, কে নয়। কোন শব্দটি মানুষটির নাম?",
      },
      2: IS_A_VERB,
      3: ONLY_DESCRIBES,
    },
  ),
  spot(
    "he-reads-book",
    ["He", "reads", "a", "book."],
    3,
    "সে একটি বই পড়ে।",
    { en: "Book is a Noun. It names a thing.", bn: "Book একটি Noun। এটি একটি জিনিসের নাম।" },
    {
      1: {
        en: "“reads” is an action word. Which word names the thing?",
        bn: "“reads” কাজের শব্দ। কোন শব্দটি জিনিসটির নাম?",
      },
      2: DOES_NOT_NAME,
    },
  ),
  spot(
    "bazar-busy",
    ["The", "bazar", "is", "busy."],
    1,
    "বাজারটি ব্যস্ত।",
    { en: "Bazar is a Noun. It names a place.", bn: "Bazar একটি Noun। এটি একটি জায়গার নাম।" },
    { 0: DOES_NOT_NAME, 2: IS_A_VERB, 3: ONLY_DESCRIBES },
  ),
  spot(
    "Aisha-tall",
    ["Aisha", "is", "tall."],
    0,
    "আয়শা লম্বা।",
    { en: "Aisha is a Noun. It names a person.", bn: "Aisha একটি Noun। এটি একজন মানুষের নাম।" },
    { 1: IS_A_VERB, 2: ONLY_DESCRIBES },
  ),
  spot(
    "like-mangoes",
    ["I", "like", "mangoes."],
    2,
    "আমি আম পছন্দ করি।",
    { en: "Mangoes is a Noun. It names things.", bn: "Mangoes একটি Noun। এটি কয়েকটি জিনিসের নাম।" },
    {
      1: {
        en: "“like” is an action word. Which word names the things?",
        bn: "“like” কাজের শব্দ। কোন শব্দটি জিনিসগুলোর নাম?",
      },
    },
  ),
  spot(
    "my-school-near",
    ["My", "school", "is", "near."],
    1,
    "আমার স্কুল কাছেই।",
    { en: "School is a Noun. It names a place.", bn: "School একটি Noun। এটি একটি জায়গার নাম।" },
    {
      0: {
        en: "“My” tells whose, not where. Which word names the place?",
        bn: "“My” বলে কার, কোথায় নয়। কোন শব্দটি জায়গাটির নাম?",
      },
      2: IS_A_VERB,
    },
  ),
  spot(
    "crow-there",
    ["A", "crow", "sits", "there."],
    1,
    "একটি কাক ওখানে বসে আছে।",
    { en: "Crow is a Noun. It names an animal, a living thing.", bn: "Crow একটি Noun। এটি একটি প্রাণীর নাম।" },
    { 0: DOES_NOT_NAME, 2: IS_A_VERB },
  ),
];

const PERSON_TRAP: Bilingual = {
  en: "Could you meet this one? A Person Noun is a human: a name, a job or a family member.",
  bn: "এর সঙ্গে কি দেখা করা যায়? Person Noun মানে মানুষ: নাম, পেশা বা পরিবারের সদস্য।",
};

const PLACE_TRAP: Bilingual = {
  en: "Could you go there or stay there? A Place Noun is somewhere you can be.",
  bn: "এখানে কি যাওয়া বা থাকা যায়? Place Noun মানে যে জায়গায় থাকা যায়।",
};

const THING_TRAP: Bilingual = {
  en: "Not a person, not a place? Then it is a Thing: an object, food, animal or game.",
  bn: "মানুষও নয়, জায়গাও নয়? তাহলে এটি Thing: বস্তু, খাবার, প্রাণী বা খেলা।",
};

const SORT_OPTIONS = ["Person", "Place", "Thing"] as const;
const SORT_OPTION_BN = { Person: "মানুষ", Place: "স্থান", Thing: "জিনিস" } as const;

function sort(
  id: string,
  words: readonly string[],
  focus: number,
  answer: (typeof SORT_OPTIONS)[number],
  bn: string,
): NameSwapItem {
  const noun = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  const kind = { Person: "a person", Place: "a place", Thing: "a thing" }[answer];
  const kindBn = { Person: "একজন মানুষের", Place: "একটি জায়গার", Thing: "একটি জিনিসের" }[answer];
  return {
    id,
    words,
    focus,
    options: SORT_OPTIONS,
    answer,
    bn,
    why: { en: `${noun} names ${kind}.`, bn: `${noun} ${kindBn} নাম।` },
    trap: { Person: PERSON_TRAP, Place: PLACE_TRAP, Thing: THING_TRAP }[answer],
    mode: "label",
    optionBn: SORT_OPTION_BN,
  };
}

const NOUN_SORT: NameSwapItem[] = [
  sort("Abdullah", ["Abdullah", "is", "happy."], 0, "Person", "আবদুল্লাহ খুশি।"),
  sort("dhaka", ["I", "live", "in", "Dhaka."], 3, "Place", "আমি ঢাকায় থাকি।"),
  sort("rickshaw", ["The", "rickshaw", "is", "red."], 1, "Thing", "রিকশাটি লাল।"),
  sort("teacher", ["My", "teacher", "is", "kind."], 1, "Person", "আমার শিক্ষক দয়ালু।"),
  sort("park", ["We", "play", "in", "the", "park."], 4, "Place", "আমরা পার্কে খেলি।"),
  sort("tea", ["Tea", "is", "hot."], 0, "Thing", "চা গরম।"),
  sort("doctor", ["The", "doctor", "is", "here."], 1, "Person", "ডাক্তার এখানে আছেন।"),
  sort("school", ["My", "school", "is", "near."], 1, "Place", "আমার স্কুল কাছেই।"),
  sort("phone", ["Aisha", "has", "a", "phone."], 3, "Thing", "আয়েশার একটি ফোন আছে।"),
  sort("bazar", ["The", "bazar", "is", "busy."], 1, "Place", "বাজারটি ব্যস্ত।"),
  sort("mother", ["My", "mother", "cooks", "rice."], 1, "Person", "আমার মা ভাত রান্না করেন।"),
  sort("bat", ["Abdullah", "has", "a", "bat."], 3, "Thing", "আবদুল্লাহর একটি ব্যাট আছে।"),
  sort("library", ["The", "library", "is", "quiet."], 1, "Place", "লাইব্রেরিটি শান্ত।"),
  sort("nurse", ["The", "nurse", "is", "kind."], 1, "Person", "নার্স দয়ালু।"),
];

/** Fix-it proof: add the missing Noun into the blank (clear fill, not whole-sentence MCQ). */
const NOUN_FIX: NameSwapItem[] = [
  {
    id: "fix-happy",
    words: ["___", "is", "happy."],
    focus: 0,
    options: ["Abdullah", "is", "happily"],
    answer: "Abdullah",
    bn: "কে খুশি? Noun যোগ করুন।",
    why: {
      en: "Abdullah is the Noun. Now the sentence has a clear who.",
      bn: "Abdullah হলো Noun। এখন বাক্যে স্পষ্ট কে আছে।",
    },
    trap: {
      en: "Pick the naming word: a person, place or thing.",
      bn: "নামের শব্দটি বেছে নিন: মানুষ, জায়গা বা জিনিস।",
    },
  },
  {
    id: "fix-cricket",
    words: ["___", "plays", "cricket."],
    focus: 0,
    options: ["Aisha", "plays", "quietly"],
    answer: "Aisha",
    bn: "কে খেলে? Noun যোগ করুন।",
    why: {
      en: "Aisha is the Noun. Now we know who plays.",
      bn: "Aisha হলো Noun। এখন বোঝা যায় কে খেলে।",
    },
    trap: {
      en: "Add a Person Noun to show who does the action.",
      bn: "কে কাজটি করে, তা দেখাতে একটি Person Noun যোগ করুন।",
    },
  },
  {
    id: "fix-dhaka",
    words: ["___", "is", "in", "Dhaka."],
    focus: 0,
    options: ["School", "is", "happily"],
    answer: "School",
    bn: "কী ঢাকায় আছে? Noun যোগ করুন।",
    why: {
      en: "School is a Place Noun. It gives the sentence a clear what.",
      bn: "School একটি Place Noun। এটি বাক্যকে স্পষ্ট কী দেয়।",
    },
    trap: {
      en: "Start with a naming word: a person, place or thing.",
      bn: "একটি নামের শব্দ দিয়ে শুরু করুন: মানুষ, জায়গা বা জিনিস।",
    },
  },
  {
    id: "fix-bag",
    words: ["___", "is", "in", "my", "bag."],
    focus: 0,
    options: ["My phone", "is", "quietly"],
    answer: "My phone",
    bn: "ব্যাগে কী আছে? Noun যোগ করুন।",
    why: {
      en: "Phone is the Thing Noun. The sentence now has a clear what.",
      bn: "Phone হলো Thing Noun। এখন বাক্যে স্পষ্ট কী আছে।",
    },
    trap: {
      en: "Without a Noun, we do not know what is in the bag.",
      bn: "Noun ছাড়া বোঝা যায় না ব্যাগে কী আছে।",
    },
  },
  {
    id: "fix-park",
    words: ["___", "is", "near", "my", "home."],
    focus: 0,
    options: ["The park", "is", "near"],
    answer: "The park",
    bn: "বাড়ির কাছে কী আছে? Noun যোগ করুন।",
    why: {
      en: "Park is a Place Noun. It completes the who/what of the sentence.",
      bn: "Park একটি Place Noun। এটি বাক্যের কে/কী সম্পূর্ণ করে।",
    },
    trap: {
      en: "Pick the naming chunk that fills the blank.",
      bn: "ফাঁকা জায়গা ভরার নামের অংশটি বেছে নিন।",
    },
  },
];

const NOT_A_NOUN_SELF: Bilingual = {
  en: "“I” is not the naming word we need here. Please type a Noun: a name, a job, a place or a thing.",
  bn: "“I” এখানে আমাদের নামের শব্দ নয়। অনুগ্রহ করে একটি Noun লিখুন: নাম, পেশা, জায়গা বা জিনিস।",
};

const IS_ARE = { one: "is", many: "are" } as const;

const NOUN_TALK: TalkItem[] = [
  {
    id: "who-is-kind",
    question: { en: "Who is kind to you?", bn: "কে আপনার প্রতি দয়ালু?" },
    frame: { verb: IS_ARE, after: "kind to me." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["My mother", "My teacher", "Abdullah", "My neighbour"],
  },
  {
    id: "place-in-dhaka",
    question: { en: "Name a place in Dhaka you like.", bn: "ঢাকার একটি পছন্দের জায়গার নাম লিখুন।" },
    frame: { verb: IS_ARE, after: "a nice place in Dhaka." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["Ramna Park", "New Market", "Dhanmondi Lake", "Gulshan"],
  },
  {
    id: "in-my-bag",
    question: { en: "Name something in your bag.", bn: "আপনার ব্যাগে থাকা একটি জিনিসের নাম লিখুন।" },
    frame: { verb: IS_ARE, after: "in my bag." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["My notebook", "My water bottle", "My phone", "My pen"],
  },
  {
    id: "favourite-food",
    question: { en: "What is your favourite food?", bn: "আপনার প্রিয় খাবার কী?" },
    frame: { verb: IS_ARE, after: "my favourite food." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["Biryani", "Khichuri", "Fuchka", "Mango"],
  },
  {
    id: "near-my-home",
    question: { en: "Which place is near your home?", bn: "আপনার বাসার কাছে কোন জায়গাটি আছে?" },
    frame: { verb: IS_ARE, after: "near my home." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["The bus stop", "The park", "The tea stall", "The bazar"],
  },
  {
    id: "favourite-cricketer",
    question: { en: "Who is your favourite cricketer?", bn: "আপনার প্রিয় ক্রিকেটার কে?" },
    frame: { verb: IS_ARE, after: "my favourite cricketer." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["Shakib", "Tamim", "Mushfiq", "Mashrafe"],
  },
  {
    id: "on-my-desk",
    question: { en: "What is on your study desk?", bn: "আপনার পড়ার টেবিলে কী আছে?" },
    frame: { verb: IS_ARE, after: "on my desk." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["My lamp", "My notebook", "My books", "My phone"],
  },
  {
    id: "who-sells-vegetables",
    question: { en: "Who sells vegetables near your home?", bn: "আপনার বাসার কাছে কে সবজি বিক্রি করে?" },
    frame: { verb: { one: "sells", many: "sell" }, after: "vegetables every morning." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_A_NOUN_SELF,
    cards: ["The bazar man", "My neighbour", "The vegetable seller", "Abdullah's uncle"],
  },
];

export const NOUNS_PLAYGROUND: Playground = {
  id: "level-2-playground-nouns",
  afterStepId: "level-2-step-nouns",
  title: { en: "Noun Playground", bn: "Noun প্লেগ্রাউন্ড" },
  topic: { en: "Nouns", bn: "Noun" },
  rounds: [
    {
      id: "noun-spot",
      kind: "verb-spotlight",
      title: { en: "Noun Hunt", bn: "Noun খুঁজুন" },
      goal: {
        en: "A Noun is a naming word. Find the one name in each sentence.",
        bn: "Noun হলো নামের শব্দ। প্রতিটি বাক্যে নামের শব্দটি খুঁজুন।",
      },
      instruction: { en: "Tap the Noun.", bn: "Noun-এ ট্যাপ করুন।" },
      rule: {
        text: { en: "Noun = name of a person, place or thing.", bn: "Noun = মানুষ, জায়গা বা জিনিসের নাম।" },
        example: "Abdullah is happy.",
        mark: "Abdullah",
      },
      pick: 5,
      items: NOUN_SPOT,
    },
    {
      id: "noun-sort",
      kind: "name-swap",
      title: { en: "Three Baskets", bn: "তিনটি বাক্স" },
      goal: {
        en: "Every Noun fits one basket: Person, Place or Thing.",
        bn: "প্রতিটি Noun একটি বাক্সে পড়ে: Person, Place বা Thing।",
      },
      instruction: {
        en: "Is the coloured word a Person, a Place or a Thing?",
        bn: "রঙিন শব্দটি Person, Place নাকি Thing?",
      },
      rule: {
        text: {
          en: "Person: Abdullah, teacher. Place: Dhaka, park. Thing: tea, phone, cricket.",
          bn: "Person: Abdullah, teacher। Place: Dhaka, park। Thing: tea, phone, cricket।",
        },
        example: "Abdullah lives in Dhaka.",
        mark: "Abdullah",
      },
      pick: 5,
      items: NOUN_SORT,
    },
    {
      id: "noun-fix",
      kind: "name-swap",
      title: { en: "Add the Noun", bn: "Noun যোগ করুন" },
      goal: {
        en: "A sentence needs a who or what. Put a Noun in the blank.",
        bn: "বাক্যে কে বা কী লাগে। ফাঁকা জায়গায় একটি Noun বসান।",
      },
      instruction: {
        en: "Tap the Noun that fills the blank.",
        bn: "ফাঁকা জায়গা ভরার Noun-এ ট্যাপ করুন।",
      },
      rule: {
        text: {
          en: "Without a Noun, meaning feels broken. Add a naming word.",
          bn: "Noun ছাড়া অর্থ অসম্পূর্ণ মনে হয়। একটি নামের শব্দ যোগ করুন।",
        },
        example: "Abdullah is happy.",
        mark: "Abdullah",
      },
      pick: 4,
      items: NOUN_FIX,
    },
    {
      id: "noun-talk",
      kind: "talk",
      title: { en: "Your Nouns", bn: "আপনার Noun" },
      goal: {
        en: "Use real Nouns from your life: people, places and things around you.",
        bn: "নিজের জীবনের Noun ব্যবহার করুন: আপনার চারপাশের মানুষ, জায়গা আর জিনিস।",
      },
      instruction: {
        en: "Type a Noun to finish the sentence.",
        bn: "বাক্যটি শেষ করতে একটি Noun লিখুন।",
      },
      rule: {
        text: {
          en: "Type only the naming word or short name chunk.",
          bn: "শুধু নামের শব্দ বা ছোট নামের অংশটি লিখুন।",
        },
        example: "My mother is kind to me.",
        mark: "My mother",
      },
      pick: 4,
      items: NOUN_TALK,
    },
  ],
  learned: [
    { en: "A Noun names a person, a place or a thing.", bn: "Noun মানুষ, জায়গা বা জিনিসের নাম বলে।" },
    { en: "Abdullah is a Person. Dhaka is a Place. Tea is a Thing.", bn: "Abdullah হলো Person। Dhaka হলো Place। Tea হলো Thing।" },
    {
      en: "A sentence needs a Noun so we know the who or what.",
      bn: "বাক্যে Noun লাগে, যাতে আমরা কে বা কী জানতে পারি।",
    },
    {
      en: "Helpers like my and the can sit with a Noun, but they are not the Noun.",
      bn: "my ও the-এর মতো সহায়ক শব্দ Noun-এর সঙ্গে বসতে পারে, কিন্তু সেগুলো Noun নয়।",
    },
  ],
  realLifeTip: {
    en: "{name}, look around your room. Say the English Noun for ten things you can see.",
    bn: "{name}, অনুগ্রহ করে নিজের ঘরের চারপাশে তাকান। যা দেখছেন, তার দশটির ইংরেজি Noun বলুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Nouns", bn: "আমার Noun" },
    sub: { en: "Real names from your own life, {name}!", bn: "{name}, আপনার নিজের জীবনের সত্যিকারের নাম!" },
  },
};
