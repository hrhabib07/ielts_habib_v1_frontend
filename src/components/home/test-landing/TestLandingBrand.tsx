import Link from "next/link";
import { BRAND } from "@/src/lib/constants";
import { cn } from "@/lib/utils";

export function TestLandingLogoMark({
  className,
}: {
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={BRAND.navLogoUrl}
      alt=""
      width={40}
      height={40}
      className={cn("h-10 w-10 shrink-0 object-contain", className)}
      decoding="async"
    />
  );
}

/** Logo plus the "GAMLISH / The Game of English" lockup. */
export function TestLandingBrand({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Gamlish home"
      className={cn(
        "flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lv2-cyan",
        className,
      )}
    >
      <TestLandingLogoMark />
      <span className="flex flex-col">
        <strong className="text-xl font-extrabold leading-none tracking-[0.06em]">
          GAMLISH
        </strong>
        <span className="mt-[3px] text-sm leading-none tracking-[0.02em] text-lv2-cyan-light">
          The Game of English
        </span>
      </span>
    </Link>
  );
}
