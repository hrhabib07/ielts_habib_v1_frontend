import { FREE_PLAY_HREF } from "@/src/lib/platform-config";
import { PLAY_A_LITTLE } from "@/src/lib/play-cta";
import type { UiLocale } from "@/src/lib/ui-locale";

export interface AboutFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface AboutCampItem {
  readonly title: string;
  readonly href: string;
  readonly body: string;
}

export interface AboutComparisonRow {
  readonly feature: string;
  readonly traditional: string;
  readonly apps: string;
  readonly gamlish: string;
}

export interface AboutPageCopy {
  readonly back: string;
  readonly h1: string;
  readonly lead: string;
  readonly story: readonly string[];
  readonly hesitationPrompt: string;
  readonly hesitationBangla: string;
  readonly hesitationOptions: string;
  readonly storyClose: string;
  readonly whatTitle: string;
  readonly whatBody: readonly string[];
  readonly methodTitle: string;
  readonly methodIntro: string;
  readonly methodExperienceNote: string;
  readonly camps: readonly AboutCampItem[];
  readonly methodDiffTitle: string;
  readonly methodDiffBody: string;
  readonly comparisonTitle: string;
  readonly comparisonHeaders: {
    readonly feature: string;
    readonly traditional: string;
    readonly apps: string;
    readonly gamlish: string;
  };
  readonly comparisonRows: readonly AboutComparisonRow[];
  readonly missionCycleTitle: string;
  readonly missionCycleIntro: string;
  readonly missionSteps: readonly { readonly title: string; readonly body: string }[];
  readonly audienceTitle: string;
  readonly audience: readonly { readonly title: string; readonly body: string }[];
  readonly visionTitle: string;
  readonly visionBody: readonly string[];
  readonly founderTitle: string;
  readonly founderQuote: readonly string[];
  readonly founderName: string;
  readonly founderRole: string;
  readonly founderLocation: string;
  readonly ctaTitle: string;
  readonly ctaBody: string;
  readonly ctaPrimary: string;
  readonly faqTitle: string;
  readonly faq: readonly AboutFaqItem[];
  readonly disclaimer: string;
}

export const ABOUT_SEO = {
  title: "About GAMLISH: Why IELTS Instructor Md Habibur Rahman Built It",
  description:
    "GAMLISH - The Game of English was built by IELTS instructor Md Habibur Rahman to fix basic grammar before IELTS. 21 game levels in Bangla and English. Levels 1-10 are free.",
  h1: "Why I built GAMLISH",
} as const;

export const ABOUT_PAGE_COPY: Record<UiLocale, AboutPageCopy> = {
  en: {
    back: "Back to home",
    h1: "Why I built GAMLISH",
    lead: "Learning English shouldn't be hard, so why do we still freeze when writing a simple sentence?",
    story: [
      "I'm Md Habibur Rahman (Habib), an IELTS instructor from Sylhet. I have taught IELTS one-to-one at IELTS HABIB since May 2022, and my English is C1 Advanced.",
      "In those years I kept seeing the same problem. Many of my students were smart and hardworking. They had the potential for a good band score, but they could not reach it, because their basic English was weak: tenses, sentence structure, articles. IELTS does not teach these basics, but it tests them every time.",
      "It was the biggest problem I found. Grammar books feel boring, so most students give up before the basics become natural.",
      "So I built GAMLISH - The Game of English. You read a short note in Bangla and English, play practice games, and move to the next level. 21 levels, step by step.",
      "Levels 1-10 are completely free: basic English and the full tense system, ending with Tense Graduation. Levels 11-21 are the paid Advanced path, built for Band 7 sentence structure.",
      "One of our graduates, a Qawmi madrasa student from Narayanganj, could not understand tenses before. He played GAMLISH daily like a racing game, and now he handles tenses, reported speech and complex sentences.",
      "GAMLISH does not promise a band score. It gives you a strong base, so your IELTS preparation finally works. My goal is bigger than one app: to change how Bangladesh learns English.",
    ],
    hesitationPrompt: "Imagine you want to write:",
    hesitationBangla: "আমি গতকাল স্কুলে গিয়েছিলাম।",
    hesitationOptions: "I went? Did I went? Did I go?",
    storyClose: "গেইম খেলুন, ইংরেজি শিখুন!",
    whatTitle: "What is GAMLISH?",
    whatBody: [
      "GAMLISH is not another passive video course. It is a game-based English grammar platform for learners in Bangladesh and beyond. Each level is a short note, then a game, with instant correction so you understand why an answer is right.",
      "The goal is not to memorize thousands of random words. The goal is a base strong enough that you catch your own mistakes, stop translating from Bangla in your head, and write correct English with confidence.",
    ],
    methodTitle: "How GAMLISH works: 21 levels, 1-10 free",
    methodIntro:
      "No random learning where you study grammar one day and vocabulary the next. GAMLISH follows one clear path of 21 linear levels:",
    methodExperienceNote:
      "The levels are built from over 4 years of classroom experience and IELTS instruction since May 2022, designed to solve the most common sentence-building struggles of Bangla speakers. There is no band score guarantee. A strong base is what makes IELTS preparation work.",
    camps: [
      {
        title: "Levels 1-10: Free",
        href: FREE_PLAY_HREF,
        body: "Basic English and the full tense system: word order, subject-verb agreement, Be verbs, articles, prepositions, action words, questions, negatives, and every tense through Tense Graduation at Level 10.",
      },
      {
        title: "Levels 11-21: Paid Advanced",
        href: "/pricing",
        body: "Advanced structures such as passive voice, narration, and longer complex sentences, with a certificate path. Founding prices apply for early learners.",
      },
    ],
    methodDiffTitle: "Why this method is different",
    methodDiffBody:
      "You cannot master a language just by knowing the rules; you have to practice using them. GAMLISH combines short notes with game practice so you apply each rule straight away.",
    comparisonTitle: "How GAMLISH compares",
    comparisonHeaders: {
      feature: "Features",
      traditional: "Traditional Learning",
      apps: "General Gamified Apps",
      gamlish: "GAMLISH",
    },
    comparisonRows: [
      {
        feature: "Core Focus",
        traditional: "Memorizing grammar rules and definitions",
        apps: "Memorizing isolated vocabulary and basic translations",
        gamlish: "Understanding rules through daily interactive practice",
      },
      {
        feature: "Learning Format",
        traditional: "Long lectures and heavy textbooks",
        apps: "Short, random quizzes without context",
        gamlish: "Short note, then a game, level by level",
      },
      {
        feature: "Structure",
        traditional: "Rigid academic syllabus",
        apps: "No clear learning roadmap or foundation",
        gamlish: "21 linear levels, Levels 1-10 free",
      },
      {
        feature: "Final Result",
        traditional: "You remember rules but hesitate when writing",
        apps: "You know words but cannot build proper sentences",
        gamlish: "You gain a solid foundation and confidence in writing",
      },
    ],
    missionCycleTitle: "How every level works",
    missionCycleIntro:
      "Every level in GAMLISH follows the same short cycle to keep progress steady:",
    missionSteps: [
      {
        title: "Simple Concepts",
        body: "Learn one grammar idea in simple language through a short note.",
      },
      {
        title: "Interactive Practice",
        body: "Apply it at once through sentence rearrangement, error spotting, fill-in-the-blanks, and translation challenges.",
      },
      {
        title: "Instant Feedback",
        body: "Do not just see what is right or wrong. Understand why an answer is correct so you never make the same mistake twice.",
      },
      {
        title: "Rewarding Progress",
        body: "Earn XP and unlock the next level with every challenge you complete.",
      },
    ],
    audienceTitle: "Who is GAMLISH for?",
    audience: [
      {
        title: "School, College, and Madrasa Students",
        body: "Anyone looking for a clear path to build a rock-solid English foundation from scratch.",
      },
      {
        title: "IELTS Candidates and Job Seekers",
        body: "Test-takers and professionals who realize their main obstacle in writing or speaking is weak sentence structure.",
      },
      {
        title: "Daily English Users",
        body: "Anyone who wants to write professional emails, social media posts, or workplace messages confidently without second-guessing.",
      },
    ],
    visionTitle: "Our Vision",
    visionBody: [
      'We dream of a future where learning English is no longer a source of fear. True success is when you write a new English sentence and no longer wonder, "Is this correct?" You simply know it is.',
      "You do not need to wait for the perfect time. Play one level today, another tomorrow, and watch your confidence grow daily.",
    ],
    founderTitle: "A note from the founder",
    founderQuote: [
      "Since May 2022 I have taught IELTS one-to-one at IELTS HABIB (ieltshabib.com). My English is C1 Advanced. Capable students still get stuck on weak basics.",
      "So I built GAMLISH - The Game of English: 21 linear levels, Levels 1-10 free, a short note and then a game. Watch on YouTube: @gamlish. I do not promise a band score. A strong base is what makes IELTS preparation work.",
    ],
    founderName: "Md Habibur Rahman",
    founderRole: "IELTS Instructor and Founder, GAMLISH",
    founderLocation: "Sylhet, Bangladesh",
    ctaTitle: "Play your first level today",
    ctaBody: "Levels 1-10 are free. Start playing in 60 seconds.",
    ctaPrimary: PLAY_A_LITTLE.en,
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        question: "What is GAMLISH and how does it work?",
        answer:
          "GAMLISH - The Game of English is a game-based English grammar platform. You move through 21 linear levels, each a short note followed by a game. Levels 1-10 are free and Levels 11-21 are the paid Advanced levels.",
      },
      {
        question: "Is GAMLISH suitable for complete beginners?",
        answer:
          "Yes. GAMLISH starts from the basics, covering word order, subjects, and Be verbs, before guiding you step by step to the full tense system and beyond.",
      },
      {
        question: "Does GAMLISH teach IELTS or Spoken English?",
        answer:
          "GAMLISH is not a direct IELTS preparation course or a spoken English class. It fixes the grammar base you need before IELTS, with no band score guarantee.",
      },
      {
        question: "How much time do I need to spend every day?",
        answer:
          "It depends on your goal. Short daily sessions are enough, and levels stay focused whatever your pace.",
      },
      {
        question: "Can I use GAMLISH on my smartphone?",
        answer:
          "Yes. GAMLISH is fully responsive and works on smartphones, tablets, and computers.",
      },
    ],
    disclaimer:
      "GAMLISH is not affiliated with IDP, British Council, or Cambridge Assessment English. IELTS® is a registered trademark of its respective owners.",
  },
  bn: {
    back: "হোমে ফিরুন",
    h1: "কেন আমি GAMLISH বানিয়েছি",
    lead: "ইংরেজি শেখা কঠিন হওয়ার কথা নয়, তবুও কেন আমরা একটি বাক্য লিখতে ভয় পাই?",
    story: [
      "আমি মো. হাবিবুর রহমান (হাবিব), সিলেটের একজন IELTS ইন্সট্রাক্টর। মে ২০২২ থেকে IELTS HABIB-এ ওয়ান-টু-ওয়ান IELTS পড়াচ্ছি, আমার ইংরেজি C1 Advanced লেভেলের।",
      "এই সময়ে একই সমস্যা বারবার দেখেছি। আমার অনেক স্টুডেন্ট মেধাবী ও পরিশ্রমী ছিল, ভালো ব্যান্ড পাওয়ার যোগ্যতাও ছিল। কিন্তু বেসিক ইংরেজি দুর্বল হওয়ায় তারা সেই স্কোরে পৌঁছাতে পারেনি। Tense, sentence structure, article: এই বেসিকগুলো IELTS শেখায় না, কিন্তু প্রতিবার যাচাই করে।",
      "এটাই ছিল আমার দেখা সবচেয়ে বড় সমস্যা। গ্রামার বই একঘেয়ে লাগে, তাই বেশিরভাগ স্টুডেন্ট বেসিক শক্ত হওয়ার আগেই ছেড়ে দেয়।",
      "তাই বানিয়েছি GAMLISH - The Game of English। বাংলা ও ইংরেজিতে ছোট নোট পড়ুন, প্র্যাকটিস গেইম খেলুন, তারপর পরের লেভেলে যান। মোট ২১টি লেভেল, ধাপে ধাপে।",
      "লেভেল ১-১০ সম্পূর্ণ ফ্রি: পুরো বেসিক ইংরেজি ও tense system, শেষে Tense Graduation। লেভেল ১১-২১ পেইড Advanced পথ, Band 7 মানের বাক্য গঠনের জন্য।",
      "আমাদের একজন গ্র্যাজুয়েট, নারায়ণগঞ্জের এক কওমি মাদ্রাসার ছাত্র, আগে tense বুঝতেই পারত না। রেসিং গেইমের মতো প্রতিদিন GAMLISH খেলে এখন সে tense, reported speech আর complex sentence পারে।",
      "GAMLISH কোনো ব্যান্ড স্কোরের গ্যারান্টি দেয় না। এটা আপনাকে একটা শক্ত ভিত্তি দেয়, যাতে আপনার IELTS প্রস্তুতি আসলেই কাজ করে। আমার লক্ষ্য শুধু একটা অ্যাপ না: বাংলাদেশে ইংরেজি শেখার ধরন বদলে দেওয়া।",
    ],
    hesitationPrompt: "ধরুন আপনি লিখতে চান:",
    hesitationBangla: "আমি গতকাল স্কুলে গিয়েছিলাম।",
    hesitationOptions: "I went? Did I went? Did I go?",
    storyClose: "গেইম খেলুন, ইংরেজি শিখুন!",
    whatTitle: "GAMLISH কী?",
    whatBody: [
      "GAMLISH কোনো ভিডিও কোর্স নয়। এটি বাংলাদেশি শিক্ষার্থীদের জন্য গেইমভিত্তিক ইংরেজি গ্রামার প্ল্যাটফর্ম। প্রতিটি লেভেলে ছোট নোট, তারপর গেইম, আর সাথে সাথে শুধরে নেওয়া, যাতে উত্তর কেন ঠিক বা ভুল তা বোঝা যায়।",
      "লক্ষ্য হাজার হাজার শব্দ মুখস্থ করা নয়। লক্ষ্য এমন শক্ত ভিত্তি, যাতে আপনি নিজের ভুল নিজেই ধরতে পারেন, মনে মনে বাংলা থেকে অনুবাদ করা ছেড়ে দেন এবং আত্মবিশ্বাসের সঙ্গে সঠিক ইংরেজি লেখেন।",
    ],
    methodTitle: "GAMLISH কীভাবে কাজ করে: ২১টি লেভেল, ১-১০ ফ্রি",
    methodIntro:
      "এলোমেলোভাবে আজ একটু গ্রামার আর কাল কিছু ভোকাবুলারি শেখার দিন শেষ। GAMLISH একটি পরিষ্কার পথ অনুসরণ করে: ২১টি লিনিয়ার লেভেল।",
    methodExperienceNote:
      "লেভেলগুলো তৈরি হয়েছে ৪ বছরেরও বেশি ক্লাসরুম অভিজ্ঞতা এবং মে ২০২২ থেকে IELTS পড়ানোর ভিত্তিতে, বাংলাভাষীদের সবচেয়ে সাধারণ বাক্য-গঠনের দ্বিধা দূর করার জন্য। ব্যান্ড স্কোরের গ্যারান্টি নেই। ভিত্তি শক্ত হলে IELTS প্রস্তুতি কাজ করে।",
    camps: [
      {
        title: "লেভেল ১-১০: ফ্রি",
        href: FREE_PLAY_HREF,
        body: "বেসিক ইংরেজি ও পুরো tense system: word order, subject-verb agreement, Be verb, article, preposition, action word, প্রশ্ন, না-বোধক বাক্য এবং লেভেল ১০-এর Tense Graduation পর্যন্ত সব tense।",
      },
      {
        title: "লেভেল ১১-২১: পেইড Advanced",
        href: "/pricing",
        body: "Passive voice, narration ও বড় জটিল বাক্যের মতো Advanced বিষয়, সার্টিফিকেট পথসহ। শুরুর শিক্ষার্থীদের জন্য Founding মূল্য চালু।",
      },
    ],
    methodDiffTitle: "কেন এই পদ্ধতি আলাদা?",
    methodDiffBody:
      "শুধু নিয়ম জানলেই ইংরেজি শেখা হয় না, ভাষা শিখতে হয় ব্যবহারের মাধ্যমে। GAMLISH ছোট নোটের সঙ্গে গেইম প্র্যাকটিস যুক্ত করেছে, যাতে প্রতিটি নিয়ম সঙ্গে সঙ্গে প্রয়োগ করা যায়।",
    comparisonTitle: "তুলনায় GAMLISH",
    comparisonHeaders: {
      feature: "বৈশিষ্ট্য",
      traditional: "প্রচলিত পদ্ধতি",
      apps: "সাধারণ ল্যাঙ্গুয়েজ অ্যাপ",
      gamlish: "GAMLISH",
    },
    comparisonRows: [
      {
        feature: "মূল ফোকাস",
        traditional: "গ্রামার রুল ও সংজ্ঞা মুখস্থ করা",
        apps: "বিচ্ছিন্ন শব্দ ও সাধারণ অনুবাদ মুখস্থ করা",
        gamlish: "রুল বুঝে প্রতিদিন বাস্তব অনুশীলন করা",
      },
      {
        feature: "শেখার মাধ্যম",
        traditional: "দীর্ঘ লেকচার ও বই",
        apps: "ছোট কিন্তু এলোমেলো কুইজ বা গেইম",
        gamlish: "ছোট নোট, তারপর গেইম, ধাপে ধাপে",
      },
      {
        feature: "শেখার কাঠামো",
        traditional: "কোর্স বা সিলেবাস অনুযায়ী",
        apps: "নির্দিষ্ট কোনো ভিত্তি বা রোডম্যাপ ছাড়া",
        gamlish: "২১টি লিনিয়ার লেভেল, ১-১০ ফ্রি",
      },
      {
        feature: "ফলাফল",
        traditional: "রুল মনে থাকে, কিন্তু লিখতে দ্বিধা হয়",
        apps: "কিছু শব্দ জানা যায়, কিন্তু নিজে সঠিক বাক্য লেখা যায় না",
        gamlish: "শক্ত ভিত্তি ও নির্ভুল লেখার আত্মবিশ্বাস",
      },
    ],
    missionCycleTitle: "প্রতিটি লেভেল কীভাবে কাজ করে?",
    missionCycleIntro:
      "GAMLISH-এর প্রতিটি লেভেল একই ছোট চক্র অনুসরণ করে, যাতে অগ্রগতি ধারাবাহিক থাকে:",
    missionSteps: [
      {
        title: "সহজ কনসেপ্ট",
        body: "সহজ ভাষায় ছোট নোটের মাধ্যমে একটি গ্রামার আইডিয়া শেখা।",
      },
      {
        title: "বাস্তব অনুশীলন",
        body: "Sentence rearrangement, error spotting, fill in the blanks এবং translation challenge দিয়ে সঙ্গে সঙ্গে প্রয়োগ।",
      },
      {
        title: "তাৎক্ষণিক Feedback",
        body: "শুধু সঠিক বা ভুল জানা নয়, বরং কেন উত্তরটি সঠিক বা ভুল, তা বোঝা।",
      },
      {
        title: "অর্জনের আনন্দ",
        body: "প্রতিটি সঠিক উত্তরের জন্য XP অর্জন এবং পরের লেভেল আনলক।",
      },
    ],
    audienceTitle: "GAMLISH কার জন্য?",
    audience: [
      {
        title: "স্কুল, কলেজ ও মাদ্রাসা শিক্ষার্থী",
        body: "যারা শুরু থেকেই ইংরেজিতে শক্ত ভিত্তি ও স্পষ্ট পথ চান।",
      },
      {
        title: "IELTS ও চাকরিপ্রার্থী",
        body: "যারা বুঝতে পেরেছেন যে Writing বা Speaking-এর মূল বাধা দুর্বল Sentence Structure।",
      },
      {
        title: "দৈনন্দিন ব্যবহারকারী",
        body: "যারা ইমেইল, সোশ্যাল মিডিয়া বা কর্মক্ষেত্রে দ্বিধা ছাড়া আত্মবিশ্বাসের সঙ্গে সঠিক ইংরেজি লিখতে চান।",
      },
    ],
    visionTitle: "আমাদের ভিশন",
    visionBody: [
      'আমরা এমন ভবিষ্যতের স্বপ্ন দেখি, যেখানে ইংরেজি শেখা আর ভয়ের বিষয় হবে না। সাফল্য হলো: নতুন একটি ইংরেজি বাক্য লিখে আর ভাববেন না, "এটা ঠিক হয়েছে তো?" বরং জানবেন যে সেটি ঠিক।',
      "নিখুঁত সময়ের অপেক্ষা করার প্রয়োজন নেই। আজ একটি লেভেল, আগামীকাল আরেকটি; এভাবেই গড়ে উঠবে আপনার আত্মবিশ্বাস।",
    ],
    founderTitle: "ফাউন্ডারের কথা",
    founderQuote: [
      "মে ২০২২ থেকে IELTS HABIB-এ (ieltshabib.com) ওয়ান-টু-ওয়ান IELTS পড়াচ্ছি। আমার ইংরেজি C1 Advanced। মেধাবী স্টুডেন্টও বেসিক দুর্বলতায় আটকে যায়।",
      "তাই বানিয়েছি GAMLISH - The Game of English: ২১টি লিনিয়ার লেভেল, ১-১০ ফ্রি, ছোট নোট তারপর গেইম। YouTube: youtube.com/@gamlish। ব্যান্ড স্কোরের গ্যারান্টি নেই। ভিত্তি শক্ত হলে IELTS প্রস্তুতি কাজ করে।",
    ],
    founderName: "মো. হাবিবুর রহমান",
    founderRole: "IELTS Instructor এবং Founder, GAMLISH",
    founderLocation: "Sylhet, Bangladesh",
    ctaTitle: "আজই আপনার প্রথম লেভেল খেলুন",
    ctaBody: "লেভেল ১-১০ ফ্রি · ৬০ সেকেন্ডেই খেলা শুরু করুন",
    ctaPrimary: PLAY_A_LITTLE.bn,
    faqTitle: "সচরাচর জিজ্ঞাসা (FAQ)",
    faq: [
      {
        question: "GAMLISH কী এবং এটি কীভাবে কাজ করে?",
        answer:
          "GAMLISH - The Game of English একটি গেইমভিত্তিক ইংরেজি গ্রামার প্ল্যাটফর্ম। ২১টি লিনিয়ার লেভেল, প্রতিটিতে ছোট নোট তারপর গেইম। লেভেল ১-১০ ফ্রি, লেভেল ১১-২১ পেইড Advanced।",
      },
      {
        question: "GAMLISH কি নতুনদের (Beginners) জন্য উপযুক্ত?",
        answer:
          "হ্যাঁ। GAMLISH একদম বেসিক (word order, subject, Be verb) থেকে শুরু করে ধাপে ধাপে পুরো tense system ও তার পরের বিষয় পর্যন্ত শেখায়।",
      },
      {
        question: "GAMLISH কি IELTS বা Spoken English শেখায়?",
        answer:
          "GAMLISH সরাসরি কোনো IELTS বা Spoken কোর্স নয়। IELTS শুরুর আগে যে শক্ত গ্রামার ভিত্তি লাগে, GAMLISH সেটিই তৈরি করে। ব্যান্ড স্কোরের গ্যারান্টি নেই।",
      },
      {
        question: "প্রতিদিন কতটুকু সময় দিতে হবে?",
        answer:
          "এটা আপনার লক্ষ্যের ওপর নির্ভর করে। প্রতিদিন অল্প সময় দিলেই চলে, লেভেলগুলো যেকোনো গতিতে ফোকাসড রাখা হয়েছে।",
      },
      {
        question: "মোবাইল দিয়ে কি GAMLISH ব্যবহার করা যাবে?",
        answer:
          "হ্যাঁ। GAMLISH মোবাইল, ট্যাবলেট এবং কম্পিউটারসহ যেকোনো ডিভাইস থেকে ব্যবহার করা যায়।",
      },
    ],
    disclaimer:
      "GAMLISH IDP, British Council বা Cambridge Assessment English এর সাথে সংযুক্ত নয়। IELTS® সংশ্লিষ্ট মালিকদের নিবন্ধিত ট্রেডমার্ক।",
  },
};
