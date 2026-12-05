import { NextResponse } from "next/server";
import { buildFinalTestReviewItems } from "@/src/features/content-review/buildFinalTestPack";
import { diffImport, parsePack } from "@/src/features/content-review/format";

/**
 * Dry-run import check. Does NOT apply changes.
 * Body: { text: string }
 * Returns warnings: missing IDs, unknown IDs, answer changes, multi-correct choices.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { text?: string } | null;
  const text = body?.text;
  if (!text || typeof text !== "string") {
    return NextResponse.json(
      { success: false, message: "Send { text: string } with the corrected pack." },
      { status: 400 },
    );
  }

  const original = buildFinalTestReviewItems();
  const incoming = parsePack(text);
  const result = diffImport({ original, incoming });

  return NextResponse.json({
    success: true,
    data: {
      applied: false,
      note: "Dry-run only. Nothing was written. Send confirm apply only after Habib reviews warnings.",
      originalCount: original.length,
      incomingCount: incoming.length,
      matched: result.matched,
      changedAnswers: result.changed,
      warnings: result.warnings,
    },
  });
}
