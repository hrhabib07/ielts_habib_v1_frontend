import { ALL_PLAYGROUNDS } from "@/src/features/playground/content";
import type { Playground, PlaygroundRound } from "@/src/features/playground/types";
import type { ContentReviewItem } from "@/src/features/content-review/format";

function bi(value: { en: string; bn: string } | string | undefined): { en: string; bn: string } {
  if (!value) return { en: "", bn: "" };
  if (typeof value === "string") return { en: value, bn: "" };
  return { en: value.en ?? "", bn: value.bn ?? "" };
}

function levelFromAfterStep(afterStepId: string): string {
  const match = /^level-(\d+)/i.exec(afterStepId) || /^mission-(\d+)/i.exec(afterStepId);
  if (match?.[1]) return match[1];
  return "playground";
}

function emptyItem(partial: Partial<ContentReviewItem> & Pick<ContentReviewItem, "id" | "level" | "section" | "type" | "kind">): ContentReviewItem {
  return {
    prompt_en: "",
    prompt_bn: "",
    sentence: "",
    source_bn: "",
    options_en: "",
    answer_en: "",
    accepted_en: "",
    why_en: "",
    why_bn: "",
    ...partial,
  };
}

function itemFromRecord(
  playground: Playground,
  round: PlaygroundRound,
  raw: Record<string, unknown>,
): ContentReviewItem {
  const id = String(raw.id ?? "item");
  const words = Array.isArray(raw.words) ? raw.words.map(String).join(" ") : "";
  const meaningBn = typeof raw.meaningBn === "string" ? raw.meaningBn : "";
  const bangla = typeof raw.bangla === "string" ? raw.bangla : "";
  const question = bi(raw.question as { en: string; bn: string } | string | undefined);
  const hint = bi(raw.hint as { en: string; bn: string } | string | undefined);
  const kindWhy = bi(raw.kindWhy as { en: string; bn: string } | string | undefined);
  const accepted = Array.isArray(raw.accepted)
    ? raw.accepted.map(String).join(" || ")
    : Array.isArray(raw.cards)
      ? raw.cards.map(String).join(" || ")
      : "";
  const answer =
    typeof raw.kind === "string"
      ? String(raw.kind)
      : typeof raw.answer === "string"
        ? raw.answer
        : accepted.split(" || ")[0] ?? "";

  return emptyItem({
    id: `${playground.id}::${round.id}::${id}`,
    level: levelFromAfterStep(playground.afterStepId),
    section: `${playground.id}/${round.kind}`,
    type: "playground-item",
    kind: round.kind,
    prompt_en: question.en || bi(round.instruction).en,
    prompt_bn: question.bn || bi(round.instruction).bn,
    sentence: words,
    source_bn: meaningBn || bangla,
    options_en: "",
    answer_en: answer,
    accepted_en: accepted,
    why_en: kindWhy.en || hint.en,
    why_bn: kindWhy.bn || hint.bn,
  });
}

function packRound(playground: Playground, round: PlaygroundRound): ContentReviewItem[] {
  const meta = emptyItem({
    id: `${playground.id}::${round.id}::meta`,
    level: levelFromAfterStep(playground.afterStepId),
    section: playground.id,
    type: "playground-round",
    kind: "note",
    prompt_en: bi(round.title).en,
    prompt_bn: bi(round.title).bn,
    why_en: bi(round.goal).en,
    why_bn: bi(round.goal).bn,
    sentence: bi(round.instruction).en,
    source_bn: bi(round.instruction).bn,
  });

  const items = round.items.map((entry) =>
    itemFromRecord(playground, round, entry as unknown as Record<string, unknown>),
  );
  return [meta, ...items];
}

export function buildPlaygroundReviewItems(): ContentReviewItem[] {
  const out: ContentReviewItem[] = [];
  for (const playground of ALL_PLAYGROUNDS) {
    out.push(
      emptyItem({
        id: `${playground.id}::meta`,
        level: levelFromAfterStep(playground.afterStepId),
        section: playground.id,
        type: "playground-meta",
        kind: "note",
        prompt_en: bi(playground.title).en,
        prompt_bn: bi(playground.title).bn,
        why_en: bi(playground.realLifeTip).en,
        why_bn: bi(playground.realLifeTip).bn,
        sentence: playground.learned.map((line) => bi(line).en).join(" · "),
        source_bn: playground.learned.map((line) => bi(line).bn).join(" · "),
      }),
    );
    for (const round of playground.rounds) {
      out.push(...packRound(playground, round));
    }
  }
  return out;
}

export function playgroundPackStats(): { id: string; title: string; rounds: number; items: number }[] {
  return ALL_PLAYGROUNDS.map((playground) => ({
    id: playground.id,
    title: bi(playground.title).en,
    rounds: playground.rounds.length,
    items: playground.rounds.reduce((sum, round) => sum + round.items.length, 0),
  }));
}
