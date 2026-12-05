import type { Bilingual, LessonQuestion } from "@/src/features/chat-lesson/types";
import { options } from "../helpers.ts";

type McqOption = [en: string, bn: string] | [en: string];

type McqInput = {
  id: string;
  prompt: Bilingual;
  sentence?: string;
  /** One string per option when the text is English-only, or `[en, bn]` pairs. */
  choices: readonly McqOption[];
  /** Options are English sentences or verb forms being studied: always shown in English. */
  english?: boolean;
  answer: "a" | "b" | "c" | "d";
  hint: Bilingual;
  why: Bilingual;
  praise: Bilingual;
};

export const bi = (en: string, bn: string): Bilingual => ({ en, bn });

/** Multiple-choice question for the Level 9 notes. Keeps each question to one readable block. */
export function mcq({ id, prompt, sentence, choices, english, answer, hint, why, praise }: McqInput): LessonQuestion {
  return {
    id,
    prompt,
    ...(sentence ? { sentence } : {}),
    options: options(...choices),
    ...(english ? { englishOptions: true } : {}),
    correctOptionId: answer,
    hint,
    explanation: why,
    praise,
  };
}
