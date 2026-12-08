import Link from "next/link";
import { BLOG_BRAND } from "@/src/lib/blog-brand";
import { GAMLISH_SOCIAL_LINKS } from "@/src/lib/social";

/** Consistent product + founder profile strip for every blog surface. */
export function BlogBrandFooter({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="mt-12 border-t border-border pt-8 text-sm text-muted-foreground">
      <p className="font-semibold text-foreground">{BLOG_BRAND.productName}</p>
      <p className="mt-1">{BLOG_BRAND.tagline}</p>
      <p className="mt-2">{BLOG_BRAND.offerLine}</p>
      {!compact ? (
        <p className="mt-1">
          {BLOG_BRAND.methodLine} {BLOG_BRAND.notPromiseLine}
        </p>
      ) : null}
      <p className="mt-3">
        Built by {BLOG_BRAND.founderName} · {BLOG_BRAND.founderRole}.{" "}
        <Link
          href={BLOG_BRAND.links.about}
          className="text-primary underline-offset-4 hover:underline"
        >
          About
        </Link>
        {" · "}
        <a
          href={BLOG_BRAND.founderSiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline-offset-4 hover:underline"
        >
          {BLOG_BRAND.founderSiteLabel}
        </a>
      </p>
      <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
        <Link
          href={BLOG_BRAND.links.play}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {BLOG_BRAND.playCta} · Levels 1-10 free
        </Link>
        <Link
          href={BLOG_BRAND.links.placement}
          className="text-primary underline-offset-4 hover:underline"
        >
          Find your level
        </Link>
        <Link
          href={BLOG_BRAND.links.pricing}
          className="text-primary underline-offset-4 hover:underline"
        >
          Pricing
        </Link>
        <Link
          href={BLOG_BRAND.links.faq}
          className="text-primary underline-offset-4 hover:underline"
        >
          FAQ
        </Link>
        <Link
          href={BLOG_BRAND.links.blog}
          className="text-primary underline-offset-4 hover:underline"
        >
          More articles
        </Link>
      </p>
      <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
        {GAMLISH_SOCIAL_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            {link.label}
          </a>
        ))}
      </p>
    </footer>
  );
}
