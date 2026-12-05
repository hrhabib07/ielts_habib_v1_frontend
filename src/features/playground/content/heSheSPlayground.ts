import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { swapItem, talkItem, trapList } from "./tenseHelpers.ts";

const S_TRAP: Bilingual = {
  en: "He, she, it, or one name means one. One takes -s: plays, not play.",
  bn: "He, she, it বা একটি নাম মানে একজন। একজনের সঙ্গে -s: plays, play নয়।",
};

type Row = { id: string; before: string; base: string; s: string; other: string; after: string; bn: string };

function sPick({ id, before, base, s, other, after, bn }: Row): NameSwapItem {
  return swapItem(id, before, s, [base, other], after, bn, {
    en: `One person or thing takes -s: ${before} ${s}.`,
    bn: `একজন বা একটি জিনিসের সঙ্গে -s: ${before} ${s}।`,
  }, S_TRAP);
}

const S_ROWS: readonly Row[] = [
  { id: "Abdullah-play", before: "Abdullah", base: "play", s: "plays", other: "played", after: "cricket every Friday.", bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।" },
  { id: "Aisha-read", before: "Aisha", base: "read", s: "reads", other: "reading", after: "a story every night.", bn: "আয়শা প্রতি রাতে একটি গল্প পড়ে।" },
  { id: "father-drink", before: "My father", base: "drink", s: "drinks", other: "drank", after: "tea in the morning.", bn: "আমার বাবা সকালে চা খান।" },
  { id: "bus-stop", before: "The bus", base: "stop", s: "stops", other: "stopped", after: "at this corner.", bn: "বাসটি এই মোড়ে থামে।" },
  { id: "mother-cook", before: "My mother", base: "cook", s: "cooks", other: "cooked", after: "rice and fish.", bn: "আমার মা ভাত আর মাছ রান্না করেন।" },
  { id: "he-eat", before: "He", base: "eat", s: "eats", other: "ate", after: "rice every day.", bn: "সে প্রতিদিন ভাত খায়।" },
  { id: "she-walk", before: "She", base: "walk", s: "walks", other: "walked", after: "to school.", bn: "সে হেঁটে স্কুলে যায়।" },
  { id: "baby-sleep", before: "The baby", base: "sleep", s: "sleeps", other: "slept", after: "at noon.", bn: "বাচ্চাটি দুপুরে ঘুমায়।" },
  { id: "it-rain", before: "It", base: "rain", s: "rains", other: "rained", after: "a lot in July.", bn: "জুলাইয়ে অনেক বৃষ্টি হয়।" },
  { id: "uncle-work", before: "My uncle", base: "work", s: "works", other: "worked", after: "at a bank in Dhaka.", bn: "আমার চাচা ঢাকায় একটি ব্যাংকে কাজ করেন।" },
  { id: "teacher-speak", before: "Our teacher", base: "speak", s: "speaks", other: "spoke", after: "slowly.", bn: "আমাদের শিক্ষক ধীরে কথা বলেন।" },
  { id: "cat-sit", before: "The cat", base: "sit", s: "sits", other: "sat", after: "on the roof.", bn: "বিড়ালটি ছাদে বসে।" },
];

const S_PICK: NameSwapItem[] = S_ROWS.map(sPick);

type Spell = "es" | "ies" | "vowel-y" | "has";

const SPELL_TRAP: Readonly<Record<Spell, Bilingual>> = {
  es: {
    en: "Verbs ending in s, sh, ch, x or o take -es: watches, goes.",
    bn: "s, sh, ch, x বা o দিয়ে শেষ Verb-এ -es: watches, goes।",
  },
  ies: {
    en: "Consonant + y: change y to ies. Study becomes studies.",
    bn: "ব্যঞ্জন + y: y বদলে ies। Study হয় studies।",
  },
  "vowel-y": {
    en: "A vowel before y keeps the y. Just add -s: plays, buys.",
    bn: "y-এর আগে স্বরবর্ণ থাকলে y থাকে। শুধু -s: plays, buys।",
  },
  has: {
    en: "Have is special. He, she, it say has.",
    bn: "Have বিশেষ। He, she, it-এর সঙ্গে has।",
  },
};

type SpellRow = { id: string; before: string; answer: string; wrong: readonly [string, string]; after: string; kind: Spell; bn: string };

function spellPick({ id, before, answer, wrong, after, kind, bn }: SpellRow): NameSwapItem {
  return swapItem(id, before, answer, wrong, after, bn, {
    en: `The spelling is ${answer}.`,
    bn: `বানান হলো ${answer}।`,
  }, SPELL_TRAP[kind]);
}

const SPELL_ROWS: readonly SpellRow[] = [
  { id: "go", before: "Abdullah", answer: "goes", wrong: ["gos", "goies"], after: "to the bazar every Friday.", kind: "es", bn: "আবদুল্লাহ প্রতি শুক্রবার বাজারে যায়।" },
  { id: "watch", before: "Aisha", answer: "watches", wrong: ["watchs", "watchies"], after: "TV in the evening.", kind: "es", bn: "আয়শা সন্ধ্যায় টিভি দেখে।" },
  { id: "study", before: "My brother", answer: "studies", wrong: ["studys", "studyes"], after: "English at night.", kind: "ies", bn: "আমার ভাই রাতে ইংরেজি পড়ে।" },
  { id: "wash", before: "Aisha", answer: "washes", wrong: ["washs", "washies"], after: "her hands before lunch.", kind: "es", bn: "আয়শা দুপুরের খাবারের আগে হাত ধোয়।" },
  { id: "fix", before: "My uncle", answer: "fixes", wrong: ["fixs", "fixies"], after: "old rickshaws.", kind: "es", bn: "আমার চাচা পুরনো রিকশা ঠিক করেন।" },
  { id: "carry", before: "The rickshaw puller", answer: "carries", wrong: ["carrys", "carryes"], after: "people to the bazar.", kind: "ies", bn: "রিকশাচালক মানুষকে বাজারে নিয়ে যায়।" },
  { id: "play", before: "Abdullah", answer: "plays", wrong: ["playes", "plaies"], after: "cricket after school.", kind: "vowel-y", bn: "আবদুল্লাহ স্কুলের পর ক্রিকেট খেলে।" },
  { id: "teach", before: "Our teacher", answer: "teaches", wrong: ["teachs", "teachies"], after: "English on Sundays.", kind: "es", bn: "আমাদের শিক্ষক রবিবারে ইংরেজি পড়ান।" },
  { id: "try", before: "Aisha", answer: "tries", wrong: ["trys", "tryes"], after: "to speak English every day.", kind: "ies", bn: "আয়শা প্রতিদিন ইংরেজিতে কথা বলার চেষ্টা করে।" },
  { id: "have", before: "Abdullah", answer: "has", wrong: ["haves", "have"], after: "a new bicycle.", kind: "has", bn: "আবদুল্লাহর একটি নতুন সাইকেল আছে।" },
  { id: "fly", before: "The kite", answer: "flies", wrong: ["flys", "flyes"], after: "high above the roof.", kind: "ies", bn: "ঘুড়িটি ছাদের অনেক ওপরে ওড়ে।" },
  { id: "buy", before: "My mother", answer: "buys", wrong: ["buyes", "buies"], after: "fish at the bazar.", kind: "vowel-y", bn: "আমার মা বাজার থেকে মাছ কেনেন।" },
];

const SPELL_PICK: NameSwapItem[] = SPELL_ROWS.map(spellPick);

const WRONG_PLAIN: Bilingual = {
  en: "He, she, it, or one name needs -s. Add it to the Verb.",
  bn: "He, she, it বা একটি নামের জন্য -s লাগে। Verb-এ যোগ করুন।",
};

const WRONG_SPELL: Bilingual = {
  en: "Check the spelling: ch, sh, s, x, o take -es. Consonant + y becomes ies.",
  bn: "বানান দেখুন: ch, sh, s, x, o-তে -es। ব্যঞ্জন + y হয় ies।",
};

function oneTalk(
  id: string,
  question: Bilingual,
  after: string,
  subjects: readonly string[],
  s: string,
  base: string,
  misspelt: string,
): TalkItem {
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `${subject} ${s}`),
    [
      ...trapList(WRONG_PLAIN, subjects.map((subject) => `${subject.toLowerCase()} ${base}`)),
      ...trapList(WRONG_SPELL, subjects.map((subject) => `${subject.toLowerCase()} ${misspelt}`)),
    ],
  );
}

const S_TALK: TalkItem[] = [
  oneTalk(
    "Abdullah-cricket",
    { en: "What does Abdullah do on Friday? Type He / Abdullah + plays.", bn: "আবদুল্লাহ শুক্রবারে কী করে? He / Abdullah + plays লিখুন।" },
    "cricket on Friday.",
    ["He", "Abdullah", "My brother", "Aisha"],
    "plays",
    "play",
    "playes",
  ),
  oneTalk(
    "mother-cook",
    { en: "What does your mother cook? Type She / My mother + cooks.", bn: "আপনার মা কী রান্না করেন? She / My mother + cooks লিখুন।" },
    "rice and fish every day.",
    ["She", "My mother", "Aisha", "My aunt"],
    "cooks",
    "cook",
    "cookes",
  ),
  oneTalk(
    "Aisha-school",
    { en: "How does Aisha go to school? Type She / Aisha + goes.", bn: "আয়শা কীভাবে স্কুলে যায়? She / Aisha + goes লিখুন।" },
    "to school by rickshaw.",
    ["She", "Aisha", "My sister", "Abdullah"],
    "goes",
    "go",
    "gos",
  ),
  oneTalk(
    "father-news",
    { en: "What does your father read in the morning? Type He / My father + reads.", bn: "আপনার বাবা সকালে কী পড়েন? He / My father + reads লিখুন।" },
    "the newspaper in the morning.",
    ["He", "My father", "Yusuf", "My uncle"],
    "reads",
    "read",
    "reades",
  ),
  oneTalk(
    "uncle-bank",
    { en: "Where does your uncle work? Type He / My uncle + works.", bn: "আপনার চাচা কোথায় কাজ করেন? He / My uncle + works লিখুন।" },
    "at a bank in Dhaka.",
    ["He", "My uncle", "Yusuf", "My cousin"],
    "works",
    "work",
    "workes",
  ),
  oneTalk(
    "Aisha-tv",
    { en: "What does Aisha watch in the evening? Type She / Aisha + watches.", bn: "আয়শা সন্ধ্যায় কী দেখে? She / Aisha + watches লিখুন।" },
    "TV in the evening.",
    ["She", "Aisha", "My sister", "My cousin"],
    "watches",
    "watch",
    "watchs",
  ),
  oneTalk(
    "sister-study",
    { en: "What does your sister study at night? Type She / My sister + studies.", bn: "আপনার বোন রাতে কী পড়ে? She / My sister + studies লিখুন।" },
    "English at night.",
    ["She", "My sister", "Aisha", "My cousin"],
    "studies",
    "study",
    "studys",
  ),
  oneTalk(
    "baby-sleep",
    { en: "What does the baby do at noon? Type He / She / The baby + sleeps.", bn: "বাচ্চাটি দুপুরে কী করে? He / She / The baby + sleeps লিখুন।" },
    "at noon.",
    ["The baby", "He", "She", "My cousin"],
    "sleeps",
    "sleep",
    "sleepes",
  ),
];

export const HE_SHE_S_PLAYGROUND: Playground = {
  id: "level-5-playground-he-she-s",
  afterStepId: "level-5-step-he-she-s",
  title: { en: "He · She + s Playground", bn: "He · She + s প্লেগ্রাউন্ড" },
  topic: { en: "He · She + s", bn: "He · She + s" },
  rounds: [
    {
      id: "s-pick",
      kind: "name-swap",
      title: { en: "Add the -s", bn: "-s যোগ করুন" },
      goal: {
        en: "One person or one thing? Then the Verb takes -s.",
        bn: "একজন বা একটি জিনিস? তাহলে Verb-এ -s।",
      },
      instruction: { en: "Pick the Verb for one person or thing.", bn: "একজন বা একটি জিনিসের Verb বেছে নিন।" },
      rule: {
        text: { en: "he · she · it · one name + Verb with -s.", bn: "he · she · it · একটি নাম + -s যুক্ত Verb।" },
        example: "Abdullah plays cricket every Friday.",
        mark: "plays",
      },
      pick: 8,
      items: S_PICK,
    },
    {
      id: "s-spell",
      kind: "name-swap",
      title: { en: "Spell the -s", bn: "-s বানান করুন" },
      goal: {
        en: "Some Verbs take -es, some change y to ies. Pick the right spelling.",
        bn: "কিছু Verb-এ -es, কিছুতে y বদলে ies। সঠিক বানান বেছে নিন।",
      },
      instruction: { en: "Pick the right spelling.", bn: "সঠিক বানান বেছে নিন।" },
      rule: {
        text: {
          en: "s, sh, ch, x, o + es. Consonant + y becomes ies. Have becomes has.",
          bn: "s, sh, ch, x, o + es। ব্যঞ্জন + y হয় ies। Have হয় has।",
        },
        example: "Aisha watches TV in the evening.",
        mark: "watches",
      },
      pick: 8,
      items: SPELL_PICK,
    },
    {
      id: "s-talk",
      kind: "talk",
      title: { en: "He · She Talk", bn: "He · She নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and the Verb with -s. Tap a card if you need help.",
        bn: "Subject আর -s যুক্ত Verb দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + Verb with -s.", bn: "Subject + -s যুক্ত Verb লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the Verb with -s. The rest of the sentence is ready.",
          bn: "Subject আর -s যুক্ত Verb লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "He plays cricket on Friday.",
        mark: "He plays",
      },
      pick: 5,
      items: S_TALK,
    },
  ],
  learned: [
    { en: "One person or thing in Present Simple: Verb + -s.", bn: "Present Simple-এ একজন বা একটি জিনিস: Verb + -s।" },
    { en: "s, sh, ch, x, o + es: watches, goes. Consonant + y: studies. Have: has.", bn: "s, sh, ch, x, o + es: watches, goes। ব্যঞ্জন + y: studies। Have: has।" },
    { en: "Bangla has no -s. English needs it for he, she, it.", bn: "বাংলায় -s নেই। ইংরেজিতে he, she, it-এর জন্য লাগে।" },
    { en: "I, you, we, they stay plain: do not say I plays.", bn: "I, you, we, they সাধারণ থাকে: I plays বলবেন না।" },
  ],
  realLifeTip: {
    en: "{name}, describe your family today: My father drinks tea. My mother cooks rice. My brother plays cricket.",
    bn: "{name}, আজ পরিবারের কথা বলুন: My father drinks tea. My mother cooks rice. My brother plays cricket।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My He · She Sentences", bn: "আমার He · She বাক্য" },
    sub: { en: "People from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার মানুষ!" },
  },
};
