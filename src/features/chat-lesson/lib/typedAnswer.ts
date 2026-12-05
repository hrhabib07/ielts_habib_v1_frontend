/**
 * Lenient comparison for typed English: letter case, extra spaces, commas, curly apostrophes,
 * a final full stop, and common contractions never cost a point.
 * Spelling and word order still must be right.
 * Kept import-free so Node scripts can load it directly.
 */

const CONTRACTIONS: ReadonlyArray<readonly [string, string]> = [
  ["won't", "will not"],
  ["can't", "cannot"],
  ["cannot", "can not"],
  ["n't", " not"],
  ["i'm", "i am"],
  ["you're", "you are"],
  ["we're", "we are"],
  ["they're", "they are"],
  ["he's", "he is"],
  ["she's", "she is"],
  ["it's", "it is"],
  ["that's", "that is"],
  ["there's", "there is"],
  ["here's", "here is"],
  ["who's", "who is"],
  ["what's", "what is"],
  ["where's", "where is"],
  ["how's", "how is"],
  ["let's", "let us"],
  ["i've", "i have"],
  ["you've", "you have"],
  ["we've", "we have"],
  ["they've", "they have"],
  ["i'd", "i would"],
  ["you'd", "you would"],
  ["we'd", "we would"],
  ["they'd", "they would"],
  ["he'd", "he would"],
  ["she'd", "she would"],
  ["i'll", "i will"],
  ["you'll", "you will"],
  ["we'll", "we will"],
  ["they'll", "they will"],
  ["he'll", "he will"],
  ["she'll", "she will"],
  ["it'll", "it will"],
];

export function normalizeTyped(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/,/g, " ")
    .replace(/[.!?]+\s*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Expand common contractions so "don't" and "do not" compare equal. */
export function expandContractions(text: string): string {
  let out = normalizeTyped(text);
  for (const [from, to] of CONTRACTIONS) {
    if (from === "n't") {
      out = out.replace(/(\w+)n't\b/g, `$1${to}`);
      continue;
    }
    const pattern = new RegExp(`\\b${from.replace(/'/g, "'")}\\b`, "g");
    out = out.replace(pattern, to);
  }
  return out.replace(/\s+/g, " ").trim();
}

export function matchesTyped(typed: string, accepted: readonly string[]): boolean {
  const value = normalizeTyped(typed);
  if (!value) return false;
  const expanded = expandContractions(value);
  return accepted.some((answer) => {
    const target = normalizeTyped(answer);
    if (!target) return false;
    if (value === target) return true;
    return expanded === expandContractions(target);
  });
}
