import type { Bilingual } from "@/src/features/chat-lesson/types";
import { PLAY_A_LITTLE } from "@/src/lib/play-cta";

/** Learner-facing copy for onboarding, photo, profile and payment. `{name}` is filled per learner. */
export const LEARNER_UI = {
  hello: {
    en: "Hello! Welcome to **Gamlish**. Before we start, I would love to know you a little.",
    bn: "হ্যালো! **Gamlish**-এ আপনাকে স্বাগতম। শুরু করার আগে আপনার সম্পর্কে একটু জানতে চাই।",
  },
  askNameEn: {
    en: "What should I call you? Please type your **nickname in English** letters.",
    bn: "আপনাকে কী নামে ডাকব? আপনার **ডাকনাম ইংরেজি অক্ষরে** লিখুন।",
  },
  askNameBn: {
    en: "Now please type the same **nickname in Bangla** letters.",
    bn: "এবার একই **ডাকনাম বাংলা অক্ষরে** লিখুন।",
  },
  askAddress: {
    en: "Should I call you **Bhaiya** or **Apu**?",
    bn: "আপনাকে কি **ভাইয়া** বলে ডাকব, নাকি **আপু**?",
  },
  bhaiya: { en: "Bhaiya (ভাইয়া)", bn: "ভাইয়া (Bhaiya)" },
  apu: { en: "Apu (আপু)", bn: "আপু (Apu)" },
  askPlace: {
    en: "Nice to meet you, {name}! Which **district** do you live in?",
    bn: "পরিচিত হয়ে ভালো লাগল, {name}! আপনি কোন **জেলায়** থাকেন?",
  },
  searchDistrict: { en: "Search your district", bn: "আপনার জেলা খুঁজুন" },
  outsideBd: { en: "I live outside Bangladesh", bn: "আমি বাংলাদেশের বাইরে থাকি" },
  askCountry: {
    en: "Which **country** do you live in?",
    bn: "আপনি কোন **দেশে** থাকেন?",
  },
  countryPlaceholder: { en: "Type your country", bn: "দেশের নাম লিখুন" },
  backToDistricts: { en: "Back to districts", bn: "জেলার তালিকায় ফিরুন" },
  done: {
    en: "Thank you, {name}! Now let's start learning together.",
    bn: "ধন্যবাদ, {name}! চলুন, এবার একসঙ্গে শেখা শুরু করি।",
  },
  saving: { en: "Saving...", bn: "সেভ হচ্ছে..." },
  saveFailed: { en: "That did not save. Please try again.", bn: "সেভ হয়নি। আবার চেষ্টা করুন।" },
  send: { en: "Send", bn: "পাঠান" },
  typeEnglishLetters: { en: "Please use English letters (A to Z).", bn: "ইংরেজি অক্ষর (A থেকে Z) ব্যবহার করুন।" },
  typeBanglaLetters: { en: "Please use Bangla letters.", bn: "বাংলা অক্ষর ব্যবহার করুন।" },
  nameEnPlaceholder: { en: "e.g. Abdullah", bn: "যেমন: Abdullah" },
  nameBnPlaceholder: { en: "e.g. রহিম", bn: "যেমন: রহিম" },
  replyCallMe: { en: "You should call me", bn: "আমাকে ডাকবেন" },
  replyCallMeBn: { en: "In Bangla, call me", bn: "বাংলায় আমাকে ডাকবেন" },
  replyLiveIn: { en: "I live in", bn: "আমি থাকি" },
  callMeName: (name: string): Bilingual => ({ en: `Call me ${name}`, bn: `আমাকে ${name} ডাকবেন` }),
  callMeBhaiya: { en: "Call me Bhaiya", bn: "আমাকে ভাইয়া ডাকবেন" },
  callMeApu: { en: "Call me Apu", bn: "আমাকে আপু ডাকবেন" },
  pickOne: { en: "Pick one", bn: "একটি বেছে নিন" },
  continueLesson: { en: "Start the lesson", bn: "লেসন শুরু করুন" },

  photoTitle: { en: "Wow, {name}!", bn: "দারুণ, {name}!" },
  photoBody: {
    en: "You passed your first game. Add your photo so I can see you while we learn together!",
    bn: "আপনি প্রথম গেইমটি পাস করেছেন। একটি ছবি দিন, যাতে একসঙ্গে শেখার সময় আমি আপনাকে দেখতে পাই!",
  },
  choosePhoto: { en: "Choose a photo", bn: "ছবি বেছে নিন" },
  changePhoto: { en: "Change photo", bn: "ছবি বদলান" },
  later: { en: "Later", bn: "পরে" },
  uploading: { en: "Uploading...", bn: "আপলোড হচ্ছে..." },
  photoSaved: { en: "Looking great, {name}!", bn: "খুব সুন্দর লাগছে, {name}!" },
  photoFailed: { en: "That photo did not upload. Please try another one.", bn: "ছবিটি আপলোড হয়নি। অন্য একটি চেষ্টা করুন।" },

  profileOpen: { en: "Open your profile", bn: "আপনার প্রোফাইল দেখুন" },
  profileLearner: { en: "Gamlish learner", bn: "Gamlish শিক্ষার্থী" },
  level: { en: "Level", bn: "লেভেল" },
  nowLearning: { en: "Now learning", bn: "এখন শিখছেন" },
  stopOf: (index: number, total: number) => ({ en: `Stop ${index} of ${total}`, bn: `ধাপ ${index} / ${total}` }),
  levelComplete: { en: "Level complete!", bn: "লেভেল শেষ!" },
  levelCompleteSub: { en: "Every stop is done.", bn: "সব ধাপ শেষ হয়েছে।" },
  lessons: { en: "Lessons", bn: "লেসন" },
  games: { en: "Games", bn: "গেইম" },
  finalTest: { en: "Final Test", bn: "ফাইনাল টেস্ট" },
  notYet: { en: "Not yet", bn: "এখনো নয়" },
  editDetails: { en: "Edit details", bn: "তথ্য বদলান" },
  save: { en: "Save", bn: "সেভ করুন" },
  cancel: { en: "Cancel", bn: "বাতিল" },
  close: { en: "Close", bn: "বন্ধ করুন" },
  outsideBdShort: { en: "Outside Bangladesh", bn: "বাংলাদেশের বাইরে" },
  nameEnLabel: { en: "Nickname (English)", bn: "ডাকনাম (ইংরেজি)" },
  nameBnLabel: { en: "Nickname (Bangla)", bn: "ডাকনাম (বাংলা)" },
  callMeLabel: { en: "Call me", bn: "আমাকে ডাকবেন" },
  callMeRequired: {
    en: "Choose Bhaiya (male) or Apu (female). Examples stay with your group.",
    bn: "ভাইয়া (ছেলে) বা আপু (মেয়ে) বেছে নিন। উদাহরণ আপনার গ্রুপের মতো থাকবে।",
  },
  callMeConfirm: {
    en: "I confirm this is true information.",
    bn: "আমি নিশ্চিত করছি এটি সত্য তথ্য।",
  },
  callMeConfirmNeeded: {
    en: "Tick the confirmation to save Bhaiya or Apu.",
    bn: "ভাইয়া বা আপু সেভ করতে নিশ্চিতকরণে টিক দিন।",
  },
  districtLabel: { en: "District", bn: "জেলা" },
  countryLabel: { en: "Country", bn: "দেশ" },

  paywallTitle: { en: "{name}, the rest of Level 1 is waiting!", bn: "{name}, লেভেল 1-এর বাকি অংশ অপেক্ষা করছে!" },
  paywallBody: {
    en: "You finished the free part. Unlock the full game to continue with Person, Verb, Object, Word Order and the Final Test.",
    bn: "আপনি ফ্রি অংশ শেষ করেছেন। Person, Verb, Object, Word Order আর ফাইনাল টেস্ট চালিয়ে যেতে পুরো গেইম আনলক করুন।",
  },
  paywallCta: { en: "Unlock the full game", bn: "পুরো গেইম আনলক করুন" },

  /** Shown only when this account continued from the free Subject taste. */
  demoContinueTitle: {
    en: "You already tried this note in the free demo.",
    bn: "ফ্রি ডেমোতে এই নোটটি আপনি আগেই দেখেছেন।",
  },
  demoContinueBody: {
    en: "Continue for new practice. Different questions are waiting.",
    bn: "এগোন নতুন প্র্যাকটিসের জন্য। নতুন প্রশ্ন অপেক্ষা করছে।",
  },
  demoContinueCta: { en: "Continue", bn: "চালিয়ে যান" },

  notOpenTitle: { en: "Coming soon", bn: "শিগগিরই আসছে" },
  notOpenBody: {
    en: "The new Mission 1 is not open for your account yet.",
    bn: "নতুন মিশন 1 এখনো আপনার অ্যাকাউন্টের জন্য খোলা হয়নি।",
  },
  backToGame: { en: "All levels", bn: "সব লেভেল" },
  loadFailed: { en: "Could not load Mission 1. Please try again.", bn: "মিশন 1 লোড হয়নি। আবার চেষ্টা করুন।" },
  retry: { en: "Try again", bn: "আবার চেষ্টা করুন" },
} as const;

/** Double Duration (until 30 November 11:59 PM, Dhaka), the lock after Person Game 1, and payment approved. */
export const OFFER_UI = {
  name: { en: "Double Duration", bn: "ডাবল ডিউরেশন" },
  headline: { en: "90 days instead of 45", bn: "45 দিনের বদলে 90 দিন" },
  priceLine: (price: number): Bilingual => ({
    en: `Pay ৳${price} once. Normally 45 days, now 90.`,
    bn: `একবার ৳${price} দিন। সাধারণত 45 দিন, এখন 90 দিন।`,
  }),
  badgeLine: {
    en: "Plus a lifetime **Legacy Learner** badge on your profile.",
    bn: "সঙ্গে প্রোফাইলে চিরদিনের **Legacy Learner** ব্যাজ।",
  },
  startLine: {
    en: "Play the full Level 1 right away. Your 90 days are counted from 30 November.",
    bn: "এখনই পুরো লেভেল 1 খেলুন। আপনার 90 দিন গোনা হবে 30 নভেম্বর থেকে।",
  },
  deadline: (daysLeft: number): Bilingual =>
    daysLeft <= 1
      ? { en: "Last day · the offer ends tonight at 11:59 PM", bn: "আজই শেষ দিন · অফার শেষ রাত 11:59-এ" }
      : { en: `Offer ends on 30 November · ${daysLeft} days left`, bn: `অফার শেষ 30 নভেম্বর · আর ${daysLeft} দিন বাকি` },
  cta: { en: "Get Double Duration", bn: "ডাবল ডিউরেশন নিন" },
  notNow: { en: "Continue free steps first", bn: "আগে ফ্রি ধাপগুলো শেষ করি" },

  standardHeadline: (price: number, days: number): Bilingual => ({ en: `৳${price} for ${days} days`, bn: `৳${price}-এ ${days} দিন` }),
  standardLine: (days: number): Bilingual => ({
    en: `Unlock all of Level 1, the Final Test and every new level. Your ${days} days start the day we approve your payment.`,
    bn: `পুরো লেভেল 1, ফাইনাল টেস্ট আর প্রতিটি নতুন লেভেল খুলুন। পেমেন্ট অনুমোদনের দিন থেকে আপনার ${days} দিন শুরু হবে।`,
  }),
  standardCta: { en: "Unlock the full game", bn: "পুরো গেইম আনলক করুন" },
  legacyDeadline: {
    en: "Legacy Learner badge until 31 December",
    bn: "Legacy Learner ব্যাজ 31 ডিসেম্বর পর্যন্ত",
  },

  welcomeKicker: {
    en: "Keep going · unlock with ৳1590 for 90 days + Legacy Learner",
    bn: "চালিয়ে যান · ৳1590-এ 90 দিন + Legacy Learner",
  },
  reminderKicker: { en: "You finished Number!", bn: "Number শেষ করেছেন!" },

  lockWonTitle: { en: "You won Person Game 1!", bn: "Person গেইম 1 জিতেছেন!" },
  lockTitle: { en: "This part is in the full game", bn: "এই অংশটি পুরো গেইমে আছে" },
  lockLine: {
    en: "Unlock the rest of Level 1, the Final Test and your certificate.",
    bn: "লেভেল 1-এর বাকি গেইম, ফাইনাল টেস্ট আর সার্টিফিকেট খুলুন।",
  },
  payAndContinue: { en: "Pay and continue", bn: "পেমেন্ট করে চালিয়ে যান" },
  replayFree: { en: "Replay free games", bn: "ফ্রি গেইম আবার খেলি" },

  approvedTitle: { en: "Payment approved!", bn: "পেমেন্ট অনুমোদিত হয়েছে!" },
  approvedLegacy: {
    en: "Welcome, Legacy Learner. Everything in Level 1 is open now.",
    bn: "স্বাগতম, Legacy Learner। লেভেল 1-এর সবকিছু এখন খোলা।",
  },
  approvedPlain: { en: "Everything in Level 1 is open now.", bn: "লেভেল 1-এর সবকিছু এখন খোলা।" },
  letsGo: { en: "Let's play", bn: "চলুন খেলি" },
} as const;

/** The permanent badge for v2 payments sent in 2026 and learners who paid before v2. */
export const LEGACY_BADGE = {
  name: "Legacy Learner",
  caption: { en: "Early Gamlish learner · 2026", bn: "Gamlish-এর শুরুর দিকের শিক্ষার্থী · 2026" },
} as const;

/** The one Legacy Learner message, shown wherever the badge is tapped. */
export const LEGACY_UI = {
  holderTitle: { en: "You are a Legacy Learner 👑", bn: "আপনি একজন Legacy Learner 👑" },
  pendingTitle: { en: "Legacy Learner (in progress) 👑", bn: "Legacy Learner (চলমান) 👑" },
  pendingLine: (date: string): Bilingual => ({
    en: `Finish all 21 levels of Fundamental English by ${date} to keep this badge forever. If you don't finish, the badge goes away.`,
    bn: `ব্যাজটি স্থায়ী করতে ${date}-এর মধ্যে Fundamental English-এর 21টি লেভেল শেষ করুন। শেষ না করলে ব্যাজটি চলে যাবে।`,
  }),
  offerTitle: { en: "Become a Legacy Learner 👑", bn: "Legacy Learner হোন 👑" },
  offerLine: {
    en: "Only until 31 December 2026. After that, this badge is gone for good.",
    bn: "শুধু 31 ডিসেম্বর 2026 পর্যন্ত। এরপর এই ব্যাজ আর কখনো পাওয়া যাবে না।",
  },
  infoTitle: { en: "What is Legacy Learner? 👑", bn: "Legacy Learner কী? 👑" },
  infoLine: {
    en: "A special badge for learners who joined Gamlish early and finish Fundamental English.",
    bn: "শুরুর দিকে Gamlish-এ যোগ দিয়ে Fundamental English শেষ করা শিক্ষার্থীদের বিশেষ ব্যাজ।",
  },
  closedLine: {
    en: "The Legacy Learner badge closed on 31 December 2026.",
    bn: "Legacy Learner ব্যাজ 31 ডিসেম্বর 2026-এ বন্ধ হয়ে গেছে।",
  },
  benefits: [
    {
      en: "Finish all 21 levels in time and keep the Legacy Learner badge on your profile forever",
      bn: "সব 21টি লেভেল সময়মতো শেষ করলে প্রোফাইলে চিরদিনের Legacy Learner ব্যাজ",
    },
    {
      en: "Every new Gamlish course free once: Reading, Listening, Speaking and Writing, always the latest version",
      bn: "Gamlish-এর প্রতিটি নতুন কোর্স একবার ফ্রি: Reading, Listening, Speaking আর Writing, সবসময় সর্বশেষ ভার্সন",
    },
    {
      en: "Each course is free for a fixed time from the day you start it",
      bn: "প্রতিটি কোর্স শুরুর দিন থেকে নির্দিষ্ট সময় পর্যন্ত ফ্রি",
    },
  ] as readonly Bilingual[],
  pay: { en: "Pay and become a Legacy Learner", bn: "পেমেন্ট করে Legacy Learner হোন" },
  getToo: { en: "Get it too", bn: "আপনিও নিন" },
  startFree: { en: "Start for free", bn: "ফ্রিতে শুরু করুন" },
  keepPlaying: { en: "Keep playing", bn: "খেলা চালিয়ে যান" },
  getBadge: { en: "Get Legacy Learner", bn: "Legacy Learner নিন" },
  close: { en: "Close", bn: "বন্ধ করুন" },
} as const;

const LEGACY_PERK: Bilingual = {
  en: "Legacy Learner badge on your profile, forever",
  bn: "আপনার প্রোফাইলে Legacy Learner ব্যাজ, সবসময়ের জন্য",
};

const HONEST_DOUBLE: Bilingual = {
  en: "Honest note: Gamlish v2 is still being built. Level 1 is ready now. Level 2 opens after 20 November, and new levels keep coming as we finish them.",
  bn: "সত্যি কথা: Gamlish v2 এখনো তৈরি হচ্ছে। লেভেল 1 এখন রেডি। লেভেল 2 খুলবে 20 নভেম্বরের পর, আর বাকি লেভেলগুলো তৈরি হলেই পেয়ে যাবেন।",
};
const HONEST_STANDARD: Bilingual = {
  en: "Honest note: Gamlish v2 is still being built. New levels arrive as we finish them, and your access includes every level we release.",
  bn: "সত্যি কথা: Gamlish v2 এখনো তৈরি হচ্ছে। নতুন লেভেল তৈরি হলেই আসবে, আর আপনার মেয়াদে যত লেভেল আসবে সব পাবেন।",
};

/** In-chat payment. `{name}` is filled per learner. Fixed price, no discounts. */
export const PAY_UI = {
  trialDone: {
    en: "{name}, you won **Person Game 1**! That was the free part: **Subject**, **Number** and the first Person game.",
    bn: "{name}, আপনি **Person গেইম 1** জিতেছেন! ফ্রি অংশ এখানেই শেষ: **Subject**, **Number** আর Person-এর প্রথম গেইম।",
  },
  hello: {
    en: "{name}, here is how to unlock the full game.",
    bn: "{name}, পুরো গেইম কীভাবে আনলক করবেন, দেখে নিন।",
  },
  ifYouLike: {
    en: "Unlock the full game to keep going: the rest of **Person**, then **Verb, Object, Word Order** and the **Level 1 Final Test**.",
    bn: "পুরো গেইম আনলক করে এগিয়ে চলুন: **Person**-এর বাকি অংশ, তারপর **Verb, Object, Word Order** আর **লেভেল 1 ফাইনাল টেস্ট**।",
  },
  priceTitle: (price: number, days: number): Bilingual => ({
    en: `${price} BDT · ${days} days`,
    bn: `${price} টাকা · ${days} দিন`,
  }),
  noDiscount: { en: "Fixed price · no discount", bn: "নির্ধারিত দাম · কোনো ছাড় নেই" },
  perks: [
    { en: "Every English grammar topic we release during your access", bn: "আপনার মেয়াদের মধ্যে আমরা যত ইংরেজি গ্রামার টপিক আনব, সব" },
    { en: "Ask us any English grammar question", bn: "ইংরেজি গ্রামার নিয়ে যেকোনো প্রশ্ন আমাদের করতে পারবেন" },
  ] as const,
  doublePerks: [OFFER_UI.startLine, LEGACY_PERK] as const,
  legacyPerk: LEGACY_PERK,
  honestNotes: [HONEST_DOUBLE, HONEST_STANDARD] as readonly Bilingual[],
  honest: (double: boolean): Bilingual => (double ? HONEST_DOUBLE : HONEST_STANDARD),
  urgency: {
    en: "Double Duration ends on 30 November at 11:59 PM. From 1 December, ৳1590 gets 45 days instead of 90.",
    bn: "ডাবল ডিউরেশন শেষ হবে 30 নভেম্বর রাত 11:59-এ। 1 ডিসেম্বর থেকে ৳1590-এ মিলবে 90 দিনের বদলে 45 দিন।",
  },
  legacyUrgency: {
    en: "The **Legacy Learner** badge is only for learners who join by 31 December 2026. From 1 January, it is gone for good.",
    bn: "**Legacy Learner** ব্যাজ শুধু 31 ডিসেম্বর 2026-এর মধ্যে যুক্ত হওয়া শিক্ষার্থীদের জন্য। 1 জানুয়ারি থেকে এটি আর পাওয়া যাবে না।",
  },
  askMethod: { en: "How would you like to pay?", bn: "কীভাবে পেমেন্ট করবেন?" },
  bkash: { en: "bKash", bn: "বিকাশ" },
  bank: { en: "Bank transfer (NPSB)", bn: "ব্যাংক ট্রান্সফার (NPSB)" },
  askUs: { en: "Ask us on WhatsApp", bn: "WhatsApp-এ জিজ্ঞেস করুন" },
  messageUs: { en: "Message us on WhatsApp", bn: "WhatsApp-এ মেসেজ দিন" },

  bkashSteps: (price: number): Bilingual => ({
    en: `Open bKash, choose **Send Money**, and send **${price} BDT** to this number:`,
    bn: `bKash অ্যাপে **Send Money** বেছে নিন, তারপর এই নম্বরে **${price} টাকা** পাঠান:`,
  }),
  bkashThen: {
    en: "Then type the bKash number you sent from and the **Transaction ID (TrxID)** from the bKash message.",
    bn: "তারপর যে bKash নম্বর থেকে পাঠিয়েছেন সেটি আর bKash মেসেজের **Transaction ID (TrxID)** লিখুন।",
  },
  bkashMissing: {
    en: "The bKash number is being updated. Please message us on WhatsApp and we will help you right away.",
    bn: "bKash নম্বরটি আপডেট হচ্ছে। WhatsApp-এ মেসেজ দিন, আমরা সাথে সাথে সাহায্য করব।",
  },
  senderLabel: { en: "Your bKash number", bn: "আপনার bKash নম্বর" },
  senderPlaceholder: { en: "01XXXXXXXXX", bn: "01XXXXXXXXX" },
  trxLabel: { en: "Transaction ID (TrxID)", bn: "Transaction ID (TrxID)" },
  trxPlaceholder: { en: "e.g. 9BD7XXXXXX", bn: "যেমন 9BD7XXXXXX" },
  badSender: { en: "Please enter a valid bKash number (01XXXXXXXXX).", bn: "সঠিক bKash নম্বর লিখুন (01XXXXXXXXX)।" },
  badTrx: { en: "Please enter the Transaction ID from the bKash message.", bn: "bKash মেসেজের Transaction ID লিখুন।" },

  bankSteps: (price: number): Bilingual => ({
    en: `Send **${price} BDT** from your bank app using **NPSB**. It arrives instantly, so we can unlock you faster. Tap any line to copy it.`,
    bn: `আপনার ব্যাংক অ্যাপ থেকে **NPSB** দিয়ে **${price} টাকা** পাঠান। NPSB-তে টাকা সাথে সাথে পৌঁছায়, তাই আমরা দ্রুত আনলক করতে পারি। যেকোনো লাইনে ট্যাপ করে কপি করুন।`,
  }),
  bankThen: {
    en: "Then upload a **screenshot** of the transfer. You can also write the sender's name or account number to help us find it.",
    bn: "তারপর ট্রান্সফারের একটি **স্ক্রিনশট** আপলোড করুন। চাইলে যে নাম বা অ্যাকাউন্ট থেকে পাঠিয়েছেন তা-ও লিখতে পারেন, এতে খুঁজে পেতে সুবিধা হবে।",
  },
  uploadProof: { en: "Upload screenshot", bn: "স্ক্রিনশট আপলোড করুন" },
  changeProof: { en: "Change screenshot", bn: "স্ক্রিনশট বদলান" },
  notePlaceholder: {
    en: "Sender name / account number (optional)",
    bn: "যে নাম / অ্যাকাউন্ট থেকে পাঠিয়েছেন (ঐচ্ছিক)",
  },
  needProof: { en: "Please upload the transfer screenshot.", bn: "ট্রান্সফারের স্ক্রিনশট আপলোড করুন।" },
  copied: { en: "Copied", bn: "কপি হয়েছে" },
  copy: { en: "Copy", bn: "কপি" },
  submit: { en: "Submit payment", bn: "পেমেন্ট সাবমিট করুন" },
  sending: { en: "Sending...", bn: "পাঠানো হচ্ছে..." },
  back: { en: "Back", bn: "ফিরে যান" },
  sendFailed: {
    en: "Could not send. Please check and try again, or message us on WhatsApp.",
    bn: "পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা WhatsApp-এ মেসেজ দিন।",
  },

  sent: {
    en: "Thank you, {name}! We got your payment details. We check every payment by hand and unlock everything the moment the money arrives.",
    bn: "ধন্যবাদ, {name}! আপনার পেমেন্টের তথ্য পেয়েছি। আমরা প্রতিটি পেমেন্ট নিজে চেক করি, টাকা পৌঁছালেই সব আনলক করে দেব।",
  },
  pending: {
    en: "{name}, your payment is under review. We will unlock everything as soon as we confirm it. Questions? Message us on WhatsApp.",
    bn: "{name}, আপনার পেমেন্ট যাচাই করা হচ্ছে। নিশ্চিত হলেই সব আনলক করে দেব। কোনো প্রশ্ন থাকলে WhatsApp-এ মেসেজ দিন।",
  },
  rejected: (reason: string): Bilingual => ({
    en: `{name}, we could not confirm your last payment: ${reason} Please try again, or message us on WhatsApp.`,
    bn: `{name}, আপনার আগের পেমেন্টটি নিশ্চিত করা যায়নি: ${reason} আবার চেষ্টা করুন, অথবা WhatsApp-এ মেসেজ দিন।`,
  }),
  backToMap: { en: "Back to the map", bn: "ম্যাপে ফিরে যান" },
  pendingChip: { en: "Payment under review", bn: "পেমেন্ট যাচাই হচ্ছে" },

  freeHello: {
    en: "Good news, {name}! You supported Gamlish before, so Gamlish v2 is **free** for you.",
    bn: "সুখবর, {name}! আপনি আগে Gamlish কিনেছিলেন, তাই Gamlish v2 আপনার জন্য **ফ্রি**।",
  },
  freePrice: (price: number, days: number): Bilingual => ({
    en: `Our price is **${price} BDT**. You get **${days} days free**, plus the **Legacy Learner** badge.`,
    bn: `আমাদের দাম **${price} টাকা**। আপনি পাচ্ছেন **${days} দিন ফ্রি**, সাথে **Legacy Learner** ব্যাজ।`,
  }),
  claimFree: { en: "Unlock for free", bn: "ফ্রি আনলক করুন" },
  claimed: {
    en: "Unlocked, {name}! Everything in Level 1 is open now. Thank you for being with us from the start.",
    bn: "আনলক হয়ে গেছে, {name}! লেভেল 1-এর সবকিছু এখন খোলা। শুরু থেকে পাশে থাকার জন্য ধন্যবাদ।",
  },
  keepLearning: { en: "Keep learning", bn: "শেখা চালিয়ে যান" },
  badge: { en: LEGACY_BADGE.name, bn: LEGACY_BADGE.name },
  whatsAppMessage: "Hi Gamlish, I have a question about unlocking Gamlish v2.",
} as const;

/** BRAC Bank account for NPSB transfers, shown line by line with copy buttons. */
export const BANK_DETAILS: ReadonlyArray<{ label: Bilingual; value: string }> = [
  { label: { en: "Account number", bn: "অ্যাকাউন্ট নম্বর" }, value: "1082219640001" },
  { label: { en: "Account name", bn: "অ্যাকাউন্টের নাম" }, value: "MD. HABIBUR RAHMAN" },
  { label: { en: "Bank", bn: "ব্যাংক" }, value: "BRAC Bank PLC" },
  { label: { en: "Branch", bn: "শাখা" }, value: "SYLHET BRANCH" },
  { label: { en: "Routing number", bn: "রাউটিং নম্বর" }, value: "060913553" },
  { label: { en: "SWIFT code", bn: "SWIFT কোড" }, value: "BRAKBDDH" },
];

/** After a Final Test: invite the learner into the next level. */
export const NEXT_LEVEL_UI = {
  title: { en: "{name}, Level 2 is open!", bn: "{name}, লেভেল 2 খুলে গেছে!" },
  titleNoName: { en: "Level 2 is open!", bn: "লেভেল 2 খুলে গেছে!" },
  body: {
    en: "You finished Level 1. Level 2 fills the sentence machine with Nouns, Pronouns, and am / is / are. Open it when you are ready.",
    bn: "আপনি লেভেল 1 শেষ করেছেন। লেভেল 2 বাক্যের মেশিনে Nouns, Pronouns আর am / is / are ভরবে। প্রস্তুত হলেই খুলুন।",
  },
  tag: { en: "Level 2 · Meet the Words", bn: "লেভেল 2 · শব্দের সাথে পরিচয়" },
  cta: { en: "Start Level 2", bn: "লেভেল 2 শুরু করুন" },
  titleL3: { en: "{name}, Level 3 is open!", bn: "{name}, লেভেল 3 খুলে গেছে!" },
  titleL3NoName: { en: "Level 3 is open!", bn: "লেভেল 3 খুলে গেছে!" },
  bodyL3: {
    en: "You finished Level 2. Level 3 teaches the small words before Nouns: a / an / the, this / that, and my / his / their.",
    bn: "আপনি লেভেল 2 শেষ করেছেন। লেভেল 3 Noun-এর আগের ছোট শব্দ শেখাবে: a / an / the, this / that, আর my / his / their।",
  },
  tagL3: { en: "Level 3 · Articles & Determiners", bn: "লেভেল 3 · Article ও Determiner" },
  ctaL3: { en: "Start Level 3", bn: "লেভেল 3 শুরু করুন" },
  titleL4: { en: "{name}, Level 4 is open!", bn: "{name}, লেভেল 4 খুলে গেছে!" },
  titleL4NoName: { en: "Level 4 is open!", bn: "লেভেল 4 খুলে গেছে!" },
  bodyL4: {
    en: "You finished Level 3. Level 4 teaches place, time and direction: in / on / at, to / from, and by / with / for.",
    bn: "আপনি লেভেল 3 শেষ করেছেন। লেভেল 4 স্থান, সময় আর দিক শেখাবে: in / on / at, to / from, আর by / with / for।",
  },
  tagL4: { en: "Level 4 · Prepositions", bn: "লেভেল 4 · প্রিপোজিশন" },
  ctaL4: { en: "Start Level 4", bn: "লেভেল 4 শুরু করুন" },
  titleL5: { en: "{name}, Level 5 is open!", bn: "{name}, লেভেল 5 খুলে গেছে!" },
  titleL5NoName: { en: "Level 5 is open!", bn: "লেভেল 5 খুলে গেছে!" },
  bodyL5: {
    en: "You finished Level 4. Level 5 builds the Simple Tense Engine: Present Simple, he/she -s, do/does, and Past Simple.",
    bn: "আপনি লেভেল 4 শেষ করেছেন। লেভেল 5 সিম্পল টেনস ইঞ্জিন গড়বে: Present Simple, he/she -s, do/does, আর Past Simple।",
  },
  tagL5: { en: "Level 5 · Simple Tense Engine", bn: "লেভেল 5 · সিম্পল টেনস ইঞ্জিন" },
  ctaL5: { en: "Start Level 5", bn: "লেভেল 5 শুরু করুন" },
  titleL6: { en: "{name}, Level 6 is open!", bn: "{name}, লেভেল 6 খুলে গেছে!" },
  titleL6NoName: { en: "Level 6 is open!", bn: "লেভেল 6 খুলে গেছে!" },
  bodyL6: {
    en: "You finished Level 5. Level 6 builds the Continuous Engine: be + -ing for now, then, and later, plus when not to use -ing.",
    bn: "আপনি লেভেল 5 শেষ করেছেন। লেভেল 6 কন্টিনিউয়াস ইঞ্জিন গড়বে: এখন, তখন আর পরে be + -ing, আর কখন -ing লাগে না।",
  },
  tagL6: { en: "Level 6 · Continuous Engine", bn: "লেভেল 6 · কন্টিনিউয়াস ইঞ্জিন" },
  ctaL6: { en: "Start Level 6", bn: "লেভেল 6 শুরু করুন" },
  titleL7: { en: "{name}, Level 7 is open!", bn: "{name}, লেভেল 7 খুলে গেছে!" },
  titleL7NoName: { en: "Level 7 is open!", bn: "লেভেল 7 খুলে গেছে!" },
  bodyL7: {
    en: "You finished Level 6. Level 7 builds the Perfect Engine: have + past participle for life so far, earlier past, and by a future point.",
    bn: "আপনি লেভেল 6 শেষ করেছেন। লেভেল 7 পারফেক্ট ইঞ্জিন গড়বে: এখন পর্যন্ত, আগের অতীত আর ভবিষ্যতের একটা সময়ের আগে have + past participle।",
  },
  tagL7: { en: "Level 7 · Perfect Engine", bn: "লেভেল 7 · পারফেক্ট ইঞ্জিন" },
  ctaL7: { en: "Start Level 7", bn: "লেভেল 7 শুরু করুন" },
  titleL8: { en: "{name}, Level 8 is open!", bn: "{name}, লেভেল 8 খুলে গেছে!" },
  titleL8NoName: { en: "Level 8 is open!", bn: "লেভেল 8 খুলে গেছে!" },
  bodyL8: {
    en: "You finished Level 7. Level 8 builds the Perfect Continuous Engine: have been + -ing with since and for for duration.",
    bn: "আপনি লেভেল 7 শেষ করেছেন। লেভেল 8 পারফেক্ট কন্টিনিউয়াস ইঞ্জিন গড়বে: কতক্ষণ ধরে চলছে সেই ধারণার জন্য have been + -ing, since আর for।",
  },
  tagL8: { en: "Level 8 · Perfect Continuous Engine", bn: "লেভেল 8 · পারফেক্ট কন্টিনিউয়াস ইঞ্জিন" },
  ctaL8: { en: "Start Level 8", bn: "লেভেল 8 শুরু করুন" },
  titleL9: { en: "{name}, Level 9 is open!", bn: "{name}, লেভেল 9 খুলে গেছে!" },
  titleL9NoName: { en: "Level 9 is open!", bn: "লেভেল 9 খুলে গেছে!" },
  bodyL9: {
    en: "You finished Level 8. Level 9 is the Mixed Tense Boss: choose and switch tenses when the time changes.",
    bn: "আপনি লেভেল 8 শেষ করেছেন। লেভেল 9 মিক্সড টেনস বস: সময় বদলালে সঠিক tense বেছে নিন আর বদলান।",
  },
  tagL9: { en: "Level 9 · Mixed Tense Boss", bn: "লেভেল 9 · মিক্সড টেনস বস" },
  ctaL9: { en: "Start Level 9", bn: "লেভেল 9 শুরু করুন" },
  titleL10: { en: "{name}, Level 10 is open!", bn: "{name}, লেভেল 10 খুলে গেছে!" },
  titleL10NoName: { en: "Level 10 is open!", bn: "লেভেল 10 খুলে গেছে!" },
  bodyL10: {
    en: "You finished Level 9. Level 10 is Tense Graduation: prove you can use Levels 1-9 together.",
    bn: "আপনি লেভেল 9 শেষ করেছেন। লেভেল 10 Tense Graduation: লেভেল 1-9 একসাথে ব্যবহার করে দেখান।",
  },
  tagL10: { en: "Level 10 · Tense Graduation", bn: "লেভেল 10 · Tense Graduation" },
  ctaL10: { en: "Start Level 10", bn: "লেভেল 10 শুরু করুন" },
  titleBeforeLaunch: { en: "Level 1 complete!", bn: "লেভেল 1 শেষ!" },
  bodyBeforeLaunch: {
    en: "Level 2 opens after 20 November. We'll tell you the moment it's ready. Until then, replay any topic to keep it fresh.",
    bn: "লেভেল 2 খুলবে 20 নভেম্বরের পর। তৈরি হলেই আপনাকে জানাব। ততক্ষণ যেকোনো টপিক আবার খেলে ঝালিয়ে নিন।",
  },
  tagBeforeLaunch: { en: "Level 2 · opens after 20 November", bn: "লেভেল 2 · খুলবে 20 নভেম্বরের পর" },
} as const;

/** The minimal /profile page: one card, then plan, login, help and log out. */
export const PROFILE_UI = {
  title: { en: "My profile", bn: "আমার প্রোফাইল" },
  levelLine: (level: number, stop: number, total: number): Bilingual => ({
    en: `Level ${level} · Stop ${stop} of ${total}`,
    bn: `লেভেল ${level} · ধাপ ${stop}/${total}`,
  }),
  keepLearning: { en: "Keep learning", bn: "শেখা চালিয়ে যান" },
  plan: { en: "My plan", bn: "আমার প্ল্যান" },
  planFree: { en: "Free", bn: "ফ্রি" },
  planPaid: { en: "Full access", bn: "পুরো অ্যাক্সেস" },
  planUntil: (date: string): Bilingual => ({ en: `Open until ${date}`, bn: `${date} পর্যন্ত খোলা` }),
  daysLeft: (n: number): Bilingual => ({ en: `${n} days left`, bn: `আর ${n} দিন বাকি` }),
  freePart: {
    en: "Subject, Number and Person Game 1 are free.",
    bn: "Subject, Number আর Person গেইম 1 ফ্রি।",
  },
  login: { en: "Login & security", bn: "লগইন ও নিরাপত্তা" },
  accountName: { en: "Account name", bn: "অ্যাকাউন্টের নাম" },
  email: { en: "Email", bn: "ইমেইল" },
  mobile: { en: "Mobile", bn: "মোবাইল" },
  connected: { en: "Connected", bn: "কানেক্টেড" },
  notConnected: { en: "Not connected", bn: "নেই" },
  password: { en: "Password", bn: "পাসওয়ার্ড" },
  help: { en: "Help", bn: "সাহায্য" },
  helpSub: { en: "Message us on WhatsApp", bn: "WhatsApp-এ মেসেজ দিন" },
  logout: { en: "Log out", bn: "লগ আউট" },
  close: { en: "Close", bn: "বন্ধ করুন" },

  addPhone: { en: "Add mobile number", bn: "মোবাইল নম্বর যোগ করুন" },
  changePhone: { en: "Change number", bn: "নম্বর বদলান" },
  phoneHint: {
    en: "We send a 6-digit code by SMS to check it's yours.",
    bn: "নম্বরটি আপনার কি না দেখতে SMS-এ 6 সংখ্যার কোড পাঠাব।",
  },
  phonePlaceholder: { en: "01XXXXXXXXX", bn: "01XXXXXXXXX" },
  badPhone: { en: "Enter a valid number (01XXXXXXXXX).", bn: "সঠিক নম্বর লিখুন (01XXXXXXXXX)।" },
  sendCode: { en: "Send code", bn: "কোড পাঠান" },
  sending: { en: "Sending...", bn: "পাঠানো হচ্ছে..." },
  codeSent: (phone: string): Bilingual => ({ en: `Code sent to ${phone}`, bn: `${phone} নম্বরে কোড পাঠানো হয়েছে` }),
  codePlaceholder: { en: "6-digit code", bn: "6 সংখ্যার কোড" },
  verify: { en: "Verify", bn: "যাচাই করুন" },
  verifying: { en: "Checking...", bn: "যাচাই হচ্ছে..." },
  resendIn: (seconds: number): Bilingual => ({ en: `Resend in ${seconds}s`, bn: `${seconds} সেকেন্ড পর আবার পাঠান` }),
  resend: { en: "Send again", bn: "আবার পাঠান" },
  editNumber: { en: "Edit number", bn: "নম্বর বদলান" },
  phoneSaved: { en: "Mobile number verified!", bn: "মোবাইল নম্বর যাচাই হয়েছে!" },
  mergeNote: {
    en: "An empty Gamlish account already uses this number. Verifying moves the number here and removes that empty account.",
    bn: "এই নম্বরে একটি খালি Gamlish অ্যাকাউন্ট আছে। যাচাই করলে নম্বরটি এখানে আসবে আর খালি অ্যাকাউন্টটি মুছে যাবে।",
  },
} as const;

/** The public /u/<handle> page for learners of the new game. */
export const PUBLIC_UI = {
  learner: { en: "Gamlish learner", bn: "Gamlish শিক্ষার্থী" },
  joined: (date: string): Bilingual => ({ en: `Joined ${date}`, bn: `যোগ দিয়েছেন ${date}` }),
  levelTitle: { en: "Level 1 · English Fundamentals", bn: "লেভেল 1 · ইংরেজির ভিত্তি" },
  topicsDone: (done: number, total: number): Bilingual => ({ en: `${done} of ${total} done`, bn: `${total}টির মধ্যে ${done}টি শেষ` }),
  gamesWon: { en: "Games won", bn: "জেতা গেইম" },
  streak: { en: "Day streak", bn: "টানা দিন" },
  finalTest: { en: "Final Test", bn: "ফাইনাল টেস্ট" },
  notYet: { en: "Not yet", bn: "এখনো নয়" },
  share: { en: "Share profile", bn: "প্রোফাইল শেয়ার করুন" },
  copied: { en: "Link copied!", bn: "লিংক কপি হয়েছে!" },
  clap: { en: "Clap", bn: "হাততালি" },
  claps: (n: number): Bilingual => ({ en: `${n} claps`, bn: `${n}টি হাততালি` }),
  loginToClap: { en: "Log in to clap", bn: "লগইন করে হাততালি দিন" },
  topicsLeft: (done: number, left: number): Bilingual => ({
    en: `${done} topics done · ${left} left`,
    bn: `${done}টি টপিক শেষ · ${left}টি বাকি`,
  }),
  levelTwoSoon: { en: "Level 2 · coming soon", bn: "লেভেল 2 · শিগগিরই আসছে" },
  v1Title: { en: "Gamlish v1 · Fundamental English", bn: "Gamlish v1 · Fundamental English" },
  v1Completed: { en: "Completed all 21 levels", bn: "21টি লেভেল সম্পূর্ণ করেছেন" },
  v1CompletedOn: (date: string): Bilingual => ({ en: `Completed on ${date}`, bn: `সম্পূর্ণ করেছেন ${date}` }),
  v1Progress: (done: number, total: number): Bilingual => ({
    en: `${done} of ${total} levels played`,
    bn: `${total}টির মধ্যে ${done}টি লেভেল খেলেছেন`,
  }),
  editProfile: { en: "Edit my profile", bn: "আমার প্রোফাইল বদলান" },
  playCta: { ...PLAY_A_LITTLE },
  playCtaSub: {
    en: "Start in 1 minute · Level 1 is free · no payment to begin",
    bn: "1 মিনিটে শুরু · লেভেল 1 ফ্রি · শুরুতে পেমেন্ট লাগবে না",
  },
  privateNote: { en: "This profile is private.", bn: "এই প্রোফাইলটি প্রাইভেট।" },
  shareText: (name: string): string => `${name} is learning English on Gamlish 🎮`,
} as const;

/** The /player home: Level 1 is open, Levels 2-21 are on the way. */
export const HOME_UI = {
  greetKnown: { en: "Welcome back, {name}!", bn: "{name}, আবার স্বাগতম!" },
  greetNew: { en: "Welcome to Gamlish!", bn: "Gamlish-এ আপনাকে স্বাগতম!" },
  sub: {
    en: "One clear step at a time.",
    bn: "একটা পরিষ্কার ধাপ, একবারে।",
  },
  levelOneTag: { en: "Level 1", bn: "লেভেল 1" },
  start: { en: "Start this step", bn: "এই ধাপ শুরু করুন" },
  continue: { en: "Continue this step", bn: "এই ধাপ চালিয়ে যান" },
  review: { en: "Open level map", bn: "লেভেল ম্যাপ খুলুন" },
  progress: (done: number, total: number): Bilingual => ({
    en: `${done} of ${total} done`,
    bn: `${total}টির মধ্যে ${done}টি সম্পন্ন`,
  }),
  nextLabel: { en: "Do this next", bn: "এখন এটি করুন" },
  howItWorks: {
    en: "Short note → play → next note",
    bn: "ছোট নোট → খেলুন → পরের নোট",
  },
  complete: (level: number): Bilingual => ({
    en: `Level ${level} complete!`,
    bn: `লেভেল ${level} সম্পন্ন!`,
  }),
  freeStart: { en: "First 10 levels free", bn: "প্রথম ১০ লেভেল ফ্রি" },
  comingSoon: { en: "Coming soon", bn: "শিগগিরই আসছে" },
  upcomingTitle: { en: "Later levels", bn: "পরের লেভেল" },
  earlierTitle: { en: "Full map · practice anytime", bn: "ফুল ম্যাপ · যেকোনো সময় প্র্যাকটিস" },
  earlierHint: {
    en: "These levels stay open for extra practice.",
    bn: "এই লেভেলগুলো অতিরিক্ত প্র্যাকটিসের জন্য খোলা।",
  },
  pathFocusTitle: { en: "Your personal path", bn: "আপনার পার্সোনাল পাথ" },
  pathFocusHint: {
    en: "Finish these levels first. The full map below stays open for practice.",
    bn: "আগে এই লেভেলগুলো শেষ করুন। নিচের ফুল ম্যাপ প্র্যাকটিসের জন্য খোলা।",
  },
  pathNextLabel: { en: "Next on your path", bn: "পাথে পরের ধাপ" },
  openMap: { en: "Open map", bn: "ম্যাপ খুলুন" },
  doneChip: { en: "Done", bn: "শেষ" },
  upcomingHint: {
    en: "Levels 1-10 stay free. Levels 11+ stay paid after Tense Graduation.",
    bn: "লেভেল 1-10 ফ্রি। Tense Graduation-এর পর লেভেল 11+ পেইড থাকবে।",
  },
  camp: { en: "Camp", bn: "ক্যাম্প" },
  level: { en: "Level", bn: "লেভেল" },
} as const;

/** Mission map · keep one decision in front of the learner. */
export const MAP_GUIDE_UI = {
  nextLabel: { en: "Your next step", bn: "আপনার পরের ধাপ" },
  startStep: { ...PLAY_A_LITTLE },
  continueStep: { en: "Continue", bn: "চালিয়ে যান" },
  openStep: { en: "Open this step", bn: "এই ধাপ খুলুন" },
  /** Quiet reopen for finished topics (map card secondary action). */
  openAgain: { en: "Open again", bn: "আবার খুলুন" },
  readNoteAgain: { en: "Read note", bn: "নোট পড়ুন" },
  playGameAgain: { en: "Play again", bn: "আবার খেলুন" },
  loopHint: {
    en: "Short note → game → next note",
    bn: "ছোট নোট → গেম → পরের নোট",
  },
  lockedHint: { en: "Finish the step above first", bn: "আগে উপরের ধাপ শেষ করুন" },
  topicDone: { en: "Done", bn: "শেষ" },
  levelComplete: { en: "Mission complete", bn: "মিশন শেষ" },
  goNextLevel: (n: number): { en: string; bn: string } => ({
    en: `Go to Level ${n}`,
    bn: `লেভেল ${n}-এ যান`,
  }),
  continueWithTopic: (topic: string): { en: string; bn: string } => ({
    en: `Continue · ${topic}`,
    bn: `চালিয়ে যান · ${topic}`,
  }),
} as const;
