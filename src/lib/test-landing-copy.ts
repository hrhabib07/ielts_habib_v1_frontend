import type { GuestLandingLocale } from "@/src/lib/guest-landing-copy";
import {
  JOURNEY_LIST_PRICE_BDT,
  JOURNEY_OFFER_PRICE_BDT,
} from "@/src/lib/journey-prices";

/** Homepage primary: find your level (no login). Play requires register. */
export const TEST_LANDING_PRIMARY_HREF = "/placement";
export const TEST_LANDING_SECONDARY_HREF = "/register?next=/player";
export const TEST_LANDING_REGISTER_HREF = "/register?next=/player";
export const TEST_LANDING_BUY_HREF = "/pricing";

export function formatTestLandingPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-BD")}`;
}

export const TEST_LANDING_LIST_PRICE = formatTestLandingPrice(
  JOURNEY_LIST_PRICE_BDT,
);
export const TEST_LANDING_OFFER_PRICE = formatTestLandingPrice(
  JOURNEY_OFFER_PRICE_BDT,
);
export const TEST_LANDING_SAVE_BDT =
  JOURNEY_LIST_PRICE_BDT - JOURNEY_OFFER_PRICE_BDT;
export const TEST_LANDING_SAVE_PRICE = formatTestLandingPrice(
  TEST_LANDING_SAVE_BDT,
);
export const TEST_LANDING_OFF_PERCENT = Math.round(
  (TEST_LANDING_SAVE_BDT / JOURNEY_LIST_PRICE_BDT) * 100,
);

export interface TestLandingFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface TestLandingChip {
  readonly strong?: string;
  readonly text: string;
}

export interface TestLandingStep {
  readonly title: string;
  readonly body: string;
}

export type TestLandingFeatureIcon =
  | "game"
  | "feedback"
  | "bangla"
  | "rank"
  | "certificate"
  | "device";

export interface TestLandingFeature {
  readonly icon: TestLandingFeatureIcon;
  readonly title: string;
  readonly body: string;
}

export interface TestLandingCopy {
  readonly navHow: string;
  readonly navGraduates: string;
  readonly navPricing: string;
  readonly navFaq: string;
  readonly navLogin: string;
  readonly navPrimary: string;
  readonly navMenuOpen: string;
  readonly navMenuClose: string;
  readonly eyebrow: string;
  readonly headlineLine1: string;
  readonly accentWords: readonly string[];
  readonly tagline: string;
  readonly subheadline: string;
  readonly chips: readonly TestLandingChip[];
  readonly ctaPrimary: string;
  readonly ctaGhost: string;
  readonly ctaBuy: string;
  readonly ctaTrust: string;
  readonly heroCompareAlt: string;
  readonly heroFoundationLabel: string;
  readonly heroCompareWithoutTitle: string;
  readonly heroCompareWithoutSub: string;
  readonly heroCompareWithTitle: string;
  readonly heroCompareWithSub: string;
  readonly stickyPrimary: string;
  readonly stickyBuySuffix: string;
  readonly howEyebrow: string;
  readonly howTitle: string;
  readonly howSub: string;
  readonly howSteps: readonly TestLandingStep[];
  readonly levelPathLabel: string;
  readonly levelPathStartTitle: string;
  readonly levelPathStartSub: string;
  readonly levelPathEndTitle: string;
  readonly levelPathEndSub: string;
  readonly levelPathNote: string;
  readonly compareEyebrow: string;
  readonly compareTitle: string;
  readonly compareSub: string;
  readonly compareOld: string;
  readonly compareNew: string;
  readonly compareLabel: string;
  readonly compareRows: readonly {
    readonly old: string;
    readonly neu: string;
  }[];
  readonly features: readonly TestLandingFeature[];
  readonly playingNowEyebrow: string;
  readonly playingNowTitle: string;
  readonly playingNowSub: string;
  readonly playingNowMissions: string;
  readonly graduatesEyebrow: string;
  readonly graduatesTitle: string;
  readonly graduatesSub: string;
  readonly graduatesSeeMore: string;
  readonly graduatesMessage: string;
  readonly graduatesBefore: string;
  readonly graduatesJourney: string;
  readonly graduatesAfter: string;
  readonly graduatesProgram: string;
  readonly graduatesCertificate: string;
  readonly graduatesVerified: string;
  readonly graduatesYourTurn: string;
  readonly graduatesYourTurnBody: string;
  readonly graduatesPrev: string;
  readonly graduatesNext: string;
  readonly pricingEyebrow: string;
  readonly pricingTitle: string;
  readonly pricingSub: string;
  readonly whoTitle: string;
  readonly whoItems: readonly string[];
  readonly whoNote: string;
  readonly priceLabel: string;
  readonly priceOnce: string;
  readonly priceSub: string;
  readonly priceItems: readonly string[];
  readonly priceFine: string;
  readonly pricePlayFirst: string;
  readonly faqEyebrow: string;
  readonly faqTitle: string;
  readonly faq: readonly TestLandingFaqItem[];
  readonly faqHelp: string;
  readonly faqHelpLink: string;
  readonly footerCtaTitle: string;
  readonly footerProduct: string;
  readonly footerSupport: string;
  readonly footerFollow: string;
  readonly footerPlans: string;
  readonly footerAbout: string;
  readonly footerLogin: string;
  readonly footerTerms: string;
  readonly footerPrivacy: string;
  readonly footerRights: string;
  readonly footerDomain: string;
}

export const TEST_LANDING_COPY: Record<GuestLandingLocale, TestLandingCopy> = {
  bn: {
    navHow: "কীভাবে কাজ করে",
    navGraduates: "গ্র্যাজুয়েট",
    navPricing: "মূল্য",
    navFaq: "প্রশ্ন",
    navLogin: "লগইন",
    navPrimary: "একটু খেলে দেখুন",
    navMenuOpen: "মেনু খুলুন",
    navMenuClose: "মেনু বন্ধ করুন",
    eyebrow: "GAMLISH - The Game of English",
    headlineLine1: "IELTS-এর আগে গ্রামার ঠিক করুন",
    accentWords: ["গ্রামার"],
    tagline: "গেইম খেলুন, ইংরেজি শিখুন!",
    subheadline:
      "গেইম খেলুন, ইংরেজি শিখুন! মাত্র 45 দিনে ইংরেজির বেসিক শিখুন গেইম খেলার মতো সহজ করে।",
    chips: [
      { strong: "21", text: "টি সাজানো লেভেল" },
      { strong: "45", text: " দিনের যাত্রা" },
      { text: "সহজ বাংলায় ব্যাখ্যা" },
    ],
    ctaPrimary: "নিজের লেভেল জানুন",
    ctaGhost: "অ্যাকাউন্ট খুলে খেলুন",
    ctaBuy: "এখনই কিনুন",
    ctaTrust: "লেভেল টেস্টে লগইন লাগবে না · খেলতে অ্যাকাউন্ট লাগবে",
    heroCompareAlt:
      "Gamlish ছাড়া ইংরেজি দুর্বল ভিত্তির উপর দাঁড়ায়। Gamlish-এর সাথে একই ইংরেজি শক্ত ভিত্তির উপর মজবুত হয়।",
    heroFoundationLabel: "এখানে Gamlish কাজ করে",
    heroCompareWithoutTitle: "Gamlish ছাড়া",
    heroCompareWithoutSub: "দুর্বল ভিত্তি",
    heroCompareWithTitle: "Gamlish নিয়ে",
    heroCompareWithSub: "শক্ত ভিত্তি",
    stickyPrimary: "নিজের লেভেল জানুন",
    stickyBuySuffix: "কিনুন",
    howEyebrow: "কীভাবে কাজ করে",
    howTitle: "প্রতিটি টপিক, তিনটি সহজ ধাপে",
    howSub:
      "Level-গুলো একদম সহজ থেকে কঠিনে ধাপে ধাপে সাজানো। আপনি কখনো হারিয়ে যাবেন না।",
    howSteps: [
      {
        title: "লেসন পড়ুন",
        body: "ছোট নোটে সহজ বাংলায় টপিকটা বুঝে নিন। Level 1 শুরু হয় Subject, Number, Person আর Word Order দিয়ে।",
      },
      {
        title: "গেইমে প্র্যাকটিস করুন",
        body: "লেসনের পর গেইম খেলে প্র্যাকটিস। ভুল হলে সাথে সাথে কারণ জানতে পারবেন।",
      },
      {
        title: "টেস্ট দিয়ে পরের লেভেলে",
        body: "টেস্ট দিয়ে পরের ধাপ আনলক করুন। শেষে পরীক্ষা আর সার্টিফিকেট।",
      },
    ],
    levelPathLabel: "21টি লেভেলের রোডম্যাপ",
    levelPathStartTitle: "Level 1",
    levelPathStartSub: "Subject থেকে শুরু",
    levelPathEndTitle: "Level 21",
    levelPathEndSub: "Voice আর Narration পর্যন্ত",
    levelPathNote:
      "নতুন ভার্সনে এখন Level 1 খোলা আছে, বাকি Level তৈরি হলেই একে একে যোগ হচ্ছে।",
    compareEyebrow: "কেন Gamlish",
    compareTitle: "গতানুগতিক ইংরেজি শেখা vs Gamlish",
    compareSub:
      "IELTS বা স্পিকিং শুরু করার আগে নির্ভুল বাক্য তৈরির শক্ত গ্রামার ভিত্তি।",
    compareOld: "পুরনো নিয়ম",
    compareNew: "Gamlish",
    compareLabel: "পুরনো নিয়ম বনাম Gamlish",
    compareRows: [
      {
        old: "বোরিং বই আর লম্বা লেকচার",
        neu: "গেইম খেলে শেখা",
      },
      {
        old: "এলোমেলো কনটেন্ট, কোনো রোডম্যাপ নেই",
        neu: "21টি সাজানো Level",
      },
      {
        old: "হাজার হাজার টাকার কোচিং",
        neu: `একবার পেমেন্ট, ${TEST_LANDING_OFFER_PRICE}`,
      },
      {
        old: "কোর্সের কোনো পরিষ্কার শেষ নেই",
        neu: "45 দিনের পরিষ্কার যাত্রা",
      },
      {
        old: "শুধু দেখা বা মুখস্থ করা",
        neu: "লিখা, সাথে সাথে শুধরে নেওয়া, পরীক্ষা আর সার্টিফিকেট",
      },
    ],
    features: [
      {
        icon: "game",
        title: "গেইম খেলে শেখা",
        body: "প্রতিটি লেসনের পর গেইমে প্র্যাকটিস, তাই শেখাটা বোরিং লাগে না।",
      },
      {
        icon: "feedback",
        title: "সাথে সাথে শুধরে নেওয়া",
        body: "ভুল হলে তখনই কারণ দেখবেন, একই ভুল বারবার হবে না।",
      },
      {
        icon: "bangla",
        title: "সহজ বাংলায় ব্যাখ্যা",
        body: "গ্রামারের নিয়মগুলো সহজ বাংলায়, একদম বেসিক থেকে।",
      },
      {
        icon: "rank",
        title: "XP, কয়েন ও লাইভ র‍্যাঙ্কিং",
        body: "অগ্রগতি চোখে দেখা যায়, তাই প্রতিদিন খেলতে ইচ্ছা করে।",
      },
      {
        icon: "certificate",
        title: "পরীক্ষা ও সার্টিফিকেট",
        body: "শেষে পরীক্ষা দিয়ে যাচাইযোগ্য সার্টিফিকেট।",
      },
      {
        icon: "device",
        title: "মোবাইল বা কম্পিউটারে",
        body: "কোনো নির্দিষ্ট ক্লাসের সময় নেই। প্রতিদিন 45 থেকে 60 মিনিট দিলেই ভালোভাবে এগোবেন।",
      },
    ],
    playingNowEyebrow: "এখন খেলছে",
    playingNowTitle: "জার্নির ভিতর থেকে কয়েকটি কথা",
    playingNowSub: "যারা এখন লেভেল খেলছে, তাদের আসল ফিডব্যাক।",
    playingNowMissions: "লেভেল",
    graduatesEyebrow: "গ্র্যাজুয়েট",
    graduatesTitle: "তারা Fundamental English শেষ করেছে",
    graduatesSub:
      "আসল শিক্ষার্থী। তাদের অভিনন্দন কার্ড, নাম, আর অন্য লার্নারদের জন্য ছোট বার্তা।",
    graduatesSeeMore: "পুরো গল্প",
    graduatesMessage: "আপনাকে তার কথা",
    graduatesBefore: "আগে",
    graduatesJourney: "কীভাবে শিখেছেন",
    graduatesAfter: "এখন",
    graduatesProgram: "Fundamental English",
    graduatesCertificate: "সার্টিফিকেট যাচাই করুন",
    graduatesVerified: "যাচাইকৃত গ্র্যাজুয়েট",
    graduatesYourTurn: "এবার আপনার পালা",
    graduatesYourTurnBody:
      "21টি লেভেল। মজবুত ইংরেজি ভিত্তি। একই গেইম। 45 দিনে শেষ করতে পারেন।",
    graduatesPrev: "আগের গল্প",
    graduatesNext: "পরের গল্প",
    pricingEyebrow: "মূল্য",
    pricingTitle: "একবার পেমেন্ট, পুরো জার্নি",
    pricingSub:
      "মাসে মাসে টাকা কাটার সাবস্ক্রিপশন নয়। কোনো লুকানো চার্জ নেই।",
    whoTitle: "Gamlish কাদের জন্য?",
    whoItems: [
      "যাদের ইংরেজি একদম দুর্বল, গ্রামার ভয় পান",
      "যারা IELTS বা স্পিকিং শুরুর আগে শক্ত গ্রামার ভিত্তি চান",
      "বাংলা মিডিয়ামের শিক্ষার্থী, যারা সহজ বাংলায় শিখতে চান",
      "যারা নিজের সময়ে, মোবাইল থেকেই শিখতে চান",
    ],
    whoNote:
      "এটি সরাসরি কোনো Spoken English বা IELTS কোর্স নয়। এখানে কোনো লাইভ ক্লাস বা স্পিকিং প্র্যাকটিস নেই।",
    priceLabel: "GAMLISH · ফুল অ্যাক্সেস",
    priceOnce: "একবার",
    priceSub: "অ্যাক্টিভ হওয়ার পর 45 দিনের ফুল অ্যাক্সেস",
    priceItems: [
      "সব 21টি লেভেল",
      "গেইম, প্র্যাকটিস, সাথে সাথে শুধরে নেওয়া",
      "পরীক্ষা + সার্টিফিকেট",
      "XP, কয়েন ও লাইভ র‍্যাঙ্কিং",
      "পেমেন্ট bKash বা ব্যাংক ট্রান্সফারে (NPSB)",
    ],
    priceFine: "45 দিনের অ্যাক্সেস, আজীবন নয়।",
    pricePlayFirst: "আগে একটু খেলে দেখুন",
    faqEyebrow: "প্রশ্ন ও উত্তর",
    faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
    faq: [
      {
        q: "Gamlish করে আমার আসলে কী লাভ হবে? আমি ঠিক কী শিখব এখানে?",
        a: "এখানে আপনি Fundamental English শিখবেন, যা সঠিক ইংরেজি লেখার মূল ভিত্তি। Subject থেকে শুরু করে Voice আর Narration পর্যন্ত দরকারি সব গ্রামার টপিক 21টি Level-এ সহজ থেকে কঠিন করে সাজানো হচ্ছে। নতুন ভার্সনে এখন Level 1 খোলা আছে, বাকি Level তৈরি হলেই একে একে যোগ হচ্ছে।",
      },
      {
        q: "আমার ইংরেজি একদম দুর্বল, গ্রামার ভয় পাই। আমি কি পারব?",
        a: "অবশ্যই পারবেন। গেইমটি একদম বেসিক থেকেই শুরু হয়েছে, তাই ভয় পাওয়ার কিছু নেই। Level 1-এ Subject, Number, Person এবং Word Order-এর মতো সহজ বিষয়গুলো সহজ বাংলায় বোঝানো হয়। প্রতিটি লেসনের পর গেইম খেলে প্র্যাকটিস করবেন এবং ভুল হলে সাথে সাথে কারণ জানতে পারবেন।",
      },
      {
        q: "ইউটিউব ভিডিও বা ChatGPT তো আছেই, তাহলে Gamlish কেন আলাদা?",
        a: "ইউটিউবে হাজারো ভিডিও বা ChatGPT-তে সব উত্তর থাকলেও, কোথা থেকে শেখা শুরু করবেন তা বোঝা কঠিন। Gamlish-এ আপনি হারিয়ে যাবেন না। এখানে Level-গুলো একদম সহজ থেকে কঠিনে ধাপে ধাপে সাজানো। প্রতিটি টপিকে আপনি লেসন পড়বেন, গেইমে প্র্যাকটিস করবেন এবং টেস্ট দিয়ে পরের ধাপে যাবেন।",
      },
      {
        q: "এটা কি Spoken English বা IELTS কোর্স?",
        a: "না, এটি সরাসরি কোনো Spoken English বা IELTS কোর্স নয়। এখানে কোনো লাইভ ক্লাস বা স্পিকিং প্র্যাকটিস নেই। তবে স্পিকিং বা IELTS শুরু করার আগে নির্ভুল বাক্য তৈরির যে শক্ত গ্রামার ভিত্তি আপনার দরকার, Gamlish ঠিক সেটাই তৈরি করে দেবে।",
      },
      {
        q: "প্রতিদিন কত সময় দিতে হবে? অ্যাক্সেস কতদিনের?",
        a: "কোনো নির্দিষ্ট ক্লাসের সময় নেই। মোবাইল বা কম্পিউটার থেকে নিজের সুবিধামতো শিখবেন, প্রতিদিন 45 থেকে 60 মিনিট দিলে ভালোভাবে এগোবেন। সাধারণ অ্যাক্সেস 45 দিনের।",
      },
      {
        q: "টাকা দেওয়ার আগে দেখে নেওয়া যাবে? খরচ কত?",
        a: `হ্যাঁ। সাইন-আপ ছাড়াই একটি ছোট Subject নোট, 1-2টি প্রশ্ন আর একটি গেইম খেলে দেখতে পারবেন। পুরো গেইমের দাম ${TEST_LANDING_OFFER_PRICE}, bKash বা ব্যাংক ট্রান্সফারে (NPSB) দিতে পারবেন।`,
      },
    ],
    faqHelp: "আরও প্রশ্ন আছে?",
    faqHelpLink: "WhatsApp-এ লিখুন: 01612098484",
    footerCtaTitle:
      "খেলার ছলেই ইংরেজি শিখি! IELTS-এর আগে ইংরেজির শক্ত ভিত্তি, সহজ বাংলায়।",
    footerProduct: "প্রোডাক্ট",
    footerSupport: "সহায়তা",
    footerFollow: "Gamlish-কে ফলো করুন",
    footerPlans: "প্ল্যান ও মূল্য",
    footerAbout: "আমাদের সম্পর্কে",
    footerLogin: "লগইন",
    footerTerms: "শর্তাবলি",
    footerPrivacy: "গোপনীয়তা",
    footerRights: "সকল অধিকার সংরক্ষিত।",
    footerDomain: "GAMLISH - The Game of English · www.gamlish.com",
  },
  en: {
    navHow: "How it works",
    navGraduates: "Graduates",
    navPricing: "Pricing",
    navFaq: "FAQ",
    navLogin: "Log in",
    navPrimary: "Play a little",
    navMenuOpen: "Open menu",
    navMenuClose: "Close menu",
    eyebrow: "GAMLISH - The Game of English",
    headlineLine1: "Fix your grammar before IELTS",
    accentWords: ["grammar"],
    tagline: "Play games, learn English!",
    subheadline:
      "Play games, learn English! Learn basic English in just 45 days, made as easy as playing a game.",
    chips: [
      { strong: "21", text: " organized levels" },
      { strong: "45", text: "-day journey" },
      { text: "Explained in simple Bangla" },
    ],
    ctaPrimary: "Find your level",
    ctaGhost: "Create account to play",
    ctaBuy: "Buy now",
    ctaTrust: "Placement needs no login · playing needs an account",
    heroCompareAlt:
      "Your English without Gamlish stands on a weak foundation. With Gamlish, the same English stands on a strong foundation.",
    heroFoundationLabel: "Gamlish works here",
    heroCompareWithoutTitle: "Without Gamlish",
    heroCompareWithoutSub: "Weak foundation",
    heroCompareWithTitle: "With Gamlish",
    heroCompareWithSub: "Strong foundation",
    stickyPrimary: "Find your level",
    stickyBuySuffix: "Buy",
    howEyebrow: "How it works",
    howTitle: "Every topic, in three simple steps",
    howSub:
      "Levels are arranged step by step from easy to hard. You will never feel lost.",
    howSteps: [
      {
        title: "Read the lesson",
        body: "Understand the topic in a short note, in simple Bangla. Level 1 starts with Subject, Number, Person and Word Order.",
      },
      {
        title: "Practise in the game",
        body: "After the lesson, practise by playing a game. If you make a mistake, you instantly see why.",
      },
      {
        title: "Take the test, move to the next level",
        body: "Pass the test to unlock the next step. At the end, an exam and a certificate.",
      },
    ],
    levelPathLabel: "Roadmap of 21 levels",
    levelPathStartTitle: "Level 1",
    levelPathStartSub: "Starts with Subject",
    levelPathEndTitle: "Level 21",
    levelPathEndSub: "Up to Voice and Narration",
    levelPathNote:
      "In the new version, Level 1 is open now. The remaining levels are added one by one as they are built.",
    compareEyebrow: "Why Gamlish",
    compareTitle: "Traditional English learning vs Gamlish",
    compareSub:
      "A strong grammar foundation for building correct sentences before you start IELTS or speaking.",
    compareOld: "Old way",
    compareNew: "Gamlish",
    compareLabel: "Old way versus Gamlish",
    compareRows: [
      {
        old: "Boring books and long lectures",
        neu: "Learn by playing games",
      },
      {
        old: "Random content with no roadmap",
        neu: "21 organized levels",
      },
      {
        old: "Coaching that costs thousands",
        neu: `One payment, ${TEST_LANDING_OFFER_PRICE}`,
      },
      {
        old: "No clear ending",
        neu: "A clear 45-day journey",
      },
      {
        old: "Watching or memorizing only",
        neu: "Write, get instant correction, take exams, earn a certificate",
      },
    ],
    features: [
      {
        icon: "game",
        title: "Learn by playing",
        body: "After every lesson you practise in a game, so learning never feels boring.",
      },
      {
        icon: "feedback",
        title: "Instant correction",
        body: "When you slip, you see the reason right away, so the same mistake does not repeat.",
      },
      {
        icon: "bangla",
        title: "Simple Bangla explanations",
        body: "Grammar rules in simple Bangla, starting from the very basics.",
      },
      {
        icon: "rank",
        title: "XP, coins and live ranking",
        body: "Progress is visible, so you want to play every day.",
      },
      {
        icon: "certificate",
        title: "Exam and certificate",
        body: "Finish with an exam and a verifiable certificate.",
      },
      {
        icon: "device",
        title: "On mobile or computer",
        body: "No fixed class time. 45 to 60 minutes a day is enough to move ahead well.",
      },
    ],
    playingNowEyebrow: "Playing now",
    playingNowTitle: "A few voices from inside the journey",
    playingNowSub: "Real feedback from learners who are playing the levels now.",
    playingNowMissions: "levels",
    graduatesEyebrow: "Graduates",
    graduatesTitle: "They finished Fundamental English",
    graduatesSub:
      "Real learners. Their graduation cards, full names, and a short message to the next student.",
    graduatesSeeMore: "Read the story",
    graduatesMessage: "A word for you",
    graduatesBefore: "Before",
    graduatesJourney: "How they learned",
    graduatesAfter: "Now",
    graduatesProgram: "Fundamental English",
    graduatesCertificate: "Verify certificate",
    graduatesVerified: "Verified graduate",
    graduatesYourTurn: "Now it is your turn",
    graduatesYourTurnBody:
      "21 levels. A strong English foundation. The same game. You can finish in 45 days.",
    graduatesPrev: "Previous story",
    graduatesNext: "Next story",
    pricingEyebrow: "Pricing",
    pricingTitle: "One payment, the whole journey",
    pricingSub:
      "Not a monthly subscription that keeps charging you. No hidden charges.",
    whoTitle: "Who is Gamlish for?",
    whoItems: [
      "Learners whose English is very weak and who are scared of grammar",
      "Learners who want a strong grammar base before IELTS or speaking",
      "Bangla medium students who want to learn in simple Bangla",
      "Learners who want to study on their own time, from a phone",
    ],
    whoNote:
      "This is not a direct Spoken English or IELTS course. There are no live classes or speaking practice here.",
    priceLabel: "GAMLISH · Full access",
    priceOnce: "one time",
    priceSub: "45 days of full access after activation",
    priceItems: [
      "All 21 levels",
      "Games, practice, instant correction",
      "Exam + certificate",
      "XP, coins and live ranking",
      "Pay by bKash or bank transfer (NPSB)",
    ],
    priceFine: "45 days of access, not lifetime.",
    pricePlayFirst: "Play a little first",
    faqEyebrow: "Questions and answers",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What will I actually gain from Gamlish? What exactly will I learn?",
        a: "You learn Fundamental English, the core foundation of writing correct English. All the important grammar topics, from Subject to Voice and Narration, are being arranged from easy to hard across 21 levels. In the new version, Level 1 is open now. The remaining levels are added one by one as they are built.",
      },
      {
        q: "My English is very weak and grammar scares me. Can I do this?",
        a: "Absolutely. The game starts from the absolute basics, so there is nothing to fear. In Level 1, simple topics like Subject, Number, Person and Word Order are explained in easy Bangla. After each lesson, you practise by playing a game and instantly see the reason for any mistake.",
      },
      {
        q: "There are YouTube videos and ChatGPT, so why is Gamlish different?",
        a: "YouTube has thousands of videos and ChatGPT can answer anything, but it is hard to know where to start. On Gamlish, you will not get lost. The levels are arranged step by step from easy to hard. In every topic you read a lesson, practise in a game, and take a test to move to the next step.",
      },
      {
        q: "Is this a Spoken English or IELTS course?",
        a: "No, this is not a direct Spoken English or IELTS course. There are no live classes or speaking practice here. But before you start speaking or IELTS, Gamlish builds exactly the strong grammar foundation you need to make correct sentences.",
      },
      {
        q: "How much time do I need each day? How long is the access?",
        a: "There is no fixed class time. Learn on your phone or computer whenever it suits you. Giving 45 to 60 minutes a day keeps you moving well. Standard access is 45 days.",
      },
      {
        q: "Can I look before I pay? What does it cost?",
        a: `Yes. Without signing up, you can read one short Subject note, answer 1-2 questions and play one game. The full game costs ${TEST_LANDING_OFFER_PRICE}, payable by bKash or bank transfer (NPSB).`,
      },
    ],
    faqHelp: "Have more questions?",
    faqHelpLink: "Message us on WhatsApp: 01612098484",
    footerCtaTitle:
      "Learn English the playful way! A strong English foundation before IELTS, in simple Bangla.",
    footerProduct: "Product",
    footerSupport: "Support",
    footerFollow: "Follow Gamlish",
    footerPlans: "Plans and pricing",
    footerAbout: "About us",
    footerLogin: "Log in",
    footerTerms: "Terms",
    footerPrivacy: "Privacy",
    footerRights: "All rights reserved.",
    footerDomain: "GAMLISH - The Game of English · www.gamlish.com",
  },
};
