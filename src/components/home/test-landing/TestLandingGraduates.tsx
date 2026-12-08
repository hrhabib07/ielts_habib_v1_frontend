"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import {
  TestLandingArrow,
  TestLandingLink,
} from "@/src/components/home/test-landing/TestLandingLink";
import { TestLandingMedia } from "@/src/components/home/test-landing/TestLandingMedia";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import {
  excerptGraduateMessage,
  TEST_LANDING_GRADUATES,
  type TestLandingGraduate,
} from "@/src/lib/test-landing-graduates";
import {
  TEST_LANDING_PRIMARY_HREF,
  type TestLandingCopy,
} from "@/src/lib/test-landing-copy";
import { cn } from "@/lib/utils";

export function TestLandingGraduates() {
  const { copy, locale } = useTestLandingCopy();
  const [openId, setOpenId] = useState<string | null>(null);
  const openIndex = TEST_LANDING_GRADUATES.findIndex((g) => g.id === openId);
  const openGraduate = openIndex >= 0 ? TEST_LANDING_GRADUATES[openIndex] : null;

  const shiftStory = (delta: number) => {
    if (openIndex < 0) return;
    const next =
      (openIndex + delta + TEST_LANDING_GRADUATES.length) %
      TEST_LANDING_GRADUATES.length;
    const nextGraduate = TEST_LANDING_GRADUATES[next];
    if (!nextGraduate) return;
    setOpenId(nextGraduate.id);
  };

  return (
    <section
      id="graduates"
      className={TEST_LANDING_SECTION_CLASS}
      aria-labelledby="test-landing-graduates-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.graduatesEyebrow}
          title={copy.graduatesTitle}
          sub={copy.graduatesSub}
          titleId="test-landing-graduates-title"
        />

        <ul className="lv2-hide-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-3.5 pt-1 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-4">
          {TEST_LANDING_GRADUATES.map((graduate) => (
            <li
              key={graduate.id}
              className="flex w-[78%] shrink-0 snap-start sm:w-auto"
            >
              <GraduateCard
                graduate={graduate}
                seeMore={copy.graduatesSeeMore}
                program={copy.graduatesProgram}
                quote={
                  locale === "bn" ? graduate.cardQuoteBn : graduate.storyMessage
                }
                onSeeMore={() => setOpenId(graduate.id)}
              />
            </li>
          ))}
        </ul>
      </TestLandingContainer>

      <Sheet
        open={openGraduate != null}
        onOpenChange={(open) => {
          if (!open) setOpenId(null);
        }}
      >
        <SheetContent
          side="right"
          showCloseButton={false}
          className={cn(
            LANDING_FONT_VARIABLES,
            "landing-v2 gap-0 border-l-0 bg-slate-950 p-0 text-white shadow-[0_0_80px_-20px_rgba(14,165,233,0.55)]",
            "w-full sm:max-w-xl",
          )}
        >
          {openGraduate ? (
            <GraduateStory
              graduate={openGraduate}
              copy={copy}
              index={openIndex}
              total={TEST_LANDING_GRADUATES.length}
              onPrev={() => shiftStory(-1)}
              onNext={() => shiftStory(1)}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}

function GraduateCard({
  graduate,
  seeMore,
  program,
  quote,
  onSeeMore,
}: {
  graduate: TestLandingGraduate;
  seeMore: string;
  program: string;
  quote: string;
  onSeeMore: () => void;
}) {
  const excerpt = excerptGraduateMessage(quote);

  return (
    <article className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-lv2-border bg-white shadow-lv2-card transition-shadow duration-200 focus-within:ring-2 focus-within:ring-lv2-cyan hover:shadow-[0_18px_40px_-16px_rgba(15,24,46,0.35)]">
      <TestLandingMedia
        src={graduate.imageUrl}
        alt={`${graduate.fullName}, Gamlish Fundamental English graduate`}
        variant="card"
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 78vw"
        className="bg-[#0F3F8A]"
      />
      <div className="flex flex-1 flex-col gap-2 px-[18px] pb-5 pt-[18px]">
        <span className="inline-flex max-w-full items-center gap-1.5 self-start rounded-full bg-[#E9F8F1] px-2.5 py-1 font-sans text-sm text-[#0E8A5F]">
          <ShieldCheck className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">{graduate.certificateId}</span>
        </span>
        <div>
          <h3 className="text-lg leading-snug">{graduate.fullName}</h3>
          <p className="text-sm text-lv2-muted">
            {graduate.district} · {program}
          </p>
        </div>
        <blockquote className="flex-1 text-[17px] leading-relaxed">
          <p>&ldquo;{excerpt}&rdquo;</p>
        </blockquote>
        <button
          type="button"
          onClick={onSeeMore}
          className="inline-flex items-center gap-1 self-start text-[15px] font-semibold text-lv2-cyan-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {seeMore}
          <span aria-hidden>→</span>
        </button>
      </div>
    </article>
  );
}

function GraduateStory({
  graduate,
  copy,
  index,
  total,
  onPrev,
  onNext,
}: {
  graduate: TestLandingGraduate;
  copy: TestLandingCopy;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const steps = useMemo(
    () => [
      {
        title: copy.graduatesBefore,
        body: graduate.storyBefore,
        icon: Quote,
        tone: "muted" as const,
      },
      {
        title: copy.graduatesJourney,
        body: graduate.storyJourney,
        icon: Gamepad2,
        tone: "play" as const,
      },
      {
        title: copy.graduatesAfter,
        body: graduate.storyTransformation,
        icon: Sparkles,
        tone: "win" as const,
      },
    ],
    [
      copy.graduatesAfter,
      copy.graduatesBefore,
      copy.graduatesJourney,
      graduate.storyBefore,
      graduate.storyJourney,
      graduate.storyTransformation,
    ],
  );

  return (
    <div className="flex h-full min-h-0 flex-col bg-slate-950 text-white">
      <div className="relative shrink-0">
        <TestLandingMedia
          src={graduate.imageUrl}
          alt={graduate.fullName}
          variant="card"
          sizes="(min-width: 640px) 36rem, 100vw"
          className="h-52 aspect-auto sm:h-60"
          imageClassName="object-[center_18%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-black/20"
          aria-hidden
        />
        <SheetClose className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetClose>
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-lv2-gold px-2.5 py-1 text-sm font-bold text-lv2-navy-deep">
            <Award className="h-3.5 w-3.5" aria-hidden />
            {copy.graduatesVerified}
          </p>
          <SheetTitle className="mt-3 text-left text-3xl font-bold tracking-tight text-white">
            {graduate.fullName}
          </SheetTitle>
          <SheetDescription className="mt-1 text-left text-base text-sky-100">
            {graduate.district} · {copy.graduatesProgram}
          </SheetDescription>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-5">
        {graduate.storyMessage.trim() ? (
          <blockquote className="relative overflow-hidden rounded-[1.4rem] border border-sky-400/30 bg-gradient-to-br from-sky-500/20 via-slate-900 to-slate-950 px-5 py-5">
            <Quote className="mb-2 h-5 w-5 text-sky-300/80" aria-hidden />
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-200">
              {copy.graduatesMessage}
            </p>
            <p className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white">
              {graduate.storyMessage}
            </p>
          </blockquote>
        ) : null}

        <ol className="relative mt-6 space-y-4 border-l border-sky-400/25 pl-5">
          {steps.map((step, stepIndex) => {
            if (!step.body.trim()) return null;
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <span
                  className={cn(
                    "absolute -left-[1.7rem] top-1 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold",
                    step.tone === "muted" &&
                      "border-white/20 bg-slate-800 text-slate-200",
                    step.tone === "play" &&
                      "border-sky-400/50 bg-sky-500/20 text-sky-100",
                    step.tone === "win" &&
                      "border-amber-300/60 bg-amber-400/20 text-amber-100",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-200/80">
                  {stepIndex + 1}. {step.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/90">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>

        <Link
          href={`/verify/${encodeURIComponent(graduate.certificateId)}`}
          className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-sky-300/40 hover:bg-white/10"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-100">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-white">
              {copy.graduatesCertificate}
            </span>
            <span className="block truncate font-mono text-sm text-sky-200/80">
              {graduate.certificateId}
            </span>
          </span>
        </Link>
      </div>

      <div className="shrink-0 border-t border-white/10 bg-slate-950/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md">
        <div className="mb-3 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full text-white hover:bg-white/10"
            onClick={onPrev}
            aria-label={copy.graduatesPrev}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <p className="text-sm font-semibold tabular-nums text-sky-100/80">
            {index + 1} / {total}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full text-white hover:bg-white/10"
            onClick={onNext}
            aria-label={copy.graduatesNext}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-center text-lg font-bold tracking-tight text-white">
          {copy.graduatesYourTurn}
        </p>
        <p className="mt-1 text-center text-sm leading-relaxed text-sky-100/85">
          {copy.graduatesYourTurnBody}
        </p>
        <TestLandingLink
          href={TEST_LANDING_PRIMARY_HREF}
          variant="primary"
          size="md"
          className="mt-3 w-full"
        >
          {copy.ctaPrimary}
          <TestLandingArrow />
        </TestLandingLink>
      </div>
    </div>
  );
}
