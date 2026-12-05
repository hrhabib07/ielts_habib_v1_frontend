/**
 * Bangla glosses for English category option chips (label-mode games).
 * Shown only when the lesson language is Bangla.
 */
export const LABEL_OPTION_BN: Readonly<Record<string, string>> = {
  Person: "মানুষ",
  Place: "স্থান",
  Thing: "জিনিস",
  Noun: "নামবাচক শব্দ",
  Pronoun: "সর্বনাম",
  Time: "সময়",
  Direction: "দিক",
  Object: "কর্ম",
  Subject: "কর্তা",
  Verb: "ক্রিয়া",
};

export function optionGlossBn(
  option: string,
  overrides?: Readonly<Record<string, string>>,
): string | undefined {
  return overrides?.[option] ?? LABEL_OPTION_BN[option];
}
