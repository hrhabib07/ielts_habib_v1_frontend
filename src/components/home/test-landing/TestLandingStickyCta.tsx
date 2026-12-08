"use client";

import { useEffect, useState } from "react";
import { TestLandingLink } from "@/src/components/home/test-landing/TestLandingLink";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import {
  TEST_LANDING_PRIMARY_HREF,
  TEST_LANDING_REGISTER_HREF,
} from "@/src/lib/test-landing-copy";
import { cn } from "@/lib/utils";

/** Mobile-only bottom bar. Appears once the hero CTA has scrolled away. */
export function TestLandingStickyCta() {
  const { copy } = useTestLandingCopy();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-lv2-border bg-white/95 px-3.5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-300 motion-reduce:transition-none min-[861px]:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <TestLandingLink
        href={TEST_LANDING_PRIMARY_HREF}
        variant="primary"
        size="bar"
        source="sticky"
        className="flex-1"
      >
        {copy.stickyPrimary}
      </TestLandingLink>
      <TestLandingLink
        href={TEST_LANDING_REGISTER_HREF}
        variant="dark"
        size="bar"
        source="sticky"
        className="flex-1"
      >
        {copy.ctaGhost}
      </TestLandingLink>
    </div>
  );
}
