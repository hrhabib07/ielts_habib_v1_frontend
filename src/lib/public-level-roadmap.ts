import type { Bilingual } from "@/src/features/chat-lesson/types";
import { ADVANCED_CURRICULUM } from "@/src/features/release/lib/advancedCurriculum";
import { ROADMAP_LEVELS } from "@/src/features/learner/lib/levels";

/** Public marketing roadmap: every Level 1-21 name + short “what you learn” for hover/click. */

export type PublicLevelRoadmapItem = {
  number: number;
  title: Bilingual;
  learn: Bilingual;
  access: "free" | "paid";
  boss?: boolean;
};

const FREE_LEARN: Readonly<Record<number, Bilingual>> = {
  1: {
    en: "How English sentences work: Subject, Number, Person, Verb, Object, and Word Order.",
    bn: "ইংরেজি বাক্য কীভাবে তৈরি হয়: Subject, Number, Person, Verb, Object আর Word Order।",
  },
  2: {
    en: "Meet the words: Nouns, Pronouns, Am/Is/Are, and Agreement.",
    bn: "শব্দের সাথে পরিচয়: Noun, Pronoun, Am/Is/Are আর Agreement।",
  },
  3: {
    en: "Articles and determiners: a, an, the, this, that, these, those, my, his, their.",
    bn: "Article ও Determiner: a, an, the, this, that, these, those, my, his, their।",
  },
  4: {
    en: "Prepositions for place, time, and direction: in, on, at, to, from, by, with, for.",
    bn: "স্থান, সময় ও দিকের Preposition: in, on, at, to, from, by, with, for।",
  },
  5: {
    en: "Simple tense engine: present and past simple for everyday facts and stories.",
    bn: "সিম্পল টেনস ইঞ্জিন: দৈনন্দিন তথ্য ও গল্পের জন্য present ও past simple।",
  },
  6: {
    en: "Continuous engine: am/is/are + -ing and was/were + -ing for actions in progress.",
    bn: "কন্টিনিউয়াস ইঞ্জিন: চলমান কাজের জন্য am/is/are + -ing ও was/were + -ing।",
  },
  7: {
    en: "Perfect engine: have/has/had + past participle for finished results that still matter.",
    bn: "পারফেক্ট ইঞ্জিন: শেষ হওয়া কিন্তু এখনও গুরুত্বপূর্ণ ফলাফলের জন্য have/has/had + V3।",
  },
  8: {
    en: "Perfect continuous engine: how long an action has been going on.",
    bn: "পারফেক্ট কন্টিনিউয়াস ইঞ্জিন: কোনো কাজ কতক্ষণ ধরে চলছে।",
  },
  9: {
    en: "Mixed tense boss: choose the right tense under light pressure. No new theory.",
    bn: "মিক্সড টেনস বস: হালকা চাপে সঠিক tense বেছে নেওয়া। নতুন থিওরি নেই।",
  },
  10: {
    en: "Tense Graduation: prove the full free tense system, then unlock your certificate path.",
    bn: "Tense Graduation: পুরো ফ্রি tense system প্রমাণ করুন, তারপর সার্টিফিকেট পথ আনলক।",
  },
};

const FREE_TITLE_BN: Readonly<Record<number, string>> = {
  1: "সেন্টেন্স মেশিন",
  2: "শব্দের সাথে পরিচয়",
  3: "Article ও Determiner",
  4: "প্রিপোজিশন",
  5: "সিম্পল টেনস ইঞ্জিন",
  6: "কন্টিনিউয়াস ইঞ্জিন",
  7: "পারফেক্ট ইঞ্জিন",
  8: "পারফেক্ট কন্টিনিউয়াস ইঞ্জিন",
  9: "মিক্সড টেনস বস",
  10: "Tense Graduation",
};

function freeLevels(): PublicLevelRoadmapItem[] {
  return ROADMAP_LEVELS.filter((level) => level.access === "free").map((level) => ({
    number: level.number,
    title: {
      en: level.title,
      bn: FREE_TITLE_BN[level.number] ?? level.title,
    },
    learn: FREE_LEARN[level.number] ?? {
      en: level.title,
      bn: FREE_TITLE_BN[level.number] ?? level.title,
    },
    access: "free",
    boss: level.boss,
  }));
}

function paidLevels(): PublicLevelRoadmapItem[] {
  return ADVANCED_CURRICULUM.map((level) => ({
    number: level.number,
    title: level.title,
    learn: level.learn,
    access: "paid" as const,
    boss: level.boss,
  }));
}

export const PUBLIC_LEVEL_ROADMAP: readonly PublicLevelRoadmapItem[] = [
  ...freeLevels(),
  ...paidLevels(),
];

export const PUBLIC_FREE_LEVEL_COUNT = PUBLIC_LEVEL_ROADMAP.filter((l) => l.access === "free").length;
export const PUBLIC_TOTAL_LEVEL_COUNT = PUBLIC_LEVEL_ROADMAP.length;
