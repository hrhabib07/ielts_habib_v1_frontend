import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";

type Owner = "my" | "your" | "his" | "her" | "its" | "our" | "their";

const FIND_THE_OWNER: Bilingual = {
  en: "Find the owner first: me, you, a boy, a girl, a thing or a group? Then pick that owner's word.",
  bn: "আগে মালিক খুঁজুন: আমি, তুমি, ছেলে, মেয়ে, জিনিস নাকি দল? তারপর সেই মালিকের শব্দটি বেছে নিন।",
};

const capital = (word: string): string => `${word.charAt(0).toUpperCase()}${word.slice(1)}`;

/** The blank sits before a Noun. It starts a new sentence when `before` ends with a full stop. */
function owner(
  id: string,
  before: string,
  answer: Owner,
  others: readonly [Owner, Owner, Owner],
  after: string,
  bn: string,
  why: Bilingual,
): NameSwapItem {
  const atStart = /[.!?]$/.test(before);
  const show = (word: Owner): string => (atStart ? capital(word) : word);
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: [answer, ...others].map(show),
    answer: show(answer),
    bn,
    why,
    trap: FIND_THE_OWNER,
  };
}

const POSS_PICK: NameSwapItem[] = [
  owner("Abdullah-mother", "Abdullah loves", "his", ["her", "their", "my"], "mother.", "আবদুল্লাহ তার মাকে ভালোবাসে।", {
    en: "Abdullah is one boy: his mother.",
    bn: "আবদুল্লাহ একটি ছেলে: his mother।",
  }),
  owner("teacher-both", "Aisha and Abdullah love", "their", ["his", "her", "our"], "teacher.", "আয়শা আর আবদুল্লাহ তাদের শিক্ষককে ভালোবাসে।", {
    en: "Two owners: their teacher.",
    bn: "দুজন মালিক: their teacher।",
  }),
  owner("wash-hands", "I wash", "my", ["your", "his", "our"], "hands before lunch.", "আমি দুপুরের খাবারের আগে আমার হাত ধুই।", {
    en: "The owner is me: my hands.",
    bn: "মালিক আমি: my hands।",
  }),
  owner("Aisha-bag", "Aisha packs", "her", ["his", "their", "my"], "school bag.", "আয়শা তার স্কুল ব্যাগ গুছিয়ে নেয়।", {
    en: "Aisha is one girl: her school bag.",
    bn: "আয়শা একটি মেয়ে: her school bag।",
  }),
  owner("play-cousins", "Abdullah and I play with", "our", ["their", "my", "his"], "cousins.", "আবদুল্লাহ আর আমি আমাদের কাজিনদের সঙ্গে খেলি।", {
    en: "Abdullah and I are we: our cousins.",
    bn: "Abdullah আর আমি মানে we: our cousins।",
  }),
  owner("bus-engine", "The bus is old.", "its", ["his", "her", "their"], "engine is very noisy.", "বাসটি পুরনো। এর ইঞ্জিন খুব শব্দ করে।", {
    en: "A bus is a thing: its engine.",
    bn: "বাস একটি জিনিস: its engine।",
  }),
  owner("show-notebook", "Aisha, please show me", "your", ["my", "her", "their"], "notebook.", "আয়শা, দয়া করে আমাকে তোমার খাতাটি দেখাও।", {
    en: "The owner is Aisha, the listener: your notebook.",
    bn: "মালিক আয়শা, যাকে বলা হচ্ছে: your notebook।",
  }),
  owner("karim-rickshaw", "Yusuf drives", "his", ["her", "its", "our"], "rickshaw to the bazar.", "ইউসুফ তার রিকশা চালিয়ে বাজারে যায়।", {
    en: "Yusuf is one boy: his rickshaw.",
    bn: "ইউসুফ একটি ছেলে: his rickshaw।",
  }),
  owner("sisters-room", "My sisters study in", "their", ["her", "our", "my"], "room.", "আমার বোনেরা তাদের ঘরে পড়ে।", {
    en: "More than one sister: their room.",
    bn: "একাধিক বোন: their room।",
  }),
  owner("sadia-dish", "Maryam cooks", "her", ["his", "our", "their"], "favourite dish.", "মারিয়াম তার প্রিয় খাবার রান্না করে।", {
    en: "Maryam is one girl: her favourite dish.",
    bn: "মারিয়াম একটি মেয়ে: her favourite dish।",
  }),
  owner("clean-classroom", "We clean", "our", ["my", "their", "your"], "classroom every Thursday.", "আমরা প্রতি বৃহস্পতিবার আমাদের শ্রেণিকক্ষ পরিষ্কার করি।", {
    en: "The owner is we: our classroom.",
    bn: "মালিক আমরা: our classroom।",
  }),
  owner("dhaka-traffic", "Dhaka is famous for", "its", ["his", "their", "our"], "traffic.", "ঢাকা তার যানজটের জন্য বিখ্যাত।", {
    en: "A city is a thing: its traffic.",
    bn: "শহর একটি জিনিস: its traffic।",
  }),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(id: string, bangla: string, sick: string, [cure, wrongA, wrongB]: readonly [string, string, string]): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return {
    id,
    bangla,
    sick,
    diagnosis: "form",
    cures,
    cure,
    why: {
      en: "Before a Noun, use the owner word: my, your, his, her, its, our, their. Me, him, us and them only come after a Verb.",
      bn: "Noun-এর আগে মালিকানার শব্দ বসে: my, your, his, her, its, our, their। Me, him, us, them শুধু Verb-এর পরে আসে।",
    },
  };
}

const POSS_TRAP: DoctorItem[] = [
  doctor("book-new", "আমার বইটি নতুন।", "Me book is new.", [
    "My book is new.",
    "Mine book is new.",
    "My book are new.",
  ]),
  doctor("phone-new", "তার (আবদুল্লাহর) ফোনটি নতুন।", "He phone is new.", [
    "His phone is new.",
    "Him phone is new.",
    "His phone are new.",
  ]),
  doctor("bag-heavy", "তার (আয়েশার) ব্যাগটি ভারী।", "She bag is heavy.", [
    "Her bag is heavy.",
    "She's bag is heavy.",
    "Her bag are heavy.",
  ]),
  doctor("teacher-kind", "আমাদের শিক্ষক দয়ালু।", "We teacher is kind.", [
    "Our teacher is kind.",
    "Us teacher is kind.",
    "Ours teacher is kind.",
  ]),
  doctor("house-big", "তাদের বাড়ি বড়।", "They house is big.", [
    "Their house is big.",
    "Them house is big.",
    "Their house are big.",
  ]),
  doctor("name-what", "তোমার নাম কী?", "What is you name?", [
    "What is your name?",
    "What is yours name?",
    "What are your name?",
  ]),
  doctor("love-mother", "আমি আমার মাকে ভালোবাসি।", "I love me mother.", [
    "I love my mother.",
    "I love mine mother.",
    "I loves my mother.",
  ]),
  doctor("helps-sister", "আবদুল্লাহ তার বোনকে সাহায্য করে।", "Abdullah helps he sister.", [
    "Abdullah helps his sister.",
    "Abdullah helps him sister.",
    "Abdullah help his sister.",
  ]),
  doctor("homework-done", "আয়শা তার হোমওয়ার্ক শেষ করেছে।", "Aisha finished she homework.", [
    "Aisha finished her homework.",
    "Aisha finished hers homework.",
    "Aisha finish her homework.",
  ]),
  doctor("colour-red", "এটির রং লাল।", "It colour is red.", [
    "Its colour is red.",
    "Its colour are red.",
    "It's colour is red.",
  ]),
  doctor("friends-play", "তারা তাদের বন্ধুদের সঙ্গে খেলে।", "They play with them friends.", [
    "They play with their friends.",
    "They plays with their friends.",
    "They play with theirs friends.",
  ]),
];

const NOT_AN_OWNER_SELF: Bilingual = {
  en: "“I” is not an owner word. Type the owner word plus the Noun, like my + mother.",
  bn: "“I” মালিকানার শব্দ নয়। মালিকানার শব্দ আর Noun লিখুন, যেমন my + mother।",
};

const ME_IS_OBJECT: Bilingual = {
  en: "Me is an Object word. Before a Noun use my, his, her, our or their.",
  bn: "Me একটি Object-এর শব্দ। Noun-এর আগে ব্যবহার করুন my, his, her, our বা their।",
};

const OWNERS: readonly Owner[] = ["my", "your", "his", "her", "its", "our", "their"];

function talk(
  id: string,
  question: Bilingual,
  answerOwner: Owner,
  verb: { one: string; many: string },
  after: string,
  cards: readonly string[],
): TalkItem {
  const wrongOwners = OWNERS.filter((word) => word !== answerOwner);
  return {
    id,
    question,
    frame: { verb, after },
    accepts: "any",
    allowSelf: false,
    selfHint: NOT_AN_OWNER_SELF,
    cards,
    traps: [
      { text: "me", hint: ME_IS_OBJECT },
      ...wrongOwners.map((word) => ({
        text: word,
        hint: {
          en: `This sentence needs ${answerOwner}, not ${word}. Check who owns it.`,
          bn: `এই বাক্যে ${answerOwner} লাগবে, ${word} নয়। মালিক কে, দেখে নিন।`,
        },
      })),
    ],
  };
}

const IS_ARE = { one: "is", many: "are" } as const;

const POSS_TALK: TalkItem[] = [
  talk(
    "who-cooks",
    { en: "Who cooks dinner at your home? Type my + the person.", bn: "আপনার বাসায় কে রাতের খাবার রান্না করেন? my + মানুষটি লিখুন।" },
    "my",
    { one: "cooks", many: "cook" },
    "dinner every night.",
    ["My mother", "My sister", "My father", "My grandmother"],
  ),
  talk(
    "who-teaches",
    { en: "Who helps you with English? Type my + the person.", bn: "ইংরেজিতে কে আপনাকে সাহায্য করেন? my + মানুষটি লিখুন।" },
    "my",
    { one: "helps", many: "help" },
    "me with English.",
    ["My teacher", "My tutor", "My sister", "My uncle"],
  ),
  talk(
    "Abdullah-bike",
    { en: "Abdullah has a bike. Tell us about it: type his + bike.", bn: "Abdullah-র একটি বাইক আছে। এটি নিয়ে বলুন: his + bike লিখুন।" },
    "his",
    IS_ARE,
    "very fast.",
    ["His bike", "His new bike", "His red bike", "His old bike"],
  ),
  talk(
    "Aisha-bag",
    { en: "Aisha has a bag. Tell us about it: type her + bag.", bn: "আয়েশার একটি ব্যাগ আছে। এটি নিয়ে বলুন: her + bag লিখুন।" },
    "her",
    IS_ARE,
    "full of books.",
    ["Her bag", "Her school bag", "Her new bag", "Her heavy bag"],
  ),
  talk(
    "our-room",
    { en: "You and Abdullah share a room at school. Type our + room.", bn: "স্কুলে আপনি আর Abdullah একটি ঘর ভাগ করেন। our + ঘরটি লিখুন।" },
    "our",
    IS_ARE,
    "on the second floor.",
    ["Our classroom", "Our room", "Our lab", "Our library"],
  ),
  talk(
    "their-pet",
    { en: "Aisha and Abdullah have a pet. Type their + pet.", bn: "আয়শা আর Abdullah-র একটি পোষা প্রাণী আছে। their + প্রাণীটি লিখুন।" },
    "their",
    IS_ARE,
    "very cute.",
    ["Their dog", "Their cat", "Their puppy", "Their pets"],
  ),
  talk(
    "best-friend",
    { en: "Who is kind to you at school? Type my + the person.", bn: "স্কুলে কে আপনার প্রতি দয়ালু? my + মানুষটি লিখুন।" },
    "my",
    IS_ARE,
    "very kind to me.",
    ["My best friend", "My friend", "My cousin", "My classmate"],
  ),
  talk(
    "your-phone",
    { en: "Abdullah talks to Aisha about her new phone. Type your + phone.", bn: "Abdullah আয়েশার নতুন ফোন নিয়ে তার সঙ্গে কথা বলছে। your + phone লিখুন।" },
    "your",
    IS_ARE,
    "really cool!",
    ["Your phone", "Your new phone", "Your bag", "Your bike"],
  ),
];

export const POSSESSIVES_PLAYGROUND: Playground = {
  id: "level-3-playground-possessives",
  afterStepId: "level-3-step-possessives",
  title: { en: "My · His · Their Playground", bn: "My · His · Their প্লেগ্রাউন্ড" },
  topic: { en: "My · His · Their", bn: "My · His · Their" },
  rounds: [
    {
      id: "poss-pick",
      kind: "name-swap",
      title: { en: "Whose Is It?", bn: "এটি কার?" },
      goal: {
        en: "Find the owner in the sentence, then pick the owner word that sits before the Noun.",
        bn: "বাক্যে মালিককে খুঁজুন, তারপর Noun-এর আগে বসা মালিকানার শব্দটি বেছে নিন।",
      },
      instruction: { en: "Pick the owner word.", bn: "মালিকানার শব্দটি বেছে নিন।" },
      rule: {
        text: { en: "I: my. You: your. He: his. She: her. It: its. We: our. They: their.", bn: "I: my। You: your। He: his। She: her। It: its। We: our। They: their।" },
        example: "Abdullah loves his mother.",
        mark: "his",
      },
      pick: 6,
      items: POSS_PICK,
    },
    {
      id: "poss-trap",
      kind: "sentence-doctor",
      title: { en: "Me Book Doctor", bn: "Me Book ডাক্তার" },
      goal: {
        en: "Me book, he phone, they house: the Subject word slipped in. Cure it with the owner word.",
        bn: "Me book, he phone, they house: Subject-এর শব্দ ঢুকে পড়েছে। মালিকানার শব্দ দিয়ে সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: { en: "Before a Noun use my, his, her, our, their. Not me, he, she, we, they.", bn: "Noun-এর আগে my, his, her, our, their। me, he, she, we, they নয়।" },
        example: "My book is new.",
        mark: "My",
      },
      pick: 5,
      items: POSS_TRAP,
    },
    {
      id: "poss-talk",
      kind: "talk",
      title: { en: "Owner Talk", bn: "মালিকানা নিয়ে কথা" },
      goal: {
        en: "Put an owner word before a Noun to talk about your own world.",
        bn: "নিজের দুনিয়া নিয়ে বলতে Noun-এর আগে মালিকানার শব্দ বসান।",
      },
      instruction: { en: "Type the owner word + the Noun.", bn: "মালিকানার শব্দ + Noun লিখুন।" },
      rule: {
        text: { en: "Type the owner word and the Noun. The rest of the sentence is ready.", bn: "মালিকানার শব্দ আর Noun লিখুন। বাক্যের বাকিটা তৈরি আছে।" },
        example: "My mother cooks dinner every night.",
        mark: "My mother",
      },
      pick: 4,
      items: POSS_TALK,
    },
  ],
  learned: [
    { en: "Owner words answer whose: my, your, his, her, its, our, their.", bn: "মালিকানার শব্দ কার-এর উত্তর দেয়: my, your, his, her, its, our, their।" },
    { en: "They sit before a Noun: my book, his phone, their house.", bn: "এরা Noun-এর আগে বসে: my book, his phone, their house।" },
    { en: "Me, him, us and them come after a Verb, never before a Noun.", bn: "Me, him, us, them বসে Verb-এর পরে, Noun-এর আগে কখনো নয়।" },
    { en: "Its has no apostrophe when it shows who owns something.", bn: "কিছুর মালিক বোঝালে its-এ apostrophe থাকে না।" },
  ],
  realLifeTip: {
    en: "{name}, point at five things you own today. Say: my phone, my bag, my pen.",
    bn: "{name}, আজ নিজের পাঁচটি জিনিস দেখিয়ে বলুন: my phone, my bag, my pen।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Owner Sentences", bn: "আমার মালিকানার বাক্য" },
    sub: { en: "Sentences about your own world, {name}!", bn: "{name}, নিজের দুনিয়া নিয়ে বাক্য!" },
  },
};
