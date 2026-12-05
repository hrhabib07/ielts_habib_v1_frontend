import apiClient from "../api-client";
import { BROWSER_API_PROXY_BASE } from "../api-base-url";
import type { ApiResponse } from "./types";

export type AddressAs = "bhaiya" | "apu";

export type ChatMissionLearner = {
  nicknameEn: string;
  nicknameBn: string;
  addressAs: AddressAs | null;
  district: string | null;
  country: string | null;
  /** API path such as `/chat-mission/photos/<key>`, or null. */
  photoUrl: string | null;
  photoPromptCount: number;
};

export type ChatMissionStepResult = { score: number; max: number; completedAt: number };

export type RoundScore = { score: number; max: number };

/** Games finished inside a playground that is not complete yet, by playground id, then game (round) id. */
export type ChatMissionPartials = Record<string, Record<string, RoundScore>>;

export type ChatMissionFinalTestResult = {
  score: number;
  max: number;
  sections: Record<string, { score: number; max: number }>;
  answers: Record<string, string>;
  submittedAt: number;
  timedOut: boolean;
  order?: string[];
};

export type ChatMissionFinalTestAttempt = {
  startedAt: number;
  deadline: number;
  order: string[];
  optionOrder: Record<string, string[]>;
  answers: Record<string, string>;
};

export type ChatMissionPaymentStatus = {
  status: "PENDING" | "REJECTED";
  method: "bkash" | "bank";
  submittedAt: number;
  rejectionReason: string | null;
};

/**
 * Double Duration: 90 days ending on a fixed date (`accessUntil`), until `endsAt`.
 * Standard: `accessDays` counted from the day the payment is approved.
 */
export type ChatMissionOffer = {
  kind: "double" | "standard";
  endsAt: number | null;
  accessUntil: number | null;
  /** Payments submitted before this still earn the Legacy Learner badge; null once closed. */
  legacyBadgeUntil?: number | null;
};

export type ChatMissionPayment = {
  priceBdt: number;
  accessDays: number;
  offer: ChatMissionOffer;
  /** Days of free v2 access for learners who paid before v2. */
  freeAccessDays: number;
  bkashNumber: string;
  /** Open request (under review or rejected), or null. */
  latest: ChatMissionPaymentStatus | null;
  /** Paid before Gamlish v2 and has not used the free access yet. */
  freeClaimable: boolean;
  freeAccessUntil: number | null;
};

export type ChatMissionPaymentInput =
  | { method: "bkash"; senderNumber: string; transactionId: string }
  | { method: "bank"; proofDataUrl: string; note: string };

export type ChatMissionState =
  | { enabled: false; /** True if this account already used the legacy camp. */ legacyCampAccess?: boolean }
  | {
      enabled: true;
      learner: ChatMissionLearner | null;
      suggestedNameEn: string | null;
      accountAvatarUrl: string | null;
      hasPaidAccess: boolean;
      /** Release free game · Levels 1-10 open; cert checkout after Level 10. */
      releaseFreeGame?: boolean;
      /** Hide Double Duration / unlock sheets for new release learners. */
      hideLegacyUnlockOffer?: boolean;
      /** Keep camp / mission hub working for learners who already used them. */
      legacyCampAccess?: boolean;
      earlyAdopter: boolean;
      /** Older cached states may not have it yet. */
      legacy?: { state: "permanent" | "pending" | "none"; deadline: number | null };
      payment: ChatMissionPayment;
      freeStepIds: string[];
      results: Record<string, ChatMissionStepResult>;
      partials: ChatMissionPartials;
      finalTest: {
        official: ChatMissionFinalTestResult | null;
        officialAttemptCount?: number;
        inProgress: ChatMissionFinalTestAttempt | null;
        practiceBest: number | null;
        practiceCount: number;
      };
      /** Per-test records (Level 1 + Level 2). Older caches may omit this. */
      finalTests?: Record<
        string,
        {
          official: ChatMissionFinalTestResult | null;
          officialAttemptCount?: number;
          inProgress: ChatMissionFinalTestAttempt | null;
          practiceBest: number | null;
          practiceCount: number;
        }
      >;
    };

/** Only the fields sent are saved: sign-up sends the name alone, Bhaiya or Apu comes later. */
export type ChatMissionProfileInput = {
  nicknameEn?: string;
  nicknameBn?: string;
  addressAs?: AddressAs | null;
  district?: string | null;
  country?: string | null;
};

const BASE = "/chat-mission";

/** Browser URL for a stored learner photo (served through the same-origin API proxy). */
export function learnerPhotoSrc(photoUrl: string | null | undefined): string | null {
  return photoUrl ? `${BROWSER_API_PROXY_BASE}${photoUrl}` : null;
}

export async function getChatMissionState(): Promise<ChatMissionState> {
  const res = await apiClient.get<ApiResponse<ChatMissionState>>(`${BASE}/me`);
  return res.data.data;
}

export async function saveChatMissionProfile(input: ChatMissionProfileInput): Promise<ChatMissionLearner> {
  const res = await apiClient.put<ApiResponse<ChatMissionLearner>>(`${BASE}/me/profile`, input);
  return res.data.data;
}

export async function uploadChatMissionPhoto(dataUrl: string): Promise<ChatMissionLearner> {
  const res = await apiClient.put<ApiResponse<ChatMissionLearner>>(`${BASE}/me/photo`, { dataUrl });
  return res.data.data;
}

export async function dismissChatMissionPhotoPrompt(): Promise<ChatMissionLearner> {
  const res = await apiClient.post<ApiResponse<ChatMissionLearner>>(`${BASE}/me/photo/dismiss`);
  return res.data.data;
}

export async function saveChatMissionResult(
  stepId: string,
  score: number,
  max: number,
): Promise<Record<string, ChatMissionStepResult>> {
  const res = await apiClient.post<ApiResponse<Record<string, ChatMissionStepResult>>>(`${BASE}/me/results`, {
    stepId,
    score,
    max,
  });
  return res.data.data;
}

export type ClaimedGuestProgress = {
  results: Record<string, ChatMissionStepResult>;
  partials: ChatMissionPartials;
};

export async function claimChatMissionGuestResults(input: {
  results: Record<string, RoundScore>;
  partials: ChatMissionPartials;
}): Promise<ClaimedGuestProgress> {
  const res = await apiClient.post<ApiResponse<ClaimedGuestProgress>>(`${BASE}/me/claim-guest`, input);
  return res.data.data;
}

export async function submitChatMissionPayment(
  input: ChatMissionPaymentInput,
): Promise<ChatMissionPaymentStatus | null> {
  const res = await apiClient.post<ApiResponse<ChatMissionPaymentStatus | null>>(`${BASE}/me/payment`, input);
  return res.data.data;
}

export async function claimChatMissionFreeAccess(): Promise<{ freeAccessUntil: number }> {
  const res = await apiClient.post<ApiResponse<{ freeAccessUntil: number }>>(`${BASE}/me/claim-free`);
  return res.data.data;
}

/** Admin: a bank receipt as a local object URL (the endpoint needs the admin token, so no plain <img>). */
export async function fetchPaymentProofObjectUrl(screenshotUrl: string): Promise<string> {
  const res = await apiClient.get<Blob>(screenshotUrl, { responseType: "blob" });
  return URL.createObjectURL(res.data);
}

export async function startChatMissionFinalTest(input: {
  testId: string;
  order: string[];
  optionOrder: Record<string, string[]>;
}): Promise<ChatMissionFinalTestAttempt> {
  const res = await apiClient.post<ApiResponse<ChatMissionFinalTestAttempt>>(`${BASE}/me/final-test/start`, input);
  return res.data.data;
}

export async function saveChatMissionFinalTestAnswers(testId: string, answers: Record<string, string>): Promise<void> {
  await apiClient.put(`${BASE}/me/final-test/answers`, { testId, answers });
}

export async function submitChatMissionFinalTest(input: {
  testId: string;
  official: boolean;
  result: Omit<ChatMissionFinalTestResult, "submittedAt">;
}): Promise<{
  official: ChatMissionFinalTestResult | null;
  /** This submit's result (official tries). Null for practice. */
  attempt: ChatMissionFinalTestResult | null;
  officialAttemptCount: number;
  practiceBest: number | null;
  practiceCount: number;
}> {
  const res = await apiClient.post<
    ApiResponse<{
      official: ChatMissionFinalTestResult | null;
      attempt?: ChatMissionFinalTestResult | null;
      officialAttemptCount?: number;
      practiceBest: number | null;
      practiceCount: number;
    }>
  >(`${BASE}/me/final-test/submit`, input);
  const data = res.data.data;
  return {
    official: data.official,
    attempt: data.attempt ?? null,
    officialAttemptCount: data.officialAttemptCount ?? (data.official ? 1 : 0),
    practiceBest: data.practiceBest,
    practiceCount: data.practiceCount,
  };
}
