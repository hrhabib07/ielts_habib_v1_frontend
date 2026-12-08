import { dueMistakes, recentMistakes } from "@/src/features/habit/lib/habitStore";
import { dhakaDateKey } from "@/src/features/habit/lib/dhakaDate";
import type { DailyMission, DailyMissionItem } from "@/src/features/habit/types";

const TYPED_BANK: readonly {
  id: string;
  prompt: { en: string; bn: string };
  modelAnswer: string;
  selfCheck: { en: string; bn: string };
}[] = [
  {
    id: "typed-morning",
    prompt: {
      en: "Type one correct Present Simple sentence about your morning.",
      bn: "আপনার সকাল নিয়ে একটি সঠিক Present Simple বাক্য লিখুন।",
    },
    modelAnswer: "I drink tea in the morning.",
    selfCheck: {
      en: "Check: Subject + Present verb. He/She/It needs -s.",
      bn: "চেক: Subject + Present verb। He/She/It-এ -s লাগে।",
    },
  },
  {
    id: "typed-study",
    prompt: {
      en: "Type one sentence with because about your study.",
      bn: "পড়াশোনা নিয়ে because দিয়ে একটি বাক্য লিখুন।",
    },
    modelAnswer: "I revise grammar because I want Band 7.",
    selfCheck: {
      en: "Check: two clear clauses joined by because.",
      bn: "চেক: because দিয়ে দুইটি পরিষ্কার clause যুক্ত।",
    },
  },
  {
    id: "typed-compare",
    prompt: {
      en: "Type one comparative sentence (more / -er than).",
      bn: "একটি comparative বাক্য লিখুন (more / -er than)।",
    },
    modelAnswer: "Reading is easier than writing for me.",
    selfCheck: {
      en: "Check: adjective form + than.",
      bn: "চেক: adjective form + than।",
    },
  },
];

const NEW_BANK: readonly DailyMissionItem[] = [
  {
    kind: "new",
    id: "new-articles-1",
    prompt: {
      en: "Pick the correct article: ___ honest answer helps in IELTS.",
      bn: "সঠিক article বেছে নিন: ___ honest answer helps in IELTS.",
    },
    options: ["A", "An", "The"],
    answer: "An",
    why: {
      en: "Honest starts with a vowel sound, so use An.",
      bn: "Honest-এর শুরুতে vowel sound, তাই An।",
    },
  },
  {
    kind: "new",
    id: "new-agree-1",
    prompt: {
      en: "Choose the correct verb: She ___ English every night.",
      bn: "সঠিক verb বেছে নিন: She ___ English every night.",
    },
    options: ["study", "studies", "studying"],
    answer: "studies",
    why: {
      en: "She is third person singular. Present Simple needs studies.",
      bn: "She third person singular। Present Simple-এ studies লাগে।",
    },
  },
  {
    kind: "new",
    id: "new-prep-1",
    prompt: {
      en: "Choose: I have lived here ___ 2022.",
      bn: "বেছে নিন: I have lived here ___ 2022.",
    },
    options: ["for", "since", "from"],
    answer: "since",
    why: {
      en: "2022 is a starting point, so since.",
      bn: "2022 একটি শুরুর সময়, তাই since।",
    },
  },
];

function reviewFromMistake(m: {
  id: string;
  promptEn: string;
  promptBn: string;
  correctAnswer: string;
  wrongAnswer: string;
  whyEn: string;
  whyBn: string;
}): DailyMissionItem {
  const options = Array.from(
    new Set([m.correctAnswer, m.wrongAnswer, "Not sure"].filter(Boolean)),
  ).slice(0, 3);
  return {
    kind: "review",
    mistakeId: m.id,
    prompt: { en: m.promptEn || "Fix this mistake", bn: m.promptBn || "এই ভুল ঠিক করুন" },
    options: options.length >= 2 ? options : undefined,
    answer: m.correctAnswer,
    why: {
      en: m.whyEn || "Remember the correct form and try again tomorrow.",
      bn: m.whyBn || "সঠিক রূপ মনে রাখুন এবং কাল আবার চেষ্টা করুন।",
    },
  };
}

function promptKey(prompt: { en: string }): string {
  return prompt.en.trim().toLowerCase();
}

/** Builds today's mission: saved mistakes first, then different practice items, then one typed sentence. */
export function buildDailyMission(levelHint = 1): DailyMission {
  const dateKey = dhakaDateKey();
  const due = dueMistakes(3);
  const fallback = recentMistakes(3);
  const reviewSource = due.length > 0 ? due : fallback;
  const seen = new Set<string>();
  const items: DailyMissionItem[] = [];

  for (const review of reviewSource.slice(0, 3).map(reviewFromMistake)) {
    const key = promptKey(review.prompt);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(review);
  }

  const newIndex = (levelHint + dateKey.length) % NEW_BANK.length;
  const typed = TYPED_BANK[(levelHint + (dateKey.charCodeAt(8) || 0)) % TYPED_BANK.length]!;

  for (let offset = 0; offset < NEW_BANK.length && items.length < 4; offset += 1) {
    const candidate = NEW_BANK[(newIndex + offset) % NEW_BANK.length];
    if (!candidate || candidate.kind !== "new") continue;
    const key = promptKey(candidate.prompt);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      kind: "new",
      id: offset === 0 ? candidate.id : `${candidate.id}-fill-${offset}`,
      prompt: candidate.prompt,
      options: candidate.options,
      answer: candidate.answer,
      why: candidate.why,
    });
  }

  items.push({
    kind: "typed",
    id: typed.id,
    prompt: typed.prompt,
    modelAnswer: typed.modelAnswer,
    selfCheck: typed.selfCheck,
  });

  return { dateKey, items: items.slice(0, 5), completed: false };
}
