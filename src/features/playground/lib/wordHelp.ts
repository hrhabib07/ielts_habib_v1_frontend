import type { WordGloss } from "@/src/features/chat-lesson/types";

/** Strip trailing punctuation so "tea." and "tea" share one gloss. */
export function bareWord(word: string): string {
  return word.replace(/[.,!?]+$/u, "").trim();
}

/**
 * Beginner Bangla glosses for discrete-word games (Verb Spotlight and siblings).
 * Homonyms that depend on the sentence use item-level `glosses` or ITEM_GLOSS_OVERRIDES.
 */
const LEXICON: Readonly<Record<string, string>> = {
  a: "একটি / একজন",
  after: "পরে",
  am: "আছি / হই",
  an: "একটি / একজন",
  and: "এবং",
  are: "আছেন / হয়",
  at: "এ / -এ",
  babies: "বাচ্চারা",
  bat: "ব্যাট",
  bazar: "বাজার",
  bicycle: "সাইকেল",
  bike: "বাইক",
  birds: "পাখিরা",
  book: "বই",
  breakfast: "নাশতা",
  bus: "বাস",
  busy: "ব্যস্ত",
  children: "শিশুরা",
  class: "ক্লাস",
  cook: "রাঁধুনি / রান্না করা",
  cooks: "রান্না করেন",
  cricket: "ক্রিকেট",
  crow: "কাক",
  dhaka: "ঢাকা",
  doctor: "ডাক্তার",
  drinks: "পান করে",
  drives: "চালান",
  eggs: "ডিম",
  eats: "খায়",
  engineer: "প্রকৌশলী",
  father: "বাবা",
  floor: "মেঝে",
  fly: "ওড়ে / ওড়ায়",
  for: "জন্য",
  grandmother: "দাদি / নানি",
  hands: "হাত",
  happy: "খুশি",
  has: "আছে",
  he: "সে (ছেলে)",
  her: "তার (মেয়ে)",
  here: "এখানে",
  his: "তার (ছেলে)",
  honest: "সৎ",
  hot: "গরম",
  hungry: "খিদে পেয়েছে",
  i: "আমি",
  in: "-এ / ভিতরে",
  is: "আছে / হয়",
  kind: "দয়ালু",
  kites: "ঘুড়ি",
  late: "দেরি",
  library: "লাইব্রেরি",
  like: "পছন্দ করা",
  live: "থাকা",
  lives: "থাকে",
  makes: "বানায় / করে",
  man: "মানুষ / পুরুষ",
  mangoes: "আম",
  Aisha: "মিনা",
  mother: "মা",
  my: "আমার",
  near: "কাছে",
  new: "নতুন",
  nine: "নয়",
  nurse: "নার্স",
  old: "পুরনো",
  on: "উপর",
  letter: "চিঠি",
  milk: "দুধ",
  opens: "খোলে",
  our: "আমাদের",
  park: "পার্ক",
  phone: "ফোন",
  plants: "গাছপালা",
  play: "খেলে",
  plays: "খেলে",
  quiet: "শান্ত",
  Abdullah: "রাফি",
  reads: "পড়ে",
  red: "লাল",
  rice: "ভাত / চাল",
  rickshaw: "রিকশা",
  roof: "ছাদ",
  school: "স্কুল",
  she: "সে (মেয়ে)",
  shop: "দোকান",
  sits: "বসে",
  sky: "আকাশ",
  stop: "স্টপ / থামা",
  student: "ছাত্র / ছাত্রী",
  students: "শিক্ষার্থীরা",
  table: "টেবিল",
  tall: "লম্বা",
  tea: "চা",
  teacher: "শিক্ষক",
  that: "ওটা / সেই",
  the: "টি / টা / নির্দিষ্ট",
  their: "তাদের",
  there: "ওখানে",
  they: "তারা",
  this: "এটা",
  to: "-এ / দিকে",
  uncle: "চাচা / মামা",
  village: "গ্রাম",
  wait: "অপেক্ষা করা",
  water: "পানি / পানি দেওয়া",
  we: "আমরা",
  work: "কাজ করা",
  you: "তুমি / আপনি",
  your: "তোমার / আপনার",
};

/**
 * Sentence-specific meanings when the lexicon alone would mislead
 * (e.g. cook the person vs cook the action).
 */
const ITEM_GLOSS_OVERRIDES: Readonly<Record<string, readonly WordGloss[]>> = {
  "cook-makes-tea": [
    { text: "The", bn: "টি / নির্দিষ্ট" },
    { text: "cook", bn: "রাঁধুনি" },
    { text: "makes", bn: "বানায়" },
    { text: "tea", bn: "চা" },
  ],
  "water-the-plants": [
    { text: "They", bn: "তারা" },
    { text: "water", bn: "পানি দেয়" },
    { text: "the", bn: "টি / নির্দিষ্ট" },
    { text: "plants", bn: "গাছপালা" },
  ],
  "Abdullah-drinks-water": [
    { text: "Abdullah", bn: "রাফি" },
    { text: "drinks", bn: "পান করে" },
    { text: "water", bn: "পানি" },
  ],
};

function glossFromList(lists: readonly (readonly WordGloss[] | undefined)[], word: string): string | null {
  const key = bareWord(word).toLowerCase();
  if (!key) return null;
  for (const list of lists) {
    if (!list?.length) continue;
    const hit = list.find((g) => bareWord(g.text).toLowerCase() === key);
    if (hit?.bn) return hit.bn;
  }
  return LEXICON[key] ?? null;
}

/** One Bangla meaning per sentence tile. Missing words stay null (chip stays quiet). */
export function wordHelpFor(item: {
  id: string;
  words: readonly string[];
  glosses?: readonly WordGloss[];
}): readonly (string | null)[] {
  const overrides = ITEM_GLOSS_OVERRIDES[item.id];
  return item.words.map((word) => glossFromList([item.glosses, overrides], word));
}

/** Visible English frame words around the blank (never includes the answer tile). */
export function frameWords(...parts: readonly string[]): string[] {
  return parts
    .flatMap((part) => part.split(/\s+/u))
    .map((word) => word.trim())
    .filter(Boolean);
}

/**
 * Word Help for Action Camera: gloss the known English words only.
 * The blank Verb is never listed, so help cannot leak the answer.
 */
export function wordHelpForCamera(item: {
  id: string;
  before: string;
  after: string;
  answer: string;
  accepted?: readonly string[];
  glosses?: readonly WordGloss[];
}): { words: readonly string[]; meanings: readonly (string | null)[] } {
  const words = frameWords(item.before, item.after);
  const blocked = new Set(
    [item.answer, ...(item.accepted ?? [])].map((word) => bareWord(word).toLowerCase()).filter(Boolean),
  );
  const meanings = wordHelpFor({ id: item.id, words, glosses: item.glosses }).map((meaning, index) => {
    const key = bareWord(words[index] ?? "").toLowerCase();
    return blocked.has(key) ? null : meaning;
  });
  return { words, meanings };
}

export function hasWordHelp(meanings: readonly (string | null)[]): boolean {
  return meanings.some((m) => Boolean(m));
}
