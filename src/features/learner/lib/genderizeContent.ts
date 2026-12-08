import type { AddressAs } from "@/src/features/learner/lib/personalize";

/**
 * Example-name personalization from Bhaiya / Apu.
 * Story lines lean to the learner's gender (boys with boys, girls with girls).
 * He/She grammar drills keep both genders so everyone still learns the forms.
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

type Person = {
  id: string;
  gender: ContentGender;
  en: string;
  bn: string;
  forms: { script: "en" | "bn"; source: string }[];
};

/** One person, every spelling. Longer forms are matched first. */
const PEOPLE: Person[] = [
  { id: "abdur", gender: "male", en: "Abdur Rahman", bn: "আবদুর রহমান", forms: [
    { script: "en", source: "Abdur Rahman" },
    { script: "en", source: "Abdulrahman" },
    { script: "bn", source: "আবদুর রহমান" },
  ]},
  { id: "abdullah", gender: "male", en: "Abdullah", bn: "আবদুল্লাহ", forms: [
    { script: "en", source: "Abdullah" },
    { script: "bn", source: "আবদুল্লাহ" },
  ]},
  { id: "yusuf", gender: "male", en: "Yusuf", bn: "ইউসুফ", forms: [
    { script: "en", source: "Yousuf" },
    { script: "en", source: "Yusuf" },
    { script: "bn", source: "ইউসুফ" },
  ]},
  { id: "ibrahim", gender: "male", en: "Ibrahim", bn: "ইব্রাহিম", forms: [
    { script: "en", source: "Ibrahim" },
    { script: "bn", source: "ইব্রাহিম" },
  ]},
  { id: "hamza", gender: "male", en: "Hamza", bn: "হামজা", forms: [
    { script: "en", source: "Hamza" },
    { script: "bn", source: "হামজা" },
  ]},
  { id: "bilal", gender: "male", en: "Bilal", bn: "বিলাল", forms: [
    { script: "en", source: "Bilal" },
    { script: "bn", source: "বিলাল" },
  ]},
  { id: "omar", gender: "male", en: "Omar", bn: "ওমর", forms: [
    { script: "en", source: "Omar" },
    { script: "bn", source: "ওমর" },
  ]},
  { id: "zayd", gender: "male", en: "Zayd", bn: "জায়েদ", forms: [
    { script: "en", source: "Zayd" },
    { script: "bn", source: "জায়েদ" },
  ]},
  { id: "hasan", gender: "male", en: "Hasan", bn: "হাসান", forms: [
    { script: "en", source: "Hasan" },
    { script: "bn", source: "হাসান" },
  ]},
  { id: "sakib", gender: "male", en: "Sakib", bn: "সাকিব", forms: [
    { script: "en", source: "Sakib" },
    { script: "bn", source: "সাকিব" },
  ]},
  { id: "rafi", gender: "male", en: "Rafi", bn: "রাফি", forms: [
    { script: "en", source: "Rafi" },
    { script: "bn", source: "রাফি" },
  ]},
  { id: "tanvir", gender: "male", en: "Tanvir", bn: "তানভীর", forms: [
    { script: "en", source: "Tanvir" },
    { script: "bn", source: "তানভীর" },
  ]},
  { id: "fahim", gender: "male", en: "Fahim", bn: "ফাহিম", forms: [
    { script: "en", source: "Fahim" },
    { script: "bn", source: "ফাহিম" },
  ]},
  { id: "aisha", gender: "female", en: "Aisha", bn: "আয়শা", forms: [
    { script: "en", source: "Ayesha" },
    { script: "en", source: "Aisha" },
    { script: "bn", source: "আয়েশা" },
    { script: "bn", source: "আয়শা" },
  ]},
  { id: "maryam", gender: "female", en: "Maryam", bn: "মারিয়াম", forms: [
    { script: "en", source: "Maryam" },
    { script: "bn", source: "মেরিয়াম" },
    { script: "bn", source: "মারিয়াম" },
  ]},
  { id: "fatima", gender: "female", en: "Fatima", bn: "ফাতিমা", forms: [
    { script: "en", source: "Fatima" },
    { script: "bn", source: "ফাতিমা" },
  ]},
  { id: "sumaiya", gender: "female", en: "Sumaiya", bn: "সুমাইয়া", forms: [
    { script: "en", source: "Sumaiya" },
    { script: "bn", source: "সুমাইয়া" },
  ]},
  { id: "khadija", gender: "female", en: "Khadija", bn: "খাদিজা", forms: [
    { script: "en", source: "Khadija" },
    { script: "bn", source: "খাদিজা" },
  ]},
  { id: "hafsa", gender: "female", en: "Hafsa", bn: "হাফসা", forms: [
    { script: "en", source: "Hafsa" },
    { script: "bn", source: "হাফসা" },
  ]},
  { id: "zainab", gender: "female", en: "Zainab", bn: "জাইনাব", forms: [
    { script: "en", source: "Zainab" },
    { script: "bn", source: "জাইনাব" },
  ]},
  { id: "ruqayyah", gender: "female", en: "Ruqayyah", bn: "রুকাইয়া", forms: [
    { script: "en", source: "Ruqayyah" },
    { script: "bn", source: "রুকাইয়া" },
  ]},
  { id: "mina", gender: "female", en: "Mina", bn: "মিনা", forms: [
    { script: "en", source: "Mina" },
    { script: "bn", source: "মিনা" },
  ]},
  { id: "rina", gender: "female", en: "Rina", bn: "রিনা", forms: [
    { script: "en", source: "Rina" },
    { script: "bn", source: "রিনা" },
  ]},
];

const BY_ID = new Map(PEOPLE.map((person) => [person.id, person]));
const MALE_POOL = ["abdullah", "yusuf", "ibrahim", "hamza", "bilal", "omar", "hasan", "rafi", "tanvir", "fahim", "sakib"];
const FEMALE_POOL = ["aisha", "maryam", "fatima", "khadija", "zainab", "hafsa", "sumaiya", "ruqayyah", "mina", "rina"];

function escapeRegExp(source: string): string {
  return source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

type NameHit = { index: number; length: number; id: string; script: "en" | "bn" };

function maskNames(text: string): { masked: string; ids: string[] } {
  const hits: NameHit[] = [];
  for (const person of PEOPLE) {
    for (const form of person.forms) {
      const re = form.script === "en"
        ? new RegExp(`\\b${escapeRegExp(form.source)}\\b`, "g")
        : new RegExp(escapeRegExp(form.source), "g");
      for (const match of text.matchAll(re)) {
        if (match.index === undefined) continue;
        hits.push({ index: match.index, length: match[0].length, id: person.id, script: form.script });
      }
    }
  }
  hits.sort((a, b) => a.index - b.index || b.length - a.length);
  const kept: NameHit[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.index < cursor) continue;
    kept.push(hit);
    cursor = hit.index + hit.length;
  }
  let masked = "";
  let last = 0;
  for (const hit of kept) {
    masked += text.slice(last, hit.index) + `\u0001${hit.id}:${hit.script}\u0001`;
    last = hit.index + hit.length;
  }
  masked += text.slice(last);
  return { masked, ids: kept.map((hit) => hit.id) };
}

function buildPlan(ids: string[], gender: ContentGender): Map<string, Person> {
  const poolIds = gender === "male" ? MALE_POOL : FEMALE_POOL;
  const pool = poolIds.map((id) => BY_ID.get(id)).filter((person): person is Person => Boolean(person));
  const plan = new Map<string, Person>();
  const used = new Set<string>();
  for (const id of ids) {
    const person = BY_ID.get(id);
    if (person?.gender === gender) {
      plan.set(id, person);
      used.add(id);
    }
  }
  let cursor = 0;
  for (const id of ids) {
    if (plan.has(id)) continue;
    while (cursor < pool.length && used.has(pool[cursor]?.id ?? "")) cursor += 1;
    const target = pool[cursor] ?? pool[pool.length - 1];
    if (!target) continue;
    if (cursor < pool.length) cursor += 1;
    used.add(target.id);
    plan.set(id, target);
  }
  return plan;
}

/**
 * One shared name plan for every line of a single example, so a boy never writes to a girl
 * inside that example. He/She drills stay as written.
 */
export function genderizeMany(texts: string[], gender: ContentGender | null): string[] {
  if (!gender) return texts;
  const masked = texts.map((text) => (isPronounGenderDrillText(text) ? null : maskNames(text)));
  const ids: string[] = [];
  for (const item of masked) {
    if (item) ids.push(...item.ids);
  }
  const plan = buildPlan([...new Set(ids)], gender);
  return texts.map((text, index) => {
    const item = masked[index];
    if (!item) return alignFriendFamilyText(text, gender);
    const replaced = item.masked.replace(/\u0001([a-z0-9]+):(en|bn)\u0001/g, (_match, id: string, script: "en" | "bn") => {
      const target = plan.get(id);
      return target ? target[script] : id;
    });
    return alignFriendFamilyText(agreePronouns(alignRoles(replaced, gender), gender), gender);
  });
}

const MALE_EN = /\b(Abdullah|Yusuf|Yousuf|Ibrahim|Hamza|Bilal|Omar|Zayd|Hasan|Sakib|Rafi|Tanvir|Fahim|Abdulrahman|Abdur Rahman)\b/;
const FEMALE_EN = /\b(Aisha|Ayesha|Maryam|Fatima|Sumaiya|Khadija|Hafsa|Zainab|Mina|Rina|Ruqayyah)\b/;

function applyPairs(text: string, pairs: ReadonlyArray<readonly [RegExp, string]>): string {
  let out = text;
  for (const [pattern, replacement] of pairs) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

/** Bangla family word plus a suffix (কে, র, এর), never a longer word like ভাইয়া. */
function bnRole(from: string, to: string): readonly [RegExp, string] {
  return [new RegExp(`(?<![\\u0980-\\u09FF])${from}((?:দের|কেই|কে|ের|রা|টি|টা|র)?)(?![\\u0980-\\u09FF])`, "g"), `${to}$1`];
}

/** Family roles follow the learner, so one example does not pair a man with a woman. */
const ROLE_TO_MALE: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bGrandmothers\b/g, "Grandfathers"],
  [/\bGrandmother\b/g, "Grandfather"],
  [/\bGrandmas\b/g, "Grandpas"],
  [/\bGrandma\b/g, "Grandpa"],
  [/\bMothers\b/g, "Fathers"],
  [/\bMother\b/g, "Father"],
  [/\bMoms\b/g, "Dads"],
  [/\bMom\b/g, "Dad"],
  [/\bmothers\b/g, "fathers"],
  [/\bmother\b/g, "father"],
  [/\bmoms\b/g, "dads"],
  [/\bmom\b/g, "dad"],
  [/\bAunts\b/g, "Uncles"],
  [/\bAunt\b/g, "Uncle"],
  [/\baunts\b/g, "uncles"],
  [/\baunt\b/g, "uncle"],
  [/\bSisters\b/g, "Brothers"],
  [/\bSister\b/g, "Brother"],
  [/\bsisters\b/g, "brothers"],
  [/\bsister\b/g, "brother"],
  [/\bDaughters\b/g, "Sons"],
  [/\bDaughter\b/g, "Son"],
  [/\bdaughters\b/g, "sons"],
  [/\bdaughter\b/g, "son"],
  [/\bWives\b/g, "Husbands"],
  [/\bWife\b/g, "Husband"],
  [/\bwives\b/g, "husbands"],
  [/\bwife\b/g, "husband"],
  [/\bNieces\b/g, "Nephews"],
  [/\bNiece\b/g, "Nephew"],
  [/\bnieces\b/g, "nephews"],
  [/\bniece\b/g, "nephew"],
  bnRole("দাদি", "দাদা"),
  bnRole("নানি", "নানা"),
  bnRole("খালা", "চাচা"),
  bnRole("বোন", "ভাই"),
  bnRole("মা", "বাবা"),
];

const ROLE_TO_FEMALE: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bGrandfathers\b/g, "Grandmothers"],
  [/\bGrandfather\b/g, "Grandmother"],
  [/\bGrandpas\b/g, "Grandmas"],
  [/\bGrandpa\b/g, "Grandma"],
  [/\bFathers\b/g, "Mothers"],
  [/\bFather\b/g, "Mother"],
  [/\bDads\b/g, "Moms"],
  [/\bDad\b/g, "Mom"],
  [/\bfathers\b/g, "mothers"],
  [/\bfather\b/g, "mother"],
  [/\bdads\b/g, "moms"],
  [/\bdad\b/g, "mom"],
  [/\bUncles\b/g, "Aunts"],
  [/\bUncle\b/g, "Aunt"],
  [/\buncles\b/g, "aunts"],
  [/\buncle\b/g, "aunt"],
  [/\bBrothers\b/g, "Sisters"],
  [/\bBrother\b/g, "Sister"],
  [/\bbrothers\b/g, "sisters"],
  [/\bbrother\b/g, "sister"],
  [/\bSons\b/g, "Daughters"],
  [/\bSon\b/g, "Daughter"],
  [/\bsons\b/g, "daughters"],
  [/\bson\b/g, "daughter"],
  [/\bHusbands\b/g, "Wives"],
  [/\bHusband\b/g, "Wife"],
  [/\bhusbands\b/g, "wives"],
  [/\bhusband\b/g, "wife"],
  [/\bNephews\b/g, "Nieces"],
  [/\bNephew\b/g, "Niece"],
  [/\bnephews\b/g, "nieces"],
  [/\bnephew\b/g, "niece"],
  bnRole("দাদা", "দাদি"),
  bnRole("নানা", "নানি"),
  bnRole("চাচা", "খালা"),
  bnRole("ভাই", "বোন"),
  bnRole("বাবা", "মা"),
];

function alignRoles(text: string, gender: ContentGender): string {
  return applyPairs(text, gender === "male" ? ROLE_TO_MALE : ROLE_TO_FEMALE);
}

const FEMALE_ROLE = /\b(?:Grandmothers?|Grandmas?|Mothers?|Moms?|Aunts?|Sisters?|Daughters?|Wives|Wife|Nieces?|women|woman|girls?)\b/;
const MALE_ROLE = /\b(?:Grandfathers?|Grandpas?|Fathers?|Dads?|Uncles?|Brothers?|Sons?|Husbands?|Husband|Nephews?|men|man|boys?)\b/;
const FEMALE_ROLE_BN = /(?<![\u0980-\u09FF])(?:দাদি|নানি|খালা|বোন|মা)(?![\u0980-\u09FF])/;
const MALE_ROLE_BN = /(?<![\u0980-\u09FF])(?:দাদা|নানা|চাচা|ভাই|বাবা)(?![\u0980-\u09FF])/;

/** After a name change, himself / to him follows the people left in that sentence. */
function agreePronouns(text: string, gender: ContentGender): string {
  const names = namesPresent(text);
  const femaleSide = names.female || FEMALE_ROLE.test(text) || FEMALE_ROLE_BN.test(text);
  const maleSide = names.male || MALE_ROLE.test(text) || MALE_ROLE_BN.test(text);
  if (gender === "female" && femaleSide && !maleSide) {
    return text
      .replace(/\b[Hh]imself\b/g, (token) => (token[0] === "H" ? "Herself" : "herself"))
      .replace(/\bto him\b/g, "to her")
      .replace(/\bto Him\b/g, "to Her");
  }
  if (gender === "male" && maleSide && !femaleSide) {
    return text
      .replace(/\b[Hh]erself\b/g, (token) => (token[0] === "H" ? "Himself" : "himself"))
      .replace(/\bto her\b/g, "to him")
      .replace(/\bto Her\b/g, "to Him");
  }
  return text;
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

const NAME_PATTERNS = PEOPLE.flatMap((person) =>
  person.forms.map((form) => ({
    gender: person.gender,
    pattern: form.script === "en"
      ? new RegExp(`\\b${escapeRegExp(form.source)}\\b`)
      : new RegExp(`(?<![\\u0980-\\u09FF])${escapeRegExp(form.source)}(?![\\u0980-\\u09FF])`),
  })),
);

function namesPresent(text: string): { male: boolean; female: boolean } {
  let male = false;
  let female = false;
  for (const entry of NAME_PATTERNS) {
    if (!entry.pattern.test(text)) continue;
    if (entry.gender === "male") male = true;
    else female = true;
    if (male && female) break;
  }
  return { male, female };
}

/** He/She drills that must keep their named person + answer paired. */
export function isPronounGenderDrillText(text: string): boolean {
  if (
    /\bis a (?:girl|boy|man|woman)\b/i.test(text) ||
    /→\s*(?:He|She)\b/.test(text) ||
    /\b(?:boy|girl|man|woman)\s*:\s*(?:He|She)\b/i.test(text)
  ) {
    return true;
  }
  // "He, she, it" is a chart, not one person's answer. Names in it may still change.
  if (/\bhe\b/i.test(text) && /\bshe\b/i.test(text)) return false;
  const names = namesPresent(text);
  if (names.male && names.female) return false;
  if (names.male && /\bHe\b/.test(text)) return true;
  if (names.female && /\bShe\b/.test(text)) return true;
  return false;
}

export function isPronounGenderDrillNode(node: unknown): boolean {
  if (!node || typeof node !== "object" || Array.isArray(node)) return false;
  const rec = node as Record<string, unknown>;
  // A lesson or chunk contains many lines. One he/she drill must not freeze the rest.
  if (Array.isArray(rec.chunks) || Array.isArray(rec.messages)) return false;
  const blob = collectStrings(node).join("\n");
  return isPronounGenderDrillText(blob) && /\b(?:He|She|him|her)\b/i.test(blob);
}

/**
 * Rewrite example names toward the learner's gender, then align friend/family
 * mirror lines. He/She teaching drills keep both genders; other mixed story
 * lines are rewritten so boys stay with boys and girls with girls.
 */
export function genderizeText(text: string, gender: ContentGender | null): string {
  return genderizeMany([text], gender)[0] ?? text;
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
