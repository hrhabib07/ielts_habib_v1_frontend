import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { doctor, mixAnswer, swapItem, talkItem, trapList } from "./tenseHelpers.ts";

const DO_TRAP: Bilingual = {
  en: "I, you, we, they and plural names take Do (and don't).",
  bn: "I, you, we, they আর বহুবচন নামের সঙ্গে Do (আর don't)।",
};

const DOES_TRAP: Bilingual = {
  en: "He, she, it, or one name takes Does (and doesn't).",
  bn: "He, she, it বা একটি নামের সঙ্গে Does (আর doesn't)।",
};

/** A question opener: `___ rest`. */
function ask(id: string, answer: "Do" | "Does", rest: string, bn: string): NameSwapItem {
  const other = answer === "Do" ? "Does" : "Do";
  return {
    id,
    words: ["___", rest],
    focus: 0,
    options: mixAnswer(id, answer, [other]),
    answer,
    bn,
    why:
      answer === "Do"
        ? { en: "Many people or you: start with Do.", bn: "অনেকজন বা you: Do দিয়ে শুরু।" }
        : { en: "One person or thing: start with Does.", bn: "একজন বা একটি জিনিস: Does দিয়ে শুরু।" },
    trap: answer === "Do" ? DO_TRAP : DOES_TRAP,
  };
}

/** A negative: `before ___ after`. */
function neg(id: string, before: string, answer: "don't" | "doesn't", after: string, bn: string): NameSwapItem {
  return swapItem(
    id,
    before,
    answer,
    [answer === "don't" ? "doesn't" : "don't"],
    after,
    bn,
    answer === "don't"
      ? { en: `${before} takes don't. The Verb stays plain.`, bn: `${before}-এর সঙ্গে don't। Verb সাধারণ থাকে।` }
      : { en: `${before} takes doesn't. The Verb stays plain.`, bn: `${before}-এর সঙ্গে doesn't। Verb সাধারণ থাকে।` },
    answer === "don't" ? DO_TRAP : DOES_TRAP,
  );
}

const DO_PICK: NameSwapItem[] = [
  ask("you-play", "Do", "you play cricket on Fridays?", "তুমি কি শুক্রবারে ক্রিকেট খেলো?"),
  ask("Aisha-study", "Does", "Aisha study English every night?", "আয়শা কি প্রতি রাতে ইংরেজি পড়ে?"),
  ask("they-live", "Do", "they live in Dhaka?", "তারা কি ঢাকায় থাকে?"),
  ask("Abdullah-eat", "Does", "Abdullah eat fish?", "আবদুল্লাহ কি মাছ খায়?"),
  ask("we-have", "Do", "we have class on Friday?", "আমাদের কি শুক্রবারে ক্লাস আছে?"),
  ask("bus-stop", "Does", "the bus stop near your house?", "বাসটি কি তোমার বাড়ির কাছে থামে?"),
  ask("friends-walk", "Do", "your friends walk to school?", "তোমার বন্ধুরা কি হেঁটে স্কুলে যায়?"),
  ask("father-work", "Does", "your father work in a bank?", "তোমার বাবা কি ব্যাংকে কাজ করেন?"),
  neg("they-fish", "They", "don't", "eat fish.", "তারা মাছ খায় না।"),
  neg("Abdullah-tea", "Abdullah", "doesn't", "drink tea.", "আবদুল্লাহ চা খায় না।"),
  neg("we-tv", "We", "don't", "watch TV in the morning.", "আমরা সকালে টিভি দেখি না।"),
  neg("Aisha-coffee", "Aisha", "doesn't", "like coffee.", "আয়শা কফি পছন্দ করে না।"),
];

const DO_FORM_HINT: Bilingual = {
  en: "Do or Does already carries the tense. The main Verb stays plain.",
  bn: "Do বা Does-ই tense বহন করে। মূল Verb সাধারণ থাকে।",
};

const DO_FIX: DoctorItem[] = [
  doctor("he-plays", "সে কি ক্রিকেট খেলে?", "Does he plays cricket?", [
    "Does he play cricket?",
    "Do he play cricket?",
    "Does he played cricket?",
  ], { en: "After Does the Verb stays plain: Does he play?", bn: "Does-এর পরে Verb সাধারণ থাকে: Does he play?" }),
  doctor("he-dont", "সে মাছ পছন্দ করে না।", "He don't like fish.", [
    "He doesn't like fish.",
    "He don't likes fish.",
    "He doesn't likes fish.",
  ], { en: "He is one person: doesn't, and the Verb stays plain.", bn: "He একজন: doesn't, আর Verb সাধারণ থাকে।" }),
  doctor("Aisha-go", "আয়শা কি স্কুলে যায়?", "Do Aisha go to school?", [
    "Does Aisha go to school?",
    "Do Aisha goes to school?",
    "Does Aisha goes to school?",
  ], { en: "Aisha is one person: Does Aisha go?", bn: "আয়শা একজন: Does Aisha go?" }),
  doctor("she-likes", "সে চা পছন্দ করে না।", "She doesn't likes tea.", [
    "She doesn't like tea.",
    "She don't like tea.",
    "She don't likes tea.",
  ], { en: "After doesn't the Verb stays plain: like.", bn: "doesn't-এর পরে Verb সাধারণ থাকে: like।" }),
  doctor("you-plays", "তুমি কি ক্রিকেট খেলো?", "Do you plays cricket?", [
    "Do you play cricket?",
    "Does you play cricket?",
    "Do you played cricket?",
  ], { en: "After Do the Verb stays plain: Do you play?", bn: "Do-এর পরে Verb সাধারণ থাকে: Do you play?" }),
  doctor("they-doesnt", "তারা মাছ খায় না।", "They doesn't eat fish.", [
    "They don't eat fish.",
    "They doesn't eats fish.",
    "They don't eats fish.",
  ], { en: "They is many people: don't.", bn: "They অনেকজন: don't।" }),
  doctor("Abdullah-goes", "আবদুল্লাহ কি বাজারে যায়?", "Does Abdullah goes to the bazar?", [
    "Does Abdullah go to the bazar?",
    "Do Abdullah go to the bazar?",
    "Does Abdullah went to the bazar?",
  ], { en: "Does carries the -s. The Verb is plain: go.", bn: "Does-ই -s বহন করে। Verb সাধারণ: go।" }),
  doctor("i-doesnt", "আমি টিভি দেখি না।", "I doesn't watch TV.", [
    "I don't watch TV.",
    "I doesn't watches TV.",
    "I don't watches TV.",
  ], { en: "I takes don't, and the Verb stays plain.", bn: "I-এর সঙ্গে don't, আর Verb সাধারণ থাকে।" }),
  doctor("mother-cook", "তোমার মা কি প্রতিদিন রান্না করেন?", "Do your mother cook every day?", [
    "Does your mother cook every day?",
    "Do your mother cooks every day?",
    "Does your mother cooks every day?",
  ], { en: "Your mother is one person: Does.", bn: "Your mother একজন: Does।" }),
  doctor("it-rains", "জুলাইয়ে কি বৃষ্টি হয়?", "Does it rains in July?", [
    "Does it rain in July?",
    "Do it rain in July?",
    "Does it rained in July?",
  ], { en: "It is one thing: Does it rain? The Verb stays plain.", bn: "It একটি জিনিস: Does it rain? Verb সাধারণ থাকে।" }),
  doctor("we-doesnt", "আমাদের শুক্রবারে ক্লাস নেই।", "We doesn't have class on Friday.", [
    "We don't have class on Friday.",
    "We doesn't has class on Friday.",
    "We don't has class on Friday.",
  ], { en: "We is many: don't, and the plain Verb have.", bn: "We অনেকজন: don't, আর সাধারণ Verb have।" }),
  doctor("Aisha-dont", "আয়শা হেঁটে স্কুলে যায় না।", "Aisha don't walk to school.", [
    "Aisha doesn't walk to school.",
    "Aisha don't walks to school.",
    "Aisha doesn't walks to school.",
  ], { en: "Aisha is one person: doesn't walk.", bn: "আয়শা একজন: doesn't walk।" }),
];

const WRONG_AUX_DO: Bilingual = {
  en: "You, they and we take Do, not Does.",
  bn: "You, they আর we-এর সঙ্গে Do, Does নয়।",
};

const WRONG_AUX_DOES: Bilingual = {
  en: "One person or thing takes Does, not Do.",
  bn: "একজন বা একটি জিনিসের সঙ্গে Does, Do নয়।",
};

const NO_APOSTROPHE: Bilingual = {
  en: "Write don't and doesn't with an apostrophe.",
  bn: "don't আর doesn't অ্যাপোস্ট্রফি দিয়ে লিখুন।",
};

const WRONG_NEG_DO: Bilingual = {
  en: "I, you, we, they take don't, not doesn't.",
  bn: "I, you, we, they-এর সঙ্গে don't, doesn't নয়।",
};

const WRONG_NEG_DOES: Bilingual = {
  en: "He, she, it, or one name takes doesn't, not don't.",
  bn: "He, she, it বা একটি নামের সঙ্গে doesn't, don't নয়।",
};

function lower(items: readonly string[]): string[] {
  return items.map((item) => item.toLowerCase());
}

/** Do-question openers: wrong helper slips such as `does you` get a nudge. */
function doTalk(id: string, question: Bilingual, after: string, subjects: readonly string[]): TalkItem {
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `Do ${subject}`),
    trapList(WRONG_AUX_DO, lower(subjects).map((subject) => `does ${subject}`)),
  );
}

function doesTalk(id: string, question: Bilingual, after: string, subjects: readonly string[]): TalkItem {
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `Does ${subject}`),
    trapList(WRONG_AUX_DOES, lower(subjects).map((subject) => `do ${subject}`)),
  );
}

function negTalk(id: string, question: Bilingual, after: string, subjects: readonly string[], aux: "don't" | "doesn't"): TalkItem {
  const wrongAux = aux === "don't" ? "doesn't" : "don't";
  const bare = aux === "don't" ? "dont" : "doesnt";
  return talkItem(
    id,
    question,
    after,
    subjects.map((subject) => `${subject} ${aux}`),
    [
      ...trapList(aux === "don't" ? WRONG_NEG_DO : WRONG_NEG_DOES, lower(subjects).map((subject) => `${subject} ${wrongAux}`)),
      ...trapList(NO_APOSTROPHE, lower(subjects).map((subject) => `${subject} ${bare}`)),
    ],
  );
}

const DO_TALK: TalkItem[] = [
  doTalk(
    "ask-cricket",
    { en: "Ask your friends about cricket. Type Do + you / they / we.", bn: "বন্ধুদের ক্রিকেট নিয়ে জিজ্ঞেস করুন। Do + you / they / we লিখুন।" },
    "play cricket on Fridays?",
    ["you", "they", "we"],
  ),
  doesTalk(
    "ask-Aisha",
    { en: "Ask about Aisha. Type Does + she / Aisha.", bn: "আয়শা সম্পর্কে জিজ্ঞেস করুন। Does + she / Aisha লিখুন।" },
    "study English every night?",
    ["she", "Aisha", "your sister"],
  ),
  doTalk(
    "ask-parents",
    { en: "Ask about Abdullah's parents. Type Do + they / his parents.", bn: "আবদুল্লাহর বাবা-মা সম্পর্কে জিজ্ঞেস করুন। Do + they / his parents লিখুন।" },
    "live in Dhaka?",
    ["they", "his parents", "your friends"],
  ),
  doesTalk(
    "ask-bus",
    { en: "Ask about the bus. Type Does + it / the bus.", bn: "বাস সম্পর্কে জিজ্ঞেস করুন। Does + it / the bus লিখুন।" },
    "stop near your house?",
    ["it", "the bus", "that bus"],
  ),
  negTalk(
    "no-fish",
    { en: "Abdullah does not eat fish. Type He / Abdullah + doesn't.", bn: "আবদুল্লাহ মাছ খায় না। He / Abdullah + doesn't লিখুন।" },
    "eat fish.",
    ["He", "Abdullah", "My brother"],
    "doesn't",
  ),
  negTalk(
    "no-tea",
    { en: "Aisha does not like tea. Type She / Aisha + doesn't.", bn: "আয়শা চা পছন্দ করে না। She / Aisha + doesn't লিখুন।" },
    "like tea.",
    ["She", "Aisha", "My sister"],
    "doesn't",
  ),
  negTalk(
    "no-class",
    { en: "We have no class on Friday. Type We / They / I + don't.", bn: "শুক্রবারে আমাদের ক্লাস নেই। We / They / I + don't লিখুন।" },
    "have class on Friday.",
    ["We", "They", "I"],
    "don't",
  ),
  negTalk(
    "no-tv",
    { en: "You do not watch TV in the morning. Type I / We / They + don't.", bn: "আপনি সকালে টিভি দেখেন না। I / We / They + don't লিখুন।" },
    "watch TV in the morning.",
    ["I", "We", "They"],
    "don't",
  ),
];

export const DO_DOES_PLAYGROUND: Playground = {
  id: "level-5-playground-do-does",
  afterStepId: "level-5-step-do-does",
  title: { en: "Do · Does Playground", bn: "Do · Does প্লেগ্রাউন্ড" },
  topic: { en: "Do · Does", bn: "Do · Does" },
  rounds: [
    {
      id: "do-pick",
      kind: "name-swap",
      title: { en: "Do or Does?", bn: "Do নাকি Does?" },
      goal: {
        en: "Many people or you? Do. One person or thing? Does. Same for don't and doesn't.",
        bn: "অনেকজন বা you? Do। একজন বা একটি জিনিস? Does। don't আর doesn't-এও একই।",
      },
      instruction: { en: "Pick the right helper.", bn: "সঠিক সাহায্যকারী শব্দ বেছে নিন।" },
      rule: {
        text: {
          en: "I · you · we · they: do, don't. He · she · it · one name: does, doesn't.",
          bn: "I · you · we · they: do, don't। He · she · it · একটি নাম: does, doesn't।",
        },
        example: "Does Aisha study English every night?",
        mark: "Does",
      },
      pick: 8,
      items: DO_PICK,
    },
    {
      id: "do-trap",
      kind: "sentence-doctor",
      title: { en: "Do · Does Doctor", bn: "Do · Does ডাক্তার" },
      goal: {
        en: "Mixed slips: Does he plays, He don't, Do Aisha go. Cure each one.",
        bn: "মিশ্র ভুল: Does he plays, He don't, Do Aisha go। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: DO_FORM_HINT,
        example: "Does he play cricket?",
        mark: "play",
      },
      pick: 8,
      items: DO_FIX,
    },
    {
      id: "do-talk",
      kind: "talk",
      title: { en: "Do · Does Talk", bn: "Do · Does নিয়ে কথা" },
      goal: {
        en: "Start the question or the no-sentence with the right helper. Tap a card if you need help.",
        bn: "প্রশ্ন বা না-বাক্য সঠিক সাহায্যকারী শব্দ দিয়ে শুরু করুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type the helper and the Subject.", bn: "সাহায্যকারী শব্দ আর Subject লিখুন।" },
      rule: {
        text: {
          en: "Type the start. The plain Verb and the rest of the sentence are ready.",
          bn: "শুরুটুকু লিখুন। সাধারণ Verb আর বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "Does she study English every night?",
        mark: "Does she",
      },
      pick: 5,
      items: DO_TALK,
    },
  ],
  learned: [
    { en: "Questions start with Do (I, you, we, they) or Does (he, she, it).", bn: "প্রশ্ন শুরু হয় Do (I, you, we, they) বা Does (he, she, it) দিয়ে।" },
    { en: "No: don't (I, you, we, they) or doesn't (he, she, it).", bn: "না: don't (I, you, we, they) বা doesn't (he, she, it)।" },
    { en: "After do, does, don't, doesn't the main Verb stays plain.", bn: "do, does, don't, doesn't-এর পরে মূল Verb সাধারণ থাকে।" },
    { en: "Bangla puts কি and না in different places. English uses a helper in front.", bn: "বাংলায় কি আর না আলাদা জায়গায় বসে। ইংরেজিতে সামনে একটি সাহায্যকারী শব্দ।" },
  ],
  realLifeTip: {
    en: "{name}, ask a friend today: Do you play cricket? Does your brother like tea? Then answer: I don't like coffee.",
    bn: "{name}, আজ একজন বন্ধুকে জিজ্ঞেস করুন: Do you play cricket? Does your brother like tea? তারপর উত্তর দিন: I don't like coffee।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Do · Does Sentences", bn: "আমার Do · Does বাক্য" },
    sub: { en: "Questions from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার প্রশ্ন!" },
  },
};
