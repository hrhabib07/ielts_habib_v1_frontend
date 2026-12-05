import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { doctor, swapItem, talkItem, trapList } from "./tenseHelpers.ts";

type PastKind = "regular" | "irregular" | "be";

const PAST_TRAP: Readonly<Record<PastKind, Bilingual>> = {
  regular: {
    en: "Yesterday is finished. A regular Verb takes -ed: played, watched.",
    bn: "Yesterday শেষ হয়ে গেছে। নিয়মিত Verb-এ -ed: played, watched।",
  },
  irregular: {
    en: "Irregular Verbs change shape: go becomes went. Never goed or eated.",
    bn: "অনিয়মিত Verb-এর আকার বদলায়: go হয় went। goed বা eated নয়।",
  },
  be: {
    en: "Past of be: I, he, she, it say was. You, we, they say were.",
    bn: "be-এর Past: I, he, she, it বলে was। You, we, they বলে were।",
  },
};

type PastRow = {
  id: string;
  before: string;
  answer: string;
  wrong: readonly [string, string];
  after: string;
  kind: PastKind;
  bn: string;
};

function pastPick({ id, before, answer, wrong, after, kind, bn }: PastRow): NameSwapItem {
  return swapItem(id, before, answer, wrong, after, bn, {
    en: `A finished time takes the Past: ${before} ${answer}.`,
    bn: `শেষ হওয়া সময়ে Past: ${before} ${answer}।`,
  }, PAST_TRAP[kind]);
}

const PAST_ROWS: readonly PastRow[] = [
  { id: "Abdullah-play", before: "Abdullah", answer: "played", wrong: ["play", "plays"], after: "cricket yesterday.", kind: "regular", bn: "আবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।" },
  { id: "Aisha-watch", before: "Aisha", answer: "watched", wrong: ["watch", "watches"], after: "TV last night.", kind: "regular", bn: "আয়শা গত রাতে টিভি দেখেছিল।" },
  { id: "we-go", before: "We", answer: "went", wrong: ["go", "goed"], after: "to the bazar yesterday.", kind: "irregular", bn: "আমরা গতকাল বাজারে গিয়েছিলাম।" },
  { id: "Abdullah-eat", before: "Abdullah", answer: "ate", wrong: ["eats", "eated"], after: "rice at noon yesterday.", kind: "irregular", bn: "আবদুল্লাহ গতকাল দুপুরে ভাত খেয়েছিল।" },
  { id: "i-see", before: "I", answer: "saw", wrong: ["see", "seen"], after: "a cricket match last Friday.", kind: "irregular", bn: "আমি গত শুক্রবার একটি ক্রিকেট ম্যাচ দেখেছিলাম।" },
  { id: "they-have", before: "They", answer: "had", wrong: ["have", "haved"], after: "tea after class.", kind: "irregular", bn: "তারা ক্লাসের পর চা খেয়েছিল।" },
  { id: "Aisha-was", before: "Aisha", answer: "was", wrong: ["is", "were"], after: "at home last night.", kind: "be", bn: "আয়শা গত রাতে বাসায় ছিল।" },
  { id: "we-were", before: "We", answer: "were", wrong: ["was", "are"], after: "at school yesterday.", kind: "be", bn: "আমরা গতকাল স্কুলে ছিলাম।" },
  { id: "Abdullah-study", before: "Abdullah", answer: "studied", wrong: ["studyed", "studies"], after: "English last night.", kind: "regular", bn: "আবদুল্লাহ গত রাতে ইংরেজি পড়েছিল।" },
  { id: "father-walk", before: "My father", answer: "walked", wrong: ["walk", "walks"], after: "to the bazar yesterday.", kind: "regular", bn: "আমার বাবা গতকাল হেঁটে বাজারে গিয়েছিলেন।" },
  { id: "they-live", before: "They", answer: "lived", wrong: ["live", "lives"], after: "in Sylhet last year.", kind: "regular", bn: "তারা গত বছর সিলেটে থাকত।" },
  { id: "you-were", before: "You", answer: "were", wrong: ["was", "are"], after: "late yesterday.", kind: "be", bn: "তুমি গতকাল দেরি করেছিলে।" },
];

const PAST_PICK: NameSwapItem[] = PAST_ROWS.map(pastPick);

const PAST_FIX: DoctorItem[] = [
  doctor("yesterday-go", "গতকাল আমি স্কুলে গিয়েছিলাম।", "Yesterday I go to school.", [
    "Yesterday I went to school.",
    "Yesterday I goed to school.",
    "Yesterday I goes to school.",
  ], { en: "Yesterday is finished. The Past of go is went.", bn: "Yesterday শেষ হয়ে গেছে। go-এর Past হলো went।" }),
  doctor("Aisha-goed", "আয়শা গতকাল বাজারে গিয়েছিল।", "Aisha goed to the bazar yesterday.", [
    "Aisha went to the bazar yesterday.",
    "Aisha goes to the bazar yesterday.",
    "Aisha gone to the bazar yesterday.",
  ], { en: "Go is irregular. Never goed: went.", bn: "Go অনিয়মিত। goed নয়: went।" }),
  doctor("we-eated", "আমরা গত রাতে ভাত খেয়েছিলাম।", "We eated rice last night.", [
    "We ate rice last night.",
    "We eat rice last night.",
    "We eaten rice last night.",
  ], { en: "Eat is irregular. The Past is ate.", bn: "Eat অনিয়মিত। Past হলো ate।" }),
  doctor("they-was", "তারা গতকাল বাসায় ছিল।", "They was at home yesterday.", [
    "They were at home yesterday.",
    "They are at home yesterday.",
    "They be at home yesterday.",
  ], { en: "They takes were in the Past.", bn: "They-এর Past-এ were।" }),
  doctor("Abdullah-plays", "আবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।", "Abdullah plays cricket yesterday.", [
    "Abdullah played cricket yesterday.",
    "Abdullah play cricket yesterday.",
    "Abdullah playing cricket yesterday.",
  ], { en: "Yesterday is finished: played.", bn: "Yesterday শেষ হয়ে গেছে: played।" }),
  doctor("Aisha-watch", "আয়শা গত রাতে টিভি দেখেছিল।", "Aisha watch TV last night.", [
    "Aisha watched TV last night.",
    "Aisha watches TV last night.",
    "Aisha watchd TV last night.",
  ], { en: "Last night is finished. Regular Verbs add -ed: watched.", bn: "Last night শেষ হয়ে গেছে। নিয়মিত Verb-এ -ed: watched।" }),
  doctor("i-studyed", "আমি গত রাতে ইংরেজি পড়েছিলাম।", "I studyed English last night.", [
    "I studied English last night.",
    "I studys English last night.",
    "I studyd English last night.",
  ], { en: "Consonant + y becomes ied: studied.", bn: "ব্যঞ্জন + y হয় ied: studied।" }),
  doctor("we-was", "আমরা গতকাল খুশি ছিলাম।", "We was happy yesterday.", [
    "We were happy yesterday.",
    "We are happy yesterday.",
    "We is happy yesterday.",
  ], { en: "We takes were in the Past.", bn: "We-এর Past-এ were।" }),
  doctor("Abdullah-go", "আবদুল্লাহ গত সপ্তাহে সিলেটে গিয়েছিল।", "Abdullah go to Sylhet last week.", [
    "Abdullah went to Sylhet last week.",
    "Abdullah goes to Sylhet last week.",
    "Abdullah goed to Sylhet last week.",
  ], { en: "Last week is finished. The Past of go is went.", bn: "Last week শেষ হয়ে গেছে। go-এর Past হলো went।" }),
  doctor("i-seen", "আমি গতকাল বাজারে আয়েশাকে দেখেছিলাম।", "I seen Aisha at the bazar yesterday.", [
    "I saw Aisha at the bazar yesterday.",
    "I see Aisha at the bazar yesterday.",
    "I sawed Aisha at the bazar yesterday.",
  ], { en: "The Past of see is saw.", bn: "see-এর Past হলো saw।" }),
  doctor("she-haved", "সে গতকাল রিকশায় ঘুরেছিল।", "She haved a rickshaw ride yesterday.", [
    "She had a rickshaw ride yesterday.",
    "She has a rickshaw ride yesterday.",
    "She haves a rickshaw ride yesterday.",
  ], { en: "Have is irregular. The Past is had.", bn: "Have অনিয়মিত। Past হলো had।" }),
  doctor("you-was", "তুমি গতকাল দেরি করেছিলে।", "You was late yesterday.", [
    "You were late yesterday.",
    "You are late yesterday.",
    "You be late yesterday.",
  ], { en: "You takes were in the Past.", bn: "You-এর Past-এ were।" }),
];

const NOW_SLIP: Bilingual = {
  en: "That is not finished. The time is past, so use the Past form.",
  bn: "এটি শেষ হওয়া কাজ নয়। সময়টি অতীত, তাই Past রূপ ব্যবহার করুন।",
};

const ED_SLIP: Bilingual = {
  en: "This Verb is irregular. It does not take -ed. Use the special form.",
  bn: "এই Verb অনিয়মিত। এটি -ed নেয় না। বিশেষ রূপ ব্যবহার করুন।",
};

const SPELL_SLIP: Bilingual = {
  en: "Check the -ed spelling: consonant + y becomes ied.",
  bn: "-ed বানান দেখুন: ব্যঞ্জন + y হয় ied।",
};

const BE_SLIP: Bilingual = {
  en: "Past of be: I, he, she, it say was. You, we, they say were.",
  bn: "be-এর Past: I, he, she, it বলে was। You, we, they বলে were।",
};

type Slip = { forms: readonly string[]; hint: Bilingual };

/** Every subject shares the same Past Verb, so each card is `Subject + answer`. Slips are built per subject. */
function pastTalk(
  id: string,
  question: Bilingual,
  after: string,
  subjects: readonly string[],
  answer: string,
  slips: readonly Slip[],
): TalkItem {
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `${subject} ${answer}`),
    slips.flatMap(({ forms, hint }) =>
      trapList(
        hint,
        subjects.flatMap((subject) => forms.map((form) => `${subject.toLowerCase()} ${form}`)),
      ),
    ),
  );
}

const PAST_TALK: TalkItem[] = [
  pastTalk(
    "went-bazar",
    { en: "Where did you go yesterday? Type I / We + went.", bn: "গতকাল আপনি কোথায় গিয়েছিলেন? I / We + went লিখুন।" },
    "to the bazar yesterday.",
    ["I", "We", "Abdullah", "Aisha"],
    "went",
    [
      { forms: ["go", "goes"], hint: NOW_SLIP },
      { forms: ["goed"], hint: ED_SLIP },
    ],
  ),
  pastTalk(
    "ate-rice",
    { en: "What did you eat last night? Type I / We + ate.", bn: "গত রাতে আপনি কী খেয়েছিলেন? I / We + ate লিখুন।" },
    "rice and fish last night.",
    ["I", "We", "Abdullah", "Aisha"],
    "ate",
    [
      { forms: ["eat", "eats"], hint: NOW_SLIP },
      { forms: ["eated"], hint: ED_SLIP },
    ],
  ),
  pastTalk(
    "played-cricket",
    { en: "What did Abdullah do yesterday? Type Abdullah / He / We + played.", bn: "আবদুল্লাহ গতকাল কী করেছিল? Abdullah / He / We + played লিখুন।" },
    "cricket yesterday.",
    ["Abdullah", "He", "We", "They"],
    "played",
    [
      { forms: ["play", "plays"], hint: NOW_SLIP },
      { forms: ["playd"], hint: SPELL_SLIP },
    ],
  ),
  pastTalk(
    "saw-match",
    { en: "What did you see last Friday? Type I / We + saw.", bn: "গত শুক্রবার আপনি কী দেখেছিলেন? I / We + saw লিখুন।" },
    "a cricket match last Friday.",
    ["I", "We", "Abdullah", "Aisha"],
    "saw",
    [
      { forms: ["see", "sees"], hint: NOW_SLIP },
      { forms: ["sawed", "seen"], hint: ED_SLIP },
    ],
  ),
  pastTalk(
    "was-home",
    { en: "Where was Aisha last Friday? Type She / Aisha + was.", bn: "গত শুক্রবার আয়শা কোথায় ছিল? She / Aisha + was লিখুন।" },
    "at home last Friday.",
    ["She", "Aisha", "Abdullah", "I"],
    "was",
    [{ forms: ["were", "is"], hint: BE_SLIP }],
  ),
  pastTalk(
    "were-bazar",
    { en: "Where were you and Abdullah last night? Type We / They + were.", bn: "গত রাতে তুমি আর আবদুল্লাহ কোথায় ছিলে? We / They + were লিখুন।" },
    "at the bazar last night.",
    ["We", "They", "You"],
    "were",
    [{ forms: ["was", "are"], hint: BE_SLIP }],
  ),
  pastTalk(
    "studied-english",
    { en: "What did Aisha study last night? Type She / Aisha + studied.", bn: "গত রাতে আয়শা কী পড়েছিল? She / Aisha + studied লিখুন।" },
    "English last night.",
    ["She", "Aisha", "I", "We"],
    "studied",
    [
      { forms: ["study", "studies"], hint: NOW_SLIP },
      { forms: ["studyed"], hint: SPELL_SLIP },
    ],
  ),
  pastTalk(
    "had-dinner",
    { en: "What did your family have for dinner? Type We / I + had.", bn: "আপনার পরিবার রাতের খাবারে কী খেয়েছিল? We / I + had লিখুন।" },
    "rice and chicken for dinner.",
    ["We", "I", "Abdullah"],
    "had",
    [
      { forms: ["have", "has"], hint: NOW_SLIP },
      { forms: ["haved"], hint: ED_SLIP },
    ],
  ),
];

export const PAST_PLAYGROUND: Playground = {
  id: "level-5-playground-past",
  afterStepId: "level-5-step-past",
  title: { en: "Past Playground", bn: "Past প্লেগ্রাউন্ড" },
  topic: { en: "Past Simple", bn: "Past Simple" },
  rounds: [
    {
      id: "past-pick",
      kind: "name-swap",
      title: { en: "Pick the Past", bn: "Past রূপ বেছে নিন" },
      goal: {
        en: "A finished time needs the Past. Regular Verbs take -ed. Six irregular Verbs change shape.",
        bn: "শেষ হওয়া সময়ে Past লাগে। নিয়মিত Verb-এ -ed। ছয়টি অনিয়মিত Verb-এর আকার বদলায়।",
      },
      instruction: { en: "Pick the Past form.", bn: "Past রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Regular: play → played. Irregular: go → went, eat → ate, see → saw, have → had. Be: was, were.",
          bn: "নিয়মিত: play → played। অনিয়মিত: go → went, eat → ate, see → saw, have → had। Be: was, were।",
        },
        example: "We went to the bazar yesterday.",
        mark: "went",
      },
      pick: 8,
      items: PAST_PICK,
    },
    {
      id: "past-trap",
      kind: "sentence-doctor",
      title: { en: "Past Doctor", bn: "Past ডাক্তার" },
      goal: {
        en: "Mixed slips: yesterday go, goed, eated, they was. Cure each one.",
        bn: "মিশ্র ভুল: yesterday go, goed, eated, they was। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Finished time plus the Past Verb. No -s in the Past. No -ed on irregular Verbs.",
          bn: "শেষ হওয়া সময় আর Past Verb। Past-এ -s নেই। অনিয়মিত Verb-এ -ed নেই।",
        },
        example: "Yesterday I went to school.",
        mark: "went",
      },
      pick: 8,
      items: PAST_FIX,
    },
    {
      id: "past-talk",
      kind: "talk",
      title: { en: "Past Talk", bn: "Past নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and the Past Verb. Tap a card if you need help.",
        bn: "Subject আর Past Verb দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + Past Verb.", bn: "Subject + Past Verb লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the Past Verb. The rest of the sentence is ready.",
          bn: "Subject আর Past Verb লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "We went to the bazar yesterday.",
        mark: "We went",
      },
      pick: 5,
      items: PAST_TALK,
    },
  ],
  learned: [
    { en: "Past Simple tells a finished action at a finished time: yesterday, last week, ago.", bn: "Past Simple শেষ হওয়া সময়ে ঘটা শেষ কাজ বলে: yesterday, last week, ago।" },
    { en: "Regular Verbs add -ed: played, watched, studied.", bn: "নিয়মিত Verb-এ -ed: played, watched, studied।" },
    { en: "Irregular: went, ate, saw, had. Be: was (I, he, she, it) and were (you, we, they).", bn: "অনিয়মিত: went, ate, saw, had। Be: was (I, he, she, it) আর were (you, we, they)।" },
    { en: "The Past Verb is the same for every Subject. No -s.", bn: "Past Verb সব Subject-এর জন্য একই। -s নেই।" },
  ],
  realLifeTip: {
    en: "{name}, tell a friend about yesterday: I went to the bazar. We ate rice and fish. Abdullah played cricket.",
    bn: "{name}, বন্ধুকে গতকালের কথা বলুন: I went to the bazar. We ate rice and fish. Abdullah played cricket।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Past Sentences", bn: "আমার Past বাক্য" },
    sub: { en: "Yesterdays from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার গতকাল!" },
  },
};
