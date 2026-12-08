import { PLAY_A_LITTLE } from "@/src/lib/play-cta";
import type { UiLocale } from "@/src/lib/ui-locale";

export const PRICING_PAGE_COPY: Record<
  UiLocale,
  {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly sub: string;
    readonly stats: readonly { readonly value: string; readonly label: string }[];
    readonly priceWas: string;
    readonly priceNow: string;
    readonly priceSave: (saveLabel: string) => string;
    readonly priceMeta: string;
    readonly cta: string;
    readonly ctaDemo: string;
    readonly legal: string;
    readonly includesTitle: string;
    readonly includes: readonly string[];
    readonly stepsTitle: string;
    readonly steps: readonly { readonly n: string; readonly text: string }[];
    readonly valueTitle: string;
    readonly valueItems: readonly {
      readonly title: string;
      readonly body: string;
    }[];
    readonly compareTitle: string;
    readonly compareOld: string;
    readonly compareNew: string;
    readonly compareRows: readonly { readonly old: string; readonly neu: string }[];
    readonly proofTitle: string;
    readonly proofSub: string;
    readonly stickyHint: string;
  }
> = {
  bn: {
    eyebrow: "GAMLISH · লেভেল 1-10 ফ্রি",
    headline: "লেভেল 1-10 ফ্রি,",
    headlineAccent: "Advanced 11-21 Founding মূল্যে",
    sub: "IELTS-এর আগে গ্রামার ঠিক করুন। Tense Graduation Certificate + Advanced 7 দিনের মধ্যে ৳590, তারপর ৳690। শুধু সার্টিফিকেট ৳500।",
    stats: [
      { value: "21", label: "লেভেল" },
      { value: "10", label: "ফ্রি লেভেল" },
      { value: "590", label: "Advanced ৳" },
    ],
    priceWas: "আগে",
    priceNow: "এখন",
    priceSave: (saveLabel) => `${saveLabel} সাশ্রয়`,
    priceMeta: "লেভেল 11-21 · Advanced · Founding মূল্য",
    cta: "Advanced আনলক করুন",
    ctaDemo: PLAY_A_LITTLE.bn,
    legal: "হিডেন চার্জ নেই। পেমেন্ট bKash 01612098484-এ। Advanced 31 March 2027-এর মধ্যে না পেলে পূর্ণ রিফান্ড।",
    includesTitle: "এই পেমেন্টে যা খুলবে",
    includes: [
      "Advanced লেভেল 11-21",
      "গেইম খেলে প্র্যাকটিস, সাথে সাথে শুধরে নেওয়া",
      "Tense Graduation Certificate",
      "লেভেল 1-10 ফ্রি, সাইন-আপ ছাড়াই শুরু করা যায়",
    ],
    stepsTitle: "পেমেন্ট 4 ধাপে",
    steps: [
      { n: "1", text: "bKash 01612098484-এ Send Money করুন" },
      { n: "2", text: "TrxID দিন" },
      { n: "3", text: "ফোন OTP দিয়ে ভেরিফাই করুন" },
      { n: "4", text: "সাবমিট করুন · অ্যাক্সেস খুলবে" },
    ],
    valueTitle: "এই পেমেন্টে আপনি কী পারবেন",
    valueItems: [
      {
        title: "বাক্যের ভিত",
        body: "বাংলা থেকে ইংরেজি word order, Subject, Verb, Be verb, Article।",
      },
      {
        title: "কাজ ও প্রশ্ন",
        body: "না বলা, প্রশ্ন করা, দৈনন্দিন tense ভুল না করে লেখা।",
      },
      {
        title: "সময় ঠিকমতো",
        body: "কখন কোন tense লাগে, Continuous আর Perfect আলাদা করে বোঝা।",
      },
      {
        title: "সার্টিফিকেট পর্যন্ত",
        body: "Voice, Narration, বড় বাক্য, তারপর Advanced লেভেল ও সার্টিফিকেট।",
      },
    ],
    compareTitle: "পারম্পরিক কোচিং vs GAMLISH",
    compareOld: "পুরনো নিয়ম",
    compareNew: "GAMLISH",
    compareRows: [
      { old: "হাজার হাজার টাকার কোচিং", neu: "একবারের পেমেন্ট, কোচিংয়ের চেয়ে অনেক কম" },
      { old: "বোরিং বই আর লম্বা লেকচার", neu: "গেইম খেলে শেখা" },
      { old: "কোনো পরিষ্কার শেষ নেই", neu: "21টি লেভেল, 1-10 ফ্রি" },
    ],
    proofTitle: "তারা GAMLISH শেষ করেছে",
    proofSub: "তিনজন আসল গ্র্যাজুয়েট। তাদের কথা পড়ুন, তারপর নিজে শুরু করুন।",
    stickyHint: "bKash · একবারের পেমেন্ট",
  },
  en: {
    eyebrow: "GAMLISH · Levels 1-10 free",
    headline: "Levels 1-10 free,",
    headlineAccent: "Advanced 11-21 at founding prices",
    sub: "Fix your grammar before IELTS. Tense Graduation Certificate + Advanced for ৳590 within 7 days, then ৳690. Certificate only ৳500.",
    stats: [
      { value: "21", label: "Levels" },
      { value: "10", label: "Free levels" },
      { value: "590", label: "Advanced ৳" },
    ],
    priceWas: "Was",
    priceNow: "Now",
    priceSave: (saveLabel) => `Save ${saveLabel}`,
    priceMeta: "Levels 11-21 · Advanced · Founding price",
    cta: "Unlock Advanced",
    ctaDemo: PLAY_A_LITTLE.en,
    legal: "No hidden fee. Pay with bKash 01612098484. Full refund if Advanced is not delivered by 31 March 2027.",
    includesTitle: "What this payment unlocks",
    includes: [
      "Advanced Levels 11-21",
      "Game practice with instant correction",
      "Tense Graduation Certificate",
      "Levels 1-10 are free, no sign-up needed to start",
    ],
    stepsTitle: "Pay in 4 steps",
    steps: [
      { n: "1", text: "Send Money to bKash 01612098484" },
      { n: "2", text: "Enter your TrxID" },
      { n: "3", text: "Verify your phone with OTP" },
      { n: "4", text: "Submit · access opens after verify" },
    ],
    valueTitle: "What this payment lets you do",
    valueItems: [
      {
        title: "Sentence foundation",
        body: "Bangla to English word order, subject, verb, Be verb, articles.",
      },
      {
        title: "Actions and questions",
        body: "Say no, ask questions, and write everyday tenses without mixing them up.",
      },
      {
        title: "Time, used right",
        body: "Know which tense to use. Continuous and Perfect stop feeling random.",
      },
      {
        title: "Through to a certificate",
        body: "Voice, narration, longer sentences, then Advanced levels and a certificate.",
      },
    ],
    compareTitle: "Old coaching vs GAMLISH",
    compareOld: "Old way",
    compareNew: "GAMLISH",
    compareRows: [
      { old: "Coaching that costs thousands", neu: "One payment, far less than coaching" },
      { old: "Boring books and long lectures", neu: "Learn by playing games" },
      { old: "No clear ending", neu: "21 levels, Levels 1-10 free" },
    ],
    proofTitle: "They finished GAMLISH",
    proofSub: "Three real graduates. Read their words, then start yours.",
    stickyHint: "bKash · admin approval",
  },
};