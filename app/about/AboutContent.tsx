"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import { TestLandingLogoMark } from "@/src/components/home/test-landing/TestLandingBrand";
import { AboutNav } from "@/src/components/about/AboutNav";
import { GuestLandingLocaleProvider } from "@/src/components/home/guest/GuestLandingLocale";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import {
  ABOUT_FOUNDER_IMAGE_URL,
  ABOUT_PAGE_COPY,
  ABOUT_PLAY_HREF,
} from "@/src/lib/about-page-copy";
import { cn } from "@/lib/utils";

const TestLandingFooter = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingFooter").then(
    (m) => m.TestLandingFooter,
  ),
);

const HOW_ICONS = [
  // Gamepad
  <svg key="game" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-[26px]"><rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" /></svg>,
  // Steps
  <svg key="steps" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-[26px]"><path d="M4 18h5v-5h5V8h6" /><path d="M17 5l3 3-3 3" /></svg>,
  // Review loop
  <svg key="loop" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-[26px]"><path d="M20 12a8 8 0 10-3 6.2" /><path d="M20 5v7h-7" /></svg>,
] as const;

function AboutGoldCta({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "lv2-btn-gold inline-flex touch-manipulation items-center justify-center gap-2.5 rounded-2xl px-8 py-[17px] text-center text-xl font-bold leading-snug transition-[transform,box-shadow,filter] duration-150",
        "hover:-translate-y-0.5 motion-reduce:transform-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-gold",
        "max-[560px]:w-full",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function LevelPath({ ariaLabel }: { ariaLabel: string }) {
  const rows: { levels: number[]; reverse?: boolean; connect?: "r1" | "r2" }[] = [
    { levels: [1, 2, 3, 4, 5, 6, 7], connect: "r1" },
    { levels: [8, 9, 10, 11, 12, 13, 14], reverse: true, connect: "r2" },
    { levels: [15, 16, 17, 18, 19, 20, 21] },
  ];

  return (
    <div
      className="mx-auto mt-[34px] max-w-[760px] rounded-3xl bg-lv2-navy px-[14px] py-[22px] sm:px-[26px] sm:py-[30px]"
      role="img"
      aria-label={ariaLabel}
    >
      {rows.map((row) => (
        <div
          key={row.levels.join("-")}
          className={cn(
            "relative flex items-center justify-between py-2.5",
            row.reverse && "flex-row-reverse",
            row.connect === "r1" &&
              "after:absolute after:bottom-[-10px] after:right-[15px] after:h-[calc(50%+10px)] after:w-1 after:rounded after:bg-white/30 sm:after:right-[19px]",
            row.connect === "r2" &&
              "after:absolute after:bottom-[-10px] after:left-[15px] after:h-[calc(50%+10px)] after:w-1 after:rounded after:bg-white/30 sm:after:left-[19px]",
          )}
        >
          <span
            className="pointer-events-none absolute inset-x-[15px] top-1/2 h-1 -translate-y-1/2 rounded bg-white/30 sm:inset-x-[19px]"
            aria-hidden
          />
          {row.levels.map((n) => {
            const isGold = n >= 11;
            const isFirst = n === 1;
            const isLast = n === 21;
            return (
              <span
                key={n}
                className={cn(
                  "relative z-[1] grid size-[34px] place-items-center rounded-full border-2 text-[13px] font-bold sm:size-[42px] sm:text-[15px]",
                  isGold
                    ? "border-[#F7CD70] text-[#F7CD70]"
                    : "border-lv2-cyan text-[#B8E4F8]",
                  isFirst && "border-lv2-cyan bg-lv2-cyan text-lv2-navy-deep",
                  isLast &&
                    "border-lv2-gold bg-lv2-gold text-lv2-navy-deep shadow-[0_0_0_6px_rgba(242,181,58,0.25)]",
                  !isFirst && !isLast && "bg-[#1A2D55]",
                )}
              >
                {n}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function AboutSurface() {
  const { locale } = useUiLocale();
  const copy = ABOUT_PAGE_COPY[locale];

  return (
    <div
      className={cn(
        LANDING_FONT_VARIABLES,
        "landing-v2 relative isolate overflow-x-clip bg-white text-[color:var(--lv2-navy)]",
      )}
      lang={locale === "bn" ? "bn" : "en"}
    >
      <AboutNav />

      <main>
        {/* 1. WHY hero */}
        <section
          id="why"
          className="lv2-hero-bg relative overflow-hidden pb-24 pt-10 text-white sm:pb-28 sm:pt-16"
        >
          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-center gap-10 px-5 min-[861px]:grid-cols-[1.15fr_0.85fr] min-[861px]:gap-14">
            <div>
              <span className="mb-[18px] inline-flex rounded-full border border-[rgba(242,181,58,0.4)] bg-[rgba(242,181,58,0.12)] px-4 py-1.5 text-[15.5px] font-semibold text-[#F7CD70]">
                {copy.heroLabel}
              </span>
              <h1 className="max-w-[20ch] text-[clamp(36px,5.2vw,60px)] font-bold leading-[1.25]">
                {copy.heroHeadline}
                <span
                  className="mt-[18px] block h-[5px] w-[84px] rounded bg-lv2-gold"
                  aria-hidden
                />
              </h1>
              <p className="mt-5 max-w-[600px] text-[clamp(19px,2vw,22px)] font-semibold leading-relaxed text-[#EAF1FA]">
                {copy.heroSub}
              </p>
              <div className="mt-[30px]">
                <AboutGoldCta href={ABOUT_PLAY_HREF}>{copy.ctaPlay}</AboutGoldCta>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[360px] rounded-[28px] border border-[rgba(242,181,58,0.35)] bg-white/[0.06] p-4 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] min-[861px]:mx-0 min-[861px]:max-w-none">
              <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[20px] bg-gradient-to-br from-lv2-navy-mid to-lv2-navy-card text-[64px] font-extrabold text-lv2-cyan-light">
                <span aria-hidden>HR</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ABOUT_FOUNDER_IMAGE_URL}
                  alt={copy.founderImageAlt}
                  width={600}
                  height={600}
                  className="absolute inset-0 size-full object-cover"
                  onError={(event) => {
                    event.currentTarget.remove();
                  }}
                />
              </div>
              <figcaption className="px-1.5 pb-1 pt-3.5 text-center text-[17px] font-bold leading-[1.55] text-white">
                {copy.photoCaption}
              </figcaption>
            </figure>
          </div>

          <svg
            className="pointer-events-none absolute inset-x-0 bottom-[-2px] h-[110px] w-full"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0,70 C240,120 480,20 760,52 C1040,84 1220,30 1440,58 L1440,120 L0,120 Z"
              fill="#fff"
            />
            <path
              d="M0,60 C260,104 500,14 770,44 C1040,74 1230,22 1440,48"
              fill="none"
              stroke="#F2B53A"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
          </svg>
        </section>

        {/* 2. WHY story */}
        <section id="story" className="bg-white px-5 py-[60px] min-[861px]:py-[84px]">
          <div className="mx-auto w-full max-w-[1080px]">
            <span className="mb-3 inline-block text-[13px] font-bold tracking-[0.14em] text-[color:var(--lv2-gold-ink)]">
              {copy.storyEyebrow}
            </span>
            <h2 className="mb-4 max-w-[820px] text-[clamp(28px,4.2vw,42px)] font-bold text-lv2-navy">
              {copy.storyHeading}
            </h2>
            <p className="max-w-[760px] border-l-4 border-lv2-gold pl-[18px] text-lg font-semibold leading-[1.9] text-[#1E2B45] sm:pl-6 sm:text-xl">
              {copy.storyBody}
            </p>
          </div>
        </section>

        {/* 3. HOW */}
        <section
          id="how"
          className="bg-[radial-gradient(900px_420px_at_100%_0%,rgba(69,194,231,0.14),transparent_60%),var(--lv2-navy-deep)] px-5 py-[60px] text-white min-[861px]:py-[84px]"
        >
          <div className="mx-auto w-full max-w-[1080px]">
            <span className="mb-3 inline-block text-[13px] font-bold tracking-[0.14em] text-[#F7CD70]">
              {copy.howEyebrow}
            </span>
            <h2 className="mb-4 max-w-[820px] text-[clamp(28px,4.2vw,42px)] font-bold text-white">
              {copy.howHeading}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 min-[861px]:grid-cols-3">
              {copy.howCards.map((card, index) => (
                <article
                  key={card.title}
                  className="rounded-3xl border border-white/15 bg-[#1A2D55] p-7"
                >
                  <div className="mb-3.5 grid size-[50px] place-items-center rounded-[14px] bg-[rgba(242,181,58,0.18)] text-[#F7CD70]">
                    {HOW_ICONS[index]}
                  </div>
                  <h3 className="mb-2 text-[22px] font-bold text-white">{card.title}</h3>
                  <p className="text-[17.5px] font-semibold leading-[1.7] text-[color:var(--lv2-on-dark)]">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHAT */}
        <section
          id="what"
          className="bg-white px-5 py-[60px] text-center min-[861px]:py-[84px]"
        >
          <div className="mx-auto w-full max-w-[1080px]">
            <span className="mb-3 inline-block text-[13px] font-bold tracking-[0.14em] text-[color:var(--lv2-gold-ink)]">
              {copy.whatEyebrow}
            </span>
            <h2 className="mx-auto mb-4 max-w-[820px] text-[clamp(28px,4.2vw,42px)] font-bold text-lv2-navy">
              {copy.whatHeading}
            </h2>
            <LevelPath ariaLabel={copy.pathAria} />
            <div className="mx-auto mt-[22px] grid max-w-[760px] grid-cols-1 gap-[18px] text-left min-[861px]:grid-cols-2">
              <div className="rounded-2xl border-2 border-lv2-cyan bg-white px-[22px] py-5 shadow-lv2-card">
                <b className="mb-1 block text-xl font-bold text-lv2-navy">
                  {copy.levelFreeLabel}
                </b>
                <p className="text-[17px] font-semibold leading-[1.7] text-[color:var(--lv2-muted)]">
                  {copy.levelFreeBody}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-lv2-gold bg-[#FFF6E2] px-[22px] py-5 shadow-lv2-card">
                <b className="mb-1 block text-xl font-bold text-lv2-navy">
                  {copy.levelPaidLabel}
                </b>
                <p className="text-[17px] font-semibold leading-[1.7] text-[color:var(--lv2-muted)]">
                  {copy.levelPaidBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PROOF */}
        <section
          id="proof"
          className="bg-gradient-to-b from-[#FFF6E2] to-white px-5 py-[60px] text-center min-[861px]:py-[84px]"
        >
          <div className="mx-auto w-full max-w-[1080px]">
            <h2 className="mx-auto mb-4 max-w-[820px] text-[clamp(28px,4.2vw,42px)] font-bold text-lv2-navy">
              {copy.proofHeading}
            </h2>
            <blockquote className="relative mx-auto mt-2 max-w-[820px] rounded-3xl border-t-[5px] border-lv2-gold bg-lv2-navy px-[22px] pb-7 pt-9 text-left text-[clamp(19px,2.2vw,22px)] font-semibold leading-[1.9] text-[color:var(--lv2-on-dark)] shadow-[0_24px_50px_-26px_rgba(15,24,46,0.6)] sm:px-9 sm:pb-9 sm:pt-10">
              <span
                className="absolute left-7 top-[-6px] font-[family-name:var(--font-landing-poppins)] text-[90px] leading-none text-[#F7CD70]"
                aria-hidden
              >
                “
              </span>
              {copy.proofStory}
            </blockquote>
          </div>
        </section>

        {/* 6. WHO */}
        <section id="who" className="bg-white px-5 pb-[60px] pt-6 min-[861px]:pb-[84px]">
          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 gap-5 min-[861px]:grid-cols-3">
            {copy.whoCards.map((text) => (
              <div
                key={text}
                className="flex flex-col gap-3.5 rounded-3xl border border-lv2-border border-t-4 border-t-lv2-gold bg-white p-[26px] text-[19px] font-bold leading-[1.7] text-lv2-navy shadow-lv2-card"
              >
                <span className="grid size-[38px] place-items-center rounded-xl bg-lv2-cyan-50 text-lv2-cyan-ink">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="size-[22px]"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 7. CLOSE */}
        <section className="px-5 pb-20 pt-[72px]">
          <div className="mx-auto w-full max-w-[1080px]">
            <div className="lv2-final-bg relative overflow-hidden rounded-[32px] px-5 py-11 text-center text-white sm:px-7 sm:py-[60px]">
              <TestLandingLogoMark className="mx-auto mb-4 h-16 w-16" />
              <h2 className="mx-auto mb-[26px] max-w-[760px] text-[clamp(30px,4.6vw,48px)] font-bold text-white">
                {copy.closeHeading}
              </h2>
              <AboutGoldCta href={ABOUT_PLAY_HREF}>{copy.ctaPlay}</AboutGoldCta>
              <p className="mt-5 text-[21px] font-bold text-[#F7CD70]">
                {copy.tagline}
              </p>
            </div>
          </div>
        </section>
      </main>

      <TestLandingFooter stickyCtaClearance={false} />
    </div>
  );
}

export function AboutContent() {
  return (
    <GuestLandingLocaleProvider>
      <AboutSurface />
    </GuestLandingLocaleProvider>
  );
}
