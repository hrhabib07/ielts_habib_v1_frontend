import { FREE_PLAY_HREF } from "@/src/lib/platform-config";
import { GAMLISH_BRAND } from "@/src/lib/gamlish-brand";
import { FOUNDER_PROFILE } from "@/src/lib/founder-profile";
import { FOUNDER_SITE_URL } from "@/src/lib/seo/gamlish-public-facts";
import { GAMLISH_SOCIAL_LINKS } from "@/src/lib/social";
import { PLAY_A_LITTLE } from "@/src/lib/play-cta";

/**
 * Single brand profile for blog CTAs, footers, and author lines.
 * Keep this aligned with landing / pricing / about (Levels 1-10 free).
 */
export const BLOG_BRAND = {
  productName: GAMLISH_BRAND.fullName,
  shortName: GAMLISH_BRAND.name,
  tagline: GAMLISH_BRAND.tagline,
  playCta: PLAY_A_LITTLE.en,
  playCtaBn: PLAY_A_LITTLE.bn,
  offerLine: "Levels 1-10 free · Levels 11-21 Advanced (paid)",
  methodLine: "Short notes, then games, then the next level.",
  notPromiseLine: "Not a full IELTS course. No band score is guaranteed.",
  founderName: FOUNDER_PROFILE.nameEn,
  founderRole: FOUNDER_PROFILE.roleEn,
  founderSiteLabel: "ieltshabib.com",
  founderSiteUrl: FOUNDER_SITE_URL,
  links: {
    play: FREE_PLAY_HREF,
    playAlias: "/play",
    placement: "/placement",
    pricing: "/pricing",
    about: "/about",
    blog: "/blog",
    faq: "/blog/gamlish-faq-free-paid-after-level-10",
    verify: "/verify",
    download: "/download",
    youtube: GAMLISH_SOCIAL_LINKS.find((l) => l.id === "youtube")?.href ?? "https://www.youtube.com/@gamlish",
    facebook: GAMLISH_SOCIAL_LINKS.find((l) => l.id === "facebook")?.href ?? "https://www.facebook.com/gamlishapp",
  },
} as const;

/** Markdown brand block appended / standardized at the end of grammar series posts. */
export const BLOG_MARKDOWN_BRAND_BLOCK = [
  `**${BLOG_BRAND.productName}** · ${BLOG_BRAND.tagline}`,
  BLOG_BRAND.offerLine + ".",
  BLOG_BRAND.methodLine,
  BLOG_BRAND.notPromiseLine,
  `Built by ${BLOG_BRAND.founderName} (${BLOG_BRAND.founderRole}).`,
  `[${BLOG_BRAND.playCta}](${BLOG_BRAND.links.playAlias}) · [Find your level](${BLOG_BRAND.links.placement}) · [About](${BLOG_BRAND.links.about}) · [Pricing](${BLOG_BRAND.links.pricing}) · [FAQ](${BLOG_BRAND.links.faq})`,
].join("\n");
