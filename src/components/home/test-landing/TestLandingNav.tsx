"use client";

import "./home-nav.css";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import { TestLandingBrand } from "@/src/components/home/test-landing/TestLandingBrand";
import { TestLandingLink } from "@/src/components/home/test-landing/TestLandingLink";
import { UiLanguageToggle } from "@/src/components/shared/UiLanguageToggle";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { useSiteShellCopy } from "@/src/hooks/useLocalizedCopy";
import { PRIMARY_STUDENT_HREF } from "@/src/lib/platform-config";
import {
  TEST_LANDING_COPY,
  TEST_LANDING_PRIMARY_HREF,
} from "@/src/lib/test-landing-copy";
import { cn } from "@/lib/utils";

const MENU_ID = "test-landing-mobile-menu";

const NAV_LINK_CLASS =
  "rounded text-base text-[#C9D6EA] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lv2-cyan";

/** Sticky navy bar for the guest home. Anchors scroll within the landing page. */
export function TestLandingNav({
  className,
  isLoggedIn = false,
}: {
  className?: string;
  isLoggedIn?: boolean;
}) {
  const { locale } = useUiLocale();
  const shell = useSiteShellCopy();
  const copy = TEST_LANDING_COPY[locale];
  const [open, setOpen] = useState(false);

  const anchors = [
    { href: "#how", label: copy.navHow },
    { href: "#graduates", label: copy.navGraduates },
    { href: "#pricing", label: copy.navPricing },
    { href: "#faq", label: copy.navFaq },
  ] as const;
  const accountHref = isLoggedIn ? PRIMARY_STUDENT_HREF : "/login";
  const accountLabel = isLoggedIn ? shell.play : copy.navLogin;
  const ctaHref = isLoggedIn ? PRIMARY_STUDENT_HREF : TEST_LANDING_PRIMARY_HREF;
  const ctaLabel = isLoggedIn ? shell.play : copy.navPrimary;
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        LANDING_FONT_VARIABLES,
        "home-nav landing-v2 w-full border-b border-white/15 text-white",
        className,
      )}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1180px] items-center justify-between gap-4 px-5">
        <TestLandingBrand />

        <nav aria-label="Primary" className="home-nav-links hidden min-[861px]:block">
          <ul className="flex gap-7">
            {anchors.map((anchor) => (
              <li key={anchor.href}>
                <a href={anchor.href} className={NAV_LINK_CLASS}>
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
            href={accountHref}
            className={cn(NAV_LINK_CLASS, "home-nav-link hidden min-[861px]:block")}
          >
            {accountLabel}
          </Link>
          <TestLandingLink
            href={ctaHref}
            variant="primary"
            size="sm"
            source="nav"
            className="hidden min-[861px]:inline-flex"
          >
            {ctaLabel}
          </TestLandingLink>
          <button
            type="button"
            aria-label={open ? copy.navMenuClose : copy.navMenuOpen}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-[10px] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan min-[861px]:hidden"
          >
            {open ? <X className="size-[26px]" aria-hidden /> : <Menu className="size-[26px]" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id={MENU_ID}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-white/[0.08] bg-lv2-navy-deep px-5 pb-5 pt-3 min-[861px]:hidden"
      >
        {anchors.map((anchor) => (
          <a
            key={anchor.href}
            href={anchor.href}
            onClick={close}
            className="block border-b border-white/[0.06] px-1 py-3 text-lg text-[#DCE6F5]"
          >
            {anchor.label}
          </a>
        ))}
        <Link
          href={accountHref}
          onClick={close}
          className="block border-b border-white/[0.06] px-1 py-3 text-lg text-[#DCE6F5]"
        >
          {accountLabel}
        </Link>
        <div className="mt-4 flex justify-start">
          <UiLanguageToggle variant="segmented" tone="dark" />
        </div>
        <TestLandingLink
          href={ctaHref}
          variant="primary"
          size="md"
          source="nav"
          onNavigate={close}
          className="mt-4 w-full"
        >
          {ctaLabel}
        </TestLandingLink>
      </nav>
    </header>
  );
}
