/**
 * Mission 1 note → game pairing.
 * After a note chunk, the learner plays the matching round, then returns to the next note.
 * Rule: only pair when the game practices what that note just taught.
 */

export type InterleaveLink = {
  readonly chunkId: string;
  readonly playgroundId: string;
  readonly roundId: string;
};

/** Subject: find Subject → Who/What; commands → hidden You; full Subject → stretch; review → talk. */
const SUBJECT_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "what-is-subject",
    playgroundId: "level-1-playground-subject",
    roundId: "ask-first",
  },
  {
    chunkId: "command-subject",
    playgroundId: "level-1-playground-subject",
    roundId: "hidden-you",
  },
  {
    chunkId: "complete-subject",
    playgroundId: "level-1-playground-subject",
    roundId: "stretch",
  },
  {
    chunkId: "final-review",
    playgroundId: "level-1-playground-subject",
    roundId: "talk",
  },
];

/**
 * Number (merged notes): basics → Count & Build; making plurals → Plural Machine;
 * Bangla number trap → Bangla Trap; no-plural / uncountable → Bazar List.
 * Review is quiz-only.
 */
const NUMBER_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "number-basics",
    playgroundId: "level-1-playground-number",
    roundId: "count-build",
  },
  {
    chunkId: "making-plurals",
    playgroundId: "level-1-playground-number",
    roundId: "plural-machine",
  },
  {
    chunkId: "numbers-need-plurals",
    playgroundId: "level-1-playground-number",
    roundId: "bangla-trap",
  },
  {
    chunkId: "no-plural",
    playgroundId: "level-1-playground-number",
    roundId: "bazar-list",
  },
];

/**
 * Number & Person (Decode): two clues → Six-Box; longer Subjects → Code Lock;
 * find Subject first → Code Pick; quick guide → Build to Order.
 */
const DECODE_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "quick-decode",
    playgroundId: "level-1-playground-decode",
    roundId: "six-box",
  },
  {
    chunkId: "longer-subjects",
    playgroundId: "level-1-playground-decode",
    roundId: "code-lock",
  },
  {
    chunkId: "find-the-subject",
    playgroundId: "level-1-playground-decode",
    roundId: "code-pick",
  },
  {
    chunkId: "decoder-guide",
    playgroundId: "level-1-playground-decode",
    roundId: "build-order",
  },
];

/**
 * Person: 1st/2nd/3rd → Group Chat; He/She/It/They → Name Swap;
 * আপনি/তুমি/তুই → Respect Trap; mixed Subjects → Team Up.
 */
const PERSON_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "three-persons",
    playgroundId: "level-1-playground-person",
    roundId: "group-chat",
  },
  {
    chunkId: "he-she-it-they",
    playgroundId: "level-1-playground-person",
    roundId: "name-swap",
  },
  {
    chunkId: "you-for-all",
    playgroundId: "level-1-playground-person",
    roundId: "respect-trap",
  },
  {
    chunkId: "mixed-subjects",
    playgroundId: "level-1-playground-person",
    roundId: "team-up",
  },
];

/**
 * Verb: find the Verb → Spotlight; am/is/are bridge → Fix the Bridge;
 * করা ≠ do → Bin the Extra; name the action → Action Camera.
 */
const VERB_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "find-the-verb",
    playgroundId: "level-1-playground-verb",
    roundId: "verb-spotlight",
  },
  {
    chunkId: "being-verbs",
    playgroundId: "level-1-playground-verb",
    roundId: "fix-bridge",
  },
  {
    chunkId: "one-word-kora",
    playgroundId: "level-1-playground-verb",
    roundId: "bin-extra",
  },
  {
    chunkId: "verb-review",
    playgroundId: "level-1-playground-verb",
    roundId: "action-camera",
  },
];

/**
 * Object: find Object → Pass the Ball; Object vs place → Object or Place?;
 * me/him/her… → Mirror Words; needs Object or not → Complete or Not?
 */
const OBJECT_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "find-the-object",
    playgroundId: "level-1-playground-object",
    roundId: "pass-ball",
  },
  {
    chunkId: "object-or-place",
    playgroundId: "level-1-playground-object",
    roundId: "object-place",
  },
  {
    chunkId: "object-pronouns",
    playgroundId: "level-1-playground-object",
    roundId: "mirror-words",
  },
  {
    chunkId: "no-object",
    playgroundId: "level-1-playground-object",
    roundId: "complete-or-not",
  },
];

/**
 * Word Order: Bangla→English order → Bangla Flip; place/time → Grow the Sentence;
 * fix broken sentences → Sentence Doctor; build your day → My Day Diary.
 */
const WORD_ORDER_LINKS: readonly InterleaveLink[] = [
  {
    chunkId: "basic-formulas",
    playgroundId: "level-1-playground-word-order",
    roundId: "bangla-flip",
  },
  {
    chunkId: "place-and-time",
    playgroundId: "level-1-playground-word-order",
    roundId: "grow-sentence",
  },
  {
    chunkId: "formula-master",
    playgroundId: "level-1-playground-word-order",
    roundId: "sentence-doctor",
  },
  {
    chunkId: "type-it-yourself",
    playgroundId: "level-1-playground-word-order",
    roundId: "my-diary",
  },
];

/** Noun note → game: every playground round runs once inside the lesson, then the full lobby is skipped. */
const NOUNS_LINKS: readonly InterleaveLink[] = [
  { chunkId: "what-is-noun", playgroundId: "level-2-playground-nouns", roundId: "noun-spot" },
  { chunkId: "people-places-things", playgroundId: "level-2-playground-nouns", roundId: "noun-sort" },
  { chunkId: "why-noun-matters", playgroundId: "level-2-playground-nouns", roundId: "noun-fix" },
  { chunkId: "noun-and-subject", playgroundId: "level-2-playground-nouns", roundId: "noun-talk" },
];

/**
 * Pronoun note → game (only after that idea is taught):
 * chart → replace-it; he/she (+ it/they remind) → name-to-pronoun; review → talk.
 */
const PRONOUNS_LINKS: readonly InterleaveLink[] = [
  { chunkId: "subject-pronouns", playgroundId: "level-2-playground-pronouns", roundId: "replace-it" },
  { chunkId: "he-she-trap", playgroundId: "level-2-playground-pronouns", roundId: "name-to-pronoun" },
  { chunkId: "pronoun-review", playgroundId: "level-2-playground-pronouns", roundId: "pronoun-talk" },
];

const BE_LINKS: readonly InterleaveLink[] = [
  { chunkId: "am-is-are-map", playgroundId: "level-2-playground-be", roundId: "be-wheel" },
  { chunkId: "be-for-meaning", playgroundId: "level-2-playground-be", roundId: "be-complete" },
  { chunkId: "be-bangla-trap", playgroundId: "level-2-playground-be", roundId: "be-doctor" },
];

const AGREEMENT_LINKS: readonly InterleaveLink[] = [
  { chunkId: "what-is-agreement", playgroundId: "level-2-playground-agreement", roundId: "agree-pick" },
  { chunkId: "singular-plural-be", playgroundId: "level-2-playground-agreement", roundId: "agree-flip" },
  { chunkId: "build-agree", playgroundId: "level-2-playground-agreement", roundId: "agree-build" },
];

const BY_STEP: Readonly<Record<string, readonly InterleaveLink[]>> = {
  "level-1-step-3-subject": SUBJECT_LINKS,
  "level-1-step-4-number": NUMBER_LINKS,
  "level-1-step-5-person": PERSON_LINKS,
  "level-1-step-6-number-person": DECODE_LINKS,
  "level-1-step-7-verb": VERB_LINKS,
  "level-1-step-8-object": OBJECT_LINKS,
  "level-1-step-9-word-order": WORD_ORDER_LINKS,
  "level-2-step-nouns": NOUNS_LINKS,
  "level-2-step-pronouns": PRONOUNS_LINKS,
  "level-2-step-be": BE_LINKS,
  "level-2-step-agreement": AGREEMENT_LINKS,
  "level-3-step-a-an": [
    { chunkId: "what-is-article", playgroundId: "level-3-playground-a-an", roundId: "article-spot" },
    { chunkId: "a-vs-an", playgroundId: "level-3-playground-a-an", roundId: "a-an-pick" },
    { chunkId: "a-an-review", playgroundId: "level-3-playground-a-an", roundId: "a-an-talk" },
  ],
  "level-3-step-the": [
    { chunkId: "what-is-the", playgroundId: "level-3-playground-the", roundId: "the-spot" },
    { chunkId: "a-then-the", playgroundId: "level-3-playground-the", roundId: "a-the-story" },
    { chunkId: "the-or-not", playgroundId: "level-3-playground-the", roundId: "the-doctor" },
  ],
  "level-3-step-demonstratives": [
    { chunkId: "near-far", playgroundId: "level-3-playground-demonstratives", roundId: "demo-pick" },
    { chunkId: "one-or-many", playgroundId: "level-3-playground-demonstratives", roundId: "demo-number" },
    { chunkId: "demo-bangla", playgroundId: "level-3-playground-demonstratives", roundId: "demo-trap" },
  ],
  "level-3-step-possessives": [
    { chunkId: "what-is-possessive", playgroundId: "level-3-playground-possessives", roundId: "poss-pick" },
    { chunkId: "not-object", playgroundId: "level-3-playground-possessives", roundId: "poss-trap" },
    { chunkId: "poss-review", playgroundId: "level-3-playground-possessives", roundId: "poss-talk" },
  ],
  "level-4-step-place": [
    { chunkId: "what-is-prep", playgroundId: "level-4-playground-place", roundId: "place-spot" },
    { chunkId: "in-on-at-place", playgroundId: "level-4-playground-place", roundId: "place-pick" },
    { chunkId: "place-review", playgroundId: "level-4-playground-place", roundId: "place-talk" },
  ],
  "level-4-step-time": [
    { chunkId: "time-map", playgroundId: "level-4-playground-time", roundId: "time-pick" },
    { chunkId: "bangla-time-trap", playgroundId: "level-4-playground-time", roundId: "time-trap" },
    { chunkId: "time-review", playgroundId: "level-4-playground-time", roundId: "time-talk" },
  ],
  "level-4-step-direction": [
    { chunkId: "to-from", playgroundId: "level-4-playground-direction", roundId: "dir-pick" },
    { chunkId: "go-to-trap", playgroundId: "level-4-playground-direction", roundId: "dir-trap" },
    { chunkId: "dir-review", playgroundId: "level-4-playground-direction", roundId: "dir-talk" },
  ],
  "level-4-step-pairs": [
    { chunkId: "by-travel", playgroundId: "level-4-playground-pairs", roundId: "pair-pick" },
    { chunkId: "with-for", playgroundId: "level-4-playground-pairs", roundId: "pair-use" },
    { chunkId: "pairs-review", playgroundId: "level-4-playground-pairs", roundId: "pair-talk" },
  ],
  "level-5-step-present": [
    { chunkId: "what-is-present", playgroundId: "level-5-playground-present", roundId: "present-spot" },
    { chunkId: "habits-facts", playgroundId: "level-5-playground-present", roundId: "present-pick" },
    { chunkId: "present-review", playgroundId: "level-5-playground-present", roundId: "present-talk" },
  ],
  "level-5-step-he-she-s": [
    { chunkId: "why-s", playgroundId: "level-5-playground-he-she-s", roundId: "s-pick" },
    { chunkId: "spelling-s-es", playgroundId: "level-5-playground-he-she-s", roundId: "s-spell" },
    { chunkId: "he-she-review", playgroundId: "level-5-playground-he-she-s", roundId: "s-talk" },
  ],
  "level-5-step-do-does": [
    { chunkId: "ask-with-do", playgroundId: "level-5-playground-do-does", roundId: "do-pick" },
    { chunkId: "dont-doesnt", playgroundId: "level-5-playground-do-does", roundId: "do-trap" },
    { chunkId: "do-review", playgroundId: "level-5-playground-do-does", roundId: "do-talk" },
  ],
  "level-5-step-past": [
    { chunkId: "what-is-past", playgroundId: "level-5-playground-past", roundId: "past-pick" },
    { chunkId: "irregular-taste", playgroundId: "level-5-playground-past", roundId: "past-trap" },
    { chunkId: "past-review", playgroundId: "level-5-playground-past", roundId: "past-talk" },
  ],
  "level-6-step-present-cont": [
    { chunkId: "what-is-pc", playgroundId: "level-6-playground-present-cont", roundId: "pc-spot" },
    { chunkId: "am-is-are", playgroundId: "level-6-playground-present-cont", roundId: "pc-pick" },
    { chunkId: "pc-review", playgroundId: "level-6-playground-present-cont", roundId: "pc-talk" },
  ],
  "level-6-step-past-cont": [
    { chunkId: "what-is-pastc", playgroundId: "level-6-playground-past-cont", roundId: "pastc-pick" },
    { chunkId: "when-while", playgroundId: "level-6-playground-past-cont", roundId: "pastc-trap" },
    { chunkId: "pastc-review", playgroundId: "level-6-playground-past-cont", roundId: "pastc-talk" },
  ],
  "level-6-step-future-cont": [
    { chunkId: "what-is-fc", playgroundId: "level-6-playground-future-cont", roundId: "fc-pick" },
    { chunkId: "at-a-time", playgroundId: "level-6-playground-future-cont", roundId: "fc-trap" },
    { chunkId: "fc-review", playgroundId: "level-6-playground-future-cont", roundId: "fc-talk" },
  ],
  "level-6-step-stative": [
    { chunkId: "what-is-stative", playgroundId: "level-6-playground-stative", roundId: "stative-pick" },
    { chunkId: "habit-vs-now", playgroundId: "level-6-playground-stative", roundId: "stative-trap" },
    { chunkId: "stative-review", playgroundId: "level-6-playground-stative", roundId: "stative-talk" },
  ],
  "level-7-step-present-perf": [
    { chunkId: "what-is-pp", playgroundId: "level-7-playground-present-perf", roundId: "pp-spot" },
    { chunkId: "have-has", playgroundId: "level-7-playground-present-perf", roundId: "pp-pick" },
    { chunkId: "pp-review", playgroundId: "level-7-playground-present-perf", roundId: "pp-talk" },
  ],
  "level-7-step-past-perf": [
    { chunkId: "what-is-pastp", playgroundId: "level-7-playground-past-perf", roundId: "pastp-pick" },
    { chunkId: "before-after", playgroundId: "level-7-playground-past-perf", roundId: "pastp-trap" },
    { chunkId: "pastp-review", playgroundId: "level-7-playground-past-perf", roundId: "pastp-talk" },
  ],
  "level-7-step-future-perf": [
    { chunkId: "what-is-fp", playgroundId: "level-7-playground-future-perf", roundId: "fp-pick" },
    { chunkId: "by-then", playgroundId: "level-7-playground-future-perf", roundId: "fp-trap" },
    { chunkId: "fp-review", playgroundId: "level-7-playground-future-perf", roundId: "fp-talk" },
  ],
  "level-7-step-vs-past": [
    { chunkId: "finished-time", playgroundId: "level-7-playground-vs-past", roundId: "vs-pick" },
    { chunkId: "bangla-traps", playgroundId: "level-7-playground-vs-past", roundId: "vs-trap" },
    { chunkId: "vs-review", playgroundId: "level-7-playground-vs-past", roundId: "vs-talk" },
  ],
  "level-8-step-present-pc": [
    { chunkId: "what-is-ppc", playgroundId: "level-8-playground-present-pc", roundId: "ppc-spot" },
    { chunkId: "have-been-ing", playgroundId: "level-8-playground-present-pc", roundId: "ppc-pick" },
    { chunkId: "ppc-review", playgroundId: "level-8-playground-present-pc", roundId: "ppc-talk" },
  ],
  "level-8-step-since-for": [
    { chunkId: "what-is-since", playgroundId: "level-8-playground-since-for", roundId: "sf-pick" },
    { chunkId: "swap-traps", playgroundId: "level-8-playground-since-for", roundId: "sf-trap" },
    { chunkId: "sf-review", playgroundId: "level-8-playground-since-for", roundId: "sf-talk" },
  ],
  "level-8-step-past-pc": [
    { chunkId: "what-is-pastpc", playgroundId: "level-8-playground-past-pc", roundId: "pastpc-pick" },
    { chunkId: "before-event", playgroundId: "level-8-playground-past-pc", roundId: "pastpc-trap" },
    { chunkId: "pastpc-review", playgroundId: "level-8-playground-past-pc", roundId: "pastpc-talk" },
  ],
  "level-8-step-vs-simple": [
    { chunkId: "duration-vs-result", playgroundId: "level-8-playground-vs-simple", roundId: "vs-pick" },
    { chunkId: "bangla-traps", playgroundId: "level-8-playground-vs-simple", roundId: "vs-trap" },
    { chunkId: "vs-review", playgroundId: "level-8-playground-vs-simple", roundId: "vs-talk" },
  ],
  "level-9-step-anchors": [
    { chunkId: "what-is-mix", playgroundId: "level-9-playground-anchors", roundId: "anc-spot" },
    { chunkId: "five-anchors", playgroundId: "level-9-playground-anchors", roundId: "anc-pick" },
    { chunkId: "anchors-review", playgroundId: "level-9-playground-anchors", roundId: "anc-talk" },
  ],
  "level-9-step-story-mix": [
    { chunkId: "part2-line", playgroundId: "level-9-playground-story-mix", roundId: "story-pick" },
    { chunkId: "link-to-now", playgroundId: "level-9-playground-story-mix", roundId: "story-trap" },
    { chunkId: "story-review", playgroundId: "level-9-playground-story-mix", roundId: "story-talk" },
  ],
  "level-9-step-essay-mix": [
    { chunkId: "task2-line", playgroundId: "level-9-playground-essay-mix", roundId: "essay-pick" },
    { chunkId: "keep-stable", playgroundId: "level-9-playground-essay-mix", roundId: "essay-trap" },
    { chunkId: "essay-review", playgroundId: "level-9-playground-essay-mix", roundId: "essay-talk" },
  ],
  "level-9-step-pressure": [
    { chunkId: "story-slip", playgroundId: "level-9-playground-pressure", roundId: "press-pick" },
    { chunkId: "bangla-traps", playgroundId: "level-9-playground-pressure", roundId: "press-trap" },
    { chunkId: "pressure-review", playgroundId: "level-9-playground-pressure", roundId: "press-talk" },
  ],
};

export function interleaveLinksForStep(stepId: string): readonly InterleaveLink[] {
  return BY_STEP[stepId] ?? [];
}

export function interleaveAfterChunk(
  stepId: string,
  chunkId: string,
): InterleaveLink | null {
  return interleaveLinksForStep(stepId).find((link) => link.chunkId === chunkId) ?? null;
}

/**
 * How many notes until the next practice game (0 = game after this note).
 * Null when this lesson has no upcoming paired game.
 */
export function notesUntilNextGame(
  stepId: string,
  chunkIds: readonly string[],
  currentChunkIndex: number,
): number | null {
  const linked = new Set(interleaveLinksForStep(stepId).map((link) => link.chunkId));
  if (linked.size === 0) return null;
  for (let i = currentChunkIndex; i < chunkIds.length; i += 1) {
    const id = chunkIds[i];
    if (id && linked.has(id)) return i - currentChunkIndex;
  }
  return null;
}

export function allInterleaveRoundsDone(
  stepId: string,
  doneRounds: ReadonlySet<string> | readonly string[],
): boolean {
  const links = interleaveLinksForStep(stepId);
  if (links.length === 0) return false;
  const done = doneRounds instanceof Set ? doneRounds : new Set(doneRounds);
  return links.every((link) => done.has(link.roundId));
}

export function interleavePlayHref(
  link: InterleaveLink,
  lessonStepId: string,
  baseHref = "/player/mission-1",
): string {
  const params = new URLSearchParams({
    interleave: "1",
    round: link.roundId,
    returnStep: lessonStepId,
    returnChunk: link.chunkId,
  });
  return `${baseHref}/${encodeURIComponent(link.playgroundId)}?${params.toString()}`;
}
