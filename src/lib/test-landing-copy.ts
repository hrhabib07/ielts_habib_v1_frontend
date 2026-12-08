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
  readonly heroPlay: string;
  readonly heroLevel: string;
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
  readonly levelPathHint: string;
  readonly levelPathFreeBadge: string;
  readonly levelPathPaidBadge: string;
  readonly levelPathLevelWord: string;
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
    headlineLine1: "IELTS-এর আগে ইংরেজি গ্রামার ঠিক করুন",
    accentWords: ["ইংরেজি গ্রামার"],
    tagline: "গেইম খেলুন, ইংরেজি শিখুন!",
    subheadline:
      "লেভেল 1-10 সম্পূর্ণ ফ্রি। বাংলা ও ইংরেজিতে, গেইম খেলে শিখুন।",
    chips: [
      { strong: "লেভেল 1-10", text: " ফ্রি" },
      { strong: "21", text: "টি সাজানো লেভেল" },
      { text: "সহজ বাংলায় ব্যাখ্যা" },
    ],
    ctaPrimary: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    ctaGhost: "একটু খেলে দেখুন",
    heroPlay: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    heroLevel: "আপনার লেভেল দেখুন",
    ctaBuy: "এখনই কিনুন",
    ctaTrust: "লেভেল 1-10 ফ্রি। Google দিয়ে সাইন ইন করে শুরু করুন।",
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
      "Level-গুলো একদম সহজ থেকে কঠিনে ধাপে ধাপে সাজানো। লেভেল 1-10 ফ্রি, তারপর Advanced।",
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
        body: "টেস্ট দিয়ে পরের ধাপ আনলক করুন। Level 10-এ Tense Graduation, তারপর চাইলে Advanced।",
      },
    ],
    levelPathLabel: "21টি লেভেলের রোডম্যাপ",
    levelPathStartTitle: "Level 1",
    levelPathStartSub: "ফ্রি · Sentence Machine",
    levelPathEndTitle: "Level 21",
    levelPathEndSub: "Advanced · IELTS Final Pitch",
    levelPathNote:
      "লেভেল 1-10 আপনার জন্য ফ্রি। একটু খেলে দেখুন। লেভেল 11-21 হলো পেইড Advanced পথ।",
    levelPathHint: "প্রতিটি ডটে হোভার বা ট্যাপ করুন · নাম ও কী শেখাবে দেখুন",
    levelPathFreeBadge: "ফ্রি",
    levelPathPaidBadge: "Advanced",
    levelPathLevelWord: "লেভেল",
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
        neu: "21টি সাজানো Level · 1-10 ফ্রি",
      },
      {
        old: "হাজার হাজার টাকার কোচিং",
        neu: `লেভেল 1-10 ফ্রি · Advanced ${TEST_LANDING_OFFER_PRICE}`,
      },
      {
        old: "কোর্সের কোনো পরিষ্কার শেষ নেই",
        neu: "Level 10-এ Tense Graduation",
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
    graduatesTitle: "তারা Gamlish শেষ করেছে",
    graduatesSub:
      "আসল শিক্ষার্থী। তাদের অভিনন্দন কার্ড, নাম, আর অন্য লার্নারদের জন্য ছোট বার্তা।",
    graduatesSeeMore: "পুরো গল্প",
    graduatesMessage: "আপনাকে তার কথা",
    graduatesBefore: "আগে",
    graduatesJourney: "কীভাবে শিখেছেন",
    graduatesAfter: "এখন",
    graduatesProgram: "GAMLISH: Tense Graduation",
    graduatesCertificate: "সার্টিফিকেট যাচাই করুন",
    graduatesVerified: "যাচাইকৃত গ্র্যাজুয়েট",
    graduatesYourTurn: "এবার আপনার পালা",
    graduatesYourTurnBody:
      "লেভেল 1-10 আপনার জন্য ফ্রি। মজবুত ইংরেজি ভিত্তি। একটু খেলে দেখুন, তারপর চাইলে Advanced এ যান।",
    graduatesPrev: "আগের গল্প",
    graduatesNext: "পরের গল্প",
    pricingEyebrow: "মূল্য",
    pricingTitle: "লেভেল 1-10 ফ্রি, Advanced আলাদা",
    pricingSub:
      "প্রথমে ফ্রি পথে শুরু করুন। Level 10-এর পর Advanced প্রি-অর্ডার, ৩১ মার্চ ২০২৭-এর মধ্যে ডেলিভারি, দেরি হলে পুরো টাকা ফেরত।",
    whoTitle: "Gamlish কাদের জন্য?",
    whoItems: [
      "যাদের ইংরেজি একদম দুর্বল, গ্রামার ভয় পান",
      "যারা IELTS বা স্পিকিং শুরুর আগে শক্ত গ্রামার ভিত্তি চান",
      "বাংলা মিডিয়ামের শিক্ষার্থী, যারা সহজ বাংলায় শিখতে চান",
      "যারা নিজের সময়ে, মোবাইল থেকেই শিখতে চান",
    ],
    whoNote:
      "এটি সরাসরি কোনো Spoken English বা IELTS কোর্স নয়। এখানে কোনো লাইভ ক্লাস বা স্পিকিং প্র্যাকটিস নেই।",
    priceLabel: "GAMLISH: Advanced pre-order",
    priceOnce: "একবার",
    priceSub: "লেভেল 1-10 ফ্রি. লেভেল 11-21 প্রি-অর্ডার",
    priceItems: [
      "লেভেল 1-10 সম্পূর্ণ ফ্রি",
      "Level 10-এ Tense Graduation সার্টিফিকেট পথ",
      "লেভেল 11-21 Advanced (Band 7 বাক্য পথ): প্রি-অর্ডার, ৩১ মার্চ ২০২৭-এর মধ্যে ডেলিভারি, দেরি হলে পুরো টাকা ফেরত",
      "গেইম, প্র্যাকটিস, সাথে সাথে শুধরে নেওয়া",
      "পেমেন্ট bKash বা ব্যাংক ট্রান্সফারে (NPSB)",
    ],
    priceFine: "ফ্রি লেভেল দিয়েই শুরু করুন। Advanced আলাদা।",
    pricePlayFirst: "আগে একটু খেলে দেখুন",
    faqEyebrow: "প্রশ্ন ও উত্তর",
    faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
    faq: [
      {
        q: "Gamlish খেলে আমি কী শিখব?",
        a: "ইংরেজির শক্ত ভিত্তি। মোট ২১টি লেভেল। লেভেল ১-১০-এ বেসিক ইংরেজি আর পুরো tense system, শেষে Tense Graduation। লেভেল ১১-২১ Advanced (প্রি-অর্ডার, ৩১ মার্চ ২০২৭-এর মধ্যে ডেলিভারি, দেরি হলে পুরো টাকা ফেরত), যেখানে Band 7 মানের বাক্য গঠন শিখবেন। প্রতিটি লেভেলে ছোট নোট, তারপর প্র্যাকটিস গেইম।",
      },
      {
        q: "কী ফ্রি, কী পেইড?",
        a: "লেভেল ১-১০ সম্পূর্ণ ফ্রি, কোনো টাকা লাগবে না। লেভেল ১০ শেষ করার পর চাইলে Certificate + Advanced (লেভেল ১১-২১, প্রি-অর্ডার, ৩১ মার্চ ২০২৭-এর মধ্যে ডেলিভারি, দেরি হলে পুরো টাকা ফেরত) নিতে পারেন। অ্যাকাউন্ট খোলার প্রথম ৭ দিনে দাম ৳৫৯০, তারপর ৳৬৯০। শুধু সার্টিফিকেট নিলে ৳৫০০।",
      },
      {
        q: "টাকা দেওয়ার আগে দেখে নেওয়া যাবে?",
        a: "হ্যাঁ। পুরো ১০টি লেভেল ফ্রিতে খেলে দেখুন। ভালো লাগলে তবেই টাকা দেবেন।",
      },
      {
        q: "আমার ইংরেজি একদম দুর্বল, গ্রামারে ভয় পাই। আমি কি পারব?",
        a: "পারবেন। লেভেল 1 একদম শুরু থেকে, ছোট ছোট ধাপে। সব ব্যাখ্যা বাংলা ও ইংরেজিতে। নারায়ণগঞ্জের এক কওমি মাদ্রাসার ছাত্র আগে tense বুঝতেন না; প্রতিদিন খেলে এখন তিনি complex sentence পারেন।",
      },
      {
        q: "আমি কিছুটা পারি। শুরু থেকে করতে হবে?",
        a: "না। শুরুতে placement test দিন, আপনার জন্য আলাদা পথ তৈরি হবে। কোনো লেভেল আগেই জানলে ১০ প্রশ্নের test-out দিন, ৮টি ঠিক হলে লেভেলটি স্কিপ।",
      },
      {
        q: "YouTube ভিডিও বা ChatGPT তো আছেই। Gamlish কেন আলাদা?",
        a: "ভিডিও বোঝায়, কিন্তু অনুশীলন করায় না। Gamlish-এ নির্দিষ্ট পথ আছে, প্রতিটি নিয়ম গেইম খেলে অনুশীলন করতে হয়। ভুলগুলো আবার রিভিউতে ফিরে আসে, যাতে একই ভুল বারবার না হয়।",
      },
      {
        q: "এটা কি Spoken English বা IELTS কোর্স?",
        a: "এটা IELTS-এর আগের গ্রামার ভিত্তি, পূর্ণ IELTS কোর্স না। Reading, Listening বা Speaking কৌশল এখানে নেই, আর কোনো ব্যান্ড স্কোরের গ্যারান্টিও নেই। ওয়ান-টু-ওয়ান IELTS কোচিং চাইলে দেখুন ieltshabib.com।",
      },
      {
        q: "প্রতিদিন কতক্ষণ খেলতে হবে?",
        a: "মাত্র ৫ মিনিটের ডেইলি মিশন দিলেই streak চালু থাকে, আর সপ্তাহে ১ দিন মিস করলেও freeze দিয়ে বাঁচানো যায়। সময় থাকলে দিনে ২০-৩০ মিনিট খেলুন।",
      },
      {
        q: "সার্টিফিকেট পাব?",
        a: "হ্যাঁ। লেভেল ১০-এর Tense Graduation পাস করলে আপনার নামে সার্টিফিকেট তৈরি হয়। পেমেন্টের পর অফিশিয়াল PDF আনলক হয়, আর প্রতিটি সার্টিফিকেট gamlish.com/verify-এ যাচাই করা যায়।",
      },
      {
        q: "টাকা কীভাবে দেব?",
        a: "bKash-এ 01612098484 নম্বরে পাঠিয়ে TrxID দিন। অ্যাডমিন যাচাই করে আপনার অ্যাকাউন্ট আনলক করবেন।",
      },
      {
        q: "Advanced লেভেল কি এখনই খেলা যাবে?",
        a: "এখন এটা ফাউন্ডিং প্রি-অর্ডার। লেভেল ১১-২১ আসবে ৩১ মার্চ ২০২৭-এর মধ্যে। দেরি হলে পুরো টাকা ফেরত।",
      },
      {
        q: "ফোনে চলবে? অ্যাপ নামাতে হবে?",
        a: "কোনো অ্যাপ লাগবে না, ব্রাউজারেই চলে। চাইলে হোম স্ক্রিনে যোগ করুন (gamlish.com/download)। রিমাইন্ডার আসে আপনার পছন্দের সময়ে, কিন্তু রাতে আর জুম্মার সময় (শুক্রবার ১২-২টা) বন্ধ থাকে।",
      },
    ],
    faqHelp: "আরও প্রশ্ন আছে?",
    faqHelpLink: "WhatsApp-এ লিখুন: 01612098484",
    footerCtaTitle:
      "লেভেল 1-10 ফ্রি. গেইম খেলুন, ইংরেজি শিখুন! IELTS-এর আগে শক্ত ভিত্তি, সহজ বাংলায়।",
    footerProduct: "প্রোডাক্ট",
    footerSupport: "সহায়তা",
    footerFollow: "Gamlish-কে ফলো করুন",
    footerPlans: "প্ল্যান ও মূল্য",
    footerAbout: "আমাদের সম্পর্কে",
    footerLogin: "লগইন",
    footerTerms: "শর্তাবলি",
    footerPrivacy: "গোপনীয়তা",
    footerRights: "সকল অধিকার সংরক্ষিত।",
    footerDomain: "GAMLISH - The Game of English. www.gamlish.com",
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
      "Play games, learn English! Levels 1-10 are free for you. Start playing, then continue to Advanced if you want.",
    chips: [
      { strong: "Levels 1-10", text: " free" },
      { strong: "21", text: " organized levels" },
      { text: "Explained in simple Bangla" },
    ],
    ctaPrimary: "Find your level",
    ctaGhost: "Play a little",
    heroPlay: "Play the free levels on GAMLISH",
    heroLevel: "Test your level",
    ctaBuy: "Buy now",
    ctaTrust: "Levels 1-10 free. Google sign-in, then placement.",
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
      "Levels go from easy to hard. Levels 1-10 are free, then Advanced.",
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
        body: "Pass the test to unlock the next step. At Level 10, Tense Graduation, then Advanced if you want.",
      },
    ],
    levelPathLabel: "Roadmap of 21 levels",
    levelPathStartTitle: "Level 1",
    levelPathStartSub: "Free · Sentence Machine",
    levelPathEndTitle: "Level 21",
    levelPathEndSub: "Advanced · IELTS Final Pitch",
    levelPathNote:
      "Levels 1-10 are free for you. Play a little. Levels 11-21 are the paid Advanced path.",
    levelPathHint: "Hover or tap each dot · see the level name and what you will learn",
    levelPathFreeBadge: "Free",
    levelPathPaidBadge: "Advanced",
    levelPathLevelWord: "Level",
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
        neu: "21 organized levels · 1-10 free",
      },
      {
        old: "Coaching that costs thousands",
        neu: `Levels 1-10 free · Advanced ${TEST_LANDING_OFFER_PRICE}`,
      },
      {
        old: "No clear ending",
        neu: "Tense Graduation at Level 10",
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
    graduatesTitle: "They finished Gamlish",
    graduatesSub:
      "Real learners. Their graduation cards, full names, and a short message to the next student.",
    graduatesSeeMore: "Read the story",
    graduatesMessage: "A word for you",
    graduatesBefore: "Before",
    graduatesJourney: "How they learned",
    graduatesAfter: "Now",
    graduatesProgram: "GAMLISH: Tense Graduation",
    graduatesCertificate: "Verify certificate",
    graduatesVerified: "Verified graduate",
    graduatesYourTurn: "Now it is your turn",
    graduatesYourTurnBody:
      "Levels 1-10 are free for you. A strong English foundation. Play a little, then continue to Advanced if you want.",
    graduatesPrev: "Previous story",
    graduatesNext: "Next story",
    pricingEyebrow: "Pricing",
    pricingTitle: "Levels 1-10 free, Advanced separate",
    pricingSub:
      "Start on the free path. After Level 10, Advanced is a pre-order, delivery by 31 March 2027, full refund if late.",
    whoTitle: "Who is Gamlish for?",
    whoItems: [
      "Learners whose English is very weak and who are scared of grammar",
      "Learners who want a strong grammar base before IELTS or speaking",
      "Bangla medium students who want to learn in simple Bangla",
      "Learners who want to study on their own time, from a phone",
    ],
    whoNote:
      "This is not a direct Spoken English or IELTS course. There are no live classes or speaking practice here.",
    priceLabel: "GAMLISH: Advanced pre-order",
    priceOnce: "one time",
    priceSub: "Levels 1-10 free. Levels 11-21 pre-order",
    priceItems: [
      "Levels 1-10 completely free",
      "Tense Graduation certificate path at Level 10",
      "Levels 11-21 Advanced (Band 7 sentence path): pre-order, delivery by 31 March 2027, full refund if late",
      "Games, practice, instant correction",
      "Pay by bKash or bank transfer (NPSB)",
    ],
    priceFine: "Start with the free levels. Advanced is separate.",
    pricePlayFirst: "Play a little first",
    faqEyebrow: "Questions and answers",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What will I learn by playing Gamlish?",
        a: "A strong English foundation. 21 levels in total. Levels 1-10 cover basic English and the full tense system, ending with Tense Graduation. Levels 11-21 are Advanced, where you learn Band 7 style sentence building. Every level has a short note, then a practice game.",
      },
      {
        q: "What is free and what is paid?",
        a: "Levels 1-10 are completely free. No payment needed. After Level 10, you can take Certificate + Advanced (Levels 11-21). Within the first 7 days of opening an account the price is ৳590, then ৳690. Certificate only is ৳500.",
      },
      {
        q: "Can I try before I pay?",
        a: "Yes. Play all 10 free levels first. Pay only if you like it.",
      },
      {
        q: "My English is very weak and grammar scares me. Can I do this?",
        a: "Yes. Level 1 starts from the very beginning, in small steps. Every explanation is in Bangla and English. A Quomi madrasa student from Narayanganj could not understand tense before. He played every day and can now make complex sentences.",
      },
      {
        q: "I already know some English. Do I have to start from Level 1?",
        a: "No. Take the placement test first and we build a path for you. If you already know a level, take the 10-question test-out. Get 8 correct and you skip that level.",
      },
      {
        q: "YouTube and ChatGPT already exist. Why is Gamlish different?",
        a: "Videos explain, but they do not make you practise. Gamlish has a clear path. You practise every rule in a game. Mistakes come back in review so you do not repeat the same ones.",
      },
      {
        q: "Is this a Spoken English or IELTS course?",
        a: "This is the grammar foundation before IELTS, not a full IELTS course. There is no Reading, Listening, or Speaking strategy here, and no band-score guarantee. For one-to-one IELTS coaching, see ieltshabib.com.",
      },
      {
        q: "How long should I play each day?",
        a: "A 5-minute daily mission keeps your streak alive, and one miss a week can be saved with a freeze. If you have time, play 20-30 minutes a day.",
      },
      {
        q: "Will I get a certificate?",
        a: "Yes. Pass Tense Graduation at Level 10 and a certificate is created in your name. After payment the official PDF unlocks, and every certificate can be checked at gamlish.com/verify.",
      },
      {
        q: "How do I pay?",
        a: "Send money to bKash 01612098484 and submit your TrxID. An admin verifies it and unlocks your account.",
      },
      {
        q: "Can I play Advanced levels now?",
        a: "Levels 11-21 are a pre-order, delivery by 31 March 2027, full refund if late.",
      },
      {
        q: "Does it work on phone? Do I need an app?",
        a: "No app needed. It runs in the browser. You can add it to your home screen (gamlish.com/download). Reminders arrive at your preferred time, but stay off at night and during Jummah (Friday 12-2).",
      },
    ],
    faqHelp: "Have more questions?",
    faqHelpLink: "Message us on WhatsApp: 01612098484",
    footerCtaTitle:
      "Levels 1-10 free. Play games, learn English. A strong foundation before IELTS, in simple Bangla.",
    footerProduct: "Product",
    footerSupport: "Support",
    footerFollow: "Follow Gamlish",
    footerPlans: "Plans and pricing",
    footerAbout: "About us",
    footerLogin: "Log in",
    footerTerms: "Terms",
    footerPrivacy: "Privacy",
    footerRights: "All rights reserved.",
    footerDomain: "GAMLISH - The Game of English. www.gamlish.com",
  },
};
