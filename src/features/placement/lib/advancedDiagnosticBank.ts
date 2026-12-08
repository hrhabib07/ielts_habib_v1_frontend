import type {
  FinalTest,
  FinalTestChoiceOption,
  FinalTestQuestion,
  FinalTestSection,
} from "@/src/features/final-test/types";

const o = (en: string, bn?: string): FinalTestChoiceOption => (bn ? { en, bn } : { en });

/**
 * Short Advanced diagnostic from intended Levels 11-21 topics.
 * Used only after a strong basic placement result. Pass mark: 80%.
 */
const QUESTIONS: FinalTestQuestion[] = [
  {
    id: "adv-11-modals",
    section: "build",
    sourceLevel: 11,
    topic: "modals",
    kind: "choice",
    prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
    options: [
      o("You must to submit the form today."),
      o("You must submit the form today."),
      o("You must submitting the form today."),
      o("You musts submit the form today."),
    ],
    answer: "You must submit the form today.",
    why: {
      en: "After a modal (must, should, can), use the base verb: must submit.",
      bn: "Modal-এর পরে base verb: must submit।",
    },
  },
  {
    id: "adv-12-compare",
    section: "build",
    sourceLevel: 12,
    topic: "compare",
    kind: "choice",
    prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
    options: [
      o("Dhaka is more bigger than Sylhet."),
      o("Dhaka is bigger than Sylhet."),
      o("Dhaka is biggest than Sylhet."),
      o("Dhaka is more big than Sylhet."),
    ],
    answer: "Dhaka is bigger than Sylhet.",
    why: {
      en: "Short adjectives take -er + than. Do not mix more + -er.",
      bn: "ছোট adjective-এ -er + than। more আর -er একসাথে নয়।",
    },
  },
  {
    id: "adv-13-passive",
    section: "build",
    sourceLevel: 13,
    topic: "passive",
    kind: "choice",
    prompt: { en: "Choose the correct passive form.", bn: "সঠিক passive বেছে নিন।" },
    sentence: "Someone wrote this essay yesterday.",
    options: [
      o("This essay was written yesterday."),
      o("This essay is written yesterday."),
      o("This essay wrote yesterday."),
      o("This essay was write yesterday."),
    ],
    answer: "This essay was written yesterday.",
    why: {
      en: "Past passive: was/were + past participle (written).",
      bn: "Past passive: was/were + past participle (written)।",
    },
  },
  {
    id: "adv-14-gerund",
    section: "build",
    sourceLevel: 14,
    topic: "verb-patterns",
    kind: "choice",
    prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
    options: [
      o("He enjoys to read novels."),
      o("He enjoys reading novels."),
      o("He enjoys read novels."),
      o("He enjoys for reading novels."),
    ],
    answer: "He enjoys reading novels.",
    why: {
      en: "Enjoy takes a gerund: enjoy reading.",
      bn: "Enjoy-এর পরে gerund: enjoy reading।",
    },
  },
  {
    id: "adv-15-conditional",
    section: "essay-mix",
    sourceLevel: 15,
    topic: "conditionals",
    kind: "choice",
    prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
    options: [
      o("If I will study hard, I will pass."),
      o("If I study hard, I will pass."),
      o("If I studied hard, I will pass."),
      o("If I study hard, I would passed."),
    ],
    answer: "If I study hard, I will pass.",
    why: {
      en: "First conditional: If + present, will + base verb.",
      bn: "First conditional: If + present, will + base verb।",
    },
  },
  {
    id: "adv-16-sentence",
    section: "build",
    sourceLevel: 16,
    topic: "sentence-building",
    kind: "choice",
    prompt: { en: "Which sentence is clearest?", bn: "কোন বাক্যটি সবচেয়ে পরিষ্কার?" },
    options: [
      o("Because he was tired, so he left early."),
      o("Because he was tired, he left early."),
      o("He was tired, because so he left early."),
      o("He left early, because he was tired so."),
    ],
    answer: "Because he was tired, he left early.",
    why: {
      en: "Do not use because and so together in one clause pair.",
      bn: "এক জোড়ায় because আর so একসাথে ব্যবহার করবেন না।",
    },
  },
  {
    id: "adv-17-relative",
    section: "build",
    sourceLevel: 17,
    topic: "relative-clauses",
    kind: "choice",
    prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
    options: [
      o("The student which scored Band 7 was happy."),
      o("The student who scored Band 7 was happy."),
      o("The student who he scored Band 7 was happy."),
      o("The student scored Band 7 who was happy."),
    ],
    answer: "The student who scored Band 7 was happy.",
    why: {
      en: "For people, use who (not which). Do not add an extra subject he.",
      bn: "মানুষের জন্য who। অতিরিক্ত he যোগ করবেন না।",
    },
  },
  {
    id: "adv-18-reported",
    section: "essay-mix",
    sourceLevel: 18,
    topic: "reported-speech",
    kind: "choice",
    prompt: { en: "Report this correctly: He said, \"I am ready.\"", bn: "সঠিকভাবে report করুন: He said, \"I am ready.\"" },
    options: [
      o("He said that he is ready."),
      o("He said that he was ready."),
      o("He said that I was ready."),
      o("He said that he were ready."),
    ],
    answer: "He said that he was ready.",
    why: {
      en: "Backshift: am → was, and I → he when reporting another person.",
      bn: "Backshift: am → was, আর I → he।",
    },
  },
  {
    id: "adv-19-compress",
    section: "pressure",
    sourceLevel: 19,
    topic: "compression",
    kind: "choice",
    prompt: { en: "Which version is more academic and compact?", bn: "কোনটি বেশি academic ও সংক্ষিপ্ত?" },
    options: [
      o("There are many people who believe that education is important."),
      o("Many people believe education is important."),
      o("It is believed by many people that education is something important."),
      o("Education, which is important, is believed by many people who think so."),
    ],
    answer: "Many people believe education is important.",
    why: {
      en: "Cut empty frames like there are / who believe that when the idea is clear.",
      bn: "অপ্রয়োজনীয় there are / who believe that কেটে পরিষ্কার রাখুন।",
    },
  },
  {
    id: "adv-20-academic",
    section: "word-kit",
    sourceLevel: 20,
    topic: "academic-style",
    kind: "choice",
    prompt: { en: "Which sentence fits formal IELTS Writing better?", bn: "কোন বাক্য IELTS Writing-এর জন্য বেশি formal?" },
    options: [
      o("Kids gotta study hard if they wanna get a good job."),
      o("Young people should study hard if they want a good job."),
      o("Young people should study hard if they wanna get a good job."),
      o("Kids should study hard if they want a good job, yeah."),
    ],
    answer: "Young people should study hard if they want a good job.",
    why: {
      en: "Academic writing avoids slang (gotta, wanna, yeah) and prefers precise nouns.",
      bn: "Academic writing-এ slang এড়িয়ে স্পষ্ট শব্দ ব্যবহার করুন।",
    },
  },
];

const SECTIONS: FinalTestSection[] = [
  { key: "build", title: { en: "Sentence control", bn: "বাক্য নিয়ন্ত্রণ" }, practiceId: "advanced-diagnostic" },
  { key: "essay-mix", title: { en: "Essay patterns", bn: "এসে প্যাটার্ন" }, practiceId: "advanced-diagnostic" },
  { key: "pressure", title: { en: "Compression", bn: "কম্প্রেশন" }, practiceId: "advanced-diagnostic" },
  { key: "word-kit", title: { en: "Academic style", bn: "অ্যাকাডেমিক স্টাইল" }, practiceId: "advanced-diagnostic" },
];

export const ADVANCED_DIAGNOSTIC_PASS_MARK = 0.8;
export const ADVANCED_DIAGNOSTIC_QUESTION_COUNT = 10;

export function buildAdvancedDiagnostic(): FinalTest {
  return {
    id: "advanced-diagnostic",
    title: {
      en: "Advanced English check",
      bn: "Advanced English চেক",
    },
    minutes: 12,
    passMark: ADVANCED_DIAGNOSTIC_PASS_MARK,
    questionsPerAttempt: ADVANCED_DIAGNOSTIC_QUESTION_COUNT,
    maxOfficialAttempts: 1,
    sections: SECTIONS,
    questions: QUESTIONS.map((q) => ({
      ...q,
      id: `advplace-${q.id}`,
    })),
  };
}
