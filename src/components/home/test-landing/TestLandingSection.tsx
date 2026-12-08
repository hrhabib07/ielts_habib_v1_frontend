import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function TestLandingContainer({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1180px] px-5", className)}>
      {children}
    </div>
  );
}

export function TestLandingEyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mb-3.5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold tracking-[0.02em]",
        tone === "dark"
          ? "border-lv2-cyan/35 bg-lv2-cyan/12 text-lv2-cyan-light"
          : "border-[#CBEBF8] bg-lv2-cyan-50 text-lv2-cyan-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TestLandingSectionHead({
  eyebrow,
  title,
  sub,
  titleId,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  titleId?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="mx-auto mb-10 max-w-[860px] text-center">
      {eyebrow ? <TestLandingEyebrow tone={tone}>{eyebrow}</TestLandingEyebrow> : null}
      <h2
        id={titleId}
        className="mb-2.5 text-balance text-[clamp(28px,4.2vw,42px)]"
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={cn(
            "text-pretty text-[17px] sm:text-lg",
            tone === "dark" ? "text-[#A9BCD6]" : "text-lv2-muted",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

export const TEST_LANDING_SECTION_CLASS = "scroll-mt-[72px] py-14 sm:py-[72px]";

export function splitAccent(
  text: string,
  accentWords: readonly string[],
): readonly { readonly text: string; readonly accent: boolean }[] {
  for (const word of accentWords) {
    const index = text.indexOf(word);
    if (index === -1) continue;
    const parts: { text: string; accent: boolean }[] = [];
    if (index > 0) parts.push({ text: text.slice(0, index), accent: false });
    parts.push({ text: word, accent: true });
    const rest = text.slice(index + word.length);
    if (rest) parts.push({ text: rest, accent: false });
    return parts;
  }
  return [{ text, accent: false }];
}
