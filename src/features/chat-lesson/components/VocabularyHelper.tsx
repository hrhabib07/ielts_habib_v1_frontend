"use client";

import { useState } from "react";
import { BookOpenText, EyeOff } from "lucide-react";
import { BN_FACE, EN_FACE } from "@/src/features/chat-lesson/components/ChatPrimitives";
import {
  LANG_FACE,
  pick,
  UI,
  type LessonLanguage,
} from "@/src/features/chat-lesson/lib/uiCopy";
import type { LessonOption, LessonQuestion, WordGloss } from "@/src/features/chat-lesson/types";
import { cn } from "@/lib/utils";

export type VocabEntry = {
  en: string;
  bn: string;
};

function hasDistinctMeaning(en: string, bn: string): boolean {
  return bn.trim().length > 0 && bn.trim() !== en.trim();
}

function fromGlosses(glosses: readonly WordGloss[]): VocabEntry[] {
  return glosses
    .filter((g) => hasDistinctMeaning(g.text, g.bn))
    .map((g) => ({ en: g.text, bn: g.bn }));
}

function fromArrangeOptions(options: readonly LessonOption[]): VocabEntry[] {
  return options
    .filter((o) => hasDistinctMeaning(o.text.en, o.text.bn))
    .map((o) => ({ en: o.text.en, bn: o.text.bn }));
}

/**
 * Bangla meanings for beginners.
 * Prefer explicit `vocabulary`, then arrange option bn, then sentenceGlosses.
 */
export function vocabularyEntries(question: LessonQuestion): VocabEntry[] {
  if (question.vocabulary?.length) return fromGlosses(question.vocabulary);
  if (question.kind === "arrange") {
    const fromOptions = fromArrangeOptions(question.options);
    if (fromOptions.length) return fromOptions;
  }
  if (question.sentenceGlosses?.length) return fromGlosses(question.sentenceGlosses);
  return [];
}

/** Optional show/hide word meanings. Hidden by default. Grammar games stay grammar-first. */
export function VocabularyHelper({
  entries,
  lang,
  className,
}: {
  entries: readonly VocabEntry[];
  lang: LessonLanguage;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const face = LANG_FACE[lang];

  if (entries.length === 0) return null;

  return (
    <div className={cn("mt-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className={cn(
            face,
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors",
            open
              ? "bg-emerald-100 text-emerald-900 ring-1 ring-emerald-300"
              : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:ring-emerald-200",
          )}
        >
          {open ? (
            <EyeOff className="size-3.5 shrink-0" aria-hidden />
          ) : (
            <BookOpenText className="size-3.5 shrink-0" aria-hidden />
          )}
          {pick(open ? UI.hideVocabulary : UI.seeVocabulary, lang)}
        </button>
        {!open ? (
          <p className={cn(face, "text-[11px] font-semibold text-slate-400")}>
            {pick(UI.vocabularyHint, lang)}
          </p>
        ) : null}
      </div>

      {open ? (
        <ul className="mt-2 space-y-1.5 rounded-2xl bg-emerald-50/80 px-3 py-2.5 ring-1 ring-emerald-100">
          {entries.map((entry) => (
            <li key={`${entry.bn}-${entry.en}`} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className={cn(BN_FACE, "text-sm font-bold text-emerald-900")}>{entry.bn}</span>
              <span className="text-slate-400" aria-hidden>
                ·
              </span>
              <span className={cn(EN_FACE, "text-sm font-semibold text-slate-800")}>{entry.en}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
