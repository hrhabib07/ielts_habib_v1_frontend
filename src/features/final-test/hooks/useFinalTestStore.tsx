"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  recordPracticeAttempt,
  saveOfficialAnswers,
  startOfficialAttempt,
  submitOfficialAttempt,
  useFinalTestRecord,
  type FinalTestRecord,
  type OfficialAttemptRules,
} from "@/src/features/final-test/hooks/useFinalTestRecord";
import type { FinalTestAttempt, FinalTestResult } from "@/src/features/final-test/types";

/**
 * Where the Final Test attempts live. The lab keeps them in the browser; the logged-in route keeps
 * them on the server, which allows up to `maxOfficialAttempts` official tries.
 */
export type FinalTestStore = {
  record: FinalTestRecord;
  startOfficial: (attempt: FinalTestAttempt, rules: OfficialAttemptRules) => Promise<FinalTestAttempt>;
  saveOfficialAnswers: (answers: Record<string, string>) => void;
  submitOfficial: (result: FinalTestResult, rules: OfficialAttemptRules) => Promise<FinalTestResult>;
  recordPractice: (result: FinalTestResult) => void;
};

const FinalTestStoreContext = createContext<FinalTestStore | null>(null);

export function FinalTestStoreProvider({ store, children }: { store: FinalTestStore; children: ReactNode }) {
  return <FinalTestStoreContext.Provider value={store}>{children}</FinalTestStoreContext.Provider>;
}

export function useFinalTestStore(testId: string): FinalTestStore {
  const store = useContext(FinalTestStoreContext);
  const record = useFinalTestRecord();
  const labStore = useMemo<FinalTestStore>(
    () => ({
      record,
      startOfficial: async (attempt, rules) => startOfficialAttempt(attempt, rules),
      saveOfficialAnswers,
      submitOfficial: async (result, rules) => submitOfficialAttempt(testId, result, rules),
      recordPractice: (result) => recordPracticeAttempt(result.score),
    }),
    [record, testId],
  );
  return store ?? labStore;
}
