/**
 * Storefront plan catalog for the pricing configurator.
 *
 * Prices mirror the app plan catalog (probcapital-app/src/config/plans.ts) —
 * the app remains the charging source of truth; this file only drives the
 * marketing-site display. `listPrice` is a display-only anchor for the
 * New Year Sale and is never sent to Stripe or the app.
 *
 * Sale prices are the live catalog prices and do not change in this wave.
 * Anchors were set by the owner decision of 2026-12-29.
 *
 * Futures repricing wave (owner decision 2026-12-30, after the
 * futures pricing study): 100K base $249 → $299 (anchor $499),
 * 150K base $327 → $399 (anchor $665), and a dated New Year Sale
 * promo on the 50K — $99 from 2026-12-30 through 2027-01-15 on top
 * of the unchanged $149 base (anchor $249). 25K and the 1-Step are
 * unchanged.
 *
 * Paid split (owner decision 2026-12-29, variant 2): no plan is ever
 * downgraded — each model's base is its native split from the app catalog
 * (FX Standard 80%, FX Aggressive 90%, Futures 90%), and paid steps only
 * go up, at +10% on the fee per +10 p.p. of split.
 */

export type PlanModelId = "fx-standard" | "fx-aggressive" | "futures";

export interface PlanOption {
  /** App catalog plan id — passed to the app in the purchase link. */
  planId: string;
  sizeLabel: string;
  /** Short variant tag shown next to the size (e.g. "1-Step" futures). */
  variant?: string;
  /** Base sale price — mirrors the app catalog base. */
  salePrice: number;
  listPrice: number;
  /**
   * Dated promo (mirrors the app catalog's Plan.promo): inside the
   * window the effective sale price is promoPrice; outside, salePrice.
   * The window is evaluated client-side by calendar date (UTC), so
   * the storefront reverts to the base price on its own the day
   * after promoEndsOn — no redeploy needed.
   */
  promoPrice?: number;
  promoStartsOn?: string;
  promoEndsOn?: string;
  promoLabel?: string;
}

/** Is the plan's dated promo live on the given date (UTC, inclusive)? */
export function isPromoActive(plan: PlanOption, now: Date = new Date()): boolean {
  if (plan.promoPrice == null || !plan.promoEndsOn) return false;
  const today = now.toISOString().slice(0, 10);
  if (plan.promoStartsOn && today < plan.promoStartsOn) return false;
  return today <= plan.promoEndsOn;
}

/** The price the storefront charges/displays right now (promo-aware). */
export function effectiveSalePrice(plan: PlanOption, now: Date = new Date()): number {
  return isPromoActive(plan, now) ? plan.promoPrice! : plan.salePrice;
}

/** Promo state of a catalog plan by id (null when the plan has none). */
export function planPromo(planId: string, now: Date = new Date()): {
  active: boolean;
  price: number;
  endsOn: string;
  label: string;
} | null {
  for (const model of PLAN_MODELS) {
    const plan = model.plans.find((p) => p.planId === planId);
    if (plan) {
      if (plan.promoPrice == null || !plan.promoEndsOn) return null;
      return {
        active: isPromoActive(plan, now),
        price: plan.promoPrice,
        endsOn: plan.promoEndsOn,
        label: plan.promoLabel ?? "Sale",
      };
    }
  }
  return null;
}

export interface SplitOption {
  split: number;
  /** Price multiplier vs the plan's native-split sale price. */
  multiplier: number;
  label: string;
}

/** Top of the paid split ladder — no plan sells above a 100% split. */
export const MAX_SPLIT = 100;

/**
 * Paid profit-split options for a model, derived from its native split.
 * The native split is always included at the base price; each +10 p.p.
 * step above it costs +10% on the fee.
 *   FX Standard (native 80): 80 included / 90 +10% / 100 +20%
 *   FX Aggressive, Futures (native 90): 90 included / 100 +10%
 */
export function splitOptionsFor(model: PlanModel): SplitOption[] {
  const options: SplitOption[] = [];
  for (let split = model.nativeSplit; split <= MAX_SPLIT; split += 10) {
    options.push({
      split,
      multiplier: 1 + (split - model.nativeSplit) / 100,
      label: `${split}%`,
    });
  }
  return options;
}

export interface PlanModel {
  id: PlanModelId;
  label: string;
  tagline: string;
  /** Native profit split from the app catalog — the included base split. */
  nativeSplit: number;
  plans: PlanOption[];
}

export const PLAN_MODELS: PlanModel[] = [
  {
    id: "fx-standard",
    label: "FX Standard",
    tagline: "Two phases, steady rules — the classic evaluation.",
    nativeSplit: 80,
    plans: [
      { planId: "forex-5k", sizeLabel: "$5,000", salePrice: 39, listPrice: 65 },
      { planId: "forex-10k-std", sizeLabel: "$10,000", salePrice: 79, listPrice: 129 },
      { planId: "forex-25k-std", sizeLabel: "$25,000", salePrice: 149, listPrice: 249 },
      { planId: "forex-50k-std", sizeLabel: "$50,000", salePrice: 249, listPrice: 419 },
      { planId: "forex-100k-std", sizeLabel: "$100,000", salePrice: 349, listPrice: 579 },
      { planId: "forex-200k-std", sizeLabel: "$200,000", salePrice: 599, listPrice: 999 },
      { planId: "forex-400k-std", sizeLabel: "$400,000", salePrice: 999, listPrice: 1669 },
    ],
  },
  {
    id: "fx-aggressive",
    label: "FX Aggressive",
    tagline: "Wider drawdown room and no minimum trading days.",
    nativeSplit: 90,
    plans: [
      { planId: "forex-10k-agg", sizeLabel: "$10,000", salePrice: 99, listPrice: 165 },
      { planId: "forex-25k-agg", sizeLabel: "$25,000", salePrice: 189, listPrice: 315 },
      { planId: "forex-50k-agg", sizeLabel: "$50,000", salePrice: 329, listPrice: 549 },
      { planId: "forex-100k-agg", sizeLabel: "$100,000", salePrice: 449, listPrice: 749 },
      { planId: "forex-200k-agg", sizeLabel: "$200,000", salePrice: 799, listPrice: 1329 },
      { planId: "forex-400k-agg", sizeLabel: "$400,000", salePrice: 1299, listPrice: 2169 },
    ],
  },
  {
    id: "futures",
    label: "Futures",
    tagline: "CME futures simulation with an end-of-day trailing threshold.",
    nativeSplit: 90,
    plans: [
      { planId: "futures-25k", sizeLabel: "$25,000", salePrice: 67, listPrice: 112 },
      // New Year Sale (owner decision 2026-12-30): $99 from
      // 2026-12-30 through 2027-01-15 on top of the $149 base —
      // mirrors the app catalog promo; anchor stays $249.
      {
        planId: "futures-50k", sizeLabel: "$50,000", salePrice: 149, listPrice: 249,
        promoPrice: 99, promoStartsOn: "2026-12-30", promoEndsOn: "2027-01-15", promoLabel: "New Year Sale",
      },
      // Repricing 2026-12-30: 100K $249 → $299 (anchor $499),
      // 150K $327 → $399 (anchor $665) — mirrors the app catalog.
      { planId: "futures-100k", sizeLabel: "$100,000", salePrice: 299, listPrice: 499 },
      { planId: "futures-150k", sizeLabel: "$150,000", salePrice: 399, listPrice: 665 },
      { planId: "futures-50k-1step", sizeLabel: "$50,000", variant: "1-Step", salePrice: 199, listPrice: 329 },
    ],
  },
];

/** Final price for a plan at a chosen split (whole dollars, as displayed). */
export function finalPrice(plan: PlanOption, split: SplitOption): number {
  return Math.round(effectiveSalePrice(plan) * split.multiplier);
}

/** Savings vs the list-price anchor at the final (split-adjusted) price. */
export function savings(plan: PlanOption, split: SplitOption): { amount: number; pct: number } {
  const total = finalPrice(plan, split);
  const amount = Math.max(0, plan.listPrice - total);
  return { amount, pct: Math.round((amount / plan.listPrice) * 100) };
}

export function formatUsd(n: number): string {
  return "$" + n.toLocaleString("en-US");
}
