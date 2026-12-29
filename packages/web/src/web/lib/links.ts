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
 * Deep link into the app's plan builder with a plan pre-selected
 * (the builder reads ?plan=<catalog plan id> on mount). Buy buttons
 * on the marketing site point here so the visitor lands on the exact
 * plan they clicked, signed-in purchase flow one step away.
 */
export const appPlanUrl = (planId: string) =>
  `https://app.probcapital.com/plans?plan=${encodeURIComponent(planId)}`;

/**
 * Free 14-day demo trial page of the app — no payment required.
 * (Shipped with the Free Trial feature; requires the app deploy to be live.)
 */
export const FREE_TRIAL_URL = "https://app.probcapital.com/trial";
