import type { GuestLandingLocale } from "@/src/lib/guest-landing-copy";
import {
  JOURNEY_LIST_PRICE_BDT,
  JOURNEY_OFFER_PRICE_BDT,
} from "@/src/lib/journey-prices";
import { PLAY_A_LITTLE } from "@/src/lib/play-cta";

/** One door: play the free levels right away as a guest; saving with Google comes after the first games. */
export const TEST_LANDING_PRIMARY_HREF = "/play";
export const TEST_LANDING_SECONDARY_HREF = "/play";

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
  /** Offer sentence appended to the answer only until `endsAt` (ms). */
  readonly timed?: { readonly text: string; readonly endsAt: number };
}

export interface TestLandingCopy {
  readonly testBanner: string;
  readonly navPrimary: string;
  readonly navDemo: string;
  readonly navFaq: string;
  readonly eyebrow: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly accentWords: readonly string[];
  readonly subheadline: string;
  readonly proofLine: string;
  readonly priceWas: string;
  readonly priceNow: string;
  readonly priceSave: string;
  readonly priceOff: string;
  readonly priceMeta: string;
  readonly ctaPrimary: string;
  readonly ctaTrust: string;
  readonly heroCompareAlt: string;
  readonly heroFoundationLabel: string;
  readonly heroCompareWithoutTitle: string;
  readonly heroCompareWithoutSub: string;
  readonly heroCompareWithTitle: string;
  readonly heroCompareWithSub: string;
  readonly stickyPrimary: string;
  readonly stickySecondary: string;
  readonly compareEyebrow: string;
  readonly compareTitle: string;
  readonly compareOld: string;
  readonly compareNew: string;
  readonly compareRows: readonly {
    readonly old: string;
    readonly neu: string;
  }[];
  readonly storiesEyebrow: string;
  readonly storiesTitle: string;
  readonly storiesSub: string;
  readonly playingNowEyebrow: string;
  readonly playingNowTitle: string;
  readonly playingNowSub: string;
  readonly playingNowLive: string;
  readonly playingNowHook: string;
  readonly playingNowPrev: string;
  readonly playingNowNext: string;
  readonly playingNowMissions: string;
  readonly playingNowReadMore: string;
  readonly playingNowReadLess: string;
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
  readonly offerEyebrow: string;
  readonly offerTitle: string;
  readonly offerRegular: string;
  readonly offerNow: string;
  readonly offerItems: readonly string[];
  readonly offerProof: string;
  readonly offerRisk: string;
  readonly offerCta: string;
  readonly footerCtaTitle: string;
  readonly faqTitle: string;
  readonly faq: readonly TestLandingFaqItem[];
}

export const TEST_LANDING_COPY: Record<GuestLandingLocale, TestLandingCopy> = {
  bn: {
    testBanner: "",
    navPrimary: PLAY_A_LITTLE.bn,
    navDemo: PLAY_A_LITTLE.bn,
    navFaq: "প্রশ্ন ও উত্তর",
    eyebrow: "GAMLISH - The Game of English",
    headlineLine1: "IELTS-এর আগে গ্রামার ঠিক করুন",
    headlineLine2: "গেইম খেলুন, ইংরেজি শিখুন!",
    accentWords: ["গেইম", "ইংরেজি"],
    subheadline: "লেভেল ১-১০ সম্পূর্ণ ফ্রি। বাংলা ও ইংরেজিতে, গেইম খেলে শিখুন।",
    proofLine:
      "শিক্ষার্থীরা ইতিমধ্যে এই গেইম খেলা শুরু করেছে। আপনিও এখনই শুরু করুন।",
    priceWas: "ফ্রি",
    priceNow: "পেইড",
    priceSave: "লেভেল ১-১০ ফ্রি",
    priceOff: "FREE",
    priceMeta: "২১টি লেভেল · ১-১০ ফ্রি · ১১-২১ পেইড",
    ctaPrimary: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    ctaTrust: "১ মিনিটে শুরু · লেভেল ১-১০ ফ্রি · সাইন আপ লাগবে না",
    heroCompareAlt:
      "GAMLISH ছাড়া ইংরেজি দুর্বল ভিত্তির উপর দাঁড়ায়। GAMLISH-এর সাথে একই ইংরেজি শক্ত ভিত্তির উপর মজবুত হয়।",
    heroFoundationLabel: "এখানে GAMLISH কাজ করে",
    heroCompareWithoutTitle: "GAMLISH ছাড়া",
    heroCompareWithoutSub: "দুর্বল ভিত্তি",
    heroCompareWithTitle: "GAMLISH নিয়ে",
    heroCompareWithSub: "শক্ত ভিত্তি",
    stickyPrimary: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    stickySecondary: PLAY_A_LITTLE.bn,
    compareEyebrow: "কেন GAMLISH",
    compareTitle: "গতানুগতিক ইংরেজি শেখা vs GAMLISH",
    compareOld: "পুরনো নিয়ম",
    compareNew: "GAMLISH",
    compareRows: [
      {
        old: "বোরিং বই আর লম্বা লেকচার",
        neu: "গেইম খেলে শেখা",
      },
      {
        old: "এলোমেলো কনটেন্ট, কোনো রোডম্যাপ নেই",
        neu: "২১টি সাজানো লেভেল, একটার পর একটা",
      },
      {
        old: "শুরুর আগেই বড় খরচ",
        neu: "লেভেল ১-১০ সম্পূর্ণ ফ্রি, লেভেল ১১-২১ পেইড",
      },
      {
        old: "কোর্সের কোনো পরিষ্কার শেষ নেই",
        neu: "লেভেল ১ থেকে ২১ পর্যন্ত পরিষ্কার যাত্রা",
      },
      {
        old: "শুধু দেখা বা মুখস্থ করা",
        neu: "লিখা, সাথে সাথে শুধরে নেওয়া, পরীক্ষা আর সার্টিফিকেট",
      },
    ],
    storiesEyebrow: "শিক্ষার্থীদের গল্প",
    storiesTitle: "তারা শেষ করেছে। এবার আপনার পালা।",
    storiesSub:
      "নিচে আসল গ্র্যাজুয়েটদের কথা আছে। GAMLISH শেষ করে তারা কী শিখেছে, সেটা পড়ুন।",
    playingNowEyebrow: "এখন খেলছে",
    playingNowTitle: "জার্নির ভিতর থেকে কয়েকটি কথা",
    playingNowSub:
      "Habib, Salman, Abbas আর Ambia উপরে গ্র্যাজুয়েট। এরা এখনো লেভেল খেলছে। সিলেক্টেড আসল ফিডব্যাক।",
    playingNowLive: "লাইভ",
    playingNowHook: "এরা এখন খেলছে। লেভেল ১-১০ ফ্রি, আজই শুরু করুন।",
    playingNowPrev: "আগের কথা",
    playingNowNext: "পরের কথা",
    playingNowMissions: "লেভেল",
    playingNowReadMore: "আরও পড়ুন",
    playingNowReadLess: "কম দেখুন",
    graduatesEyebrow: "গ্র্যাজুয়েট",
    graduatesTitle: "তারা GAMLISH শেষ করেছে",
    graduatesSub:
      "আসল শিক্ষার্থী। তাদের অভিনন্দন কার্ড, নাম, আর অন্য লার্নারদের জন্য ছোট বার্তা।",
    graduatesSeeMore: "পুরো গল্প",
    graduatesMessage: "আপনাকে তার কথা",
    graduatesBefore: "আগে",
    graduatesJourney: "কীভাবে শিখেছেন",
    graduatesAfter: "এখন",
    graduatesProgram: "GAMLISH",
    graduatesCertificate: "সার্টিফিকেট যাচাই করুন",
    graduatesVerified: "যাচাইকৃত গ্র্যাজুয়েট",
    graduatesYourTurn: "এবার আপনার পালা",
    graduatesYourTurnBody:
      "২১টি লেভেল। মজবুত ইংরেজি ভিত্তি। একই গেইম। লেভেল ১-১০ ফ্রি খেলে শুরু করুন।",
    graduatesPrev: "আগের গল্প",
    graduatesNext: "পরের গল্প",
    offerEyebrow: "ফ্রি শুরু",
    offerTitle: "GAMLISH - The Game of English",
    offerRegular: "লেভেল ১-১০ সম্পূর্ণ ফ্রি",
    offerNow: "লেভেল ১১-২১ পেইড",
    offerItems: [
      "২১টি লেভেল, একটার পর একটা",
      "লেভেল ১-১০ সম্পূর্ণ ফ্রি",
      "লেভেল ১১-২১ পেইড, bKash-এ পেমেন্ট",
      "গেইম, প্র্যাকটিস, সাথে সাথে শুধরে নেওয়া",
      "বাংলা ও ইংরেজিতে শেখা",
    ],
    offerProof:
      "শিক্ষার্থীরা ইতিমধ্যে এই গেইম খেলা শুরু করেছে। আপনিও এখনই শুরু করুন।",
    offerRisk:
      "হিডেন চার্জ নেই। পেইড লেভেলের পেমেন্ট bKash-এ: 01612098484।",
    offerCta: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    footerCtaTitle: "GAMLISH-এ ফ্রি লেভেল খেলুন",
    faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
    faq: [
      {
        q: "GAMLISH করে আমার আসলে কী লাভ হবে? আমি ঠিক কী শিখব এখানে?",
        a: "এখানে আপনি ইংরেজি গ্রামারের মূল ভিত্তি শিখবেন, যা সঠিক ইংরেজি লেখা এবং কথা বলার জন্য দরকার। Subject থেকে শুরু করে Voice আর Narration পর্যন্ত দরকারি সব গ্রামার টপিক ২১টি লেভেলে সহজ থেকে কঠিন করে সাজানো। লেভেল ১-১০ সম্পূর্ণ ফ্রি, লেভেল ১১-২১ পেইড। বাংলা ও ইংরেজিতে গেইম খেলে শেখা যায়।",
      },
      {
        q: "আমার ইংরেজি একদম দুর্বল, গ্রামার ভয় পাই। আমি কি পারব?",
        a: "অবশ্যই পারবেন। গেইমটি একদম বেসিক থেকেই শুরু হয়েছে, তাই ভয় পাওয়ার কিছু নেই। শুরুর লেভেলগুলোতে Subject, Number, Person এবং Word Order-এর মতো সহজ বিষয়গুলো সহজ বাংলায় বোঝানো হয়। প্রতিটি লেসনের পর গেইম খেলে প্র্যাকটিস করবেন এবং ভুল হলে সাথে সাথে কারণ জানতে পারবেন।",
      },
      {
        q: "ইউটিউবে ফ্রি ভিডিও বা ChatGPT তো আছেই, তাহলে GAMLISH কেন আলাদা?",
        a: "ইউটিউবে হাজারো ভিডিও বা ChatGPT-তে সব উত্তর থাকলেও, কোথা থেকে শেখা শুরু করবেন তা বোঝা কঠিন। GAMLISH-এ আপনি হারিয়ে যাবেন না। এখানে লেভেলগুলো একদম সহজ থেকে কঠিনে ধাপে ধাপে সাজানো। প্রতিটি টপিকে আপনি লেসন পড়বেন, গেইমে প্র্যাকটিস করবেন এবং টেস্ট দিয়ে পরের ধাপে যাবেন।",
      },
      {
        q: "এটা কি Spoken English বা IELTS কোর্স?",
        a: "না, এটি সরাসরি কোনো Spoken English বা IELTS কোর্স নয়। এখানে কোনো লাইভ ক্লাস বা স্পিকিং প্র্যাকটিস নেই। তবে স্পিকিং বা IELTS শুরু করার আগে নির্ভুল বাক্য তৈরির যে শক্ত গ্রামার ভিত্তি আপনার দরকার, GAMLISH ঠিক সেটাই তৈরি করে দেবে।",
      },
      {
        q: "প্রতিদিন কত সময় দিতে হবে?",
        a: "কোনো নির্দিষ্ট ক্লাসের সময় নেই। মোবাইল বা কম্পিউটার থেকে নিজের সুবিধামতো শিখবেন। প্রতিদিন অল্প সময় দিয়ে একটি করে লেভেল খেললেও ভালোভাবে এগোতে পারবেন।",
      },
      {
        q: "টাকা দেওয়ার আগে ফ্রিতে দেখা যাবে? কোন লেভেল ফ্রি, কোনটা পেইড?",
        a: "হ্যাঁ। লেভেল ১ থেকে ১০ সম্পূর্ণ ফ্রি। এগুলো খেলতে কোনো টাকা লাগবে না। লেভেল ১১ থেকে ২১ পেইড। পেইড লেভেলের পেমেন্ট bKash-এ করতে হয়: 01612098484।",
      },
    ],
  },
  en: {
    testBanner: "",
    navPrimary: PLAY_A_LITTLE.en,
    navDemo: PLAY_A_LITTLE.en,
    navFaq: "FAQ",
    eyebrow: "GAMLISH - The Game of English",
    headlineLine1: "Fix grammar before IELTS",
    headlineLine2: "Play games, learn English!",
    accentWords: ["Play games", "English"],
    subheadline: "Levels 1-10 free. Learn in Bangla and English by playing games.",
    proofLine: "Students have already started playing this game. Start now.",
    priceWas: "Free",
    priceNow: "Paid",
    priceSave: "Levels 1-10 free",
    priceOff: "FREE",
    priceMeta: "21 levels · 1-10 free · 11-21 paid",
    ctaPrimary: "Play the free levels on Gamlish",
    ctaTrust: "Start in 1 minute · levels 1-10 free · no signup needed",
    heroCompareAlt:
      "Your English without GAMLISH stands on a weak foundation. With GAMLISH, the same English stands on a strong foundation.",
    heroFoundationLabel: "GAMLISH works here",
    heroCompareWithoutTitle: "Without GAMLISH",
    heroCompareWithoutSub: "Weak foundation",
    heroCompareWithTitle: "With GAMLISH",
    heroCompareWithSub: "Strong foundation",
    stickyPrimary: "Play the free levels on Gamlish",
    stickySecondary: PLAY_A_LITTLE.en,
    compareEyebrow: "Why GAMLISH",
    compareTitle: "Traditional English learning vs GAMLISH",
    compareOld: "Old way",
    compareNew: "GAMLISH",
    compareRows: [
      {
        old: "Boring books and long lectures",
        neu: "Learn by playing games",
      },
      {
        old: "Random content with no roadmap",
        neu: "21 organized levels, one after another",
      },
      {
        old: "Big costs before you even start",
        neu: "Levels 1-10 completely free, levels 11-21 paid",
      },
      {
        old: "No clear ending",
        neu: "A clear journey from level 1 to level 21",
      },
      {
        old: "Watching or memorizing only",
        neu: "Write, get instant correction, take exams, earn a certificate",
      },
    ],
    storiesEyebrow: "Learner stories",
    storiesTitle: "They finished. Your turn is next.",
    storiesSub:
      "These are real graduates. Read what they learned from GAMLISH.",
    playingNowEyebrow: "Playing now",
    playingNowTitle: "A few voices from inside the journey",
    playingNowSub:
      "Habib, Salman, Abbas and Ambia are the graduates above. These learners are still in the levels. Selected real feedback.",
    playingNowLive: "Live",
    playingNowHook: "They are playing now. Levels 1-10 are free, start today.",
    playingNowPrev: "Previous voice",
    playingNowNext: "Next voice",
    playingNowMissions: "levels",
    playingNowReadMore: "Read more",
    playingNowReadLess: "Show less",
    graduatesEyebrow: "Graduates",
    graduatesTitle: "They finished GAMLISH",
    graduatesSub:
      "Real learners. Their graduation cards, full names, and a short message to the next student.",
    graduatesSeeMore: "Read the story",
    graduatesMessage: "A word for you",
    graduatesBefore: "Before",
    graduatesJourney: "How they learned",
    graduatesAfter: "Now",
    graduatesProgram: "GAMLISH",
    graduatesCertificate: "Verify certificate",
    graduatesVerified: "Verified graduate",
    graduatesYourTurn: "Now it is your turn",
    graduatesYourTurnBody:
      "21 levels. A strong English foundation. The same game. Start by playing levels 1-10 free.",
    graduatesPrev: "Previous story",
    graduatesNext: "Next story",
    offerEyebrow: "Free to start",
    offerTitle: "GAMLISH - The Game of English",
    offerRegular: "Levels 1-10 completely free",
    offerNow: "Levels 11-21 paid",
    offerItems: [
      "21 levels, one after another",
      "Levels 1-10 completely free",
      "Levels 11-21 paid, pay with bKash",
      "Games, practice, instant correction",
      "Learn in Bangla and English",
    ],
    offerProof: "Students have already started playing this game. Start now.",
    offerRisk: "No hidden fee. Pay for paid levels with bKash: 01612098484.",
    offerCta: "Play the free levels on Gamlish",
    footerCtaTitle: "Play the free levels on Gamlish",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What will I actually gain from GAMLISH? What exactly will I learn?",
        a: "You learn the grammar foundation for writing and speaking English correctly. All the important grammar topics, from Subject to Voice and Narration, are arranged from easy to hard across 21 levels. Levels 1-10 are completely free and levels 11-21 are paid. You learn by playing games, in Bangla and English.",
      },
      {
        q: "My English is very weak and grammar scares me. Can I do this?",
        a: "Absolutely. The game starts from the absolute basics, so there is nothing to fear. In the early levels, we explain simple topics like Subject, Number, Person, and Word Order in easy Bangla. After each lesson, you practise by playing a game and instantly see the reason for any mistake.",
      },
      {
        q: "There are free YouTube videos and ChatGPT, so why is GAMLISH different?",
        a: "YouTube has lots of videos and ChatGPT can give answers, but finding a proper step-by-step learning path is hard. On GAMLISH, you will never feel lost. The levels are arranged step by step from easy to hard. You read a lesson, practise in a game, and take a test to unlock the next step.",
      },
      {
        q: "Is this a spoken English or IELTS course?",
        a: "No, this is not a direct spoken English or IELTS course. There are no live classes or speaking practice sessions. But GAMLISH builds the strong grammar foundation you need to make correct sentences before you start speaking practice or IELTS preparation.",
      },
      {
        q: "How much time do I need each day?",
        a: "There is no fixed class time. Learn on your phone or computer whenever it suits you. Playing one level a day, even for a short time, keeps you moving well.",
      },
      {
        q: "Can I try it free before paying? Which levels are free and which are paid?",
        a: "Yes. Levels 1 to 10 are completely free, with no payment needed. Levels 11 to 21 are paid. Payment for the paid levels is made by bKash: 01612098484.",
      },
    ],
  },
};
