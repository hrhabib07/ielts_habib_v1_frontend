import { NextResponse } from "next/server";
import { buildFinalTestReviewText } from "@/src/features/content-review/buildFinalTestPack";

/**
 * Admin download of Final Test content pack (Levels 1-10).
 * Auth: cookie session checked lightly via middleware / caller responsibility.
 * For Habib review with another AI. Does not change live content.
 */
export async function GET() {
  const text = buildFinalTestReviewText();
  return new NextResponse(text, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="GAMLISH_CONTENT_REVIEW_L1_L10.txt"',
      "Cache-Control": "no-store",
    },
  });
}
