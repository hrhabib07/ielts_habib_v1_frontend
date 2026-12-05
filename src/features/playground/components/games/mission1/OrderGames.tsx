"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Keyboard } from "lucide-react";
import { EN_FACE, SpeakButton } from "@/src/features/chat-lesson/components/ChatPrimitives";
import { matchesTyped, normalizeTyped } from "@/src/features/chat-lesson/lib/typedAnswer";
import { LANG_FACE, pick } from "@/src/features/chat-lesson/lib/uiCopy";
import type { Bilingual } from "@/src/features/chat-lesson/types";
import {
  ListenButtons,
  StepPill,
  TypedField,
  WordChip,
  type ChipTone,
} from "@/src/features/playground/components/PlaygroundParts";
import { isDone, type GameProps } from "@/src/features/playground/components/games/gameProps";
import {
  BanglaStrip,
  BigChoice,
  GameFrame,
  optionTone,
  shuffled,
  SlipNote,
  useAttemptChoice,
} from "@/src/features/playground/components/games/mission1/kit";
import { PG_UI } from "@/src/features/playground/lib/copy";
import { DIAGNOSIS_KEYS, DIAGNOSIS_LABEL, M1_UI } from "@/src/features/playground/lib/mission1Copy";
import { flipSentence, growBase, growSentence } from "@/src/features/playground/lib/speech";
import type {
  AnswerResult,
  Diagnosis,
  DiaryItem,
  DoctorItem,
  FlipItem,
  GrowItem,
} from "@/src/features/playground/types";
import { playThinkAgainEvalSfx, playUiClickSfx } from "@/src/lib/player-eval-sfx";
import { cn } from "@/lib/utils";

const DONE_PILL: Bilingual = { en: "Done!", bn: "হয়ে গেছে!" };

type Role = "s" | "o" | "v";

/** Bangla-order bank: Subject, Object, Verb. Learner rebuilds as Subject, Verb, Object. */
const BANK_ORDER: readonly Role[] = ["s", "o", "v"];
const ENGLISH_ORDER: readonly Role[] = ["s", "v", "o"];

const ROLE_CHIP: Record<Role, string> = {
  s: "border-sky-400 border-b-sky-500 bg-sky-50 text-sky-950",
  v: "border-emerald-400 border-b-emerald-500 bg-emerald-50 text-emerald-950",
  o: "border-orange-300 border-b-orange-400 bg-orange-50 text-orange-950",
};

function flipResult(item: FlipItem, line: readonly Role[]): AnswerResult {
  const sentence = flipSentence(item);
  const body: Bilingual = {
    en: `**${sentence}** Subject + Verb + Object.`,
    bn: `**${sentence}** Subject + Verb + Object।`,
  };
  const correct = line.length === ENGLISH_ORDER.length && line.every((role, i) => role === ENGLISH_ORDER[i]);
  return correct ? { correct: true, body } : { correct: false, hint: M1_UI.flipHint, reveal: body };
}

export function BanglaFlipGame({ item, itemKey, lang, status, onReady, onAnswer }: GameProps<FlipItem>) {
  const reduceMotion = useReducedMotion();
  const [line, setLine] = useState<Role[]>([]);
  const done = isDone(status);
  const locked = status !== "answering";
  const text: Record<Role, string> = { s: item.subject, o: item.object, v: item.verb };
  const shown: readonly Role[] = done ? ENGLISH_ORDER : line;

  const settle = (next: Role[]) => {
    setLine(next);
    if (next.length < ENGLISH_ORDER.length) {
      onReady(null);
      return;
    }
    onReady(() => onAnswer(flipResult(item, next)));
  };

  const add = (role: Role) => {
    if (locked || line.includes(role)) return;
    void playUiClickSfx();
    settle([...line, role]);
  };

  const remove = (role: Role) => {
    if (locked || done) return;
    void playUiClickSfx();
    settle(line.filter((r) => r !== role));
  };

  return (
    <div className="space-y-3 sm:space-y-5">
      <GameFrame
        tone="emerald"
        active={!locked}
        header={
          <BanglaStrip text={item.bangla}>
            <SpeakButton id={`${itemKey}:bn`} text={item.bangla} lang="bn" />
          </BanglaStrip>
        }
      >
        <p className={cn(LANG_FACE[lang], "pt-1 text-center text-[11px] font-black uppercase tracking-wider text-emerald-700")}>
          {pick(M1_UI.flipPattern, lang)}
        </p>
        <div
          aria-label="Your sentence"
          className="mt-3 flex min-h-16 flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-300/70 bg-emerald-50/60 px-3 py-3"
        >
          {shown.length === 0 ? (
            <p className={cn(LANG_FACE[lang], "px-1 text-sm font-semibold text-slate-400")}>
              {pick(M1_UI.flipEmpty, lang)}
            </p>
          ) : (
            shown.map((role) => (
              <motion.button
                key={role}
                layout={!reduceMotion}
                type="button"
                disabled={locked}
                onClick={() => remove(role)}
                className={cn(
                  EN_FACE,
                  "rounded-2xl border-2 border-b-4 px-3 py-2 text-lg font-black sm:px-4 sm:text-2xl",
                  done
                    ? "border-accent border-b-primary bg-accent text-white"
                    : cn(ROLE_CHIP[role], "hover:brightness-95"),
                )}
              >
                {text[role]}
              </motion.button>
            ))
          )}
          {done ? <span className={cn(EN_FACE, "text-2xl font-black text-slate-900")}>.</span> : null}
        </div>
        {done ? (
          <div className="mt-3 flex justify-end">
            <ListenButtons idPrefix={`${itemKey}:s:`} text={flipSentence(item)} lang={lang} />
          </div>
        ) : shown.length > 0 ? (
          <p className={cn(LANG_FACE[lang], "mt-2 text-center text-xs font-semibold text-slate-500")}>
            {pick(M1_UI.flipRemove, lang)}
          </p>
        ) : null}
      </GameFrame>

      {done ? null : (
        <>
          <p className={cn(LANG_FACE[lang], "text-center text-sm font-bold text-slate-500")}>
            {pick(M1_UI.flipHelp, lang)}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {BANK_ORDER.map((role, i) => {
              const used = line.includes(role);
              return (
                <WordChip
                  key={role}
                  tone={used ? "dim" : "idle"}
                  disabled={locked || used}
                  nudgeIndex={i}
                  onClick={() => add(role)}
                  className={cn(
                    "min-w-24 text-lg font-black sm:min-w-28 sm:text-xl",
                    !used && ROLE_CHIP[role],
                    used && "text-transparent",
                  )}
                >
                  {text[role]}
                </WordChip>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function GrowSentenceGame({ item, itemKey, lang, status, onReady, onAnswer }: GameProps<GrowItem>) {
  const reduceMotion = useReducedMotion();
  const [placeFirst] = useState(() => Math.random() < 0.5);
  const [slots, setSlots] = useState<[string | null, string | null]>([null, null]);
  const done = isDone(status);
  const locked = status !== "answering";
  const tiles = placeFirst ? [item.place, item.time] : [item.time, item.place];
  const shown: [string | null, string | null] = done ? [item.place, item.time] : slots;

  const settle = (next: [string | null, string | null]) => {
    setSlots(next);
    if (!next[0] || !next[1]) {
      onReady(null);
      return;
    }
    const sentence = growSentence(item);
    const body: Bilingual = { en: `**${sentence}** Place first, then time.`, bn: `**${sentence}** আগে স্থান, তারপর সময়।` };
    const correct = next[0] === item.place && next[1] === item.time;
    onReady(() => onAnswer(correct ? { correct: true, body } : { correct: false, hint: M1_UI.growHint, reveal: body }));
  };

  const place = (tile: string) => {
    if (locked || slots.includes(tile)) return;
    void playUiClickSfx();
    settle(slots[0] === null ? [tile, slots[1]] : [slots[0], tile]);
  };

  const clear = (index: 0 | 1) => {
    if (locked || !slots[index]) return;
    void playUiClickSfx();
    settle(index === 0 ? [null, slots[1]] : [slots[0], null]);
  };

  const slotTone: ChipTone = done ? "subject" : status === "retry" ? "wrong" : "selected";
  const grown = done && status === "correct";

  return (
    <div className="space-y-3 sm:space-y-5">
      <GameFrame
        tone="lime"
        active={!locked}
        header={
          <>
            <BanglaStrip text={item.bangla}>
              <SpeakButton id={`${itemKey}:bn`} text={item.bangla} lang="bn" />
            </BanglaStrip>
            <ListenButtons idPrefix={`${itemKey}:s:`} text={done ? growSentence(item) : growBase(item)} lang={lang} />
          </>
        }
      >
        <div className="flex items-end gap-3">
          <motion.span
            key={grown ? "flower" : "sprout"}
            className="text-5xl sm:text-6xl"
            initial={grown && !reduceMotion ? { scale: 0.3, y: 20 } : false}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 14 }}
            aria-hidden
          >
            {grown ? "🌻" : "🪴"}
          </motion.span>
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 pb-1">
            <span className={cn(EN_FACE, "text-lg font-black text-slate-900 sm:text-2xl")}>{item.base}</span>
            {([0, 1] as const).map((index) => (
              <WordChip
                key={index}
                tone={shown[index] ? slotTone : "idle"}
                disabled={locked || !shown[index]}
                onClick={() => clear(index)}
                className={cn(!shown[index] && "border-dashed text-slate-300")}
              >
                {shown[index] ?? "?"}
              </WordChip>
            ))}
            <span className={cn(EN_FACE, "text-2xl font-black text-slate-900")}>.</span>
          </div>
        </div>
      </GameFrame>

      {done ? null : (
        <>
          <p className={cn(LANG_FACE[lang], "text-center text-sm font-bold text-slate-500")}>{pick(M1_UI.growHelp, lang)}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {tiles.map((tile) => (
              <WordChip key={tile} tone={slots.includes(tile) ? "dim" : "idle"} disabled={locked || slots.includes(tile)} onClick={() => place(tile)}>
                {tile}
              </WordChip>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function SentenceDoctorGame({
  item,
  itemKey,
  lang,
  status,
  attempt,
  onReady,
  onAnswer,
  onMistake,
}: GameProps<DoctorItem> & { onMistake: () => void }) {
  const [diagnosed, setDiagnosed] = useState(false);
  const [miss, setMiss] = useState<{ choice: Diagnosis; tries: number } | null>(null);
  const [selected, setSelected] = useAttemptChoice<string>(attempt);
  const done = isDone(status);
  const locked = status !== "answering";

  const diagnose = (choice: Diagnosis) => {
    if (diagnosed || locked) return;
    if (choice !== item.diagnosis) {
      setMiss((current) => ({ choice, tries: (current?.tries ?? 0) + 1 }));
      onMistake();
      void playThinkAgainEvalSfx();
      return;
    }
    setDiagnosed(true);
    setMiss(null);
    void playUiClickSfx();
  };

  const cure = (option: string) => {
    if (!diagnosed || locked) return;
    setSelected(option);
    void playUiClickSfx();
    const label = DIAGNOSIS_LABEL[item.diagnosis];
    const body: Bilingual = {
      en: `**${item.cure}** ${label.en}: ${item.why.en}`,
      bn: `**${item.cure}** ${label.bn}: ${item.why.bn}`,
    };
    onReady(() =>
      onAnswer(option === item.cure ? { correct: true, body } : { correct: false, hint: M1_UI.doctorCureHint, reveal: body }),
    );
  };

  const diagnosisTone = (choice: Diagnosis): ChipTone => {
    if (diagnosed) return choice === item.diagnosis ? "subject" : "dim";
    return miss?.choice === choice ? "wrong" : "idle";
  };

  return (
    <div className="space-y-3 sm:space-y-5">
      <GameFrame
        tone="rose"
        active={!locked}
        header={
          <>
            <StepPill
              text={done ? DONE_PILL : diagnosed ? M1_UI.doctorStepCure : M1_UI.doctorStepDiagnose}
              lang={lang}
              tone={done ? "done" : "now"}
            />
            {done ? <ListenButtons idPrefix={`${itemKey}:s:`} text={item.cure} lang={lang} /> : null}
          </>
        }
      >
        <div className="flex items-start gap-3">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm ring-1 ring-rose-100" aria-hidden>
            {done && status === "correct" ? "😊" : "🤒"}
          </span>
          <div className="min-w-0 flex-1 space-y-2">
            <p className={cn(LANG_FACE[lang], "text-[11px] font-black uppercase tracking-wider text-rose-600")}>{pick(M1_UI.patient, lang)}</p>
            <p
              className={cn(
                EN_FACE,
                "text-xl font-black leading-snug sm:text-2xl",
                done ? "text-accent" : "text-slate-900 underline decoration-rose-400 decoration-wavy decoration-2 underline-offset-4",
              )}
            >
              {done ? item.cure : item.sick}
            </p>
            <BanglaStrip text={item.bangla}>
              <SpeakButton id={`${itemKey}:bn`} text={item.bangla} lang="bn" />
            </BanglaStrip>
          </div>
        </div>
      </GameFrame>

      {miss && !diagnosed ? <SlipNote text={M1_UI.doctorDiagnoseHint} lang={lang} /> : null}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {DIAGNOSIS_KEYS.map((key) => (
          <BigChoice
            key={key}
            label={pick(DIAGNOSIS_LABEL[key], lang)}
            tone={diagnosisTone(key)}
            disabled={diagnosed || locked}
            lang={lang}
            shakeKey={miss?.tries}
            onClick={() => diagnose(key)}
          />
        ))}
      </div>

      {diagnosed && !done ? (
        <div className="space-y-2">
          {item.cures.map((option) => (
            <WordChip
              key={option}
              tone={optionTone(option, selected, status, item.cure)}
              disabled={locked}
              shakeKey={attempt}
              onClick={() => cure(option)}
              className="w-full text-left"
            >
              {option}
            </WordChip>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function diaryModel(item: DiaryItem, answer: string): string {
  return item.accepted.find((entry) => normalizeTyped(entry) === normalizeTyped(answer)) ?? item.accepted[0] ?? "";
}

function evaluateDiary(item: DiaryItem, answer: string, brave: boolean): AnswerResult {
  const model = diaryModel(item, answer);
  const body: Bilingual = { en: `**${model}**`, bn: `**${model}** (${item.bangla})` };
  if (matchesTyped(answer, item.accepted)) {
    return { correct: true, body, brave, collect: { highlight: model } };
  }
  return { correct: false, hint: item.hint, reveal: { en: `**${item.accepted[0] ?? ""}**`, bn: `**${item.accepted[0] ?? ""}**` } };
}

function diaryBankWords(item: DiaryItem): string[] {
  return (item.accepted[0] ?? "").replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
}

export function MyDiaryGame({ item, itemKey, lang, status, attempt, onReady, onAnswer }: GameProps<DiaryItem>) {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<"build" | "type">("build");
  const [line, setLine] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [tiles] = useState(() => shuffled(diaryBankWords(item)));
  const inputRef = useRef<HTMLInputElement>(null);
  const done = isDone(status);
  const locked = status !== "answering";
  const shown = done ? diaryBankWords(item) : line;
  const built = line.join(" ");

  useEffect(() => {
    if (status !== "answering" || mode !== "type") return;
    if (window.matchMedia("(pointer: fine)").matches || attempt > 0) inputRef.current?.focus();
  }, [status, attempt, mode]);

  const usedBankIndexes = (() => {
    const used = new Set<number>();
    for (const placed of line) {
      const at = tiles.findIndex((tile, i) => tile === placed && !used.has(i));
      if (at >= 0) used.add(at);
    }
    return used;
  })();

  const settleBuild = (next: string[]) => {
    setLine(next);
    if (next.length < tiles.length) {
      onReady(null);
      return;
    }
    onReady(() => onAnswer(evaluateDiary(item, next.join(" "), false)));
  };

  const add = (word: string, index: number) => {
    if (locked || line.length >= tiles.length || usedBankIndexes.has(index)) return;
    void playUiClickSfx();
    settleBuild([...line, word]);
  };

  const removeAt = (position: number) => {
    if (locked || done) return;
    void playUiClickSfx();
    settleBuild(line.filter((_, i) => i !== position));
  };

  const clearBuild = () => {
    if (locked) return;
    void playUiClickSfx();
    settleBuild([]);
  };

  const updateTyped = (value: string) => {
    setText(value);
    const trimmed = value.trim();
    onReady(trimmed ? () => onAnswer(evaluateDiary(item, trimmed, true)) : null);
  };

  const switchMode = (next: "build" | "type") => {
    if (locked || next === mode) return;
    void playUiClickSfx();
    setMode(next);
    setLine([]);
    setText("");
    onReady(null);
  };

  const answerShown = done
    ? status === "correct"
      ? diaryModel(item, mode === "type" ? text : built)
      : item.accepted[0]
    : null;

  return (
    <div className="space-y-3 sm:space-y-5">
      <div
        className={cn(
          "rounded-3xl border-2 border-b-[5px] border-amber-300 bg-[repeating-linear-gradient(to_bottom,#fffbeb_0px,#fffbeb_34px,#fde68a_35px)] p-4 shadow-sm sm:p-6",
          !locked && "ring-4 ring-amber-100",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className={cn(LANG_FACE[lang], "rounded-full bg-amber-500 px-3 py-1 text-xs font-black text-white")}>
            {pick(M1_UI.myDay, lang)} · {pick(item.time, lang)}
          </span>
          {done ? <ListenButtons idPrefix={`${itemKey}:s:`} text={item.accepted[0] ?? ""} lang={lang} /> : null}
        </div>
        <div className="mt-3">
          <BanglaStrip text={item.bangla}>
            <SpeakButton id={`${itemKey}:bn`} text={item.bangla} lang="bn" />
          </BanglaStrip>
        </div>
        <div className="mt-4">
          {done ? (
            <p className={cn(EN_FACE, "rounded-2xl bg-accent px-4 py-2.5 text-lg font-black text-white sm:text-2xl")}>
              {answerShown}
            </p>
          ) : mode === "type" ? (
            <TypedField
              ref={inputRef}
              value={text}
              placeholder={pick(M1_UI.diaryType, lang)}
              disabled={locked}
              retry={status === "retry"}
              onChange={updateTyped}
              label={pick(M1_UI.diaryType, lang)}
              maxLength={90}
              className="w-full [field-sizing:fixed]"
            />
          ) : (
            <div
              aria-label="Your sentence"
              className="flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-amber-300/80 bg-white/70 px-3 py-3"
            >
              {shown.length === 0 ? (
                <p className={cn(LANG_FACE[lang], "px-1 text-sm font-semibold text-slate-400")}>
                  {pick(M1_UI.diaryEmpty, lang)}
                </p>
              ) : (
                shown.map((word, i) => (
                  <motion.button
                    key={`${word}-${i}`}
                    layout={!reduceMotion}
                    type="button"
                    disabled={locked}
                    onClick={() => removeAt(i)}
                    className={cn(
                      EN_FACE,
                      "rounded-2xl border-2 border-b-4 border-amber-400 border-b-amber-500 bg-amber-50 px-3 py-2 text-base font-black text-amber-950 sm:text-lg",
                    )}
                  >
                    {word}
                  </motion.button>
                ))
              )}
            </div>
          )}
        </div>
        {done || mode === "type" || shown.length === 0 ? null : (
          <p className={cn(LANG_FACE[lang], "mt-2 text-center text-xs font-semibold text-slate-500")}>
            {pick(M1_UI.diaryRemove, lang)}
          </p>
        )}
      </div>

      {done ? null : mode === "build" ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className={cn(LANG_FACE[lang], "text-sm font-bold text-slate-500")}>{pick(M1_UI.diaryTiles, lang)}</p>
            {line.length > 0 ? (
              <button
                type="button"
                onClick={clearBuild}
                className={cn(
                  LANG_FACE[lang],
                  "rounded-full px-2.5 py-1 text-xs font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50",
                )}
              >
                {pick(M1_UI.diaryClear, lang)}
              </button>
            ) : null}
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            {tiles.map((word, index) => {
              const used = usedBankIndexes.has(index);
              return (
                <WordChip
                  key={`${word}-${index}`}
                  tone={used ? "dim" : "idle"}
                  disabled={locked || used}
                  nudgeIndex={index}
                  onClick={() => add(word, index)}
                  className={cn("text-base font-black sm:text-lg", used && "text-transparent")}
                >
                  {word}
                </WordChip>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => switchMode("type")}
            className={cn(
              LANG_FACE[lang],
              "mx-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50",
            )}
          >
            <Keyboard className="size-3.5" aria-hidden />
            {pick(M1_UI.diaryTypeInstead, lang)}
          </button>
        </>
      ) : (
        <div className="space-y-2.5">
          <p className={cn(LANG_FACE[lang], "flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500")}>
            <Keyboard className="size-3.5 shrink-0" aria-hidden />
            {pick(PG_UI.typeExact, lang)}
          </p>
          <button
            type="button"
            onClick={() => switchMode("build")}
            className={cn(
              LANG_FACE[lang],
              "mx-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200 hover:bg-amber-50",
            )}
          >
            {pick(M1_UI.diaryBuildInstead, lang)}
          </button>
        </div>
      )}
    </div>
  );
}
