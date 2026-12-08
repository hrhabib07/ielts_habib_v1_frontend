import type { AddressAs } from "@/src/features/learner/lib/personalize";

/**
 * Example-name personalization from Bhaiya / Apu.
 * ~75% of story names lean to the learner's gender; he/she grammar words stay
 * so everyone still learns both. Contrast lines that already mix both genders
 * are left alone.
 *
 * Friend / family mirror: "my friend" / "my best friend" keep same-gender
 * pronouns and siblings (him + brother for Bhaiya, her + sister for Apu).
 */

export type ContentGender = "male" | "female";

export function contentGenderFromAddress(addressAs: AddressAs | null): ContentGender | null {
  if (addressAs === "bhaiya") return "male";
  if (addressAs === "apu") return "female";
  return null;
}

/** Female → male (for Bhaiya). Longest keys first. */
const TO_MALE_EN: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bAyesha\b/g, "Yusuf"],
  [/\bAisha\b/g, "Yusuf"],
  [/\bMaryam\b/g, "Ibrahim"],
  [/\bFatima\b/g, "Bilal"],
  [/\bSumaiya\b/g, "Hamza"],
  [/\bKhadija\b/g, "Omar"],
  [/\bHafsa\b/g, "Zayd"],
  [/\bZainab\b/g, "Hasan"],
  [/\bMina\b/g, "Rafi"],
  [/\bRina\b/g, "Tanvir"],
];

const TO_MALE_BN: ReadonlyArray<readonly [RegExp, string]> = [
  [/আয়েশা/g, "ইউসুফ"],
  [/আয়শা/g, "ইউসুফ"],
  [/মারিয়াম/g, "ইব্রাহিম"],
  [/মেরিয়াম/g, "ইব্রাহিম"],
  [/ফাতিমা/g, "বিলাল"],
  [/সুমাইয়া/g, "হামজা"],
  [/খাদিজা/g, "ওমর"],
  [/হাফসা/g, "জায়েদ"],
  [/জাইনাব/g, "হাসান"],
  [/মিনা/g, "রাফি"],
  [/রিনা/g, "তানভীর"],
];

/** Male → female (for Apu). Keep enough he-examples via unswapped contrast lines. */
const TO_FEMALE_EN: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bAbdullah\b/g, "Aisha"],
  [/\bYusuf\b/g, "Maryam"],
  [/\bIbrahim\b/g, "Fatima"],
  [/\bHamza\b/g, "Sumaiya"],
  [/\bBilal\b/g, "Khadija"],
  [/\bOmar\b/g, "Hafsa"],
  [/\bZayd\b/g, "Zainab"],
  [/\bHasan\b/g, "Ruqayyah"],
  [/\bSakib\b/g, "Aisha"],
  [/\bRafi\b/g, "Maryam"],
  [/\bTanvir\b/g, "Fatima"],
  [/\bAbdur Rahman\b/g, "Aisha"],
  [/\bAbdulrahman\b/g, "Aisha"],
];

const TO_FEMALE_BN: ReadonlyArray<readonly [RegExp, string]> = [
  [/আবদুল্লাহ/g, "আয়শা"],
  [/ইউসুফ/g, "মারিয়াম"],
  [/ইব্রাহিম/g, "ফাতিমা"],
  [/হামজা/g, "সুমাইয়া"],
  [/বিলাল/g, "খাদিজা"],
  [/ওমর/g, "হাফসা"],
  [/জায়েদ/g, "জাইনাব"],
  [/হাসান/g, "রুকাইয়া"],
  [/সাকিব/g, "আয়শা"],
  [/রাফি/g, "মারিয়াম"],
  [/তানভীর/g, "ফাতিমা"],
  [/আবদুর রহমান/g, "আয়শা"],
];

const MALE_EN = /\b(Abdullah|Yusuf|Yousuf|Ibrahim|Hamza|Bilal|Omar|Zayd|Hasan|Sakib|Rafi|Tanvir|Abdulrahman|Abdur Rahman)\b/;
const FEMALE_EN = /\b(Aisha|Ayesha|Maryam|Fatima|Sumaiya|Khadija|Hafsa|Zainab|Mina|Rina|Ruqayyah)\b/;
const MALE_BN = /(আবদুল্লাহ|ইউসুফ|ইব্রাহিম|হামজা|বিলাল|ওমর|জায়েদ|হাসান|সাকিব|রাফি|তানভীর|আবদুর রহমান)/;
const FEMALE_BN = /(আয়শা|আয়েশা|মারিয়াম|মেরিয়াম|ফাতিমা|সুমাইয়া|খাদিজা|হাফসা|জাইনাব|মিনা|রিনা|রুকাইয়া)/;

function hasBothGenders(text: string): boolean {
  const enBoth = MALE_EN.test(text) && FEMALE_EN.test(text);
  const bnBoth = MALE_BN.test(text) && FEMALE_BN.test(text);
  return enBoth || bnBoth;
}

function applyPairs(text: string, pairs: ReadonlyArray<readonly [RegExp, string]>): string {
  let out = text;
  for (const [pattern, replacement] of pairs) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

const FRIEND_WORD = /\b(?:my|your)\s+(?:best\s+)?friends?\b/i;
const SIBLING_WORD = /\b(?:his|her)\s+(?:brother|sister)s?\b/i;
const BEST_FRIEND_SEX = /(?:best\s+)?friend,\s+a\s+(?:girl|boy)\b/i;
const BN_FRIEND_SIBLING = /বন্ধু[\s\S]{0,40}(?:বোন|ভাই)|(?:বোন|ভাই)[\s\S]{0,40}বন্ধু/;

/** True when a blob talks about the learner's friend with a gendered sibling, sex cue, or friend pronoun. */
export function hasFriendFamilyCue(text: string): boolean {
  if (!text) return false;
  if (BEST_FRIEND_SEX.test(text)) return true;
  if (BN_FRIEND_SIBLING.test(text)) return true;
  if (FRIEND_WORD.test(text) && SIBLING_WORD.test(text)) return true;
  if (FRIEND_WORD.test(text) && /takes\s+(?:him|her)\s+place/i.test(text)) return true;
  // "my friend" + object/possessive pronoun aimed at that friend (not a named third person).
  if (FRIEND_WORD.test(text) && /\b(?:him|her)\b/i.test(text) && !MALE_EN.test(text) && !FEMALE_EN.test(text)) {
    return true;
  }
  return false;
}

const TO_MALE_FRIEND_PHRASE: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b([Mm]y|[Yy]our) (best )?friend and her sister\b/g, "$1 $2friend and his brother"],
  [/\b([Mm]y|[Yy]our) (best )?friend and her brother\b/g, "$1 $2friend and his brother"],
  [/\b([Mm]y|[Yy]our) (best )?friend and his sister\b/g, "$1 $2friend and his brother"],
  [/\b([Mm]y|[Yy]our) (best )?friends and their sisters\b/g, "$1 $2friends and their brothers"],
  [/\bbest friend, a girl\b/gi, "best friend, a boy"],
  [/\btakes her place\b/gi, "takes his place"],
  [/\bHer sister walks\b/g, "His brother walks"],
  [/\bher sister walks\b/g, "his brother walks"],
  [/\bHer brother walks\b/g, "His brother walks"],
  [/আমার সবচেয়ে কাছের বন্ধু ও তার বোন/g, "আমার সবচেয়ে কাছের বন্ধু ও তার ভাই"],
  [/আমার বন্ধু ও তার বোন/g, "আমার বন্ধু ও তার ভাই"],
  [/তার বোনও হাঁটে/g, "তার ভাইও হাঁটে"],
  [/একটি মেয়ে। তার জায়গায়/g, "একটি ছেলে। তার জায়গায়"],
];

const TO_FEMALE_FRIEND_PHRASE: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b([Mm]y|[Yy]our) (best )?friend and his brother\b/g, "$1 $2friend and her sister"],
  [/\b([Mm]y|[Yy]our) (best )?friend and his sister\b/g, "$1 $2friend and her sister"],
  [/\b([Mm]y|[Yy]our) (best )?friend and her brother\b/g, "$1 $2friend and her sister"],
  [/\b([Mm]y|[Yy]our) (best )?friends and their brothers\b/g, "$1 $2friends and their sisters"],
  [/\bbest friend, a boy\b/gi, "best friend, a girl"],
  [/\btakes his place\b/gi, "takes her place"],
  [/\bHis brother walks\b/g, "Her sister walks"],
  [/\bhis brother walks\b/g, "her sister walks"],
  [/\bHis sister walks\b/g, "Her sister walks"],
  [/আমার সবচেয়ে কাছের বন্ধু ও তার ভাই/g, "আমার সবচেয়ে কাছের বন্ধু ও তার বোন"],
  [/আমার বন্ধু ও তার ভাই/g, "আমার বন্ধু ও তার বোন"],
  [/তার ভাইও হাঁটে/g, "তার বোনও হাঁটে"],
  [/একটি ছেলে। তার জায়গায়/g, "একটি মেয়ে। তার জায়গায়"],
];

/** Align him/her that point at my/your friend (skip named-character lines). */
function alignFriendPronouns(text: string, gender: ContentGender): string {
  if (!FRIEND_WORD.test(text) || MALE_EN.test(text) || FEMALE_EN.test(text)) return text;
  if (gender === "male") {
    return text
      .replace(/\basked her\b/gi, "asked him")
      .replace(/\bhelp her\b/gi, "help him")
      .replace(/\bcall her\b/gi, "call him")
      .replace(/\btell her\b/gi, "tell him")
      .replace(/\bwait for her\b/gi, "wait for him")
      .replace(/\bwith her\b/gi, "with him")
      .replace(/\bfor her\b/gi, "for him")
      .replace(/\bto her\b/gi, "to him");
  }
  return text
    .replace(/\basked him\b/gi, "asked her")
    .replace(/\bhelp him\b/gi, "help her")
    .replace(/\bcall him\b/gi, "call her")
    .replace(/\btell him\b/gi, "tell her")
    .replace(/\bwait for him\b/gi, "wait for her")
    .replace(/\bwith him\b/gi, "with her")
    .replace(/\bfor him\b/gi, "for her")
    .replace(/\bto him\b/gi, "to her");
}

/** Whole-phrase friend / sibling / best-friend sex alignment. */
export function alignFriendFamilyText(text: string, gender: ContentGender | null): string {
  if (!gender || !text) return text;
  const pairs = gender === "male" ? TO_MALE_FRIEND_PHRASE : TO_FEMALE_FRIEND_PHRASE;
  return alignFriendPronouns(applyPairs(text, pairs), gender).replace(/ {2,}/g, " ");
}

/**
 * Short tokens inside a friend-family object (e.g. word banks):
 * her/sister ↔ his/brother, She ↔ He when the card is the friend pronoun.
 */
export function alignFriendFamilyToken(token: string, gender: ContentGender): string {
  const trimmed = token.trim();
  if (gender === "male") {
    if (/^her$/i.test(trimmed)) return trimmed[0] === "H" ? "His" : "his";
    if (/^sister\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "brother." : "brother";
    if (/^sisters\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "brothers." : "brothers";
    if (/^she$/i.test(trimmed)) return trimmed[0] === "S" ? "He" : "he";
    if (/^girl\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "boy." : "boy";
    if (trimmed === "বোন" || trimmed === "বোন।") return trimmed.endsWith("।") ? "ভাই।" : "ভাই";
    return token;
  }
  if (/^his$/i.test(trimmed)) return trimmed[0] === "H" ? "Her" : "her";
  if (/^brother\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "sister." : "sister";
  if (/^brothers\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "sisters." : "sisters";
  if (/^he$/i.test(trimmed)) return trimmed[0] === "H" ? "She" : "she";
  if (/^boy\.?$/i.test(trimmed)) return trimmed.endsWith(".") ? "girl." : "girl";
  if (trimmed === "ভাই" || trimmed === "ভাই।") return trimmed.endsWith("।") ? "বোন।" : "বোন";
  return token;
}

/** He/She drills that must keep their named person + answer paired. */
export function isPronounGenderDrillText(text: string): boolean {
  return (
    /\bis a (?:girl|boy|man|woman)\b/i.test(text) ||
    /→\s*(?:He|She)\b/.test(text) ||
    /\b(?:boy|girl|man|woman)\s*:\s*(?:He|She)\b/i.test(text)
  );
}

export function isPronounGenderDrillNode(node: unknown): boolean {
  if (!node || typeof node !== "object") return false;
  const blob = collectStrings(node).join("\n");
  return isPronounGenderDrillText(blob) && /\b(?:He|She|him|her)\b/i.test(blob);
}

/**
 * Rewrite example names toward the learner's gender, then align friend/family
 * mirror lines. Skips name-swaps on mixed-gender contrast lines and on he/she
 * teaching drills.
 */
export function genderizeText(text: string, gender: ContentGender | null): string {
  if (!gender || !text) return text;

  let out = text;
  if (!hasBothGenders(out) && !isPronounGenderDrillText(out)) {
    if (gender === "male") {
      if (FEMALE_EN.test(out) || FEMALE_BN.test(out)) {
        out = applyPairs(applyPairs(out, TO_MALE_EN), TO_MALE_BN);
      }
    } else if (MALE_EN.test(out) || MALE_BN.test(out)) {
      out = applyPairs(applyPairs(out, TO_FEMALE_EN), TO_FEMALE_BN);
    }
  }

  return alignFriendFamilyText(out, gender);
}

/** Collect every string under a node (shallow-friendly for cue detection). */
export function collectStrings(node: unknown, into: string[] = []): string[] {
  if (typeof node === "string") {
    into.push(node);
    return into;
  }
  if (Array.isArray(node)) {
    for (const child of node) collectStrings(child, into);
    return into;
  }
  if (node && typeof node === "object") {
    for (const child of Object.values(node as Record<string, unknown>)) collectStrings(child, into);
  }
  return into;
}

/**
 * When an object/array mentions the learner's friend with a gendered sibling or
 * sex cue, re-align every string and short token under it.
 */
export function alignFriendFamilyNode<T>(node: T, gender: ContentGender | null): T {
  if (!gender || node === null || node === undefined) return node;
  const blob = collectStrings(node).join("\n");
  if (!hasFriendFamilyCue(blob)) return node;

  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      const phrased = alignFriendFamilyText(value, gender);
      if (phrased !== value) return phrased;
      // Lone grammar tokens in word banks / cards.
      if (/^(her|his|she|he|sister|brother|sisters|brothers|girl|boy)\.?$/i.test(value.trim())) {
        return alignFriendFamilyToken(value, gender);
      }
      if (value.trim() === "বোন" || value.trim() === "ভাই" || value.trim() === "বোন।" || value.trim() === "ভাই।") {
        return alignFriendFamilyToken(value, gender);
      }
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, walk(v)]));
    }
    return value;
  };

  return walk(node) as T;
}
