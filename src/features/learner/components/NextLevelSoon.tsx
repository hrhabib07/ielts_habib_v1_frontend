"use client";

import Link from "next/link";
import { ArrowRight, Hammer, Sparkles } from "lucide-react";
import { LANG_FACE, pick, type LessonLanguage } from "@/src/features/chat-lesson/lib/uiCopy";
import { NEXT_LEVEL_UI } from "@/src/features/learner/lib/copy";
import { isBeforeLevel2 } from "@/src/features/learner/lib/offer";
import { personalizeText, type Learner } from "@/src/features/learner/lib/personalize";
import {
  LEVEL_2_BASE,
  LEVEL_3_BASE,
  LEVEL_4_BASE,
  LEVEL_5_BASE,
  LEVEL_6_BASE,
  LEVEL_7_BASE,
  LEVEL_8_BASE,
  LEVEL_9_BASE,
  LEVEL_10_BASE,
} from "@/src/features/learner/lib/routes";
import { cn } from "@/lib/utils";

type Props = {
  learner: Learner | null;
  lang: LessonLanguage;
  className?: string;
  /** Which level to open next. Defaults to Level 2 (after Level 1 Final Test). */
  nextLevel?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
};

type LevelCopy = {
  title: { en: string; bn: string };
  titleNoName: { en: string; bn: string };
  body: { en: string; bn: string };
  tag: { en: string; bn: string };
  cta: { en: string; bn: string };
  href: string;
};

const LEVEL_COPY: Record<2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, LevelCopy> = {
  2: {
    title: NEXT_LEVEL_UI.title,
    titleNoName: NEXT_LEVEL_UI.titleNoName,
    body: NEXT_LEVEL_UI.body,
    tag: NEXT_LEVEL_UI.tag,
    cta: NEXT_LEVEL_UI.cta,
    href: LEVEL_2_BASE,
  },
  3: {
    title: NEXT_LEVEL_UI.titleL3,
    titleNoName: NEXT_LEVEL_UI.titleL3NoName,
    body: NEXT_LEVEL_UI.bodyL3,
    tag: NEXT_LEVEL_UI.tagL3,
    cta: NEXT_LEVEL_UI.ctaL3,
    href: LEVEL_3_BASE,
  },
  4: {
    title: NEXT_LEVEL_UI.titleL4,
    titleNoName: NEXT_LEVEL_UI.titleL4NoName,
    body: NEXT_LEVEL_UI.bodyL4,
    tag: NEXT_LEVEL_UI.tagL4,
    cta: NEXT_LEVEL_UI.ctaL4,
    href: LEVEL_4_BASE,
  },
  5: {
    title: NEXT_LEVEL_UI.titleL5,
    titleNoName: NEXT_LEVEL_UI.titleL5NoName,
    body: NEXT_LEVEL_UI.bodyL5,
    tag: NEXT_LEVEL_UI.tagL5,
    cta: NEXT_LEVEL_UI.ctaL5,
    href: LEVEL_5_BASE,
  },
  6: {
    title: NEXT_LEVEL_UI.titleL6,
    titleNoName: NEXT_LEVEL_UI.titleL6NoName,
    body: NEXT_LEVEL_UI.bodyL6,
    tag: NEXT_LEVEL_UI.tagL6,
    cta: NEXT_LEVEL_UI.ctaL6,
    href: LEVEL_6_BASE,
  },
  7: {
    title: NEXT_LEVEL_UI.titleL7,
    titleNoName: NEXT_LEVEL_UI.titleL7NoName,
    body: NEXT_LEVEL_UI.bodyL7,
    tag: NEXT_LEVEL_UI.tagL7,
    cta: NEXT_LEVEL_UI.ctaL7,
    href: LEVEL_7_BASE,
  },
  8: {
    title: NEXT_LEVEL_UI.titleL8,
    titleNoName: NEXT_LEVEL_UI.titleL8NoName,
    body: NEXT_LEVEL_UI.bodyL8,
    tag: NEXT_LEVEL_UI.tagL8,
    cta: NEXT_LEVEL_UI.ctaL8,
    href: LEVEL_8_BASE,
  },
  9: {
    title: NEXT_LEVEL_UI.titleL9,
    titleNoName: NEXT_LEVEL_UI.titleL9NoName,
    body: NEXT_LEVEL_UI.bodyL9,
    tag: NEXT_LEVEL_UI.tagL9,
    cta: NEXT_LEVEL_UI.ctaL9,
    href: LEVEL_9_BASE,
  },
  10: {
    title: NEXT_LEVEL_UI.titleL10,
    titleNoName: NEXT_LEVEL_UI.titleL10NoName,
    body: NEXT_LEVEL_UI.bodyL10,
    tag: NEXT_LEVEL_UI.tagL10,
    cta: NEXT_LEVEL_UI.ctaL10,
    href: LEVEL_10_BASE,
  },
};

/** Shown after a Final Test: CTA into the next level (or a wait message before Level 2 launch). */
export function NextLevelSoon({ learner, lang, className, nextLevel = 2 }: Props) {
  const face = LANG_FACE[lang];
  const beforeLaunch = nextLevel === 2 && isBeforeLevel2();
  const copy = LEVEL_COPY[nextLevel];
  const title = beforeLaunch
    ? NEXT_LEVEL_UI.titleBeforeLaunch
    : learner
      ? personalizeText(copy.title, learner)
      : copy.titleNoName;
  const body = beforeLaunch ? NEXT_LEVEL_UI.bodyBeforeLaunch : copy.body;
  const tag = beforeLaunch ? NEXT_LEVEL_UI.tagBeforeLaunch : copy.tag;

  return (
    <section
      className={cn(
        "rounded-3xl border-b-4 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-5 ring-1 ring-amber-200",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-xl bg-amber-400 text-white">
          {beforeLaunch ? <Hammer className="size-5" aria-hidden /> : <Sparkles className="size-5" aria-hidden />}
        </span>
        <span
          className={cn(
            face,
            "rounded-full bg-white px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-amber-700 ring-1 ring-amber-200",
          )}
        >
          {pick(tag, lang)}
        </span>
      </div>
      <h2 className={cn(face, "mt-3 text-lg font-black leading-snug text-slate-900")}>{pick(title, lang)}</h2>
      <p className={cn(face, "mt-1.5 text-sm font-semibold leading-relaxed text-slate-600")}>{pick(body, lang)}</p>
      {!beforeLaunch ? (
        <Link
          href={copy.href}
          className={cn(
            face,
            "mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-b-4 border-amber-700 bg-amber-500 px-5 text-base font-black text-white transition-transform hover:bg-amber-400 active:translate-y-0.5 active:border-b-2",
          )}
        >
          {pick(copy.cta, lang)}
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      ) : null}
    </section>
  );
}
