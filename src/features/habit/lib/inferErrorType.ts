import type { HabitErrorType } from "@/src/features/habit/types";

export function inferErrorType(input: {
  topic?: string;
  promptEn?: string;
  wrongAnswer?: string;
  correctAnswer?: string;
  level?: number;
}): HabitErrorType {
  const blob = [
    input.topic ?? "",
    input.promptEn ?? "",
    input.wrongAnswer ?? "",
    input.correctAnswer ?? "",
  ]
    .join(" ")
    .toLowerCase();

  if (/a\/an|article|\bthe\b|determiner/.test(blob)) return "article";
  if (/agree|am\/is\/are|goes|go\b|subject-verb|sva/.test(blob)) return "agreement";
  if (/preposition|in\/on\/at|since|for\b|into|onto/.test(blob)) return "preposition";
  if (/modal|can\b|could|should|must|might|would/.test(blob)) return "modal";
  if (/tense|present|past|perfect|continuous|will\b|going to/.test(blob)) return "tense";
  if (/order|arrange|word order|sv o/.test(blob)) return "word_order";
  if (/bangla|trap|translate/.test(blob)) return "bangla_trap";
  if ((input.level ?? 0) >= 5 && (input.level ?? 0) <= 10) return "tense";
  return "other";
}

export const ERROR_TYPE_LABEL: Record<HabitErrorType, { en: string; bn: string }> = {
  article: { en: "Articles", bn: "আর্টিকেল" },
  agreement: { en: "Agreement", bn: "অ্যাগ্রিমেন্ট" },
  tense: { en: "Tenses", bn: "টেনস" },
  preposition: { en: "Prepositions", bn: "প্রিপজিশন" },
  modal: { en: "Modals", bn: "মোডালস" },
  word_order: { en: "Word order", bn: "শব্দের ক্রম" },
  bangla_trap: { en: "Bangla traps", bn: "বাংলা ট্র্যাপ" },
  other: { en: "Other", bn: "অন্যান্য" },
};
