import Link from "next/link";
import { BANGLA_ANSWER_LINKS } from "@/lib/bangla-answer-links";

/**
 * Crawlable Bangla answers, kept as a compact footer list so the homepage stays
 * short while search engines still reach every answer page.
 * Titles stay Bangla in both UI languages so the links match the pages.
 */
export function BanglaAnswerLinks() {
  return (
    <nav
      lang="bn"
      className="mt-8"
      aria-labelledby="bangla-answer-links-title"
    >
      <h2
        id="bangla-answer-links-title"
        className="text-base font-bold text-white"
      >
        বাংলায় সংক্ষিপ্ত উত্তর
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {BANGLA_ANSWER_LINKS.map((page) => (
          <li key={page.slug}>
            <Link
              href={`/${page.slug}`}
              title={page.description}
              className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-[#C9D6EA] transition-colors hover:border-lv2-cyan/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan"
            >
              {page.h1}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
