/** Public routes that share the marketing guest header (home, auth entry, pricing). */
const GUEST_NAV_PATHS = new Set([
  "/",
  "/login",
  "/register",
  "/pricing",
  "/checkout",
  "/payment/confirmation",
  "/about",
  "/courses",
  "/onboarding",
  "/terms",
  "/privacy",
  "/privacy-policy",
  "/instructor-request",
  "/test-landing",
]);

/** Keep marketing chrome here even when logged in, so pay pages do not swap to dashboard nav. */
const MARKETING_NAV_ALWAYS = new Set([
  "/pricing",
  "/checkout",
  "/payment/confirmation",
  "/test-landing",
]);

export function shouldUseGuestLandingNav(
  pathname: string,
  hasUser: boolean,
): boolean {
  if (MARKETING_NAV_ALWAYS.has(pathname)) return true;
  if (hasUser) return false;
  return GUEST_NAV_PATHS.has(pathname);
}

/**
 * Same live player-count chip on every public guest page.
 * Hidden on the homepage, where the hero already renders the chip beside the CTA.
 */
export function shouldShowGuestPaidProof(
  pathname: string,
  hasUser: boolean,
): boolean {
  if (hasUser) return false;
  if (pathname === "/" || pathname === "/test-landing") return false;
  if (pathname.startsWith("/dashboard")) return false;
  return true;
}
