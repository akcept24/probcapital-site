/**
 * Canonical outbound links to the ProbCapital app.
 * Use these constants everywhere instead of hardcoding
 * https://app.probcapital.com URLs across the marketing site.
 */

/** Sign-in page of the app (renders the login form). */
export const APP_LOGIN_URL = "https://app.probcapital.com/login";

/** Affiliate / partner program page of the app. */
export const AFFILIATE_SIGNUP_URL = "https://app.probcapital.com/partners";

/**
 * Challenge pricing page of the app — the entry point for starting
 * a paid evaluation.
 */
export const TRIAL_SIGNUP_URL = "https://app.probcapital.com/plans";

/**
 * Free 14-day demo trial page of the app — no payment required.
 * (Shipped with the Free Trial feature; requires the app deploy to be live.)
 */
export const FREE_TRIAL_URL = "https://app.probcapital.com/trial";

/**
 * Purchase link for a configured plan: carries the app catalog plan id,
 * the chosen profit split and the final configured price to the app's
 * plans page. The app re-validates plan and price against its own
 * catalog server-side — the parameters preselect, they do not price.
 */
export function planPurchaseUrl(planId: string, split: number, price: number): string {
  const params = new URLSearchParams({
    plan: planId,
    split: String(split),
    price: String(price),
  });
  return `${TRIAL_SIGNUP_URL}?${params.toString()}`;
}
