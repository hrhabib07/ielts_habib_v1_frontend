import type { UiLocale } from "@/src/lib/ui-locale";

export interface AboutHowCard {
  readonly title: string;
  readonly body: string;
}

/** Why → How → What about page (approved Bangla copy; EN is a faithful parallel). */
export interface AboutPageCopy {
  readonly heroLabel: string;
  readonly heroHeadline: string;
  readonly heroSub: string;
  readonly photoCaption: string;
  readonly ctaPlay: string;
  readonly storyEyebrow: string;
  readonly storyHeading: string;
  readonly storyBody: string;
  readonly howEyebrow: string;
  readonly howHeading: string;
  readonly howCards: readonly AboutHowCard[];
  readonly whatEyebrow: string;
  readonly whatHeading: string;
  readonly levelFreeLabel: string;
  readonly levelFreeBody: string;
  readonly levelPaidLabel: string;
  readonly levelPaidBody: string;
  readonly proofHeading: string;
  readonly proofStory: string;
  readonly whoCards: readonly string[];
  readonly closeHeading: string;
  readonly tagline: string;
  readonly navHow: string;
  readonly navWho: string;
  readonly navPricing: string;
  readonly navFaq: string;
  readonly navLogin: string;
  readonly navMenuOpen: string;
  readonly navMenuClose: string;
  readonly pathAria: string;
  readonly founderImageAlt: string;
}

export const ABOUT_SEO = {
  title: "About GAMLISH: Why IELTS Instructor Md Habibur Rahman Built It",
  description:
    "IELTS instructor Md Habibur Rahman built GAMLISH - The Game of English after seeing capable students held back by weak basics. 21 levels, Levels 1-10 free.",
  h1: "কেন আমি GAMLISH বানিয়েছি",
} as const;

/** CTA target for both About buttons (guest → register, signed-in → player). */
export const ABOUT_PLAY_HREF = "/play" as const;

export const ABOUT_FOUNDER_IMAGE_URL =
  "https://res.cloudinary.com/daqvhd097/image/upload/f_auto,q_auto,c_limit,w_600/v1765465113/habib_profile_ln7pxq.png" as const;

/**
 * Approved Bangla lines are character-for-character from the About brief.
 * Do not "improve" or re-apply other copy rules to the `bn` strings.
 */
export const ABOUT_PAGE_COPY: Record<UiLocale, AboutPageCopy> = {
  bn: {
    heroLabel: "কেন আমি GAMLISH বানিয়েছি",
    heroHeadline: "দুর্বল বেসিকের কারণে আর কারও স্বপ্ন থেমে থাকবে না।",
    heroSub:
      "আমি বিশ্বাস করি, ভালো ব্যান্ড শুধু ইংলিশ মিডিয়ামের শিক্ষার্থীদের জন্য না। বেসিক ঠিক থাকলে বাংলা মিডিয়ামের শিক্ষার্থীও IELTS-এ নিজের লক্ষ্যে পৌঁছাতে পারে।",
    photoCaption: "মো. হাবিবুর রহমান (হাবিব), IELTS ইন্সট্রাক্টর, প্রতিষ্ঠাতা",
    ctaPlay: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    storyEyebrow: "WHY",
    storyHeading: "ক্লাসরুমে যে সমস্যা বারবার দেখেছি",
    storyBody:
      "মে ২০২২ থেকে IELTS HABIB-এ ওয়ান-টু-ওয়ান IELTS পড়াচ্ছি। আমার অনেক স্টুডেন্ট মেধাবী ও পরিশ্রমী ছিল, তবু ভালো স্কোরে পৌঁছাতে পারেনি। কারণ একটাই: দুর্বল বেসিক ইংরেজি। Tense, sentence structure, article: IELTS এগুলো শেখায় না, কিন্তু প্রতিবার যাচাই করে। গ্রামার বই একঘেয়ে, তাই বেশিরভাগ স্টুডেন্ট বেসিক শক্ত হওয়ার আগেই ছেড়ে দেয়। তখন বুঝলাম, সমস্যাটা শুধু পড়ানোর না, শেখার ধরনের।",
    howEyebrow: "HOW",
    howHeading: "তাই শেখার ধরনটাই বদলে দিয়েছি",
    howCards: [
      {
        title: "খেলে শেখা, মুখস্থ না",
        body: "প্রতিটি নিয়ম গেইম খেলে অনুশীলন করবেন, তাই শেখা আনন্দের হবে।",
      },
      {
        title: "একবারে একটা নিয়ম",
        body: "ছোট নোট পড়ুন, গেইম খেলুন, তারপর পরের লেভেলে যান। কোনো লাফ নেই।",
      },
      {
        title: "বাংলায় বোঝা, ইংরেজিতে অনুশীলন",
        body: "ভুলগুলো রিভিউতে ফিরে আসে, যতক্ষণ না ঠিক হয়।",
      },
    ],
    whatEyebrow: "WHAT",
    whatHeading: "GAMLISH - The Game of English: ২১টি লেভেলের একটি পরিষ্কার পথ",
    levelFreeLabel: "লেভেল ১–১০",
    levelFreeBody:
      "সম্পূর্ণ ফ্রি: বেসিক ইংরেজি আর পুরো tense system, শেষে Tense Graduation ও সার্টিফিকেট।",
    levelPaidLabel: "লেভেল ১১–২১",
    levelPaidBody: "Advanced: Band 7 মানের বাক্য গঠন।",
    proofHeading: "যিনি খেলেছেন, তিনি বদলেছেন",
    proofStory:
      "নারায়ণগঞ্জের এক কওমি মাদ্রাসার ছাত্র আগে tense বুঝতেন না। পড়তে ভালো লাগত না, কিন্তু রেসিং গেইমের মতো প্রতিদিন GAMLISH খেলেছেন। এখন তিনি tense, reported speech আর complex sentence পারেন।",
    whoCards: [
      "IELTS-এর আগে বেসিক ঠিক করতে চান।",
      "গ্রামারে ভয় পান বা বারবার ছেড়ে দেন।",
      "স্কুল, কলেজ বা মাদ্রাসার শিক্ষার্থী, যারা ইংরেজির শক্ত ভিত্তি চান।",
    ],
    closeHeading: "আপনার স্বপ্ন যেন বেসিকে আটকে না যায়।",
    tagline: "গেইম খেলুন, ইংরেজি শিখুন!",
    navHow: "কীভাবে কাজ করে",
    navWho: "কার জন্য",
    navPricing: "মূল্য",
    navFaq: "প্রশ্ন",
    navLogin: "লগইন",
    navMenuOpen: "মেনু খুলুন",
    navMenuClose: "মেনু বন্ধ করুন",
    pathAria: "লেভেল ১ থেকে ২১",
    founderImageAlt: "মো. হাবিবুর রহমান",
  },
  en: {
    heroLabel: "Why I built GAMLISH",
    heroHeadline: "No one else's dream will stop because of a weak base.",
    heroSub:
      "I believe a good band is not only for English-medium students. When the basics are solid, Bangla-medium students can also reach their IELTS goals.",
    photoCaption: "Md Habibur Rahman (Habib), IELTS Instructor, Founder",
    ctaPlay: "Play free levels on GAMLISH",
    storyEyebrow: "WHY",
    storyHeading: "The problem I kept seeing in class",
    storyBody:
      "I have taught one-to-one IELTS at IELTS HABIB since May 2022. Many of my students were smart and hardworking, yet they could not reach a good score. The reason was always the same: weak basic English. Tense, sentence structure, articles: IELTS does not teach these, but it tests them every time. Grammar books feel boring, so most students quit before the basics become strong. That is when I realised the problem was not only teaching. It was how people learn.",
    howEyebrow: "HOW",
    howHeading: "So I changed the way of learning",
    howCards: [
      {
        title: "Learn by playing, not by memorising",
        body: "You practise every rule in a game, so learning stays enjoyable.",
      },
      {
        title: "One rule at a time",
        body: "Read a short note, play the game, then move to the next level. No jumping ahead.",
      },
      {
        title: "Understand in Bangla, practise in English",
        body: "Mistakes come back in review until they are fixed.",
      },
    ],
    whatEyebrow: "WHAT",
    whatHeading: "GAMLISH - The Game of English: one clear path of 21 levels",
    levelFreeLabel: "Levels 1-10",
    levelFreeBody:
      "Completely free: basic English and the full tense system, ending with Tense Graduation and a certificate.",
    levelPaidLabel: "Levels 11-21",
    levelPaidBody: "Advanced: Band 7 style sentence building.",
    proofHeading: "Those who played, changed",
    proofStory:
      "A Qawmi madrasa student from Narayanganj could not understand tense before. Reading did not feel enjoyable, but GAMLISH was played every day like a racing game. Now tense, reported speech and complex sentences are within reach.",
    whoCards: [
      "You want to fix the basics before IELTS.",
      "You fear grammar or keep quitting.",
      "School, college or madrasa students who want a strong English base.",
    ],
    closeHeading: "Do not let your dream get stuck at the basics.",
    tagline: "Play the game, learn English!",
    navHow: "How it works",
    navWho: "Who it is for",
    navPricing: "Pricing",
    navFaq: "FAQ",
    navLogin: "Log in",
    navMenuOpen: "Open menu",
    navMenuClose: "Close menu",
    pathAria: "Levels 1 to 21",
    founderImageAlt: "Md Habibur Rahman",
  },
};
