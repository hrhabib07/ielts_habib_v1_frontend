/**
 * Programmatic SEO entries for GAMLISH - The Game of English and high-intent search phrases.
 * Product focus: 21 linear grammar levels. Levels 1-10 free, levels 11-21 paid. IELTS Reading is parked.
 * Extend PROGRAM_SEO_PAGES to grow static routes and sitemap coverage.
 */
import { BANGLA_ANSWER_LINKS } from "@/lib/bangla-answer-links";

export interface ProgramSeoFaqItem {
  readonly question: string;
  readonly answer: string; // semantic HTML
}

export interface ProgramSeoSection {
  readonly heading: string;
  readonly body: string; // semantic HTML
}

export interface ProgramSeoPage {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly h1: string;
  readonly intro: string; // semantic HTML
  readonly sections: readonly ProgramSeoSection[];
  readonly faq: readonly ProgramSeoFaqItem[];
  /** ISO 8601 date for sitemap lastModified */
  readonly lastModified?: string;
  /** Bangla answer pages. English landing pages omit this. */
  readonly lang?: "en" | "bn";
}

/** Retired IELTS Reading SEO slugs. Permanent redirects live in next.config.ts. */
export const RETIRED_IELTS_READING_SEO_SLUGS = [
  "ielts-reading-matching-headings",
  "best-ielts-reading-modules-platform-bangladesh",
  "game-of-english-gamlish-ielts",
  "game-of-ielts-reading-writing-gamlish",
] as const;

const PROGRAM_SEO_PAGES_CONST = [
  {
    slug: "gamified-english-learning-bangladesh",
    title: "Gamified English Learning in Bangladesh | GAMLISH - The Game of English",
    description:
      "GAMLISH - The Game of English is a gamified grammar platform for Bangladeshi and Bangla-speaking learners. 21 linear levels, levels 1-10 free, in Bangla and English.",
    keywords: [
      "gamified English learning Bangladesh",
      "English learning platform Bangladesh",
      "learn English online Bangladesh",
      "Bangla speakers English",
      "GAMLISH",
      "Game of English",
    ],
    h1: "Gamified English Learning Built for Bangladesh",
    intro:
      "<p><strong>GAMLISH - The Game of English</strong> is a structured grammar program for learners who understand Bangla and want confident sentence writing. Instead of endless grammar videos, you play 21 levels in order and see your progress on a clear roadmap. Levels 1-10 are completely free.</p>",
    sections: [
      {
        heading: "Why Bangladesh learners need a grammar foundation",
        body: "<p>Many students freeze on simple English sentences after years of classes. The gap is usually a weak sentence foundation, not lack of effort. GAMLISH turns core grammar into levels so practice becomes habitual and measurable.</p><ul><li><strong>21 linear levels:</strong> One clear path from easy to hard.</li><li><strong>Levels 1-10 free:</strong> Start playing without paying.</li><li><strong>Levels 11-21 paid:</strong> Continue the same path when you are ready.</li></ul>",
      },
      {
        heading: "What GAMLISH is (and is not)",
        body: "<p>GAMLISH builds the sentence skills you need before spoken fluency or exam prep feels fair. It is not a direct IELTS Reading course and not a speaking-only class. When you are ready for IELTS later, a strong grammar foundation makes that work easier. <a href=\"/register?next=/player\">Play the free levels</a> to see how it works.</p>",
      },
    ],
    faq: [
      {
        question: "Is GAMLISH only for students in Bangladesh?",
        answer:
          "<p>GAMLISH is built first for <strong>Bangla-speaking learners</strong>, especially in Bangladesh, and it also serves Bangla speakers abroad who want the same grammar path.</p>",
      },
      {
        question: "Is GAMLISH the same as GAMELISH or G-A-M-L-I-S-H?",
        answer:
          "<p>The official brand is <strong>GAMLISH - The Game of English</strong>. <em>GAMELISH</em> and letter-split forms like <strong>G-A-M-L-I-S-H</strong> are common misspellings of the same product.</p>",
      },
      {
        question: "Which levels are free?",
        answer:
          "<p>Levels 1-10 are completely free. Levels 11-21 are paid. <a href=\"/register?next=/player\">Start with the free levels</a>.</p>",
      },
      {
        question: "Does GAMLISH teach IELTS Reading right now?",
        answer:
          "<p>No. The current live product is the 21-level grammar path. IELTS Reading modules are not the active public focus.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "english-foundations-levels-gamlish",
    title: "21 Grammar Levels, 1-10 Free | GAMLISH - The Game of English",
    description:
      "Learn English grammar on GAMLISH through 21 linear levels: levels 1-10 free, levels 11-21 paid, with visible roadmap progress for Bangla-speaking learners.",
    keywords: [
      "English grammar levels",
      "English levels",
      "gamified English levels",
      "English roadmap",
      "GAMLISH levels",
      "learn English by playing",
    ],
    h1: "21 Linear Levels: Levels 1-10 Free, 11-21 Paid",
    intro:
      "<p>GAMLISH structures English grammar like a skill path. You move through <strong>21 linear levels</strong> one after another and unlock the next level when you are ready. <strong>Levels 1-10 are completely free</strong>, and levels 11-21 are paid. That keeps learning active instead of stuck in long lectures.</p>",
    sections: [
      {
        heading: "How the level loop works",
        body: "<p>Each level focuses on a concrete grammar skill, then asks you to use it. The loop is simple:</p><ol><li>Learn the idea in context.</li><li>Play and practice in short stages.</li><li>Prove it, then move forward to the next level.</li></ol><p>That design rewards consistency more than binge watching.</p>",
      },
      {
        heading: "Built from classroom experience",
        body: "<p>Founder MD Habibur Rahman has instructed IELTS and ESL learners since May 2022. GAMLISH encodes that classroom pattern into a product: most learners need a stronger sentence foundation before advanced goals feel achievable.</p>",
      },
    ],
    faq: [
      {
        question: "What will I practice on GAMLISH?",
        answer:
          "<p>You practice grammar in use through 21 linear levels: sentence building, word order, tense, article, preposition, and more, with progress tracked on your roadmap.</p>",
      },
      {
        question: "Do I need to finish everything in one sitting?",
        answer:
          "<p>No. Levels are designed as completable stages so you can make progress in focused sessions and return to the roadmap later.</p>",
      },
      {
        question: "Where do I start?",
        answer:
          "<p><a href=\"/register?next=/player\">Play the free levels</a> first. Levels 1-10 are free. Review <a href=\"/about\">About</a> for the method and <a href=\"/pricing\">Pricing</a> for levels 11-21.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "game-of-english-gamlish",
    title: "Game of English: What GAMLISH Means | GAMLISH - The Game of English",
    description:
      "GAMLISH - The Game of English: 21 linear grammar levels for Bangla-speaking learners. Levels 1-10 free, levels 11-21 paid. Progress like a skill tree, not a random playlist.",
    keywords: [
      "Game of English",
      "GAMLISH",
      "gamified English",
      "English skill tree",
      "English learning game Bangladesh",
    ],
    h1: "The Game of English: Why GAMLISH Uses Levels, Not Guesswork",
    intro:
      "<p><strong>Game of English</strong> is the design philosophy behind GAMLISH. You level specific grammar skills, repeat hard parts, and see advancement on a roadmap. Motivation spikes fade; systems compound.</p>",
    sections: [
      {
        heading: "Progression beats passive content",
        body: "<p>A library of videos does not force mastery. GAMLISH asks for completion:</p><ul><li>Clear level goals.</li><li>Stage-by-stage practice.</li><li>Visible checkpoints and XP.</li><li>21 levels in one linear order, so you always know the next step.</li></ul>",
      },
      {
        heading: "Grammar first, advanced goals later",
        body: "<p>Confident emails, workplace writing, spoken fluency, and exam prep all depend on accurate sentences. GAMLISH focuses on that grammar foundation now so later goals rest on something solid. <a href=\"/register?next=/player\">Play the free levels</a> to start.</p>",
      },
    ],
    faq: [
      {
        question: "What does Game of English mean?",
        answer:
          "<p>It means <strong>modular progression</strong>: isolate a grammar skill, practice it in a level, measure progress, then unlock the next level. The \"game\" is consistency with a repeatable method.</p>",
      },
      {
        question: "Is GAMLISH a casual game or a real course?",
        answer:
          "<p>It is a serious grammar program delivered with game mechanics (levels, roadmap, XP) so daily practice is easier to sustain. Levels 1-10 are free, levels 11-21 are paid.</p>",
      },
      {
        question: "People spell it GAMELISH or G-A-M-L-I-S-H. Which is correct?",
        answer:
          "<p>The official brand is <strong>GAMLISH - The Game of English</strong>. <em>GAMELISH</em> and letter-split forms are common search variants for the same platform.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "learn-english-by-playing-bangla",
    title: "Learn English by Playing (Bangla Speakers) | GAMLISH - The Game of English",
    description:
      "Learn English by playing on GAMLISH: Bangla-friendly grammar levels with progress you can see. Levels 1-10 free, levels 11-21 paid. Built for learners who think in Bangla.",
    keywords: [
      "learn English by playing",
      "Bangla speakers learn English",
      "English for Bangla speakers",
      "খেলার ছলে ইংরেজি",
      "GAMLISH Bangla",
      "English grammar Bangladesh",
    ],
    h1: "Learn English by Playing: Built for Bangla Speakers",
    intro:
      "<p>If you understand Bangla but still hesitate when writing a simple English sentence, you are not alone. GAMLISH is designed for that exact gap: <strong>খেলার ছলেই ইংরেজি শিখি</strong> (learn English by playing) through 21 structured levels. Levels 1-10 are free.</p>",
    sections: [
      {
        heading: "Why Bangla-first learners get stuck",
        body: "<p>You can watch English content and still freeze when producing sentences. GAMLISH bridges that with guided practice that starts from how Bangla speakers actually think, then builds accurate English structure step by step.</p>",
      },
      {
        heading: "A path you can follow every day",
        body: "<p>Open the roadmap, pick the next level, complete stages, and move on. That reduces decision fatigue and replaces \"what should I study today?\" with a clear next action. <a href=\"/register?next=/player\">Play the free levels</a> to begin.</p>",
      },
    ],
    faq: [
      {
        question: "Do I need advanced English to start GAMLISH?",
        answer:
          "<p>No. GAMLISH is a grammar path for learners who understand Bangla and want stronger sentence confidence. Level 1 starts from the basics.</p>",
      },
      {
        question: "Is the product in Bangla or English?",
        answer:
          "<p>GAMLISH teaches in Bangla and English, designed around Bangla-speaking learners, while training you to use accurate English in practice.</p>",
      },
      {
        question: "How do I contact support?",
        answer:
          "<p>Public support is available via WhatsApp and <a href=\"mailto:support@gamlish.com\">support@gamlish.com</a>. See <a href=\"/about\">About</a> and the site footer for current channels.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "ai-english-speaking-practice-bangladesh",
    title: "AI English Speaking Practice in Bangladesh (Coming Soon) | GAMLISH",
    description:
      "GAMLISH is building AI-assisted English speaking practice for Bangladeshi learners, combined with real-human squad speaking. Coming soon. Play levels 1-10 free today.",
    keywords: [
      "AI English speaking practice Bangladesh",
      "English speaking practice online Bangladesh",
      "speak English with AI",
      "squad English speaking",
      "GAMLISH speaking coming soon",
    ],
    h1: "AI English Speaking Practice for Bangladesh Learners (Coming Soon)",
    intro:
      "<p><strong>Coming soon on GAMLISH:</strong> AI-assisted speaking practice designed for Bangla-speaking learners in Bangladesh. Squads will also support speaking practice with <strong>real humans</strong>. Speaking tools are not live yet.</p><p>Today you can <a href=\"/register?next=/player\">play the free levels</a> (levels 1-10) so your sentences are ready when speaking practice launches.</p>",
    sections: [
      {
        heading: "Human speaking + AI speaking (roadmap)",
        body: "<p>GAMLISH plans to combine both:</p><ul><li><strong>Human practice:</strong> speak with real people in your squad.</li><li><strong>AI practice:</strong> guided speaking reps and feedback when you need extra practice alone.</li></ul><p>Neither speaking mode should replace a strong foundation. That is why the 21 grammar levels are live first.</p>",
      },
      {
        heading: "What you can do now",
        body: "<p>Play the levels and build sentence confidence. Levels 1-10 are free and levels 11-21 are paid. Follow <a href=\"/about\">About</a> and <a href=\"/blog\">Blog</a> for updates. When speaking tools ship, learners already on the roadmap will be ready to use them.</p>",
      },
    ],
    faq: [
      {
        question: "Is AI speaking practice available on GAMLISH today?",
        answer:
          "<p><strong>No.</strong> AI speaking practice is <strong>coming soon</strong>. Do not treat it as a live feature yet.</p>",
      },
      {
        question: "Will I only practice with AI?",
        answer:
          "<p>No. The plan is <strong>human squad speaking + AI practice</strong> together, so you get real conversation and guided solo reps.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "ai-english-writing-practice-with-squads",
    title: "AI English Writing Practice with Squads (Coming Soon) | GAMLISH",
    description:
      "GAMLISH is building AI writing practice plus real-human squad writing for Bangla-speaking learners. Coming soon. Play levels 1-10 free today.",
    keywords: [
      "AI English writing practice",
      "English writing with friends",
      "squad English writing",
      "English writing Bangladesh",
      "GAMLISH writing coming soon",
    ],
    h1: "AI Writing Practice + Human Squad Writing (Coming Soon)",
    intro:
      "<p><strong>Coming soon:</strong> AI-assisted English writing practice on GAMLISH, combined with writing practice between real humans in squads. Writing tools are not available yet.</p><p>Right now, GAMLISH helps you build the sentence foundation those writing tools will sit on, through 21 linear levels.</p>",
    sections: [
      {
        heading: "Why writing needs both humans and AI",
        body: "<p>AI can give fast, private feedback loops. Humans in a squad give real audience pressure and peer accountability. GAMLISH is designing both to work together, not as a replacement for each other.</p>",
      },
      {
        heading: "Start with the levels",
        body: "<p>If writing still feels scary, the bottleneck is often weak sentence structure. <a href=\"/register?next=/player\">Play the free levels</a> (1-10) first, then layer writing practice when it launches. See <a href=\"/pricing\">Pricing</a> for levels 11-21.</p>",
      },
    ],
    faq: [
      {
        question: "Can I use AI writing feedback on GAMLISH now?",
        answer:
          "<p><strong>Not yet.</strong> AI writing practice is marked <strong>coming soon</strong>.</p>",
      },
      {
        question: "Will squads include writing with real people?",
        answer:
          "<p>Yes. The roadmap includes <strong>human squad writing practice</strong> alongside AI-assisted writing practice.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "english-listening-practice-coming-soon-gamlish",
    title: "English Listening Practice (Coming Soon) | GAMLISH",
    description:
      "English listening practice is coming soon on GAMLISH for Bangladeshi and Bangla-speaking learners. The 21 grammar levels are live today, levels 1-10 free.",
    keywords: [
      "English listening practice Bangladesh",
      "listening English online",
      "GAMLISH listening coming soon",
      "learn English listening Bangla",
    ],
    h1: "English Listening Practice on GAMLISH (Coming Soon)",
    intro:
      "<p><strong>Listening practice is coming soon</strong> on GAMLISH. It is not live yet. GAMLISH currently focuses on 21 gamified grammar levels so learners build core skills first.</p>",
    sections: [
      {
        heading: "Where listening fits in the roadmap",
        body: "<p>Listening will join speaking and writing as upcoming skill tools. Together with squads and AI practice, GAMLISH aims to cover a fuller English path for learners in Bangladesh, without pretending unfinished tools are already shipping.</p>",
      },
      {
        heading: "What to do while you wait",
        body: "<p>Keep playing the levels. Strong sentence control helps listening and speaking later. <a href=\"/register?next=/player\">Play the free levels</a> and read updates on the <a href=\"/blog\">GAMLISH blog</a>.</p>",
      },
    ],
    faq: [
      {
        question: "Is listening available now?",
        answer: "<p><strong>No.</strong> Listening practice is <strong>coming soon</strong>.</p>",
      },
      {
        question: "Is GAMLISH only for grammar?",
        answer:
          "<p>Today the live product is the 21-level grammar path, with levels 1-10 free. Speaking, writing, and listening tools are on the public roadmap as coming soon.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "human-and-ai-english-practice-squads",
    title: "Human + AI English Practice in Squads (Coming Soon) | GAMLISH",
    description:
      "GAMLISH will combine real-human squad practice for speaking and writing with AI-assisted practice. Coming soon for learners in Bangladesh. The 21 levels are live now.",
    keywords: [
      "English practice with friends",
      "squad English learning",
      "AI English practice Bangladesh",
      "human and AI language learning",
      "best English learning platform Bangladesh",
      "GAMLISH squads",
    ],
    h1: "Human Squad Practice + AI Practice (Coming Soon)",
    intro:
      "<p>GAMLISH squads already create accountability. Next, squad-based practice will support <strong>speaking and writing with real humans</strong>, while AI tools add guided practice and feedback. <strong>This combined system is coming soon</strong> and is not fully available yet.</p>",
    sections: [
      {
        heading: "The model GAMLISH is building",
        body: "<ul><li><strong>Humans:</strong> real speaking and writing practice inside squads.</li><li><strong>AI:</strong> extra reps, prompts, and feedback when peers are offline.</li><li><strong>Levels first:</strong> 21 linear grammar levels that are live today.</li><li><strong>Listening:</strong> also coming soon on the same path.</li></ul><p>That combination is how GAMLISH aims to become a complete English learning platform for Bangladeshi students, without overselling unfinished features.</p>",
      },
      {
        heading: "Why this matters for Bangladesh learners",
        body: "<p>Many learners only get passive video content. GAMLISH is built for active practice: <a href=\"/register?next=/player\">play levels 1-10 free</a> now, then grow into speaking, writing, and listening with both people and AI when those tools launch.</p>",
      },
    ],
    faq: [
      {
        question: "Is human + AI practice live today?",
        answer:
          "<p>Squads exist for community and accountability. Full <strong>human speaking/writing practice + AI practice</strong> is <strong>coming soon</strong>.</p>",
      },
      {
        question: "Is GAMLISH a strong English learning platform for Bangladesh?",
        answer:
          "<p>GAMLISH is built specifically for Bangla-speaking learners in Bangladesh around gamified grammar levels, with a clear roadmap for speaking, writing, and listening. Judge it by the live 21-level product today and the honest coming-soon roadmap for the rest.</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "ingreji-shekhar-app-bangla",
    lang: "bn",
    title: "ইংরেজি শেখার অ্যাপ বাংলা ভাষায় | GAMLISH - The Game of English",
    description:
      "বাংলা বোঝেন এবং ইংরেজি শেখার অ্যাপ খুঁজছেন? GAMLISH ওয়েবে লেভেল খেলে গ্রামার ও বাক্য গঠন শেখায়। লেভেল 1-10 সম্পূর্ণ ফ্রি, লেভেল 11-21 পেইড।",
    keywords: [
      "ইংরেজি শেখার অ্যাপ",
      "ইংরেজি শেখার অ্যাপ বাংলা",
      "বাংলায় ইংরেজি শেখার ওয়েবসাইট",
      "GAMLISH",
    ],
    h1: "ইংরেজি শেখার অ্যাপ, বাংলা ভাষায়",
    intro:
      "<p><strong>ইংরেজি শেখার অ্যাপ</strong> খুঁজলে, যারা বাংলা বোঝেন তাদের জন্য GAMLISH একটা ওয়েব অ্যাপ। ফোনে বা কম্পিউটারে খুললেই হয়। এখানে ভিডিও দেখে বসে থাকতে হয় না। প্রতিদিন একটা লেভেল খেলে গ্রামার আর বাক্য গঠন প্র্যাকটিস করেন।</p>",
    sections: [
      {
        heading: "এই অ্যাপে কী আছে, কী নেই",
        body: "<p>GAMLISH <strong>IELTS কোর্স নয়</strong> এবং <strong>Spoken English ক্লাসও নয়</strong>। লাইভ শিক্ষক, ভয়েস কল বা স্পিকিং প্র্যাকটিস এখানে নেই। যা আছে: বাংলা চিন্তা থেকে সঠিক ইংরেজি বাক্য লেখা, word order, tense, article, preposition, তারপর Voice, Narration ও বড় বাক্য। পুরো পথ <strong>21টি লেভেল</strong>, একটার পর একটা।</p><p><strong>লেভেল 1-10 সম্পূর্ণ ফ্রি</strong>, লেভেল 11-21 পেইড। পেইড লেভেলের পেমেন্ট bKash-এ। বিস্তারিত <a href=\"/pricing\">প্রাইসিং</a> পেজে। <a href=\"/register?next=/player\">ফ্রি লেভেল খেলুন</a>।</p>",
      },
      {
        heading: "কার জন্য",
        body: "<p>বাংলা মাধ্যম, চাকরির আবেদন, বা নিজের লেখায় যারা সাধারণ ইংরেজি বাক্যে থমকে যান। ইংরেজি একদম দুর্বল হলেও লেভেল 1 শূন্য থেকে শুরু। বিস্তারিত: <a href=\"/gamlish-ki\">GAMLISH কী</a> এবং <a href=\"/bangla-medium-ingreji-grammar\">বাংলা মিডিয়ামের গ্রামার চর্চা</a>।</p>",
      },
    ],
    faq: [
      {
        question: "GAMLISH কি ফোনের অ্যাপ?",
        answer:
          "<p>আলাদা অ্যাপ স্টোর ইনস্টল লাগে না। ব্রাউজারে খোলে, ফোন ও কম্পিউটার দুটোতেই। বাংলাভাষী শিক্ষার্থীর জন্য বানানো।</p>",
      },
      {
        question: "এটা কি ইংরেজি বলার অ্যাপ?",
        answer:
          "<p>না। এখনকার প্রোডাক্ট লেখার ইংরেজি: গ্রামার ও বাক্য। কথা বলার ক্লাস এখানে নেই।</p>",
      },
      {
        question: "শুরু করতে কী করতে হবে?",
        answer:
          "<p><a href=\"/register?next=/player\">ফ্রি লেভেল খেলুন</a>। লেভেল 1-10 সম্পূর্ণ ফ্রি। লেভেল 11-21 পেইড।</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "bangla-medium-ingreji-grammar",
    lang: "bn",
    title: "বাংলা মিডিয়াম শিক্ষার্থীদের ইংরেজি গ্রামার চর্চা | GAMLISH",
    description:
      "বাংলা মিডিয়াম শিক্ষার্থীদের ইংরেজি গ্রামার চর্চা GAMLISH-এ: word order, tense, article, preposition। 21টি লেভেল, 1-10 ফ্রি। শূন্য থেকে শুরু।",
    keywords: [
      "বাংলা মিডিয়াম ইংরেজি গ্রামার",
      "ইংরেজি গ্রামার চর্চা",
      "বাংলা মাধ্যম ইংরেজি",
      "ইংরেজি বাক্য গঠন",
      "GAMLISH",
    ],
    h1: "বাংলা মিডিয়াম শিক্ষার্থীদের ইংরেজি গ্রামার চর্চা",
    intro:
      "<p>বাংলা মিডিয়ামে পড়েও ইংরেজি বাক্য আটকে গেলে সমস্যাটা মুখস্থ সংজ্ঞা নয়। সমস্যাটা হলো বাংলা চিন্তাকে সঠিক ইংরেজি word order-এ নামাতে না পারা। GAMLISH সেই চর্চাটা লেভেলে ভাগ করে দেয়।</p>",
    sections: [
      {
        heading: "চর্চাটা কীভাবে এগোয়",
        body: "<p>শুরুর লেভেলগুলোতে বাংলা আর ইংরেজি বাক্যের ফারাক, Subject-Verb, Be verb, Article এবং Preposition। কঠিন ইংরেজি সংজ্ঞা দিয়ে শুরু হয় না। সহজ বাংলায় বোঝানো হয়, তারপর গেইমে প্র্যাকটিস। পরে Voice, Narration এবং বড় বাক্য। মোট <strong>21টি লেভেল</strong>, একটার পর একটা। <strong>লেভেল 1-10 ফ্রি</strong>, লেভেল 11-21 পেইড।</p><p>প্রতিটি লেভেল একই লুপ: ছোট লেসন, তারপর খেলা, তারপর পরীক্ষা। পাস করলে পরের লেভেল খোলে।</p>",
      },
      {
        heading: "এটা ব্যাকরণের বই নয়",
        body: "<p>সিলেবাস মুখস্থ করানো হয় না। লক্ষ্য একটা: নিজে সঠিক ইংরেজি বাক্য লিখতে পারা। IELTS গ্রামার বই বা Spoken ক্লাসের বিকল্প এটি নয়। <a href=\"/ingreji-shekhar-app-bangla\">ইংরেজি শেখার অ্যাপ</a> হিসেবে কী পাবেন, আর <a href=\"/khelar-chhole-ingreji-shekha\">খেলার ছলে কীভাবে এগোয়</a>, সেটা আলাদা পাতায়। <a href=\"/register?next=/player\">ফ্রি লেভেল খেলুন</a>।</p>",
      },
    ],
    faq: [
      {
        question: "ইংরেজি খুব দুর্বল। গ্রামার চর্চা শুরু করা যাবে?",
        answer:
          "<p>হ্যাঁ। GAMLISH বাংলাভাষী শিক্ষার্থীদের জন্য শূন্য থেকে শুরু। লেভেল 1-10 ফ্রি।</p>",
      },
      {
        question: "গ্রামার কি ইংরেজিতে বোঝানো হয়?",
        answer:
          "<p>বোঝানো হয় সহজ বাংলায়। প্র্যাকটিসে লিখতে হয় ইংরেজিতে।</p>",
      },
      {
        question: "প্রতিদিন কতক্ষণ?",
        answer:
          "<p>ক্লাসের ফিক্সড সময় নেই। নিজের সুবিধামতো প্রতিদিন একটা করে লেভেল খেললেই এগোনো যায়।</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "khelar-chhole-ingreji-shekha",
    lang: "bn",
    title: "খেলার ছলে ইংরেজি শেখা | GAMLISH - The Game of English",
    description:
      "খেলার ছলে ইংরেজি শেখা মানে GAMLISH-এ প্রতিদিন একটা লেভেল: ছোট লেসন, খেলা, তারপর পরীক্ষা। 21টি লেভেল, লেভেল 1-10 সম্পূর্ণ ফ্রি।",
    keywords: [
      "খেলার ছলে ইংরেজি শেখা",
      "ইংরেজি শেখার গেইম",
      "ইংরেজি শেখার গেইম বাংলাদেশ",
      "GAMLISH",
    ],
    h1: "খেলার ছলে ইংরেজি শেখা",
    intro:
      "<p><strong>খেলার ছলে ইংরেজি শেখা</strong> GAMLISH-এ মানে গেইমের আড়ালে সিলেবাস লুকানো নয়। প্রতিটি লেভেলে একই কাজ: একটু বোঝা, তারপর খেলে প্র্যাকটিস, তারপর পরীক্ষায় পাস করা। পাস না হলে পরের লেভেল খোলে না।</p>",
    sections: [
      {
        heading: "একদিনের কাজ",
        body: "<p>রোডম্যাপ থেকে পরের লেভেল খুলুন। লম্বা লেকচার নেই। 21 বার এই লুপ ঘুরলে জার্নি শেষ। মোবাইল বা কম্পিউটার, নিজের সময়ে। লেভেল 1-10 সম্পূর্ণ ফ্রি, লেভেল 11-21 পেইড।</p>",
      },
      {
        heading: "খেলা শেষে কী থাকে",
        body: "<p>21টি লেভেল শেষ করলে সার্টিফিকেটের জন্য আবেদন করা যায়। সার্টিফিকেট বোনাস। আসল পরীক্ষা হলো আপনি নিজে সঠিক বাক্য লিখতে পারছেন কি না। শুরু <a href=\"/register?next=/player\">ফ্রি লেভেল</a> দিয়ে। পণ্যটা কী, তা <a href=\"/gamlish-ki\">GAMLISH কী</a> পাতায়।</p>",
      },
    ],
    faq: [
      {
        question: "এটা কি শুধুই গেইম?",
        answer:
          "<p>না। ইংরেজি গ্রামারের ভিত্তি শেখার কোর্স, গেইমের নিয়মে সাজানো। লেভেল, রোডম্যাপ, আর পাস না করলে এগোতে না পারা।</p>",
      },
      {
        question: "বাংলাদেশ থেকে খেলা যাবে?",
        answer:
          "<p>হ্যাঁ। বাংলাভাষী শিক্ষার্থীদের জন্য বানানো। পেইড লেভেলের পেমেন্ট bKash-এ, বিস্তারিত <a href=\"/pricing\">প্রাইসিং</a> পেজে।</p>",
      },
      {
        question: "কথা বলা বা IELTS কি এই গেইমে আছে?",
        answer:
          "<p>না। এটা Spoken ক্লাস নয়, IELTS কোর্সও নয়। ফোকাস গ্রামার ও লেখার বাক্য।</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
  {
    slug: "gamlish-ki",
    lang: "bn",
    title: "GAMLISH কী | GAMLISH - The Game of English",
    description:
      "GAMLISH (গ্যামলিশ) বাংলাদেশের বাংলাভাষী শিক্ষার্থীদের ইংরেজি গ্রামার শেখার ওয়েবসাইট। IELTS নয়, Spoken ক্লাসও নয়। 21টি লেভেল, 1-10 ফ্রি, 11-21 পেইড।",
    keywords: [
      "GAMLISH কী",
      "গ্যামলিশ",
      "GAMELISH",
      "GAMLISH ইংরেজি",
      "ইংরেজি শেখার ওয়েবসাইট বাংলাদেশ",
    ],
    h1: "GAMLISH কী",
    intro:
      "<p><strong>GAMLISH - The Game of English</strong> (বাংলায় গ্যামলিশ) একটা ইংরেজি শেখার ওয়েবসাইট। অফিসিয়াল বানান GAMLISH। GAMELISH বা G-A-M-L-I-S-H লিখে সার্চ করলেও এই একই জায়গা। এটা বাংলাদেশের বাংলাভাষী শিক্ষার্থীদের জন্য, যারা সাধারণ ইংরেজি বাক্যে থেমে যান।</p>",
    sections: [
      {
        heading: "কী শেখায়",
        body: "<p>ইংরেজির মজবুত গ্রামার ভিত্তি: গ্রামার, বাক্য গঠন, আর নিজের বাংলা চিন্তা থেকে সঠিক ইংরেজি বাক্য। <strong>21টি লেভেল</strong>, একটার পর একটা। শুরু বেসিক থেকে, শেষে Voice, Narration ও বড় বাক্য। 21টি লেভেল শেষ করলে সার্টিফিকেটের জন্য আবেদন করা যায়।</p><p>এটা IELTS Reading, Listening, Speaking বা Writing band শেখায় না। স্পিকিং প্র্যাকটিসও নেই। IELTS বা Spoken এর আগে যে ভিত্তি লাগে, সেটাই এখানকার কাজ।</p>",
      },
      {
        heading: "কীভাবে শুরু",
        body: "<p><a href=\"/register?next=/player\">ফ্রি লেভেল খেলুন</a>। লেভেল 1-10 সম্পূর্ণ ফ্রি, লেভেল 11-21 পেইড। পেইড লেভেলের পেমেন্ট bKash-এ, বিস্তারিত <a href=\"/pricing\">প্রাইসিং</a> পেজে। আরও উত্তর: <a href=\"/ingreji-shekhar-app-bangla\">ইংরেজি শেখার অ্যাপ</a>, <a href=\"/bangla-medium-ingreji-grammar\">গ্রামার চর্চা</a>, <a href=\"/khelar-chhole-ingreji-shekha\">খেলার ছলে শেখা</a>।</p>",
      },
    ],
    faq: [
      {
        question: "গ্যামলিশ আর GAMLISH কি আলাদা?",
        answer:
          "<p>না। একই প্রোডাক্ট। অফিসিয়াল নাম <strong>GAMLISH - The Game of English</strong>। গ্যামলিশ বাংলা উচ্চারণ, GAMELISH সাধারণ ভুল বানান।</p>",
      },
      {
        question: "এটা কি বাংলাদেশের জন্য?",
        answer:
          "<p>হ্যাঁ। প্রথমে বাংলাভাষী শিক্ষার্থীদের জন্য, বিশেষ করে বাংলাদেশে। বাংলায় বোঝানো হয়, প্র্যাকটিস ইংরেজিতে।</p>",
      },
      {
        question: "ফ্রি কী?",
        answer:
          "<p>লেভেল 1 থেকে 10 সম্পূর্ণ ফ্রি। লেভেল 11 থেকে 21 পেইড। হিডেন চার্জ নেই।</p>",
      },
    ],
    lastModified: "2026-12-08",
  },
] as const;

export const PROGRAM_SEO_PAGES: readonly ProgramSeoPage[] =
  PROGRAM_SEO_PAGES_CONST as readonly ProgramSeoPage[];

const SLUG_SET = new Set(PROGRAM_SEO_PAGES.map((p) => p.slug));

export function isProgramSeoSlug(slug: string): slug is ProgramSeoPage["slug"] {
  return SLUG_SET.has(slug);
}

export function getProgramSeoPage(slug: string): ProgramSeoPage | undefined {
  return PROGRAM_SEO_PAGES.find((p) => p.slug === slug);
}

export function getProgramSeoStaticParams(): { slug: string }[] {
  return PROGRAM_SEO_PAGES.map((p) => ({ slug: p.slug }));
}

/** Bangla pages that answer the phrases people type. */
export function getBanglaAnswerPages(): readonly ProgramSeoPage[] {
  return PROGRAM_SEO_PAGES.filter((page) => page.lang === "bn");
}

const banglaBySlug = new Map(getBanglaAnswerPages().map((page) => [page.slug, page]));
for (const link of BANGLA_ANSWER_LINKS) {
  const page = banglaBySlug.get(link.slug);
  if (!page || page.h1 !== link.h1 || page.description !== link.description) {
    throw new Error(`Bangla answer link out of sync with seo-data: ${link.slug}`);
  }
}
