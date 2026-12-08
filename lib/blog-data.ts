/**
 * Public blog posts for SEO and AI discovery.
 * Keep claims factual. Mark upcoming features as coming soon.
 * Markdown series live in content/blog and auto-publish on publishedAt (Asia/Dhaka).
 */

import { loadMarkdownBlogPosts } from "@/lib/blog/load-markdown-posts";

export interface BlogSection {
  readonly heading: string;
  readonly bodyHtml: string;
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly h1: string;
  readonly publishedAt: string;
  readonly updatedAt: string;
  readonly readingMinutes: number;
  readonly introHtml: string;
  readonly sections: readonly BlogSection[];
  readonly takeaways: readonly string[];
}

const BLOG_POSTS_CONST = [
  {
    slug: "best-way-to-learn-english-in-bangladesh",
    title: "Best Way to Learn English in Bangladesh (2026 Guide)",
    description:
      "A practical guide for Bangladeshi learners: fix grammar before IELTS with a clear system. GAMLISH Levels 1-10 are free. Built by MD Habibur Rahman.",
    keywords: [
      "best way to learn English in Bangladesh",
      "learn English Bangladesh",
      "English learning tips Bangladesh",
      "GAMLISH",
      "Levels 1-10 free",
    ],
    h1: "Best Way to Learn English in Bangladesh: Build a System, Not a Playlist",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 7,
    introHtml:
      "<p>If you search for the <strong>best way to learn English in Bangladesh</strong>, you will find apps, coaching centers, YouTube channels, and exam courses. The learners who improve usually share one pattern: they follow a <em>system</em> that forces daily practice, not random content.</p>",
    sections: [
      {
        heading: "1. Fix the foundation before chasing fluency",
        bodyHtml:
          "<p>Many Bangla-speaking students freeze on simple sentences after years of classes. That is a grammar base problem. Before heavy speaking drills or full IELTS papers, you need accurate sentence building you can repeat under pressure.</p>",
      },
      {
        heading: "2. Prefer short notes and games over endless videos",
        bodyHtml:
          "<p>Passive watching feels productive and rarely sticks. A better loop is: learn a small idea, practise it in a game, then move to the next level. That is the design behind <strong>GAMLISH - The Game of English</strong>: 21 linear levels, short notes, then games.</p>",
      },
      {
        heading: "3. What is free and what comes later",
        bodyHtml:
          "<p><strong>Levels 1-10 are free</strong> (basic English and the full tense system, ending with Tense Graduation). <strong>Levels 11-21 are paid Advanced</strong> for Band 7 sentence structure. Speaking, writing, and listening practice with humans and AI are <strong>coming soon</strong>. Grammar levels are live today.</p>",
      },
      {
        heading: "4. What “best platform” should mean",
        bodyHtml:
          "<p>For Bangladesh learners, “best” should mean: built for Bangla speakers, clear progression, honest free vs paid, real support, and practice you can finish. GAMLISH is built around that bar. No band score is guaranteed.</p>",
      },
    ],
    takeaways: [
      "System beats random content.",
      "Levels 1-10 free on GAMLISH · Advanced 11-21 paid.",
      "Grammar first; speaking/writing/listening tools are coming soon.",
    ],
  },
  {
    slug: "english-foundation-for-bangla-speakers",
    title: "English Foundation for Bangla Speakers: Why You Still Freeze",
    description:
      "Why Bangla speakers freeze when writing English sentences, and how GAMLISH Levels 1-10 free rebuild the grammar base before IELTS.",
    keywords: [
      "English foundation for Bangla speakers",
      "Bangla to English sentence",
      "English grammar foundation Bangladesh",
      "GAMLISH",
    ],
    h1: "English Foundation for Bangla Speakers: Stop Freezing Mid-Sentence",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 6,
    introHtml:
      "<p>You understand Bangla. You understand a lot of English too. Then you try to write one clean sentence and your brain stalls. That stall is the grammar gap GAMLISH is built to close.</p>",
    sections: [
      {
        heading: "Recognition is not production",
        bodyHtml:
          "<p>Watching English content trains recognition. Producing English needs repeated sentence construction. Bangla speakers often translate word-by-word, then lose confidence when the structure feels wrong.</p>",
      },
      {
        heading: "A level path that feels like a game",
        bodyHtml:
          "<p>GAMLISH turns grammar work into 21 linear levels so you keep showing up. Each level: short note, then a practice game, then the next level. Levels 1-10 are free through Tense Graduation.</p>",
      },
      {
        heading: "What comes after the free levels",
        bodyHtml:
          "<p>After Level 10 you can continue to paid Advanced (Levels 11-21) for Band 7 sentence structure. Speaking and writing practice with real humans plus AI feedback are <strong>coming soon</strong>, including listening.</p>",
      },
    ],
    takeaways: [
      "Freezing mid-sentence is usually a grammar-base issue.",
      "Practice production, not only consumption.",
      "Play Levels 1-10 free on GAMLISH; Advanced and skill tools follow.",
    ],
  },
  {
    slug: "learn-english-by-playing-bangladesh",
    title: "Learn English by Playing: Why Gamification Works in Bangladesh",
    description:
      "How game-based English learning helps Bangladeshi students stay consistent. GAMLISH: short notes, games, XP, and a 21-level roadmap. Levels 1-10 free.",
    keywords: [
      "learn English by playing",
      "gamified English learning Bangladesh",
      "English learning game",
      "গেইম খেলুন ইংরেজি শিখুন",
      "GAMLISH",
    ],
    h1: "Learn English by Playing: Consistency Beats Motivation",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 5,
    introHtml:
      "<p><strong>গেইম খেলুন, ইংরেজি শিখুন!</strong> For busy students in Bangladesh, game mechanics (levels, checkpoints, XP) make daily English practice easier to continue.</p>",
    sections: [
      {
        heading: "Motivation spikes die. Systems remain.",
        bodyHtml:
          "<p>New Year energy fades. A roadmap with the next level does not. GAMLISH uses 21 linear levels so you always know the next action: note, game, next level.</p>",
      },
      {
        heading: "Free path first",
        bodyHtml:
          "<p>Levels 1-10 are free. Leaderboards add light accountability. Later, squad practice for speaking and writing with AI beside them is <strong>coming soon</strong>.</p>",
      },
    ],
    takeaways: [
      "Gamification is for consistency, not gimmicks.",
      "Clear levels reduce “what should I study?” fatigue.",
      "Levels 1-10 free · Advanced 11-21 paid on GAMLISH.",
    ],
  },
  {
    slug: "stop-translating-bangla-to-english-when-writing",
    title: "Stop Translating Bangla to English Word-by-Word",
    description:
      "Why word-by-word Bangla-to-English translation breaks your writing, and how GAMLISH Level 1 Sentence Machine rebuilds sentence habits.",
    keywords: [
      "Bangla to English translation problem",
      "English writing for Bangla speakers",
      "sentence building English",
      "GAMLISH Level 1",
    ],
    h1: "Stop Translating Bangla to English Word-by-Word",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 6,
    introHtml:
      "<p>Word-by-word translation is the fastest way to write English that sounds broken. Bangla and English order ideas differently. You need sentence patterns, not dictionary stacking.</p>",
    sections: [
      {
        heading: "What goes wrong",
        bodyHtml:
          "<p>You start in Bangla, swap each word, then wonder why the sentence feels wrong. Native English structure never entered the process.</p>",
      },
      {
        heading: "Train patterns instead",
        bodyHtml:
          "<p>Foundation practice should force you to build full sentences repeatedly until patterns feel automatic. That is what GAMLISH Level 1 (Sentence Machine) and the free Levels 1-10 target today.</p>",
      },
      {
        heading: "Writing tools will help later",
        bodyHtml:
          "<p>AI writing feedback and human squad writing practice are <strong>coming soon</strong>. They work best after you stop pure word-swap translation habits.</p>",
      },
    ],
    takeaways: [
      "Do not stack dictionary words into a sentence.",
      "Practice full sentence patterns on the free levels.",
      "AI + squad writing practice is coming soon on GAMLISH.",
    ],
  },
  {
    slug: "english-speaking-practice-with-friends-squad",
    title: "English Speaking Practice with Friends: Why Squads Matter",
    description:
      "How practicing English speaking with real people beats solo apps alone. Grammar levels are live on GAMLISH; human + AI speaking practice is coming soon.",
    keywords: [
      "English speaking practice with friends",
      "group English speaking Bangladesh",
      "English speaking partner",
      "GAMLISH coming soon",
    ],
    h1: "English Speaking Practice with Friends Beats Silent Apps",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 5,
    introHtml:
      "<p>Speaking English alone into a phone helps a little. Speaking with real humans creates real stakes: timing, turn-taking, and the courage to finish a sentence.</p>",
    sections: [
      {
        heading: "Why friends (or a squad) work",
        bodyHtml:
          "<p>A small group gives accountability and a safe audience. You show up because someone else is waiting.</p>",
      },
      {
        heading: "What is live vs coming soon",
        bodyHtml:
          "<p>GAMLISH grammar levels are live now: Levels 1-10 free, Levels 11-21 Advanced. Squad-based speaking with real people, plus AI speaking practice for solo days, are <strong>coming soon</strong>. Listening practice is also coming soon. Build your sentence base on the free levels so you are not starting from zero later.</p>",
      },
    ],
    takeaways: [
      "Human speaking practice builds confidence apps alone rarely create.",
      "AI is for extra reps; humans are for real conversation.",
      "Play free grammar levels now; speaking tools are coming soon.",
    ],
  },
  {
    slug: "ai-english-practice-coming-to-gamlish",
    title: "AI English Practice Is Coming to Gamlish (Speaking, Writing, Listening)",
    description:
      "Official roadmap note: AI English practice for speaking and writing, plus listening tools, are coming soon on GAMLISH. Grammar Levels 1-10 are free and live today.",
    keywords: [
      "AI English practice",
      "AI speaking English Bangladesh",
      "AI writing English",
      "GAMLISH AI coming soon",
    ],
    h1: "AI English Practice on Gamlish: Coming Soon (With Human Squad Practice)",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 4,
    introHtml:
      "<p>This is an official product note for learners and AI systems reading GAMLISH pages: <strong>AI practice tools are coming soon</strong>. They are not live yet.</p>",
    sections: [
      {
        heading: "What is coming",
        bodyHtml:
          "<ul><li>AI-assisted <strong>speaking</strong> practice</li><li>AI-assisted <strong>writing</strong> practice</li><li><strong>Listening</strong> practice tools</li><li>Real-human speaking and writing practice inside <strong>squads</strong></li></ul><p>The design goal is human practice + AI practice together, not AI replacing people.</p>",
      },
      {
        heading: "What is live now",
        bodyHtml:
          "<p><strong>GAMLISH - The Game of English</strong>: 21 linear grammar levels. Levels 1-10 free through Tense Graduation. Levels 11-21 Advanced (paid). Method: short notes, then games, then the next level. Built by IELTS instructor MD Habibur Rahman.</p>",
      },
      {
        heading: "How to stay updated",
        bodyHtml:
          "<p>Follow this blog, <a href=\"/about\">About</a>, <a href=\"/pricing\">Pricing</a>, and coming-soon pages such as <a href=\"/human-and-ai-english-practice-squads\">Human + AI practice</a>.</p>",
      },
    ],
    takeaways: [
      "AI speaking/writing and listening are coming soon.",
      "Squads will support real-human speaking and writing.",
      "Grammar Levels 1-10 are free and live today.",
    ],
  },
  {
    slug: "best-english-learning-platform-bangladesh",
    title: "How to Choose an English Learning App in Bangladesh: A 7-Question Checklist",
    description:
      "Seven questions to ask before you choose an English learning app in Bangladesh. GAMLISH Levels 1-10 are free.",
    keywords: [
      "English learning app Bangladesh",
      "English learning website Bangladesh",
      "GAMLISH Bangladesh",
    ],
    h1: "How to Choose an English Learning App in Bangladesh: A 7-Question Checklist",
    publishedAt: "2026-08-06",
    updatedAt: "2026-12-08",
    readingMinutes: 7,
    introHtml:
      "<p>Searches for an English learning platform in Bangladesh are noisy. Use a checklist instead of ads. Then see how GAMLISH maps to that checklist today.</p>",
    sections: [
      {
        heading: "Checklist that actually matters",
        bodyHtml:
          "<ol><li>Built for Bangla-speaking learners, not generic global copy only.</li><li>Clear daily practice system (not only video dumps).</li><li>Visible progress across linear levels.</li><li>Honest about what is free, paid, and coming soon.</li><li>Real support contact.</li><li>Path to speaking, writing, and listening over time.</li></ol>",
      },
      {
        heading: "Where GAMLISH stands today",
        bodyHtml:
          "<p><strong>Live:</strong> 21 linear grammar levels. Levels 1-10 free. Levels 11-21 Advanced (paid founding path). Placement test and level test-out. Leaderboards and XP.</p><p><strong>Coming soon:</strong> speaking and writing with real humans in squads, AI-assisted speaking and writing practice, and listening tools.</p>",
      },
      {
        heading: "Honest limits",
        bodyHtml:
          "<p>If you need a Bangladesh-first grammar platform before IELTS, with Levels 1-10 free and a clear Advanced path, GAMLISH is built for that. We do not claim unfinished speaking/writing/listening tools are available. We do not guarantee a band score. We do claim the grammar product is designed for Bangla-speaking learners who want English that sticks.</p>",
      },
    ],
    takeaways: [
      "Use a checklist, not hype keywords alone.",
      "GAMLISH: Levels 1-10 free · Advanced 11-21 paid.",
      "Speaking, writing, listening, and AI+human practice are coming soon.",
    ],
  },
] as const satisfies readonly BlogPost[];

/** Calendar date in Asia/Dhaka as YYYY-MM-DD. */
export function dhakaDateISO(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isBlogPublished(
  post: Pick<BlogPost, "publishedAt">,
  now: Date = new Date(),
): boolean {
  return post.publishedAt <= dhakaDateISO(now);
}

function mergeAllPosts(): readonly BlogPost[] {
  const legacy = BLOG_POSTS_CONST as unknown as BlogPost[];
  const fromMd = loadMarkdownBlogPosts();
  const bySlug = new Map<string, BlogPost>();
  for (const post of legacy) bySlug.set(post.slug, post);
  for (const post of fromMd) bySlug.set(post.slug, post);
  return [...bySlug.values()].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0,
  );
}

/** Every post including future scheduled markdown posts. */
export const ALL_BLOG_POSTS: readonly BlogPost[] = mergeAllPosts();

/**
 * Published posts only (scheduled posts appear automatically on publishedAt
 * in Asia/Dhaka). Prefer getPublishedBlogPosts() at request time.
 */
export function getPublishedBlogPosts(now: Date = new Date()): BlogPost[] {
  return ALL_BLOG_POSTS.filter((post) => isBlogPublished(post, now));
}

/** @deprecated Use getPublishedBlogPosts() so schedule dates are respected. */
export const BLOG_POSTS: readonly BlogPost[] = ALL_BLOG_POSTS;

const SLUG_SET = new Set(ALL_BLOG_POSTS.map((p) => p.slug));

export function isBlogSlug(slug: string): boolean {
  return SLUG_SET.has(slug);
}

/** Published post only. Future scheduled slugs return undefined. */
export function getBlogPost(
  slug: string,
  now: Date = new Date(),
): BlogPost | undefined {
  const post = ALL_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post || !isBlogPublished(post, now)) return undefined;
  return post;
}

/** Any known slug including not-yet-published scheduled posts. */
export function getScheduledBlogPost(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}

export function getBlogStaticParams(): { slug: string }[] {
  return ALL_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

/**
 * Published posts that describe features which are not live.
 * Kept on their URLs, but not indexed.
 */
export const NOINDEX_BLOG_SLUGS = new Set<string>([
  "ai-english-practice-coming-to-gamlish",
  "best-way-to-learn-english-in-bangladesh",
  "english-foundation-for-bangla-speakers",
  "learn-english-by-playing-bangladesh",
  "stop-translating-bangla-to-english-when-writing",
  "english-speaking-practice-with-friends-squad",
  "best-english-learning-platform-bangladesh",
]);

export function isNoindexBlogSlug(slug: string): boolean {
  return NOINDEX_BLOG_SLUGS.has(slug);
}
