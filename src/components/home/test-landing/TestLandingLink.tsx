"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePrefersReducedMotion } from "@/src/hooks/usePrefersReducedMotion";
import {
  logLandingCtaClick,
  type LandingCtaSource,
} from "@/src/lib/micro-telemetry";
import { cn } from "@/lib/utils";

const PRESS_MS = 220;

export type TestLandingLinkVariant =
  | "primary"
  | "dark"
  | "ghost"
  | "ghostLight";
export type TestLandingLinkSize = "bar" | "sm" | "md" | "lg";

const VARIANT_CLASS: Record<TestLandingLinkVariant, string> = {
  primary: "lv2-btn-primary hover:brightness-105",
  dark: "bg-lv2-navy text-white shadow-[0_10px_24px_-12px_rgba(15,24,46,0.8)] hover:bg-lv2-navy-card",
  ghost: "border-[1.5px] border-white/35 bg-transparent text-white hover:bg-white/10",
  ghostLight:
    "border-[1.5px] border-lv2-border bg-white text-lv2-navy hover:border-lv2-cyan",
};

const SIZE_CLASS: Record<TestLandingLinkSize, string> = {
  bar: "rounded-[14px] px-2.5 py-3 text-base",
  sm: "rounded-xl px-[18px] py-2.5 text-base",
  md: "rounded-[14px] px-6 py-3.5 text-[17px] sm:text-lg",
  lg: "rounded-2xl px-7 py-4 text-lg sm:px-8 sm:text-xl",
};

/**
 * Landing call to action. Keeps the press feedback and `logLandingCtaClick`
 * analytics the old landing buttons had.
 */
export function TestLandingLink({
  href,
  variant = "primary",
  size = "md",
  source,
  className,
  children,
  external = false,
  onNavigate,
}: {
  href: string;
  variant?: TestLandingLinkVariant;
  size?: TestLandingLinkSize;
  source?: LandingCtaSource;
  className?: string;
  children: ReactNode;
  external?: boolean;
  onNavigate?: () => void;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const [pressed, setPressed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current != null) clearTimeout(timerRef.current);
    },
    [],
  );

  const onPointerDown = useCallback(() => {
    if (reduceMotion) return;
    if (timerRef.current != null) clearTimeout(timerRef.current);
    setPressed(true);
    timerRef.current = setTimeout(() => {
      setPressed(false);
      timerRef.current = null;
    }, PRESS_MS);
  }, [reduceMotion]);

  const onClick = useCallback(() => {
    if (source) logLandingCtaClick(source);
    onNavigate?.();
  }, [onNavigate, source]);

  const classes = cn(
    "group inline-flex touch-manipulation items-center justify-center gap-2.5 text-center font-bold leading-snug transition-[transform,box-shadow,filter,background-color] duration-150",
    "hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan",
    SIZE_CLASS[size],
    VARIANT_CLASS[variant],
    pressed && "scale-[0.97]",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onPointerDown={onPointerDown}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      onPointerDown={onPointerDown}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export function TestLandingArrow() {
  return (
    <span
      aria-hidden
      className="transition-transform duration-150 group-hover:translate-x-[3px] motion-reduce:transition-none"
    >
      →
    </span>
  );
}
