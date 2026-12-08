import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { Grade } from "@/src/features/final-test/lib/scoring";

export const FT_UI = {
  badge: { en: "Final Test", bn: "ফাইনাল টেস্ট" },
  intro: {
    en: "{name}, this short test checks what you learned in Mission 1. Take it when you feel ready.",
    bn: "{name}, এই ছোট টেস্টে মিশন 1-এ আপনি যা শিখেছেন, তা যাচাই হবে। প্রস্তুত হলে শুরু করুন।",
  },
  facts: (questions: number, minutes: number, pass: number, maxAttempts: number): Bilingual[] => [
    { en: `${questions} questions each try · 1 mark each`, bn: `প্রতি চেষ্টায় ${questions}টি প্রশ্ন · প্রতিটিতে 1 নম্বর` },
    { en: `${minutes} minutes. The timer keeps running even if you leave.`, bn: `${minutes} মিনিট। পেজ ছেড়ে গেলেও সময় চলতে থাকবে।` },
    { en: `Pass mark: ${pass}% (friendly for beginners)`, bn: `পাস নম্বর: ${pass}% (বিগিনারদের জন্য সহজ)` },
    {
      en: `Up to ${maxAttempts} official tries, with different questions each time.`,
      bn: `অফিশিয়াল চেষ্টা সর্বোচ্চ ${maxAttempts} বার · প্রতিবার আলাদা প্রশ্ন।`,
    },
    { en: "You can practise lessons between tries. Level 2 opens after your first submit.", bn: "চেষ্টার মাঝে লেসন অনুশীলন করতে পারবেন। প্রথম জমার পরই লেভেল 2 খুলে যাবে।" },
    { en: "No hints until you submit. You can change answers before you submit.", bn: "জমা দেওয়ার আগে হিন্ট নেই। জমা দেওয়ার আগে উত্তর বদলাতে পারবেন।" },
  ],
  firstCounts: {
    en: "You get up to 3 official tries. Your best score is saved. Level 2 still opens after the first try.",
    bn: "অফিশিয়াল চেষ্টা পাবেন ৩ বার পর্যন্ত। সেরা স্কোর সংরক্ষিত থাকবে। প্রথম চেষ্টার পরই লেভেল 2 খুলে যাবে।",
  },
  practiceNote: {
    en: "Between tries, practise weak topics. After 3 official tries, you can still take unlimited practice.",
    bn: "চেষ্টার মাঝে দুর্বল টপিক অনুশীলন করুন। ৩টি অফিশিয়াল চেষ্টার পরও যতবার খুশি অনুশীলন দিতে পারবেন।",
  },
  attemptsLeft: (left: number, max: number): Bilingual => ({
    en: `Official tries left: ${left} of ${max}`,
    bn: `অফিশিয়াল চেষ্টা বাকি: ${left} / ${max}`,
  }),
  startOfficial: { en: "Start official test", bn: "অফিশিয়াল টেস্ট শুরু করুন" },
  startRetry: { en: "Try official test again", bn: "অফিশিয়াল টেস্ট আবার দিন" },
  confirmTitle: { en: "Are you ready, {name}?", bn: "{name}, আপনি কি প্রস্তুত?" },
  confirmBody: {
    en: "This uses one official try. Leaving the page will not reset the timer.",
    bn: "এতে একটি অফিশিয়াল চেষ্টা খরচ হবে। পেজ ছেড়ে গেলেও টাইমার রিসেট হবে না।",
  },
  confirmYes: { en: "Yes, start now", bn: "হ্যাঁ, এখনই শুরু করুন" },
  confirmNo: { en: "Not yet", bn: "এখন না" },
  resume: { en: "Continue your official test", bn: "অফিশিয়াল টেস্ট চালিয়ে যান" },
  startPractice: { en: "Practice attempt", bn: "অনুশীলনের জন্য আবার দিন" },
  viewResult: { en: "View my best official result", bn: "সেরা অফিশিয়াল ফলাফল দেখুন" },
  officialScore: { en: "Best official score", bn: "সেরা অফিশিয়াল স্কোর" },
  thisAttemptScore: { en: "This official attempt", bn: "এই অফিশিয়াল চেষ্টা" },
  practiceScore: { en: "Practice score", bn: "অনুশীলনের স্কোর" },
  practiceBest: (best: number, max: number): Bilingual => ({
    en: `Best practice score: ${best} / ${max}`,
    bn: `অনুশীলনে সেরা স্কোর: ${best} / ${max}`,
  }),
  practiceMode: { en: "Practice · not an official score", bn: "অনুশীলন · অফিশিয়াল স্কোর নয়" },
  placementMode: { en: "Level check · find your path", bn: "লেভেল চেক · নিজের পথ খুঁজুন" },
  officialMode: { en: "Official attempt", bn: "অফিশিয়াল চেষ্টা" },
  questionOf: (n: number, total: number): Bilingual => ({ en: `Question ${n} of ${total}`, bn: `প্রশ্ন ${n} / ${total}` }),
  answered: (n: number, total: number): Bilingual => ({ en: `${n} / ${total} answered`, bn: `${n} / ${total} উত্তর দেওয়া হয়েছে` }),
  previous: { en: "Previous", bn: "আগেরটি" },
  next: { en: "Next", bn: "পরেরটি" },
  submit: { en: "Submit test", bn: "টেস্ট জমা দিন" },
  submitConfirm: (left: number): Bilingual =>
    left > 0
      ? { en: `You have ${left} unanswered questions. Submit anyway?`, bn: `${left}টি প্রশ্নের উত্তর দেওয়া হয়নি। তবুও জমা দেবেন?` }
      : { en: "Submit your answers now?", bn: "এখনই উত্তর জমা দেবেন?" },
  submitYes: { en: "Yes, submit", bn: "হ্যাঁ, জমা দিন" },
  submitNo: { en: "Keep working", bn: "আরও দেখি" },
  timeLeft: { en: "Time left", bn: "বাকি সময়" },
  typeHere: { en: "Type your answer", bn: "উত্তর লিখুন" },
  typeNote: {
    en: "Capital letters and the full stop don't matter. Spelling does.",
    bn: "বড় হাতের অক্ষর বা দাঁড়ি নিয়ে চিন্তা নেই, তবে বানান ঠিক হতে হবে।",
  },
  arrangeEmpty: { en: "Tap the pieces in order", bn: "টুকরোগুলো ক্রমমতো ট্যাপ করুন" },
  arrangeClear: { en: "Clear", bn: "মুছে ফেলুন" },
  inBangla: { en: "In Bangla", bn: "বাংলায়" },
  resultTitle: { en: "Your result", bn: "আপনার ফলাফল" },
  timedOut: { en: "Time ran out. Your answers were submitted.", bn: "সময় শেষ। আপনার উত্তর জমা হয়ে গেছে।" },
  passed: { en: "Passed", bn: "পাস" },
  notPassed: { en: "Not passed yet", bn: "এখনো পাস হয়নি" },
  grades: {
    excellent: { en: "Excellent", bn: "অসাধারণ" },
    veryGood: { en: "Very Good", bn: "খুব ভালো" },
    passed: { en: "Passed", bn: "পাস" },
    notYet: { en: "Not Yet", bn: "এখনো হয়নি" },
  } satisfies Record<Grade, Bilingual>,
  graduate: { en: "Mission 1 Graduate", bn: "মিশন 1 গ্র্যাজুয়েট" },
  notYetNote: {
    en: "{name}, practise the topics below, then try again. Level 2 is already open for you.",
    bn: "{name}, নিচের বিষয়গুলো অনুশীলন করুন, তারপর আবার চেষ্টা করুন। লেভেল 2 ইতোমধ্যে আপনার জন্য খোলা।",
  },
  retryNote: (left: number): Bilingual => ({
    en: `You still have ${left} official ${left === 1 ? "try" : "tries"} left with new questions.`,
    bn: `নতুন প্রশ্ন নিয়ে আরও ${left}টি অফিশিয়াল চেষ্টা বাকি আছে।`,
  }),
  exhaustedNote: {
    en: "{name}, your 3 official tries are done. Keep practising any time. Level 2 stays open.",
    bn: "{name}, ৩টি অফিশিয়াল চেষ্টা শেষ। যেকোনো সময় অনুশীলন চালিয়ে যান। লেভেল 2 খোলা থাকবে।",
  },
  byTopic: { en: "Score by topic", bn: "বিষয় অনুযায়ী স্কোর" },
  practise: { en: "Practise", bn: "অনুশীলন" },
  reviewTitle: (n: number): Bilingual => ({ en: `Review your mistakes (${n})`, bn: `ভুলগুলো দেখে নিন (${n})` }),
  noMistakes: { en: "No mistakes. Perfect score!", bn: "কোনো ভুল নেই। পূর্ণ নম্বর!" },
  yourAnswer: { en: "Your answer", bn: "আপনার উত্তর" },
  noAnswer: { en: "No answer", bn: "উত্তর দেননি" },
  correctAnswer: { en: "Correct answer", bn: "সঠিক উত্তর" },
  why: { en: "Why", bn: "কেন" },
  backToMap: { en: "Back to the map", bn: "ম্যাপে ফিরে যান" },
  locked: {
    en: "Finish every step and playground of Mission 1 to unlock the Final Test.",
    bn: "ফাইনাল টেস্ট খুলতে মিশন 1-এর সব ধাপ আর প্লেগ্রাউন্ড শেষ করুন।",
  },
  labNote: {
    en: "Demo: official tries are saved in this browser.",
    bn: "ডেমো: অফিশিয়াল চেষ্টা এই ব্রাউজারে সংরক্ষিত থাকে।",
  },
} as const;
