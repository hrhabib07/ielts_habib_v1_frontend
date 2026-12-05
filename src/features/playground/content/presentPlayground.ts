import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";
import { swapItem, talkItem, trapList } from "./tenseHelpers.ts";

const SUBJECT_HINT: Bilingual = {
  en: "That is the Subject, the one who does the action. Find the action word.",
  bn: "এটি Subject, যে কাজটি করে। কাজের শব্দটি খুঁজুন।",
};

const WHEN_HINT: Bilingual = {
  en: "That tells how often or when. Find the action word.",
  bn: "এটি কত ঘন ঘন বা কখন তা বলে। কাজের শব্দটি খুঁজুন।",
};

const REST_HINT: Bilingual = {
  en: "That tells what or where. The Verb is the action itself.",
  bn: "এটি কী বা কোথায় বলে। Verb হলো কাজটি নিজেই।",
};

/** `subject` and `when` list the tempting tiles; every other wrong tile gets the what-or-where hint. */
function spot(
  id: string,
  words: readonly string[],
  verb: number,
  subject: readonly number[],
  when: readonly number[],
  bn: string,
  why: Bilingual,
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((_, index) => {
    if (index === verb) return [];
    return [{ index, hint: subject.includes(index) ? SUBJECT_HINT : when.includes(index) ? WHEN_HINT : REST_HINT }];
  });
  return { id, words, verb, bn, why, traps, role: "Verb" };
}

const PRESENT_SPOT: SpotlightItem[] = [
  spot("play-friday", ["I", "play", "cricket", "every", "Friday."], 1, [0], [3, 4], "আমি প্রতি শুক্রবার ক্রিকেট খেলি।", {
    en: "Play is the action. It shows a habit.",
    bn: "Play হলো কাজ। এটি অভ্যাস দেখায়।",
  }),
  spot("eat-rice", ["We", "eat", "rice", "every", "day."], 1, [0], [3, 4], "আমরা প্রতিদিন ভাত খাই।", {
    en: "Eat is the action. It shows a habit.",
    bn: "Eat হলো কাজ। এটি অভ্যাস দেখায়।",
  }),
  spot("go-bus", ["They", "go", "to", "school", "by", "bus."], 1, [0], [], "তারা বাসে স্কুলে যায়।", {
    en: "Go is the action. It shows a routine.",
    bn: "Go হলো কাজ। এটি রুটিন দেখায়।",
  }),
  spot("study-night", ["You", "study", "English", "every", "night."], 1, [0], [3, 4], "তুমি প্রতি রাতে ইংরেজি পড়ো।", {
    en: "Study is the action. It shows a habit.",
    bn: "Study হলো কাজ। এটি অভ্যাস দেখায়।",
  }),
  spot("watch-tv", ["We", "watch", "TV", "in", "the", "evening."], 1, [0], [3, 4, 5], "আমরা সন্ধ্যায় টিভি দেখি।", {
    en: "Watch is the action. It shows a habit.",
    bn: "Watch হলো কাজ। এটি অভ্যাস দেখায়।",
  }),
  spot("drink-tea", ["I", "drink", "tea", "in", "the", "morning."], 1, [0], [3, 4, 5], "আমি সকালে চা খাই।", {
    en: "Drink is the action. It shows a habit.",
    bn: "Drink হলো কাজ। এটি অভ্যাস দেখায়।",
  }),
  spot("live-dhaka", ["They", "live", "in", "Dhaka."], 1, [0], [], "তারা ঢাকায় থাকে।", {
    en: "Live is the action. It shows a fact about where they stay.",
    bn: "Live হলো কাজ। এটি তারা কোথায় থাকে সেই সত্য দেখায়।",
  }),
  spot("rickshaws-run", ["Rickshaws", "run", "on", "the", "road."], 1, [0], [], "রিকশা রাস্তায় চলে।", {
    en: "Run is the action. It shows a fact.",
    bn: "Run হলো কাজ। এটি সত্য দেখায়।",
  }),
  spot("always-help", ["We", "always", "help", "our", "mother."], 2, [0], [1], "আমরা সবসময় মাকে সাহায্য করি।", {
    en: "Help is the action. Always only tells how often.",
    bn: "Help হলো কাজ। Always শুধু কত ঘন ঘন তা বলে।",
  }),
  spot("usually-read", ["You", "usually", "read", "the", "news."], 2, [0], [1], "তুমি সাধারণত খবর পড়ো।", {
    en: "Read is the action. Usually only tells how often.",
    bn: "Read হলো কাজ। Usually শুধু কত ঘন ঘন তা বলে।",
  }),
  spot("friends-play", ["Abdullah", "and", "Aisha", "play", "cricket."], 3, [0, 1, 2], [], "আবদুল্লাহ আর আয়শা ক্রিকেট খেলে।", {
    en: "Play is the action. Abdullah and Aisha are the Subject.",
    bn: "Play হলো কাজ। Abdullah and Aisha হলো Subject।",
  }),
  spot("never-fish", ["I", "never", "eat", "fish."], 2, [0], [1], "আমি কখনো মাছ খাই না।", {
    en: "Eat is the action. Never only tells how often.",
    bn: "Eat হলো কাজ। Never শুধু কত ঘন ঘন তা বলে।",
  }),
];

const BASE_TRAP: Bilingual = {
  en: "With I, you, we, they and plural names, use the plain Verb. No -s and no -ed.",
  bn: "I, you, we, they আর বহুবচন নামের সঙ্গে সাধারণ Verb। -s নেই, -ed নেই।",
};

type Base = {
  id: string;
  before: string;
  base: string;
  s: string;
  ed: string;
  after: string;
  bn: string;
};

function basePick({ id, before, base, s, ed, after, bn }: Base): NameSwapItem {
  return swapItem(id, before, base, [s, ed], after, bn, {
    en: `A habit with a plural Subject takes the plain Verb: ${base}.`,
    bn: `বহুবচন Subject-এর অভ্যাসে সাধারণ Verb: ${base}।`,
  }, BASE_TRAP);
}

const PRESENT_ROWS: readonly Base[] = [
  { id: "play", before: "I", base: "play", s: "plays", ed: "played", after: "cricket every Friday.", bn: "আমি প্রতি শুক্রবার ক্রিকেট খেলি।" },
  { id: "eat", before: "We", base: "eat", s: "eats", ed: "ate", after: "rice every day.", bn: "আমরা প্রতিদিন ভাত খাই।" },
  { id: "go", before: "They", base: "go", s: "goes", ed: "went", after: "to school by bus.", bn: "তারা বাসে স্কুলে যায়।" },
  { id: "watch", before: "We", base: "watch", s: "watches", ed: "watched", after: "TV in the evening.", bn: "আমরা সন্ধ্যায় টিভি দেখি।" },
  { id: "drink", before: "I", base: "drink", s: "drinks", ed: "drank", after: "tea in the morning.", bn: "আমি সকালে চা খাই।" },
  { id: "study", before: "You", base: "study", s: "studies", ed: "studied", after: "English every night.", bn: "তুমি প্রতি রাতে ইংরেজি পড়ো।" },
  { id: "live", before: "They", base: "live", s: "lives", ed: "lived", after: "in Dhaka.", bn: "তারা ঢাকায় থাকে।" },
  { id: "cook", before: "We", base: "cook", s: "cooks", ed: "cooked", after: "rice and fish every day.", bn: "আমরা প্রতিদিন ভাত আর মাছ রান্না করি।" },
  { id: "help", before: "I", base: "help", s: "helps", ed: "helped", after: "my mother in the kitchen.", bn: "আমি রান্নাঘরে মাকে সাহায্য করি।" },
  { id: "walk", before: "Abdullah and Aisha", base: "walk", s: "walks", ed: "walked", after: "to the bazar.", bn: "আবদুল্লাহ আর আয়শা বাজারে হেঁটে যায়।" },
  { id: "sleep", before: "We", base: "sleep", s: "sleeps", ed: "slept", after: "at ten o'clock.", bn: "আমরা দশটায় ঘুমাই।" },
  { id: "speak", before: "You", base: "speak", s: "speaks", ed: "spoke", after: "English with your friends.", bn: "তুমি বন্ধুদের সঙ্গে ইংরেজিতে কথা বলো।" },
];

const PRESENT_PICK: NameSwapItem[] = PRESENT_ROWS.map(basePick);

const WRONG_S: Bilingual = {
  en: "I, you, we and they never take -s. Use the plain Verb.",
  bn: "I, you, we আর they-এর সঙ্গে কখনো -s নয়। সাধারণ Verb ব্যবহার করুন।",
};

const WRONG_ED: Bilingual = {
  en: "This is a habit, not a finished action. Skip the Past form.",
  bn: "এটি অভ্যাস, শেষ হওয়া কাজ নয়। Past রূপ বাদ দিন।",
};

/** Cards are the plain-Verb openers. Typed `he plays` style slips get a friendly nudge. */
function present(id: string, question: Bilingual, after: string, subjects: readonly string[], verb: string, wrongS: string, wrongEd: string): TalkItem {
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `${subject} ${verb}`),
    [
      ...trapList(WRONG_S, subjects.map((subject) => `${subject.toLowerCase()} ${wrongS}`)),
      ...trapList(WRONG_ED, subjects.map((subject) => `${subject.toLowerCase()} ${wrongEd}`)),
    ],
  );
}

const PRESENT_TALK: TalkItem[] = [
  present(
    "cricket",
    { en: "What do you and your friends do on Fridays? Type We / They / I + play.", bn: "শুক্রবারে আপনি আর বন্ধুরা কী করেন? We / They / I + play লিখুন।" },
    "cricket on Fridays.",
    ["We", "They", "I", "You"],
    "play",
    "plays",
    "played",
  ),
  present(
    "rice",
    { en: "What do you eat every day? Type I / We / They + eat.", bn: "আপনি প্রতিদিন কী খান? I / We / They + eat লিখুন।" },
    "rice and fish every day.",
    ["I", "We", "They", "You"],
    "eat",
    "eats",
    "ate",
  ),
  present(
    "school",
    { en: "How do Abdullah and Aisha go to school? Type They / We / I + go.", bn: "আবদুল্লাহ আর আয়শা কীভাবে স্কুলে যায়? They / We / I + go লিখুন।" },
    "to school by rickshaw.",
    ["They", "We", "I", "You"],
    "go",
    "goes",
    "went",
  ),
  present(
    "tv",
    { en: "What do you do in the evening? Type I / We / They + watch.", bn: "সন্ধ্যায় আপনি কী করেন? I / We / They + watch লিখুন।" },
    "TV in the evening.",
    ["I", "We", "They", "You"],
    "watch",
    "watches",
    "watched",
  ),
  present(
    "village",
    { en: "Where do your grandparents stay? Type They / We + live.", bn: "আপনার দাদা-দাদি কোথায় থাকেন? They / We + live লিখুন।" },
    "in a small village.",
    ["They", "We", "I", "You"],
    "live",
    "lives",
    "lived",
  ),
  present(
    "tea",
    { en: "What do you drink in the morning? Type I / We / They + drink.", bn: "সকালে আপনি কী পান করেন? I / We / They + drink লিখুন।" },
    "tea in the morning.",
    ["I", "We", "They", "You"],
    "drink",
    "drinks",
    "drank",
  ),
  present(
    "english",
    { en: "What do you study at night? Type I / We / They + study.", bn: "রাতে আপনি কী পড়েন? I / We / They + study লিখুন।" },
    "English at night.",
    ["I", "We", "They", "You"],
    "study",
    "studies",
    "studied",
  ),
  present(
    "kitchen",
    { en: "Who helps in the kitchen? Type I / We / They + help.", bn: "রান্নাঘরে কে সাহায্য করে? I / We / They + help লিখুন।" },
    "our mother in the kitchen.",
    ["We", "I", "They", "You"],
    "help",
    "helps",
    "helped",
  ),
];

export const PRESENT_PLAYGROUND: Playground = {
  id: "level-5-playground-present",
  afterStepId: "level-5-step-present",
  title: { en: "Present Playground", bn: "Present প্লেগ্রাউন্ড" },
  topic: { en: "Present Simple", bn: "Present Simple" },
  rounds: [
    {
      id: "present-spot",
      kind: "verb-spotlight",
      title: { en: "Present Spotlight", bn: "Present Verb খুঁজুন" },
      goal: {
        en: "Every sentence tells a habit or a fact. Find the action word.",
        bn: "প্রতিটি বাক্যে একটি অভ্যাস বা সত্য আছে। কাজের শব্দটি খুঁজুন।",
      },
      instruction: { en: "Tap the Present Simple Verb.", bn: "Present Simple Verb-এ ট্যাপ করুন।" },
      rule: {
        text: {
          en: "The Verb is the action. With I, you, we, they it stays plain: play, go, eat.",
          bn: "Verb হলো কাজ। I, you, we, they-এর সঙ্গে এটি সাধারণ থাকে: play, go, eat।",
        },
        example: "We eat rice every day.",
        mark: "eat",
      },
      pick: 8,
      items: PRESENT_SPOT,
    },
    {
      id: "present-pick",
      kind: "name-swap",
      title: { en: "Pick the Plain Verb", bn: "সাধারণ Verb বেছে নিন" },
      goal: {
        en: "I, you, we, they and plural names. Habit means no -s and no -ed.",
        bn: "I, you, we, they আর বহুবচন নাম। অভ্যাস মানে -s নেই, -ed নেই।",
      },
      instruction: { en: "Pick the right Verb.", bn: "সঠিক Verb বেছে নিন।" },
      rule: {
        text: { en: "I · you · we · they + plain Verb.", bn: "I · you · we · they + সাধারণ Verb।" },
        example: "They go to school by bus.",
        mark: "go",
      },
      pick: 8,
      items: PRESENT_PICK,
    },
    {
      id: "present-talk",
      kind: "talk",
      title: { en: "Present Talk", bn: "Present নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and the plain Verb. Tap a card if you need help.",
        bn: "Subject আর সাধারণ Verb দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + plain Verb.", bn: "Subject + সাধারণ Verb লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the plain Verb. The rest of the sentence is ready.",
          bn: "Subject আর সাধারণ Verb লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "We play cricket on Fridays.",
        mark: "We play",
      },
      pick: 5,
      items: PRESENT_TALK,
    },
  ],
  learned: [
    { en: "Present Simple tells habits, routines, and facts.", bn: "Present Simple অভ্যাস, রুটিন আর সত্য বলে।" },
    { en: "I, you, we, they take the plain Verb: play, go, eat.", bn: "I, you, we, they সাধারণ Verb নেয়: play, go, eat।" },
    { en: "Habit clues: every day, always, usually, never.", bn: "অভ্যাসের সংকেত: every day, always, usually, never।" },
    { en: "Bangla changes the Verb for each person. English keeps one plain Verb.", bn: "বাংলায় প্রতিটি পুরুষে Verb বদলায়। ইংরেজিতে একটাই সাধারণ Verb।" },
  ],
  realLifeTip: {
    en: "{name}, say three habits today: I drink tea in the morning. We eat rice every day. I study English at night.",
    bn: "{name}, আজ তিনটি অভ্যাস বলুন: I drink tea in the morning. We eat rice every day. I study English at night।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Present Sentences", bn: "আমার Present বাক্য" },
    sub: { en: "Habits from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার অভ্যাস!" },
  },
};
