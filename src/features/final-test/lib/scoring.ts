import { matchesTyped, normalizeTyped } from "@/src/features/chat-lesson/lib/typedAnswer";
import type {
  FinalTest,
  FinalTestAttempt,
  FinalTestChoiceOption,
  FinalTestChoiceOptionInput,
  FinalTestQuestion,
  FinalTestResult,
  FinalTestSectionKey,
  SectionScore,
} from "@/src/features/final-test/types";

export function choiceEn(option: FinalTestChoiceOptionInput): string {
  return typeof option === "string" ? option : option.en;
}

export function choiceBn(option: FinalTestChoiceOptionInput): string | undefined {
  return typeof option === "string" ? undefined : option.bn;
}

export function asChoiceOption(option: FinalTestChoiceOptionInput): FinalTestChoiceOption {
  return typeof option === "string" ? { en: option } : option;
}

/** Resolve shuffled English keys back to full options (with optional Bangla). */
export function resolveChoiceOptions(
  question: Extract<FinalTestQuestion, { kind: "choice" }>,
  orderedEns: readonly string[] | undefined,
): FinalTestChoiceOption[] {
  const byEn = new Map(question.options.map((option) => [choiceEn(option), asChoiceOption(option)]));
  const keys = orderedEns && orderedEns.length > 0 ? orderedEns : question.options.map(choiceEn);
  return keys.map((en) => byEn.get(en) ?? { en });
}

/** Arranged tiles are stored joined by this separator so the board can be rebuilt when the learner comes back. */
export const ARRANGE_JOIN = " | ";

export const arrangedText = (answer: string): string => answer.split(ARRANGE_JOIN).join(" ");

export function isAnswerCorrect(question: FinalTestQuestion, answer: string | undefined): boolean {
  if (!answer) return false;
  switch (question.kind) {
    case "choice":
      return answer === question.answer;
    case "arrange":
      return normalizeTyped(arrangedText(answer)) === normalizeTyped(question.answer);
    case "type":
      return matchesTyped(answer, [question.answer, ...(question.accepted ?? [])]);
  }
}

export function attemptQuestionCount(test: FinalTest): number {
  const n = test.questionsPerAttempt ?? test.questions.length;
  return Math.min(Math.max(1, n), test.questions.length);
}

export function maxOfficialAttemptsOf(test: FinalTest): number {
  return Math.max(1, test.maxOfficialAttempts ?? 1);
}

export function hasPassedFinal(result: FinalTestResult | null | undefined, passMark: number): boolean {
  if (!result || result.max <= 0) return false;
  return result.score / result.max >= passMark;
}

/** Soft unlock: any official submit opens the next level; pass is separate. */
export function canStartOfficialAttempt(
  record: { official: FinalTestResult | null; officialAttemptCount: number; inProgress: FinalTestAttempt | null },
  test: FinalTest,
): boolean {
  if (record.inProgress) return false;
  if (hasPassedFinal(record.official, test.passMark)) return false;
  return record.officialAttemptCount < maxOfficialAttemptsOf(test);
}

export function scoreAttempt(
  test: FinalTest,
  answers: Record<string, string>,
  submittedAt: number,
  timedOut: boolean,
  order?: readonly string[],
): FinalTestResult {
  const ids = order && order.length > 0 ? order : test.questions.map((q) => q.id);
  const byId = new Map(test.questions.map((q) => [q.id, q]));
  const sections: Partial<Record<FinalTestSectionKey, SectionScore>> = {};
  const scoredAnswers: Record<string, string> = {};
  let score = 0;

  for (const id of ids) {
    const question = byId.get(id);
    if (!question) continue;
    const raw = answers[id];
    if (raw !== undefined) scoredAnswers[id] = raw;
    const correct = isAnswerCorrect(question, raw);
    const section = sections[question.section] ?? { score: 0, max: 0 };
    sections[question.section] = { score: section.score + (correct ? 1 : 0), max: section.max + 1 };
    if (correct) score += 1;
  }

  return {
    score,
    max: ids.filter((id) => byId.has(id)).length,
    sections,
    answers: scoredAnswers,
    submittedAt,
    timedOut,
    order: [...ids],
  };
}

export type Grade = "excellent" | "veryGood" | "passed" | "notYet";

export function gradeFor(score: number, max: number, passMark: number): Grade {
  const ratio = max > 0 ? score / max : 0;
  if (ratio >= 0.9) return "excellent";
  if (ratio >= 0.8) return "veryGood";
  if (ratio >= passMark) return "passed";
  return "notYet";
}

/** Keep "None of these / them" as the last choice (option D) after shuffle. */
const PIN_LAST_CHOICE = new Set(["None of these", "None of them"]);

function shuffleChoiceEns(options: readonly string[], rand: () => number): string[] {
  const pinned = options.filter((en) => PIN_LAST_CHOICE.has(en));
  const rest = options.filter((en) => !PIN_LAST_CHOICE.has(en));
  return [...shuffled(rest, rand), ...pinned];
}

function shuffled<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const a = out[i];
    const b = out[j];
    if (a === undefined || b === undefined) continue;
    out[i] = b;
    out[j] = a;
  }
  return out;
}

/** Deterministic RNG so each official attempt draws a stable, different subset. */
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Picks up to `questionsPerAttempt` questions, balanced across topics (or source levels
 * when questions carry `sourceLevel`, e.g. Level 10 / placement). Seeded by attempt index
 * so retries stay fresh.
 */
export function pickAttemptQuestions(test: FinalTest, attemptIndex: number): FinalTestQuestion[] {
  const n = attemptQuestionCount(test);
  if (n >= test.questions.length) return [...test.questions];

  const rand = mulberry32(seedFrom(`${test.id}:attempt:${attemptIndex}`));
  const picked: FinalTestQuestion[] = [];
  const leftover: FinalTestQuestion[] = [];

  if (test.drawProfile === "tense-graduation") {
    const tensePool = shuffled(
      test.questions.filter((q) => (q.sourceLevel ?? 0) >= 5),
      rand,
    );
    const basicsPool = shuffled(
      test.questions.filter((q) => (q.sourceLevel ?? 0) > 0 && (q.sourceLevel ?? 0) < 5),
      rand,
    );
    const tenseN = Math.min(tensePool.length, Math.round(n * 0.7));
    const basicsN = Math.min(basicsPool.length, n - tenseN);
    picked.push(...tensePool.slice(0, tenseN), ...basicsPool.slice(0, basicsN));
    leftover.push(...tensePool.slice(tenseN), ...basicsPool.slice(basicsN));
    for (const question of shuffled(leftover, rand)) {
      if (picked.length >= n) break;
      if (picked.some((item) => item.id === question.id)) continue;
      picked.push(question);
    }
    return shuffled(picked.slice(0, n), rand);
  }

  const hasSourceLevels = test.questions.some((q) => typeof q.sourceLevel === "number");
  if (hasSourceLevels) {
    const byLevel = new Map<number, FinalTestQuestion[]>();
    for (const question of test.questions) {
      const level = question.sourceLevel ?? 0;
      const list = byLevel.get(level) ?? [];
      list.push(question);
      byLevel.set(level, list);
    }
    const levels = shuffled([...byLevel.keys()], rand);
    for (const level of levels) {
      const pool = shuffled(byLevel.get(level) ?? [], rand);
      const first = pool[0];
      if (first) picked.push(first);
      leftover.push(...pool.slice(1));
    }
  } else {
    const sectionKeys = shuffled(
      test.sections.map((section) => section.key),
      rand,
    );
    for (const key of sectionKeys) {
      const pool = shuffled(
        test.questions.filter((q) => q.section === key),
        rand,
      );
      const first = pool[0];
      if (first) picked.push(first);
      leftover.push(...pool.slice(1));
    }
  }

  for (const question of shuffled(leftover, rand)) {
    if (picked.length >= n) break;
    if (picked.some((item) => item.id === question.id)) continue;
    picked.push(question);
  }

  const chosen = new Set(picked.slice(0, n).map((q) => q.id));
  const ordered = test.questions.filter((q) => chosen.has(q.id));
  return shuffled(ordered, rand);
}

/**
 * Builds a timed attempt. `attemptIndex` 0, 1, 2… selects different official question sets.
 * Practice can pass a large or time-based index for variety.
 */
export function newAttempt(test: FinalTest, now: number, attemptIndex = 0): FinalTestAttempt {
  const selected = pickAttemptQuestions(test, attemptIndex);
  const order = selected.map((q) => q.id);
  const optionOrder: Record<string, string[]> = {};
  const rand = mulberry32(seedFrom(`${test.id}:opts:${attemptIndex}:${now}`));
  for (const question of selected) {
    if (question.kind === "choice") {
      optionOrder[question.id] = shuffleChoiceEns(question.options.map(choiceEn), rand);
    } else if (question.kind === "arrange") {
      optionOrder[question.id] = shuffled(question.options, rand);
    }
  }
  return {
    startedAt: now,
    deadline: now + test.minutes * 60_000,
    order,
    optionOrder,
    answers: {},
  };
}
