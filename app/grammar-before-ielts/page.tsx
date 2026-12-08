import type { Metadata } from "next";
import Link from "next/link";
import { GAMLISH_CANONICAL_ORIGIN } from "@/lib/gamlish-canonical";

const pageUrl = `${GAMLISH_CANONICAL_ORIGIN}/grammar-before-ielts`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Grammar Before IELTS: The Essential Grammar Base (Free Levels 1-10)",
  },
  description:
    "Weak basics hold back IELTS Writing and Speaking scores. Build grammar before IELTS with GAMLISH free Levels 1-10, then Advanced Levels 11-21.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Grammar Before IELTS: The Essential Grammar Base (Free Levels 1-10)",
    description:
      "Fix tenses, articles and sentence structure before IELTS skills practice. Levels 1-10 free on GAMLISH.",
    url: pageUrl,
    type: "website",
    siteName: "GAMLISH - The Game of English",
    locale: "bn_BD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grammar Before IELTS: Free Levels 1-10 on GAMLISH",
    description:
      "Build the grammar base IELTS tests every time. Levels 1-10 free.",
  },
  robots: { index: true, follow: true },
};

const LEVELS: readonly { n: number; name: string; focus: string }[] = [
  { n: 1, name: "Sentence Machine", focus: "Word order, subject, verb, object" },
  { n: 2, name: "Meet the Words", focus: "Nouns, pronouns, am/is/are" },
  { n: 3, name: "Articles & Determiners", focus: "a/an, the, this/that" },
  { n: 4, name: "Prepositions", focus: "in, on, at and core pairs" },
  { n: 5, name: "Simple Tense Engine", focus: "Present, Past, Future Simple" },
  { n: 6, name: "Continuous Engine", focus: "be + -ing forms" },
  { n: 7, name: "Perfect Engine", focus: "have/has/had + V3" },
  { n: 8, name: "Perfect Continuous", focus: "since / for and duration" },
  { n: 9, name: "Mixed Tense Boss", focus: "Choose the right tense under pressure" },
  { n: 10, name: "Tense Graduation", focus: "Prove the free tense system" },
  { n: 11, name: "Modals", focus: "can, should, must, may, might" },
  { n: 12, name: "Describe & Compare", focus: "Task 1 style description" },
  { n: 13, name: "Passive Voice", focus: "Active ↔ passive control" },
  { n: 14, name: "Verb Patterns", focus: "Gerunds and infinitives" },
  { n: 15, name: "Conditionals", focus: "If-clauses for essays and speaking" },
  { n: 16, name: "Sentence Building", focus: "Build and repair longer sentences" },
  { n: 17, name: "Relative Clauses", focus: "who, which, that, where" },
  { n: 18, name: "Noun Clauses & Reported Speech", focus: "that-clauses and reporting" },
  { n: 19, name: "Advanced Compression", focus: "Say more with fewer words" },
  { n: 20, name: "Academic Style", focus: "Formal written habits" },
  { n: 21, name: "IELTS Final Pitch", focus: "Capstone grammar control" },
];

export default function GrammarBeforeIeltsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Grammar Before IELTS: The Essential Grammar Base",
    url: pageUrl,
    description:
      "Why weak basics hold back IELTS scores, and how GAMLISH Levels 1-21 map to the grammar base.",
    isPartOf: {
      "@type": "WebSite",
      name: "GAMLISH - The Game of English",
      url: GAMLISH_CANONICAL_ORIGIN,
    },
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
        GAMLISH - The Game of English
      </p>
      <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Grammar Before IELTS: Build the Base First
      </h1>
      <p className="mt-2 font-bengali text-lg font-semibold text-slate-800" lang="bn">
        IELTS-এর আগে গ্রামার: আগে ভিত্তি, পরে ব্যান্ড
      </p>
      <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600">
        Grammatical Range and Accuracy is one of the four criteria in both IELTS
        Writing and Speaking. IELTS does not teach tense basics, articles, or
        word order, but it tests them every time. Weak basics hold strong
        students back.
      </p>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">
          Why weak basics hold back scores
        </h2>
        <p className="text-pretty text-base leading-relaxed text-slate-600">
          Band 7 needs controlled complex sentences. Those sentences fail when
          Present Simple agreement, articles, or tense choice are still shaky.
          Fix the base first, then practise Task 1, Task 2, and Speaking.
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">
          Essential grammar mapped to GAMLISH Levels 1-21
        </h2>
        <p className="text-sm text-slate-600">
          Levels 1-10 are free. Levels 11-21 are paid Advanced.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-3 py-2 font-semibold">Level</th>
                <th className="px-3 py-2 font-semibold">Name</th>
                <th className="px-3 py-2 font-semibold">Focus</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((row) => (
                <tr key={row.n} className="border-b border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-800">{row.n}</td>
                  <td className="px-3 py-2 text-slate-800">
                    {row.name}
                    {row.n <= 10 ? (
                      <span className="ml-2 text-[10px] font-bold uppercase text-emerald-700">
                        free
                      </span>
                    ) : (
                      <span className="ml-2 text-[10px] font-bold uppercase text-sky-700">
                        paid
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">Who should start here</h2>
        <p className="text-pretty text-base leading-relaxed text-slate-600">
          Bangla-speaking learners who freeze on basic sentences, mix tenses, or
          keep making article and agreement mistakes. If Reading or Listening is
          your only weak skill, grammar practice alone will not fix it.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/register?next=/player"
          className="inline-flex rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white"
        >
          Play the free levels on Gamlish
        </Link>
        <Link
          href="/blog/gamlish-faq-free-paid-after-level-10"
          className="inline-flex rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
        >
          Read the FAQ
        </Link>
        <Link
          href="/about"
          className="inline-flex rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
        >
          About the founder
        </Link>
      </div>
      <p className="mt-4 font-bengali text-sm text-slate-500" lang="bn">
        গেইম খেলুন, ইংরেজি শিখুন!
      </p>
    </main>
  );
}
