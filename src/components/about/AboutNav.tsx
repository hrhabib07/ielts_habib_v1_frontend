"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import { TestLandingLogoMark } from "@/src/components/home/test-landing/TestLandingBrand";
import { UiLanguageToggle } from "@/src/components/shared/UiLanguageToggle";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { ABOUT_PAGE_COPY } from "@/src/lib/about-page-copy";
import { cn } from "@/lib/utils";

const MENU_ID = "about-mobile-menu";

/** About-only navy bar: logo + links + login. No CTA button (brief rule). */
export function AboutNav() {
  const { locale } = useUiLocale();
  const copy = ABOUT_PAGE_COPY[locale];
  const [open, setOpen] = useState(false);

  const anchors = [
    { href: "#how", label: copy.navHow },
    { href: "#who", label: copy.navWho },
    { href: "/pricing", label: copy.navPricing },
    { href: "/#faq", label: copy.navFaq },
  ] as const;

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        LANDING_FONT_VARIABLES,
        "about-nav landing-v2 sticky top-0 z-50 w-full border-b border-white/15 bg-[#0b1a31] text-white shadow-[0_1px_0_rgba(255,255,255,0.06)]",
      )}
      style={{ backgroundColor: "#0b1a31" }}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1080px] items-center justify-between gap-4 px-5">
        <Link
          href="/"
          aria-label="Gamlish home"
          className="about-nav-brand flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#45C2E7]"
        >
          <TestLandingLogoMark />
          <span className="flex flex-col">
            <strong className="text-xl font-extrabold leading-none tracking-[0.06em]">
              GAMLISH
            </strong>
            <span className="mt-[3px] text-sm leading-none tracking-[0.02em]">
              The Game of English
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden min-[861px]:block">
          <ul className="flex gap-7">
            {anchors.map((anchor) => (
              <li key={anchor.href}>
                <a
                  href={anchor.href}
                  className="rounded text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#45C2E7]"
                >
                  {anchor.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3.5">
          <UiLanguageToggle
            variant="segmented"
            tone="dark"
            className="hidden min-[861px]:inline-flex"
          />
          <Link
            href="/login"
            className="hidden rounded text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#45C2E7] min-[861px]:block"
          >
            {copy.navLogin}
          </Link>
          <button
            type="button"
            aria-label={open ? copy.navMenuClose : copy.navMenuOpen}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#45C2E7] min-[861px]:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id={MENU_ID}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-white/10 bg-[#0B1A31] px-5 pb-5 pt-3 min-[861px]:hidden"
      >
        <ul className="flex flex-col">
          {anchors.map((anchor) => (
            <li key={anchor.href}>
              <a
                href={anchor.href}
                onClick={close}
                className="block border-b border-white/10 py-3 text-lg"
              >
                {anchor.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/login" onClick={close} className="block py-3 text-lg">
              {copy.navLogin}
            </Link>
          </li>
        </ul>
        <div className="mt-3">
          <UiLanguageToggle variant="segmented" tone="dark" />
        </div>
      </nav>
    </header>
  );
}
