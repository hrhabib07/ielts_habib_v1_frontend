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
      bn: "তোমার সকাল নিয়ে একটি সঠিক Present Simple বাক্য লেখো।",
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
      bn: "পড়াশোনা নিয়ে because দিয়ে একটি বাক্য লেখো।",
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
      bn: "একটি comparative বাক্য লেখো (more / -er than)।",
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
      bn: "সঠিক article বেছে নাও: ___ honest answer helps in IELTS.",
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
      bn: "সঠিক verb বেছে নাও: She ___ English every night.",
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
      bn: "বেছে নাও: I have lived here ___ 2022.",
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
    prompt: { en: m.promptEn || "Fix this mistake", bn: m.promptBn || "এই ভুল ঠিক করো" },
    options: options.length >= 2 ? options : undefined,
    answer: m.correctAnswer,
    why: {
      en: m.whyEn || "Remember the correct form and try again tomorrow.",
      bn: m.whyBn || "সঠিক রূপ মনে রাখো এবং কাল আবার চেষ্টা করো।",
    },
  };
}

/** Builds today's ~5 minute mission: up to 3 due mistakes, 1 new, 1 typed. */
export function buildDailyMission(levelHint = 1): DailyMission {
  const dateKey = dhakaDateKey();
  const due = dueMistakes(3);
  const fallback = recentMistakes(3);
  const reviewSource = due.length > 0 ? due : fallback;
  const reviews = reviewSource.slice(0, 3).map(reviewFromMistake);

  const newItem = NEW_BANK[(levelHint + dateKey.length) % NEW_BANK.length]!;
  const typed = TYPED_BANK[(levelHint + dateKey.charCodeAt(8) || 0) % TYPED_BANK.length]!;

  const items: DailyMissionItem[] = [...reviews];
  while (items.length < 3) {
    if (newItem.kind !== "new") break;
    items.push({
      kind: "new",
      id: `${newItem.id}-pad-${items.length}`,
      prompt: newItem.prompt,
      options: newItem.options,
      answer: newItem.answer,
      why: newItem.why,
    });
  }
  if (newItem.kind === "new") items.push(newItem);
  items.push({
    kind: "typed",
    id: typed.id,
    prompt: typed.prompt,
    modelAnswer: typed.modelAnswer,
    selfCheck: typed.selfCheck,
  });

  return { dateKey, items: items.slice(0, 5), completed: false };
}
