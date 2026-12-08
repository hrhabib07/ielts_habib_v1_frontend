/**
 * Exact public titles and descriptions for programmatic /[slug] pages.
 * Body copy stays in lib/seo-data.ts.
 */
export type ProgramPageMeta = {
  readonly title: string;
  readonly description: string;
  readonly noindex?: boolean;
};

export const PROGRAM_PAGE_META: Record<string, ProgramPageMeta> = {
  "gamlish-ki": {
    title: "GAMLISH কী? গেইম খেলে ইংরেজি গ্রামার শিখুন - GAMLISH",
    description:
      "GAMLISH - The Game of English হলো বাংলা ও ইংরেজিতে ২১টি লেভেলের গ্রামার গেইম। লেভেল ১-১০ ফ্রি। IELTS ইন্সট্রাক্টর মো. হাবিবুর রহমানের তৈরি।",
  },
  "khelar-chhole-ingreji-shekha": {
    title: "খেলার ছলে ইংরেজি শিখুন: গেইম খেলে গ্রামার - GAMLISH",
    description:
      "ছোট নোট পড়ুন, প্র্যাকটিস গেইম খেলুন, পরের লেভেলে যান। বেসিক ইংরেজি ও পুরো tense system, লেভেল ১-১০ ফ্রি।",
  },
  "bangla-medium-ingreji-grammar": {
    title: "ইংরেজি গ্রামার শিখুন বাংলায়: বেসিক থেকে শুরু - GAMLISH",
    description:
      "বাংলা মিডিয়াম, মাদ্রাসা বা কলেজ, যেখান থেকেই আসুন: sentence, article, preposition ও tense বাংলায় শিখুন। লেভেল ১-১০ ফ্রি।",
  },
  "ingreji-shekhar-app-bangla": {
    title: "ইংরেজি শেখার অ্যাপ (বাংলায়): গ্রামার গেইম - GAMLISH",
    description:
      "বাংলায় ব্যাখ্যা, ইংরেজিতে প্র্যাকটিস: ২১ লেভেলের গ্রামার গেইম। লেভেল ১-১০ ফ্রি, Google দিয়ে সাইন আপ করে শুরু করুন।",
  },
  "learn-english-by-playing-bangla": {
    title: "Learn English by Playing: Grammar Game in Bangla - GAMLISH",
    description:
      "21 game levels teaching basic English and the full tense system in Bangla and English. Levels 1-10 are free. Built by IELTS instructor Md Habibur Rahman.",
  },
  "gamified-english-learning-bangladesh": {
    title: "Gamified English Grammar Learning in Bangladesh - GAMLISH",
    description:
      "GAMLISH - The Game of English turns grammar into 21 levels of short notes and games, taught in Bangla and English. Levels 1-10 are free.",
  },
  "english-foundations-levels-gamlish": {
    title: "GAMLISH Levels: 21 Levels, Basic English to Band 7 - GAMLISH",
    description:
      "See every GAMLISH level: basic English and the full tense system (Levels 1-10, free), then Advanced Band 7 sentence structure (Levels 11-21, pre-order).",
  },
  "game-of-english-gamlish": {
    title: "GAMLISH - The Game of English - GAMLISH",
    description:
      "GAMLISH - The Game of English is a gamified grammar platform. See the About page for the founder story.",
    noindex: true,
  },
  "ai-english-speaking-practice-bangladesh": {
    title: "English Speaking Practice - GAMLISH",
    description: "This page describes a feature that is not live on GAMLISH.",
    noindex: true,
  },
  "ai-english-writing-practice-with-squads": {
    title: "English Writing Practice - GAMLISH",
    description: "This page describes a feature that is not live on GAMLISH.",
    noindex: true,
  },
  "english-listening-practice-coming-soon-gamlish": {
    title: "English Listening Practice - GAMLISH",
    description: "This page describes a feature that is not live on GAMLISH.",
    noindex: true,
  },
  "human-and-ai-english-practice-squads": {
    title: "Human and AI English Practice - GAMLISH",
    description: "This page describes a feature that is not live on GAMLISH.",
    noindex: true,
  },
};
