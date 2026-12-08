import type { Bilingual } from "@/src/features/chat-lesson/types";

/**
 * Paid Advanced path (Levels 11-21). Source of truth matches
 * docs/FINAL_CURRICULUM_21.md and ROADMAP_LEVELS.
 * Shown on founding pre-order checkout so learners know what they reserve.
 */
export type AdvancedLevelPreview = {
  number: number;
  title: Bilingual;
  learn: Bilingual;
  boss?: boolean;
};

export const ADVANCED_CURRICULUM: readonly AdvancedLevelPreview[] = [
  {
    number: 11,
    title: { en: "Modals", bn: "মোডালস" },
    learn: {
      en: "can, could, may, might, must, should, will, would · advice, ability, possibility, and polite requests for IELTS Speaking and Writing.",
      bn: "can, could, may, might, must, should, will, would · পরামর্শ, সামর্থ্য, সম্ভাবনা, এবং IELTS Speaking/Writing-এর ভদ্র অনুরোধ।",
    },
  },
  {
    number: 12,
    title: { en: "Describe & Compare", bn: "বর্ণনা ও তুলনা" },
    learn: {
      en: "Adjectives, comparatives, and superlatives so you can describe graphs, people, and ideas clearly (Task 1 style).",
      bn: "Adjective, comparative ও superlative · গ্রাফ, মানুষ ও ধারণা স্পষ্ট করে বর্ণনা (Task 1 স্টাইল)।",
    },
  },
  {
    number: 13,
    title: { en: "Passive Voice", bn: "প্যাসিভ ভয়েস" },
    learn: {
      en: "Active ↔ passive control for processes, news, and formal writing without changing the meaning.",
      bn: "Active ↔ passive নিয়ন্ত্রণ · প্রসেস, নিউজ ও ফরমাল রাইটিং-এ অর্থ না বদলে।",
    },
  },
  {
    number: 14,
    title: { en: "Verb Patterns", bn: "ভার্ব প্যাটার্ন" },
    learn: {
      en: "Gerunds and infinitives (enjoy doing / decide to do) · the patterns Band 7 writers use without guessing.",
      bn: "Gerund ও infinitive (enjoy doing / decide to do) · অনুমান না করে Band 7 প্যাটার্ন।",
    },
  },
  {
    number: 15,
    title: { en: "Conditionals", bn: "কন্ডিশনালস" },
    learn: {
      en: "Zero, 1st, 2nd, and 3rd conditionals for real and unreal situations in essays and speaking.",
      bn: "Zero, 1st, 2nd ও 3rd conditional · বাস্তব ও কাল্পনিক পরিস্থিতি (এসে ও স্পিকিং)।",
    },
  },
  {
    number: 16,
    title: { en: "Sentence Building", bn: "বাক্য গঠন" },
    learn: {
      en: "Build longer correct sentences and repair broken ones · connectors, order, and clarity.",
      bn: "লম্বা সঠিক বাক্য বানানো ও ভাঙা বাক্য ঠিক করা · connector, order ও clarity।",
    },
  },
  {
    number: 17,
    title: { en: "Relative Clauses", bn: "রিলেটিভ ক্লজ" },
    learn: {
      en: "who, which, that, where · pack more information into one clean sentence.",
      bn: "who, which, that, where · এক বাক্যেই বেশি তথ্য পরিষ্কারভাবে।",
    },
  },
  {
    number: 18,
    title: { en: "Noun Clauses & Reported Speech", bn: "নাউন ক্লজ ও রিপোর্টেড স্পিচ" },
    learn: {
      en: "that-clauses, what/why clauses, and reported speech for opinions and interviews.",
      bn: "that-clause, what/why clause ও reported speech · মতামত ও ইন্টারভিউর জন্য।",
    },
  },
  {
    number: 19,
    title: { en: "Advanced Compression", bn: "অ্যাডভান্সড কম্প্রেশন" },
    learn: {
      en: "Say more with fewer words · compress weak long sentences into strong academic ones.",
      bn: "কম শব্দে বেশি বলা · দুর্বল লম্বা বাক্যকে শক্তিশালী অ্যাকাডেমিক বাক্যে চাপানো।",
    },
  },
  {
    number: 20,
    title: { en: "Academic Style", bn: "অ্যাকাডেমিক স্টাইল" },
    learn: {
      en: "Formal word choice, hedging, and essay tone for Band 7 Writing Task 2 habits.",
      bn: "ফরমাল শব্দ, hedging ও এসে টোন · Band 7 Writing Task 2 অভ্যাস।",
    },
  },
  {
    number: 21,
    title: { en: "IELTS Final Pitch", bn: "IELTS Final Pitch" },
    learn: {
      en: "Final boss · mixed retrieval of Levels 11-20 under light exam pressure. No new theory.",
      bn: "ফাইনাল বস · Level 11-20 মিশিয়ে হালকা পরীক্ষার চাপে রিভিউ। নতুন থিওরি নেই।",
    },
    boss: true,
  },
] as const;

export const ADVANCED_PATH_INTRO: Bilingual = {
  en: "If you take Certificate + Advanced Founding, you reserve Levels 11-21. This is the Band 7 sentence-power path after Tense Graduation.",
  bn: "Certificate + Advanced Founding নিলে আপনি Level 11-21 রিজার্ভ করেন। Tense Graduation-এর পর এটিই Band 7 sentence-power পথ।",
};

export const ADVANCED_PATH_NOTE: Bilingual = {
  en: "Content ships by 31 March 2027. Your founding price is locked when this payment is approved.",
  bn: "কন্টেন্ট আসবে 31 March 2027-এর মধ্যে। পেমেন্ট অনুমোদন হলে founding দাম লক থাকবে।",
};
