/** Shared text-pack format for AI / human content review. */

export const REVIEW_BRIEF = `GAMLISH CONTENT REVIEW BRIEF
============================
Audience: Bangladeshi learners aiming for IELTS Band 7.
Product: Gamlish · short bilingual (EN + BN) notes and games.
Tone: clear, friendly, respectful, BD scenes. Teach so students truly learn, not only pass.
No em dash or en dash. Use · : . or - .

Boundaries for editors / other AIs:
1. Keep the same structure and question counts in each bank. Do not delete bank items to "simplify".
2. Final Test / attempt UX shows 10 questions per try (pass 7/10). Test-out shows 10 (pass 8/10). The FILE still holds the full bank.
3. One main job per level. Do not mix Level 5 ideas into Level 2 notes.
4. Prefer IELTS-style topics (study, home, work, mosque/prayer light mention, BD places) over generic Western textbook scenes.
5. NEVER change an answer without also updating its explanation (why_en / why_bn).
6. Keep unique IDs stable. Import matches by ID only.
7. Choice questions must have exactly one correct option matching answer_en.
8. Return the file in the same ITEM block format. Do not rename fields.
9. No haram themes: alcohol, dating, clubs, gambling, entertainment singing/dancing as lifestyle.
10. Keep names Islamic-friendly BD (Abdullah, Aisha, Yusuf, Maryam…). Male-first when the grammar allows.
11. Explanations should help a weak student understand why, with respect. Never mock mistakes.

ITEM format:
<<<ITEM
id: <stable unique id>
level: <1-10 or placement>
section: <topic key>
type: <final-test-question | lesson-note | playground-item | ...>
kind: <choice | arrange | type | note | ...>
prompt_en: ...
prompt_bn: ...
sentence: ...
source_bn: ...
options_en: opt1 || opt2 || opt3
answer_en: ...
accepted_en: alt1 || alt2
why_en: ...
why_bn: ...
>>>
`;

export type ContentReviewItem = {
  id: string;
  level: string;
  section: string;
  type: string;
  kind: string;
  prompt_en: string;
  prompt_bn: string;
  sentence: string;
  source_bn: string;
  options_en: string;
  answer_en: string;
  accepted_en: string;
  why_en: string;
  why_bn: string;
};

function esc(value: string): string {
  return value.replace(/\r\n/g, "\n").trim();
}

export function serializeItem(item: ContentReviewItem): string {
  return [
    "<<<ITEM",
    `id: ${esc(item.id)}`,
    `level: ${esc(item.level)}`,
    `section: ${esc(item.section)}`,
    `type: ${esc(item.type)}`,
    `kind: ${esc(item.kind)}`,
    `prompt_en: ${esc(item.prompt_en)}`,
    `prompt_bn: ${esc(item.prompt_bn)}`,
    `sentence: ${esc(item.sentence)}`,
    `source_bn: ${esc(item.source_bn)}`,
    `options_en: ${esc(item.options_en)}`,
    `answer_en: ${esc(item.answer_en)}`,
    `accepted_en: ${esc(item.accepted_en)}`,
    `why_en: ${esc(item.why_en)}`,
    `why_bn: ${esc(item.why_bn)}`,
    ">>>",
  ].join("\n");
}

export function parsePack(text: string): ContentReviewItem[] {
  const blocks = text.split("<<<ITEM").slice(1);
  const items: ContentReviewItem[] = [];
  for (const block of blocks) {
    const body = block.split(">>>")[0] ?? "";
    const get = (key: string): string => {
      const match = body.match(new RegExp(`(?:^|\\n)${key}:\\s*([\\s\\S]*?)(?=\\n(?:id|level|section|type|kind|prompt_en|prompt_bn|sentence|source_bn|options_en|answer_en|accepted_en|why_en|why_bn):|$)`));
      return (match?.[1] ?? "").trim();
    };
    const id = get("id");
    if (!id) continue;
    items.push({
      id,
      level: get("level"),
      section: get("section"),
      type: get("type"),
      kind: get("kind"),
      prompt_en: get("prompt_en"),
      prompt_bn: get("prompt_bn"),
      sentence: get("sentence"),
      source_bn: get("source_bn"),
      options_en: get("options_en"),
      answer_en: get("answer_en"),
      accepted_en: get("accepted_en"),
      why_en: get("why_en"),
      why_bn: get("why_bn"),
    });
  }
  return items;
}

export type ImportWarning =
  | { code: "missing_id"; id: string; message: string }
  | { code: "unknown_id"; id: string; message: string }
  | { code: "answer_changed"; id: string; message: string; before: string; after: string }
  | { code: "multi_correct_choice"; id: string; message: string }
  | { code: "answer_not_in_options"; id: string; message: string };

export function diffImport(params: {
  original: ContentReviewItem[];
  incoming: ContentReviewItem[];
}): { warnings: ImportWarning[]; matched: number; changed: number } {
  const byId = new Map(params.original.map((item) => [item.id, item]));
  const seen = new Set<string>();
  const warnings: ImportWarning[] = [];
  let matched = 0;
  let changed = 0;

  for (const item of params.incoming) {
    seen.add(item.id);
    const prev = byId.get(item.id);
    if (!prev) {
      warnings.push({
        code: "unknown_id",
        id: item.id,
        message: `Incoming ID not in export pack: ${item.id}`,
      });
      continue;
    }
    matched += 1;
    if (prev.answer_en !== item.answer_en) {
      changed += 1;
      warnings.push({
        code: "answer_changed",
        id: item.id,
        message: `Answer changed for ${item.id}`,
        before: prev.answer_en,
        after: item.answer_en,
      });
    }
    if (item.kind === "choice" && item.options_en) {
      const options = item.options_en.split("||").map((part) => part.trim()).filter(Boolean);
      const hits = options.filter((opt) => opt === item.answer_en);
      if (hits.length === 0) {
        warnings.push({
          code: "answer_not_in_options",
          id: item.id,
          message: `Answer not found in options for ${item.id}`,
        });
      }
      if (hits.length > 1) {
        warnings.push({
          code: "multi_correct_choice",
          id: item.id,
          message: `Two or more options equal the answer for ${item.id}`,
        });
      }
    }
  }

  for (const item of params.original) {
    if (!seen.has(item.id)) {
      warnings.push({
        code: "missing_id",
        id: item.id,
        message: `Original ID missing from corrected file: ${item.id}`,
      });
    }
  }

  return { warnings, matched, changed };
}
