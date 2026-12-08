import type { Bilingual } from "@/src/features/chat-lesson/types";

/** Starter Bangla→English traps. Easy to append more later. */
export type BanglaTrapDef = {
  id: string;
  label: Bilingual;
  /** Wrong forms that trigger this badge when beaten (normalized lowercase). */
  wrongForms: readonly string[];
  correctHint: Bilingual;
};

export const BANGLA_TRAPS: readonly BanglaTrapDef[] = [
  {
    id: "he-go",
    label: { en: "He go → He goes", bn: "He go → He goes" },
    wrongForms: ["he go", "she go", "it go"],
    correctHint: {
      en: "He / She / It take -s / -es in Present Simple.",
      bn: "He / She / It-এর সাথে Present Simple-এ -s / -es লাগে।",
    },
  },
  {
    id: "i-am-agree",
    label: { en: "I am agree → I agree", bn: "I am agree → I agree" },
    wrongForms: ["i am agree", "i am agreed", "we are agree"],
    correctHint: {
      en: "Agree is a verb. Say I agree, not I am agree.",
      bn: "Agree একটি verb। বলুন I agree, I am agree নয়।",
    },
  },
  {
    id: "missing-is",
    label: { en: "Missing is / are", bn: "is / are বাদ" },
    wrongForms: ["he going", "she coming", "they playing cricket"],
    correctHint: {
      en: "Continuous needs am / is / are before the -ing verb.",
      bn: "Continuous-এ -ing-এর আগে am / is / are লাগে।",
    },
  },
  {
    id: "discuss-about",
    label: { en: "discuss about → discuss", bn: "discuss about → discuss" },
    wrongForms: ["discuss about", "discussed about", "discussing about"],
    correctHint: {
      en: "Discuss already means talk about. Do not add about.",
      bn: "Discuss মানেই talk about। আলাদা about লাগে না।",
    },
  },
  {
    id: "return-back",
    label: { en: "return back → return", bn: "return back → return" },
    wrongForms: ["return back", "returned back", "returning back"],
    correctHint: {
      en: "Return already means go back. Drop back.",
      bn: "Return মানেই ফিরে যাওয়া। back বাড়তি।",
    },
  },
  {
    id: "more-better",
    label: { en: "more better → better", bn: "more better → better" },
    wrongForms: ["more better", "more best", "most best"],
    correctHint: {
      en: "Better and best are already comparative / superlative.",
      bn: "Better ও best নিজেরাই comparative / superlative।",
    },
  },
  {
    id: "one-of-the-boy",
    label: { en: "one of the boy → one of the boys", bn: "one of the boy → boys" },
    wrongForms: ["one of the boy", "one of my friend", "one of the student"],
    correctHint: {
      en: "After one of the / my, use a plural noun.",
      bn: "one of the / my-এর পরে Plural noun লাগে।",
    },
  },
  {
    id: "since-for",
    label: { en: "since vs for", bn: "since vs for" },
    wrongForms: ["for 2019", "since two years", "since two hours", "for monday"],
    correctHint: {
      en: "for + period (two years). since + starting point (2019).",
      bn: "for + সময়কাল (two years)। since + শুরুর সময় (2019)।",
    },
  },
  {
    id: "have-went",
    label: { en: "have went → have gone", bn: "have went → have gone" },
    wrongForms: ["have went", "has went", "have ate", "has wrote"],
    correctHint: {
      en: "Perfect tense needs the past participle: gone, eaten, written.",
      bn: "Perfect-এ past participle লাগে: gone, eaten, written।",
    },
  },
  {
    id: "i-am-feeling-hungry-wrong",
    label: { en: "I am feel → I feel / I am hungry", bn: "I am feel → I feel" },
    wrongForms: ["i am feel", "i am feel hungry", "she is feel"],
    correctHint: {
      en: "Feel is usually simple: I feel hungry. Or use be + adjective: I am hungry.",
      bn: "সাধারণত I feel hungry। অথবা I am hungry।",
    },
  },
] as const;

export function matchTrapId(wrongAnswer: string): string | null {
  const normalized = wrongAnswer.trim().toLowerCase().replace(/\s+/g, " ");
  if (!normalized) return null;
  for (const trap of BANGLA_TRAPS) {
    if (trap.wrongForms.some((form) => normalized.includes(form) || form.includes(normalized))) {
      return trap.id;
    }
  }
  return null;
}

export function trapById(id: string): BanglaTrapDef | undefined {
  return BANGLA_TRAPS.find((trap) => trap.id === id);
}
