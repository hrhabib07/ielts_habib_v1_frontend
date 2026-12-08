"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import { TestLandingBrand } from "@/src/components/home/test-landing/TestLandingBrand";
import { UiLanguageToggle } from "@/src/components/shared/UiLanguageToggle";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { ABOUT_PAGE_COPY } from "@/src/lib/about-page-copy";
import { cn } from "@/lib/utils";

const MENU_ID = "about-mobile-menu";

const NAV_LINK_CLASS =
  "rounded text-base text-[#C9D6EA] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lv2-cyan";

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
        "landing-v2 sticky top-0 z-50 w-full border-b border-white/[0.08] bg-lv2-navy-deep/92 text-white backdrop-blur-[10px]",
      )}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1080px] items-center justify-between gap-4 px-5">
        <TestLandingBrand />

        <nav aria-label="Primary" className="hidden min-[861px]:block">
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
            href="/login"
            className={cn(NAV_LINK_CLASS, "hidden min-[861px]:block")}
          >
            {copy.navLogin}
          </Link>
          <button
            type="button"
            aria-label={open ? copy.navMenuClose : copy.navMenuOpen}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-[10px] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan min-[861px]:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id={MENU_ID}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-white/[0.08] bg-lv2-navy-deep px-5 pb-5 pt-3 min-[861px]:hidden"
      >
        <ul className="flex flex-col">
          {anchors.map((anchor) => (
            <li key={anchor.href}>
              <a
                href={anchor.href}
                onClick={close}
                className="block border-b border-white/[0.06] py-3 text-lg text-[#DCE6F5]"
              >
                {anchor.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/login"
              onClick={close}
              className="block py-3 text-lg text-[#DCE6F5]"
            >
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
