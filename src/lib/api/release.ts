import apiClient from "../api-client";
import type { ApiResponse } from "./types";

const BASE = "/release";

export type ReleasePlanCode = "cert_plus_advanced" | "cert_only";

export type ReleaseCertificate = {
  certificateId: string;
  programCode: string;
  programName: string;
  officialName: string;
  gamlishLearnerId: string;
  completedAt: string;
  scorePercent: number | null;
  downloadStatus: "locked" | "unlocked" | "revoked";
  unlockedAt: string | null;
  unlockedPlan: ReleasePlanCode | null;
  advancedPreorderAt: string | null;
  verifyUrl: string;
  blurred: boolean;
};

export type ReleaseState = {
  mode: "off" | "testers" | "on";
  enabled: true;
  testerEmail: string | null;
  finisher: {
    startedAt: string;
    deadlineAt: string;
    extensionUsed: boolean;
    earlyPriceOpen: boolean;
    foundingPriceBdt: number;
    msRemaining: number;
    canExtend: boolean;
  };
  pricing: {
    foundingEarlyBdt: number;
    foundingLateBdt: number;
    certOnlyBdt: number;
    advancedListBdt: number;
    foundingNowBdt: number;
    upgradeDifferenceBdt: number;
    advancedDeliveryBy: string;
  };
  plans: Array<{
    code: ReleasePlanCode;
    highlighted: boolean;
    title: string;
    priceBdt: number;
    listPriceBdt: number | null;
    includesAdvanced: boolean;
  }>;
  bkashNumber: string;
  learnerName: string | null;
  certificate: ReleaseCertificate | null;
  advancedFoundingPreorder: boolean;
  pendingPayment: {
    id: string;
    paidAmount: number;
    offerCohort: string | null | undefined;
    transactionId: string;
    senderNumber: string;
    createdAt: string | null;
  } | null;
};

export async function getReleaseState(): Promise<ReleaseState> {
  const res = await apiClient.get<ApiResponse<ReleaseState>>(`${BASE}/me`);
  return res.data.data;
}

export async function simulateReleaseGraduation(): Promise<ReleaseCertificate> {
  const res = await apiClient.post<ApiResponse<ReleaseCertificate>>(`${BASE}/me/simulate-graduation`);
  return res.data.data;
}

export async function extendReleaseDeadline(): Promise<ReleaseState> {
  const res = await apiClient.post<ApiResponse<ReleaseState>>(`${BASE}/me/extend-deadline`);
  return res.data.data;
}

export async function submitReleasePayment(input: {
  plan: ReleasePlanCode;
  senderNumber: string;
  transactionId: string;
  paidAmount: number;
}): Promise<{
  id: string;
  status: string;
  paidAmount: number;
  offerCohort: string;
  plan: ReleasePlanCode;
  isTest: boolean;
}> {
  const res = await apiClient.post<
    ApiResponse<{
      id: string;
      status: string;
      paidAmount: number;
      offerCohort: string;
      plan: ReleasePlanCode;
      isTest: boolean;
    }>
  >(`${BASE}/me/payment`, input);
  return res.data.data;
}

export async function fetchReleaseCertificatePdf(): Promise<{
  blob: Blob;
  unlocked: boolean;
}> {
  const res = await apiClient.get(`${BASE}/me/certificate.pdf`, {
    responseType: "blob",
  });
  const unlocked = String(res.headers["x-gamlish-cert-unlocked"] ?? "") === "1";
  return { blob: res.data as Blob, unlocked };
}

export async function ensureReleasePlans(): Promise<void> {
  await apiClient.post(`${BASE}/admin/ensure-plans`);
}

export type CreatedReleaseTester = {
  loginId: string;
  password: string;
  displayName: string;
  created: boolean;
};

export async function createReleaseTesters(count = 5): Promise<{
  accounts: CreatedReleaseTester[];
  loginUrl: string;
  note: string;
}> {
  const res = await apiClient.post<
    ApiResponse<{
      accounts: CreatedReleaseTester[];
      loginUrl: string;
      note: string;
    }>
  >(`${BASE}/admin/create-testers`, { count });
  return res.data.data;
}
