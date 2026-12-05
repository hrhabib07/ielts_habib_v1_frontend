import numberAudio from "@/src/features/chat-lesson/content/audio/level-1-playground-number.json";
import personAudio from "@/src/features/chat-lesson/content/audio/level-1-playground-person.json";
import subjectAudio from "@/src/features/chat-lesson/content/audio/level-1-playground-subject.json";
import type { StepAudio } from "@/src/features/chat-lesson/hooks/useLessonSpeech";
import type { Playground } from "@/src/features/playground/types";
import { A_AN_PLAYGROUND } from "./aAnPlayground.ts";
import { AGREEMENT_PLAYGROUND } from "./agreementPlayground.ts";
import { BE_PLAYGROUND } from "./bePlayground.ts";
import { CONTINUOUS_KIT_PLAYGROUND } from "./continuousKitPlayground.ts";
import { DECODE_PLAYGROUND } from "./decodePlayground.ts";
import { DEMONSTRATIVES_PLAYGROUND } from "./demonstrativesPlayground.ts";
import { DETERMINER_KIT_PLAYGROUND } from "./determinerKitPlayground.ts";
import { NOUNS_PLAYGROUND } from "./nounsPlayground.ts";
import { NUMBER_PLAYGROUND } from "./numberPlayground.ts";
import { DIRECTION_PLAYGROUND } from "./directionPlayground.ts";
import { DO_DOES_PLAYGROUND } from "./doDoesPlayground.ts";
import { FUTURE_CONT_PLAYGROUND } from "./futureContPlayground.ts";
import { HE_SHE_S_PLAYGROUND } from "./heSheSPlayground.ts";
import { OBJECT_PLAYGROUND } from "./objectPlayground.ts";
import { PAIRS_PLAYGROUND } from "./pairsPlayground.ts";
import { PAST_CONT_PLAYGROUND } from "./pastContPlayground.ts";
import { PAST_PLAYGROUND } from "./pastPlayground.ts";
import { PERSON_PLAYGROUND } from "./personPlayground.ts";
import { PLACE_PLAYGROUND } from "./placePlayground.ts";
import { POSSESSIVES_PLAYGROUND } from "./possessivesPlayground.ts";
import { PREP_KIT_PLAYGROUND } from "./prepKitPlayground.ts";
import { PRESENT_CONT_PLAYGROUND } from "./presentContPlayground.ts";
import { PRESENT_PLAYGROUND } from "./presentPlayground.ts";
import { PRONOUNS_PLAYGROUND } from "./pronounsPlayground.ts";
import { STATIVE_PLAYGROUND } from "./stativePlayground.ts";
import { SUBJECT_PLAYGROUND } from "./subjectPlayground.ts";
import { TENSE_KIT_PLAYGROUND } from "./tenseKitPlayground.ts";
import { THE_PLAYGROUND } from "./thePlayground.ts";
import { TIME_PLAYGROUND } from "./timePlayground.ts";
import { VERB_PLAYGROUND } from "./verbPlayground.ts";
import { WORD_KIT_PLAYGROUND } from "./wordKitPlayground.ts";
import { WORD_ORDER_PLAYGROUND } from "./wordOrderPlayground.ts";
import { FUTURE_PERF_PLAYGROUND } from "./futurePerfPlayground.ts";
import { PAST_PERF_PLAYGROUND } from "./pastPerfPlayground.ts";
import { PERFECT_KIT_PLAYGROUND } from "./perfectKitPlayground.ts";
import { PRESENT_PERF_PLAYGROUND } from "./presentPerfPlayground.ts";
import { VS_PAST_PLAYGROUND } from "./vsPastPlayground.ts";
import { DURATION_KIT_PLAYGROUND } from "./durationKitPlayground.ts";
import { PAST_PC_PLAYGROUND } from "./pastPcPlayground.ts";
import { PRESENT_PC_PLAYGROUND } from "./presentPcPlayground.ts";
import { SINCE_FOR_PLAYGROUND } from "./sinceForPlayground.ts";
import { VS_SIMPLE_PLAYGROUND } from "./vsSimplePlayground.ts";
import { ANCHORS_PLAYGROUND } from "./anchorsPlayground.ts";
import { ESSAY_MIX_PLAYGROUND } from "./essayMixPlayground.ts";
import { MIX_KIT_PLAYGROUND } from "./mixKitPlayground.ts";
import { PRESSURE_PLAYGROUND } from "./pressurePlayground.ts";
import { STORY_MIX_PLAYGROUND } from "./storyMixPlayground.ts";

export type PlaygroundEntry = { playground: Playground; audio: StepAudio };

/** Playgrounds whose recorded clips are not generated yet stay silent (the player only plays recorded clips). */
const NO_AUDIO: StepAudio = { clips: {} };

export const PLAYGROUNDS: Readonly<Record<string, PlaygroundEntry>> = {
  [SUBJECT_PLAYGROUND.id]: { playground: SUBJECT_PLAYGROUND, audio: subjectAudio as StepAudio },
  [NUMBER_PLAYGROUND.id]: { playground: NUMBER_PLAYGROUND, audio: numberAudio as StepAudio },
  [PERSON_PLAYGROUND.id]: { playground: PERSON_PLAYGROUND, audio: personAudio as StepAudio },
  [DECODE_PLAYGROUND.id]: { playground: DECODE_PLAYGROUND, audio: NO_AUDIO },
  [VERB_PLAYGROUND.id]: { playground: VERB_PLAYGROUND, audio: NO_AUDIO },
  [OBJECT_PLAYGROUND.id]: { playground: OBJECT_PLAYGROUND, audio: NO_AUDIO },
  [WORD_ORDER_PLAYGROUND.id]: { playground: WORD_ORDER_PLAYGROUND, audio: NO_AUDIO },
  // Level 2. Insertion order is the map order: Word Kit must stay after the Agreement playground.
  [NOUNS_PLAYGROUND.id]: { playground: NOUNS_PLAYGROUND, audio: NO_AUDIO },
  [PRONOUNS_PLAYGROUND.id]: { playground: PRONOUNS_PLAYGROUND, audio: NO_AUDIO },
  [BE_PLAYGROUND.id]: { playground: BE_PLAYGROUND, audio: NO_AUDIO },
  [AGREEMENT_PLAYGROUND.id]: { playground: AGREEMENT_PLAYGROUND, audio: NO_AUDIO },
  [WORD_KIT_PLAYGROUND.id]: { playground: WORD_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 3. Insertion order is the map order: the Determiner Kit must stay last, after Possessives.
  [A_AN_PLAYGROUND.id]: { playground: A_AN_PLAYGROUND, audio: NO_AUDIO },
  [THE_PLAYGROUND.id]: { playground: THE_PLAYGROUND, audio: NO_AUDIO },
  [DEMONSTRATIVES_PLAYGROUND.id]: { playground: DEMONSTRATIVES_PLAYGROUND, audio: NO_AUDIO },
  [POSSESSIVES_PLAYGROUND.id]: { playground: POSSESSIVES_PLAYGROUND, audio: NO_AUDIO },
  [DETERMINER_KIT_PLAYGROUND.id]: { playground: DETERMINER_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 4. Insertion order is the map order: Prep Kit must stay last, after Pairs.
  [PLACE_PLAYGROUND.id]: { playground: PLACE_PLAYGROUND, audio: NO_AUDIO },
  [TIME_PLAYGROUND.id]: { playground: TIME_PLAYGROUND, audio: NO_AUDIO },
  [DIRECTION_PLAYGROUND.id]: { playground: DIRECTION_PLAYGROUND, audio: NO_AUDIO },
  [PAIRS_PLAYGROUND.id]: { playground: PAIRS_PLAYGROUND, audio: NO_AUDIO },
  [PREP_KIT_PLAYGROUND.id]: { playground: PREP_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 5. Insertion order is the map order: Tense Kit must stay last, after Past.
  [PRESENT_PLAYGROUND.id]: { playground: PRESENT_PLAYGROUND, audio: NO_AUDIO },
  [HE_SHE_S_PLAYGROUND.id]: { playground: HE_SHE_S_PLAYGROUND, audio: NO_AUDIO },
  [DO_DOES_PLAYGROUND.id]: { playground: DO_DOES_PLAYGROUND, audio: NO_AUDIO },
  [PAST_PLAYGROUND.id]: { playground: PAST_PLAYGROUND, audio: NO_AUDIO },
  [TENSE_KIT_PLAYGROUND.id]: { playground: TENSE_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 6. Insertion order is the map order: the Continuous Kit must stay last, after Stative.
  [PRESENT_CONT_PLAYGROUND.id]: { playground: PRESENT_CONT_PLAYGROUND, audio: NO_AUDIO },
  [PAST_CONT_PLAYGROUND.id]: { playground: PAST_CONT_PLAYGROUND, audio: NO_AUDIO },
  [FUTURE_CONT_PLAYGROUND.id]: { playground: FUTURE_CONT_PLAYGROUND, audio: NO_AUDIO },
  [STATIVE_PLAYGROUND.id]: { playground: STATIVE_PLAYGROUND, audio: NO_AUDIO },
  [CONTINUOUS_KIT_PLAYGROUND.id]: { playground: CONTINUOUS_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 7. Insertion order is the map order: the Perfect Kit must stay last, after Perfect vs Past.
  [PRESENT_PERF_PLAYGROUND.id]: { playground: PRESENT_PERF_PLAYGROUND, audio: NO_AUDIO },
  [PAST_PERF_PLAYGROUND.id]: { playground: PAST_PERF_PLAYGROUND, audio: NO_AUDIO },
  [FUTURE_PERF_PLAYGROUND.id]: { playground: FUTURE_PERF_PLAYGROUND, audio: NO_AUDIO },
  [VS_PAST_PLAYGROUND.id]: { playground: VS_PAST_PLAYGROUND, audio: NO_AUDIO },
  [PERFECT_KIT_PLAYGROUND.id]: { playground: PERFECT_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 8. Insertion order is the map order: the Duration Kit must stay last, after Duration vs Perfect.
  [PRESENT_PC_PLAYGROUND.id]: { playground: PRESENT_PC_PLAYGROUND, audio: NO_AUDIO },
  [SINCE_FOR_PLAYGROUND.id]: { playground: SINCE_FOR_PLAYGROUND, audio: NO_AUDIO },
  [PAST_PC_PLAYGROUND.id]: { playground: PAST_PC_PLAYGROUND, audio: NO_AUDIO },
  [VS_SIMPLE_PLAYGROUND.id]: { playground: VS_SIMPLE_PLAYGROUND, audio: NO_AUDIO },
  [DURATION_KIT_PLAYGROUND.id]: { playground: DURATION_KIT_PLAYGROUND, audio: NO_AUDIO },
  // Level 9. Insertion order is the map order: the Mix Kit must stay last, after Pressure Traps.
  [ANCHORS_PLAYGROUND.id]: { playground: ANCHORS_PLAYGROUND, audio: NO_AUDIO },
  [STORY_MIX_PLAYGROUND.id]: { playground: STORY_MIX_PLAYGROUND, audio: NO_AUDIO },
  [ESSAY_MIX_PLAYGROUND.id]: { playground: ESSAY_MIX_PLAYGROUND, audio: NO_AUDIO },
  [PRESSURE_PLAYGROUND.id]: { playground: PRESSURE_PLAYGROUND, audio: NO_AUDIO },
  [MIX_KIT_PLAYGROUND.id]: { playground: MIX_KIT_PLAYGROUND, audio: NO_AUDIO },
};

export const ALL_PLAYGROUNDS: readonly Playground[] = Object.values(PLAYGROUNDS).map((entry) => entry.playground);
