"use client";

import { useEffect, useState, type ReactNode } from "react";
import { BookOpenText } from "lucide-react";
import { BN_FACE, EN_FACE } from "@/src/features/chat-lesson/components/ChatPrimitives";
import { LANG_FACE, pick, type LessonLanguage } from "@/src/features/chat-lesson/lib/uiCopy";
import { PG_UI } from "@/src/features/playground/lib/copy";
import { bareWord, hasWordHelp } from "@/src/features/playground/lib/wordHelp";
import { cn } from "@/lib/utils";

/** Quiet opt-in toggle. Advanced learners can ignore it; beginners open word meanings. */
export function WordHelpToggle({
  open,
  onToggle,
  lang,
  available,
  onDark = false,
}: {
  open: boolean;
  onToggle: () => void;
  lang: LessonLanguage;
  available: boolean;
  /** Sit on the slate sentence panel without shouting at advanced learners. */
  onDark?: boolean;
}) {
  if (!available) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className={cn(
        LANG_FACE[lang],
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors sm:text-xs",
        onDark
          ? open
            ? "bg-amber-200/15 text-amber-100 ring-1 ring-amber-200/35"
            : "text-slate-400 ring-1 ring-white/15 hover:bg-white/5 hover:text-slate-200"
          : open
            ? "bg-slate-800 text-amber-100 ring-1 ring-amber-200/40"
            : "text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-700",
      )}
    >
      <BookOpenText className="size-3.5 shrink-0" aria-hidden />
      {pick(open ? PG_UI.hideWordHelp : PG_UI.wordHelp, lang)}
    </button>
  );
}

/** Bangla caption under a chip while Word Help is open. Does not change tap-to-answer. */
export function WordHelpCaption({ meaning, show }: { meaning: string | null; show: boolean }) {
  if (!show || !meaning) return null;
  return (
    <span
      className={cn(
        BN_FACE,
        "mt-1 max-w-[4.75rem] text-center text-[10px] font-semibold leading-tight text-amber-100/95 sm:max-w-[5.5rem] sm:text-[11px]",
      )}
    >
      {meaning}
    </span>
  );
}

/** Wrap a chip so its Bangla gloss can sit underneath without stealing clicks. */
export function WordHelpChip({
  children,
  meaning,
  show,
  className,
}: {
  children: ReactNode;
  meaning: string | null;
  show: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex flex-col items-center", show && meaning ? "pb-0.5" : undefined, className)}>
      {children}
      <WordHelpCaption meaning={meaning} show={show} />
    </span>
  );
}

/** Compact list under the sentence for mobile readers who prefer a glossary row. */
export function WordHelpList({
  words,
  meanings,
  open,
  lang,
  tip = null,
}: {
  words: readonly string[];
  meanings: readonly (string | null)[];
  open: boolean;
  lang: LessonLanguage;
  /** Soft tip (e.g. Action Camera). Must not name the answer. */
  tip?: string | null;
}) {
  if (!open || (!hasWordHelp(meanings) && !tip)) return null;
  return (
    <div
      className="rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-2.5 sm:px-3.5"
      role="region"
      aria-label={pick(PG_UI.wordHelp, lang)}
    >
      <p className={cn(LANG_FACE[lang], "text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500")}>
        {pick(PG_UI.wordHelpTitle, lang)}
      </p>
      {hasWordHelp(meanings) ? (
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
          {words.map((word, i) => {
            const meaning = meanings[i];
            if (!meaning) return null;
            return (
              <li key={`${word}-${i}`} className="flex min-w-0 items-baseline gap-1.5">
                <span className={cn(EN_FACE, "text-sm font-bold text-slate-800")}>{bareWord(word)}</span>
                <span className="text-slate-300" aria-hidden>
                  ·
                </span>
                <span className={cn(BN_FACE, "text-[13px] font-semibold text-slate-600")}>{meaning}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
      {tip ? (
        <p className={cn(LANG_FACE[lang], "mt-2 text-[13px] font-semibold leading-snug text-slate-600")}>{tip}</p>
      ) : null}
    </div>
  );
}

/** Resets when the question changes so help does not stay open across items. */
export function useWordHelpOpen(itemKey: string): [boolean, () => void] {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [itemKey]);
  return [open, () => setOpen((v) => !v)];
}
