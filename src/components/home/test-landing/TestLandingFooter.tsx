"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { TestLandingBrand } from "@/src/components/home/test-landing/TestLandingBrand";
import { BanglaAnswerLinks } from "@/src/components/home/test-landing/BanglaAnswerLinks";
import { TestLandingContainer } from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { TikTokIcon } from "@/src/components/shared/SocialLinks";
import {
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF,
  SUPPORT_WHATSAPP_DISPLAY,
  SUPPORT_WHATSAPP_HREF,
} from "@/src/lib/contact";
import { GAMLISH_SOCIAL_LINKS, type GamlishSocialId } from "@/src/lib/social";

const SOCIAL_ICONS: Record<GamlishSocialId, ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: TikTokIcon,
};

const LINK_CLASS =
  "rounded transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan";

export function TestLandingFooter({
  /** When false, drop the mobile sticky-CTA clearance (About has no sticky bar). */
  stickyCtaClearance = true,
}: {
  stickyCtaClearance?: boolean;
} = {}) {
  const { copy } = useTestLandingCopy();
  const year = new Date().getFullYear();

  return (
    <footer
      className={
        stickyCtaClearance
          ? "bg-lv2-navy-deep pb-28 pt-[52px] text-base text-[#A9BCD6] min-[861px]:pb-10"
          : "bg-lv2-navy-deep pb-10 pt-[52px] text-base text-[#A9BCD6]"
      }
    >
      <TestLandingContainer>
        <div className="grid grid-cols-2 gap-7 min-[861px]:grid-cols-[1.4fr_1fr_1fr] min-[861px]:gap-9">
          <div className="col-span-2 min-[861px]:col-span-1">
            <TestLandingBrand />
            <p className="mt-3 max-w-[340px]">{copy.footerCtaTitle}</p>
            <nav aria-label={copy.footerFollow} className="mt-4">
              <ul className="flex gap-2.5">
                {GAMLISH_SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICONS[item.id];
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} · Gamlish`}
                        title={item.label}
                        className="grid size-10 place-items-center rounded-xl bg-white/[0.07] text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan"
                      >
                        <Icon className="size-[18px]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <nav aria-label={copy.footerProduct}>
            <h2 className="mb-3 text-base font-bold text-white">{copy.footerProduct}</h2>
            <ul className="grid gap-2">
              <li>
                <Link href="/pricing" className={LINK_CLASS}>
                  {copy.footerPlans}
                </Link>
              </li>
              <li>
                <Link href="/tools/listening-spelling" className={LINK_CLASS}>
                  Listening Spelling
                </Link>
              </li>
              <li>
                <Link href="/about" className={LINK_CLASS}>
                  {copy.footerAbout}
                </Link>
              </li>
              <li>
                <Link href="/login" className={LINK_CLASS}>
                  {copy.footerLogin}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={copy.footerSupport}>
            <h2 className="mb-3 text-base font-bold text-white">{copy.footerSupport}</h2>
            <ul className="grid gap-2">
              <li>
                <a
                  href={SUPPORT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  WhatsApp: {SUPPORT_WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={SUPPORT_EMAIL_HREF} className={`${LINK_CLASS} break-all`}>
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <Link href="/terms" className={LINK_CLASS}>
                  {copy.footerTerms}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className={LINK_CLASS}>
                  {copy.footerPrivacy}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <BanglaAnswerLinks />

        <div className="mt-9 flex flex-wrap justify-between gap-2.5 border-t border-white/[0.08] pt-5 text-[14.5px]">
          <span>
            © {year} Gamlish. {copy.footerRights}
          </span>
          <span>{copy.footerDomain}</span>
        </div>
      </TestLandingContainer>
    </footer>
  );
}
