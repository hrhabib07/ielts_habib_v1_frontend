import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, TalkItem } from "@/src/features/playground/types";

/** Slot taken from the id so the right answer is not always in the same place. */
function slot(id: string, size: number): number {
  let sum = 0;
  for (const char of id) sum += char.charCodeAt(0);
  return sum % size;
}

/** `wrong` options plus the `answer`, with the answer moved to a slot taken from the id. */
export function mixAnswer(id: string, answer: string, wrong: readonly string[]): string[] {
  const options = [...wrong];
  options.splice(slot(id, options.length + 1), 0, answer);
  return options;
}

/** A name-swap line: `before ___ after`. */
export function swapItem(
  id: string,
  before: string,
  answer: string,
  wrong: readonly string[],
  after: string,
  bn: string,
  why: Bilingual,
  trap: Bilingual,
): NameSwapItem {
  return { id, words: [before, "___", after], focus: 1, options: mixAnswer(id, answer, wrong), answer, bn, why, trap };
}

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id. */
export function doctor(
  id: string,
  bangla: string,
  sick: string,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
  diagnosis: Extract<DoctorItem["diagnosis"], "form" | "extra"> = "form",
): DoctorItem {
  return { id, bangla, sick, diagnosis, cures: mixAnswer(id, cure, [wrongA, wrongB]), cure, why };
}

/** Expected slips, each typed text sharing one hint. Typed text is compared in lower case. */
export function trapList(hint: Bilingual, texts: readonly string[]): { text: string; hint: Bilingual }[] {
  return texts.map((text) => ({ text, hint }));
}

/**
 * Card-based talk item: the learner taps (or types) a short opener such as "He plays" and the app
 * finishes the sentence with `after`. Every card is a correct answer, so the first card doubles as
 * the example. Typed text that is not a card is judged by the same Subject check as other talk rounds.
 */
export function talkItem(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  traps: readonly { text: string; hint: Bilingual }[],
): TalkItem {
  return {
    id,
    question,
    frame: { after },
    accepts: "any",
    allowSelf: true,
    cards,
    traps,
  };
}
