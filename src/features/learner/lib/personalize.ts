import { dropName } from "@/src/features/chat-lesson/lib/speechText";
import type { Bilingual } from "@/src/features/chat-lesson/types";
import {
  alignFriendFamilyNode,
  contentGenderFromAddress,
  genderizeMany,
  isPronounGenderDrillText,
  type ContentGender,
} from "@/src/features/learner/lib/genderizeContent";

export type AddressAs = "bhaiya" | "apu";

/** Who Gamlish is talking to: nickname in both languages plus Bhaiya or Apu (null until they choose). */
export type Learner = {
  nicknameEn: string;
  nicknameBn: string;
  addressAs: AddressAs | null;
  district: string | null;
  country: string | null;
  /** Ready-to-use image src, or null for the letter avatar. */
  photoSrc: string | null;
};

/** Anyone without an account (guests, previews): Gamlish talks to them without a name. */
export const NAMELESS_LEARNER: Learner = {
  nicknameEn: "",
  nicknameBn: "",
  addressAs: null,
  district: null,
  country: null,
  photoSrc: null,
};

export const NAME_TOKEN = "{name}";

const HONORIFIC: Record<AddressAs, Bilingual> = {
  bhaiya: { en: "Bhaiya", bn: "ভাইয়া" },
  apu: { en: "Apu", bn: "আপু" },
};

const NO_HONORIFIC: Bilingual = { en: "", bn: "" };

/** "Rahim Bhaiya" / "রহিম ভাইয়া", or just "Rahim" before they pick Bhaiya or Apu. */
export function callName(learner: Learner): Bilingual {
  const honorific = honorificOf(learner);
  return {
    en: `${learner.nicknameEn} ${honorific.en}`.trim(),
    bn: `${learner.nicknameBn || learner.nicknameEn} ${honorific.bn}`.trim(),
  };
}

export function honorificOf(learner: Learner): Bilingual {
  return learner.addressAs ? HONORIFIC[learner.addressAs] : NO_HONORIFIC;
}

const fill = (text: string, name: string) => {
  if (!text.includes(NAME_TOKEN)) return text;
  return name ? text.split(NAME_TOKEN).join(name) : dropName(text);
};

export function personalizeText(text: Bilingual, learner: Learner): Bilingual {
  const name = callName(learner);
  const gender = contentGenderFromAddress(learner.addressAs);
  const [en, bn] = genderizeMany([fill(text.en, name.en), fill(text.bn, name.bn)], gender);
  return { ...text, en: en ?? text.en, bn: bn ?? text.bn };
}

/**
 * Fills every `{name}` in a lesson, playground or test. `{ en, bn }` pairs get the name in their own
 * language; any other string gets the English form.
 */
function fillTree(node: unknown, spokenEn: string, spokenBn: string): unknown {
  if (typeof node === "string") return fill(node, spokenEn);
  if (Array.isArray(node)) return node.map((child) => fillTree(child, spokenEn, spokenBn));
  if (!node || typeof node !== "object") return node;
  const rec = node as Record<string, unknown>;
  const bilingual = typeof rec.en === "string" && typeof rec.bn === "string";
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rec)) {
    if (bilingual && key === "en" && typeof value === "string") out[key] = fill(value, spokenEn);
    else if (bilingual && key === "bn" && typeof value === "string") out[key] = fill(value, spokenBn);
    else out[key] = fillTree(value, spokenEn, spokenBn);
  }
  return out;
}

function readExampleStrings(node: unknown, into: string[], key?: string): void {
  if (key === "id") return;
  if (typeof node === "string") {
    into.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const child of node) readExampleStrings(child, into);
    return;
  }
  if (node && typeof node === "object") {
    for (const [childKey, child] of Object.entries(node as Record<string, unknown>)) {
      readExampleStrings(child, into, childKey);
    }
  }
}

function writeExampleStrings(node: unknown, next: string[], cursor: { i: number }, key?: string): unknown {
  if (key === "id") return node;
  if (typeof node === "string") return next[cursor.i++] ?? node;
  if (Array.isArray(node)) return node.map((child) => writeExampleStrings(child, next, cursor));
  if (node && typeof node === "object") {
    return Object.fromEntries(
      Object.entries(node as Record<string, unknown>).map(([childKey, child]) => [
        childKey,
        writeExampleStrings(child, next, cursor, childKey),
      ]),
    );
  }
  return node;
}

const SPLIT_LISTS = ["chunks", "rounds", "items", "questions"] as const;

function stringsOf(node: unknown): string[] {
  const strings: string[] = [];
  readExampleStrings(node, strings);
  return strings;
}

function applyPlan(node: unknown, gender: ContentGender | null, frozen: boolean): unknown {
  if (!gender || frozen) return alignFriendFamilyNode(node, gender);
  const planned = genderizeMany(stringsOf(node), gender);
  return alignFriendFamilyNode(writeExampleStrings(node, planned, { i: 0 }), gender);
}

/** One chat stays one scene, but a He/She line inside it keeps its own names. */
function shareMessages(messages: unknown[], gender: ContentGender | null): unknown[] {
  const groups = messages.map((message) => {
    const strings = stringsOf(message);
    return { message, strings, frozen: strings.some((text) => isPronounGenderDrillText(text)) };
  });
  if (!gender) return groups.map((group) => alignFriendFamilyNode(group.message, gender));
  const live = groups.flatMap((group) => (group.frozen ? [] : group.strings));
  const planned = genderizeMany(live, gender);
  let cursor = 0;
  return groups.map((group) => {
    if (group.frozen) return alignFriendFamilyNode(group.message, gender);
    const slice = planned.slice(cursor, cursor + group.strings.length);
    cursor += group.strings.length;
    return alignFriendFamilyNode(writeExampleStrings(group.message, slice, { i: 0 }), gender);
  });
}

function genderizeNode(node: unknown, gender: ContentGender | null): unknown {
  if (typeof node === "string") return applyPlan(node, gender, isPronounGenderDrillText(node));
  if (Array.isArray(node)) return node.map((child) => genderizeNode(child, gender));
  if (!node || typeof node !== "object") return node;
  const rec = node as Record<string, unknown>;
  const splits = SPLIT_LISTS.some((key) => Array.isArray(rec[key]));
  if (!splits) return applyPlan(node, gender, stringsOf(node).some((text) => isPronounGenderDrillText(text)));
  const out: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(rec)) {
    out[key] = key === "messages" && Array.isArray(child) ? shareMessages(child, gender) : genderizeNode(child, gender);
  }
  return out;
}

export function personalizeDeep<T>(value: T, learner: Learner): T {
  const name = callName(learner);
  const gender = contentGenderFromAddress(learner.addressAs);
  return genderizeNode(fillTree(value, name.en, name.bn), gender) as T;
}

/** "Correct!" becomes "Correct, Rahim Bhaiya!" (the name goes before the final punctuation). */
export function addressed(text: Bilingual, learner: Learner): Bilingual {
  const name = callName(learner);
  if (!name.en) return text;
  const place = (line: string, who: string) => {
    if (line.includes(who)) return line;
    const match = /^(.*?)([!.?।]+)$/.exec(line.trim());
    return match ? `${match[1]}, ${who}${match[2]}` : `${line}, ${who}`;
  };
  return { en: place(text.en, name.en), bn: place(text.bn, name.bn) };
}

export function learnerInitial(learner: Learner): string {
  return (learner.nicknameEn.trim()[0] ?? "G").toUpperCase();
}
