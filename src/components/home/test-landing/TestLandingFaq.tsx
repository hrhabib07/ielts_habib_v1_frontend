"use client";

import { useState } from "react";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { SUPPORT_WHATSAPP_HREF } from "@/src/lib/contact";
import { cn } from "@/lib/utils";

export function TestLandingFaq() {
  const { copy } = useTestLandingCopy();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={`${TEST_LANDING_SECTION_CLASS} bg-lv2-soft`}
      aria-labelledby="test-landing-faq-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.faqEyebrow}
          title={copy.faqTitle}
          titleId="test-landing-faq-title"
        />

        <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-3">
          {copy.faq.map((item, index) => {
            const open = openIndex === index;
            const panelId = `test-landing-faq-panel-${index}`;
            const buttonId = `test-landing-faq-btn-${index}`;

            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-lv2-border bg-white"
              >
                <h3 className="text-[19px] leading-snug">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-[18px] py-5 text-left text-[18px] font-bold leading-[1.45] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lv2-cyan sm:px-[22px] sm:text-[19px]"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-[10px] text-[22px] leading-none transition-[transform,background-color,color] duration-200 motion-reduce:transition-none",
                        open
                          ? "rotate-45 bg-lv2-navy text-lv2-cyan"
                          : "bg-lv2-cyan-50 text-lv2-cyan-ink",
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!open}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-[18px] pb-5 text-[17px] text-lv2-muted sm:px-[22px] sm:pb-[22px] sm:text-[17.5px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[16.5px] text-lv2-muted">
          {copy.faqHelp}{" "}
          <a
            href={SUPPORT_WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-lv2-cyan-ink underline-offset-4 hover:underline"
          >
            {copy.faqHelpLink}
          </a>
        </p>
      </TestLandingContainer>
    </section>
  );
}
