"use client";

import type { ReactNode } from "react";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { AddressPrompt } from "@/src/features/guest/components/GuestScreens";
import { useLearnerContext } from "@/src/features/learner/LearnerContext";

/**
 * Logged-in learners must choose Bhaiya or Apu before a note or game.
 * Guests have no profile to save, so the public taste stays open.
 */
export function GenderGate({ children }: { children: ReactNode }) {
  const lang = useLessonLanguage();
  const { learner, actions } = useLearnerContext();
  if (learner.addressAs || !actions) return children;
  return (
    <AddressPrompt
      lang={lang}
      name={learner.nicknameEn}
      onPick={async (addressAs) => {
        await actions.saveProfile({ addressAs });
      }}
    />
  );
}
