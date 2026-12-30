import { useMemo, useState } from "react";
import { Info, Undo2 } from "lucide-react";
import {
  PLAN_MODELS,
  splitOptionsFor,
  finalPrice,
  savings,
  formatUsd,
  effectiveSalePrice,
  isPromoActive,
  type PlanModelId,
  type PlanOption,
} from "../lib/plans";
import { planPurchaseUrl } from "../lib/links";
import PaymentStrip from "./PaymentStrip";

/* ─── Rule definitions with plain-English tooltips ─── */

interface RuleRow {
  label: string;
  value: string;
  good?: boolean;
  tip: string;
}

const TIP = {
  target:
    "The simulated profit you need to reach in this phase, as a percentage of the account size. Reach it without breaking the loss rules and you move on.",
  dailyLoss:
    "The most the account can lose in a single day. If the day's loss reaches this limit, the evaluation ends.",
  maxDrawdown:
    "The largest overall drop the account can take from its starting balance. Go past it and the evaluation ends — this is the line that protects the account.",
  trailing:
    "A line that follows your end-of-day balance upward as you profit, but never moves down. If your balance falls back to the line, the evaluation ends.",
  minDays:
    "The number of days on which you need to place at least one trade before the phase can be passed. It proves the result was not a single lucky day.",
  minDaysNone:
    "No minimum — pass as fast as your trading allows.",
  reward:
    "A discretionary payment by Probcapital LLC from its own operating funds, based on your simulated results. Rewards are not profits from live-market trading.",
  leverage:
    "How much simulated market exposure the account controls relative to its size. A High Leverage add-on can raise it to 1:100.",
  retake:
    "If the first attempt ends on a rule breach, you can restart the same evaluation once at no extra fee.",
  consistency:
    "No single day can account for more than 55% of your profit target. If one day is bigger, the target grows instead — steady trading is rewarded.",
  rebate:
    "Your full evaluation fee is credited back as part of your first approved performance reward, once all program rules are met and KYC is completed.",
};

const FUTURES_TRAILING: Record<string, string> = {
  "futures-25k": "$1,250",
  "futures-50k": "$2,500",
  "futures-100k": "$5,000",
  "futures-150k": "$7,500",
  "futures-50k-1step": "$2,500",
};

function rulesFor(modelId: PlanModelId, plan: PlanOption, split: number): RuleRow[] {
  const splitRow: RuleRow = {
    label: "Performance Split",
    value: `${split}%`,
    good: true,
    tip: `Your share of an approved performance reward. At a ${split}% split, a $1,000 reward pays you $${split * 10}.`,
  };
  const rewardRow: RuleRow = { label: "Rewards", value: "On demand", good: true, tip: TIP.reward };

  if (modelId === "fx-standard") {
    return [
      { label: "Phase 1 Target", value: "10%", good: true, tip: TIP.target },
      { label: "Phase 2 Target", value: "5%", good: true, tip: TIP.target },
      { label: "Daily Loss Limit", value: "5%", tip: TIP.dailyLoss },
      { label: "Max Drawdown", value: "10% · static", tip: TIP.maxDrawdown },
      { label: "Min. Trading Days", value: "5", tip: TIP.minDays },
      splitRow,
      { label: "Leverage", value: "1:20", good: true, tip: TIP.leverage },
      rewardRow,
    ];
  }
  if (modelId === "fx-aggressive") {
    return [
      { label: "Phase 1 Target", value: "10%", good: true, tip: TIP.target },
      { label: "Phase 2 Target", value: "5%", good: true, tip: TIP.target },
      { label: "Daily Loss Limit", value: "5%", tip: TIP.dailyLoss },
      { label: "Max Drawdown", value: "12% · static", good: true, tip: TIP.maxDrawdown },
      { label: "Min. Trading Days", value: "None", good: true, tip: TIP.minDaysNone },
      splitRow,
      { label: "Free Re-take", value: "1 included", good: true, tip: TIP.retake },
      rewardRow,
    ];
  }
  // Futures
  if (plan.planId === "futures-50k-1step") {
    return [
      { label: "Profit Target", value: "8% · single step", good: true, tip: TIP.target },
      { label: "Daily Loss Limit", value: "3%", tip: TIP.dailyLoss },
      { label: "Trailing Threshold", value: FUTURES_TRAILING[plan.planId], tip: TIP.trailing },
      { label: "Min. Trading Days", value: "5", tip: TIP.minDays },
      { label: "Consistency Rule", value: "Applies", tip: TIP.consistency },
      splitRow,
      { label: "Leverage", value: "1:20", good: true, tip: TIP.leverage },
      rewardRow,
    ];
  }
  return [
    { label: "Phase 1 Target", value: "6%", good: true, tip: TIP.target },
    { label: "Phase 2 Target", value: "3%", good: true, tip: TIP.target },
    { label: "Daily Loss Limit", value: "3%", tip: TIP.dailyLoss },
    { label: "Trailing Threshold", value: FUTURES_TRAILING[plan.planId], tip: TIP.trailing },
    { label: "Min. Trading Days", value: "5", tip: TIP.minDays },
    { label: "Consistency Rule", value: "Applies", tip: TIP.consistency },
    splitRow,
    rewardRow,
  ];
}

/* ─── Tooltip rule row ─── */

function RuleCell({ rule }: { rule: RuleRow }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          fontSize: "11px",
          color: "#555A72",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: "4px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        {rule.label}
        <button
          type="button"
          aria-label={`What does "${rule.label}" mean?`}
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            color: open ? "#00D4AA" : "#4A5268",
            display: "inline-flex",
            lineHeight: 0,
          }}
        >
          <Info size={12} />
        </button>
      </div>
      <div style={{ fontSize: "14px", fontWeight: 700, color: rule.good ? "#00D4AA" : "#F0F2FF" }}>
        {rule.value}
      </div>
      {open && (
        <div
          role="tooltip"
          style={{
            position: "absolute",
            bottom: "calc(100% + 8px)",
            left: 0,
            zIndex: 30,
            width: "230px",
            maxWidth: "70vw",
            background: "#12151F",
            border: "1px solid rgba(0,212,170,0.3)",
            borderRadius: "10px",
            padding: "10px 12px",
            fontSize: "12px",
            lineHeight: 1.6,
            color: "#C0C8E0",
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
            textTransform: "none",
            letterSpacing: "normal",
            fontWeight: 400,
          }}
        >
          {rule.tip}
        </div>
      )}
    </div>
  );
}

/* ─── Configurator ─── */

export default function PlanConfigurator({ home = false }: { home?: boolean }) {
  const [modelId, setModelId] = useState<PlanModelId>("fx-standard");
  const [planId, setPlanId] = useState<string>("forex-100k-std");
  const [splitIdx, setSplitIdx] = useState(0);

  const model = useMemo(
    () => PLAN_MODELS.find((m) => m.id === modelId) ?? PLAN_MODELS[0],
    [modelId],
  );
  const plan = useMemo(
    () => model.plans.find((p) => p.planId === planId) ?? model.plans[0],
    [model, planId],
  );
  const splitOptions = splitOptionsFor(model);
  const activeSplitIdx = Math.min(splitIdx, splitOptions.length - 1);
  const split = splitOptions[activeSplitIdx];
  const total = finalPrice(plan, split);
  const save = savings(plan, split);
  const rules = rulesFor(model.id, plan, split.split);
  const purchaseUrl = planPurchaseUrl(plan.planId, split.split, total);

  const selectModel = (id: PlanModelId) => {
    const next = PLAN_MODELS.find((m) => m.id === id) ?? PLAN_MODELS[0];
    setModelId(id);
    setPlanId(next.plans[Math.min(2, next.plans.length - 1)].planId);
    setSplitIdx(0);
  };

  const inner = (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      {home && (
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div
            style={{
              display: "inline-block",
              padding: "5px 16px",
              borderRadius: "100px",
              background: "rgba(0,212,170,0.07)",
              border: "1px solid rgba(0,212,170,0.2)",
              color: "#00D4AA",
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "20px",
            }}
          >
            Evaluation Plans
          </div>
          <h2
            className="font-display"
            style={{
              fontWeight: 800,
              fontSize: "clamp(34px, 4.6vw, 64px)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginBottom: "16px",
            }}
          >
            Build your evaluation.{" "}
            <span className="gold-text">Pay one fee.</span>
          </h2>
          <p style={{ color: "#8A8FA8", fontSize: "17px", lineHeight: 1.65, maxWidth: "640px", margin: "0 auto" }}>
            Pick a model, an account size and your reward split — the price updates instantly.
            Every fee is credited back with your first approved performance reward.
          </p>
        </div>
      )}

      {/* Sale banner */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          background: "linear-gradient(135deg, rgba(0,212,170,0.10) 0%, rgba(0,140,255,0.05) 100%)",
          border: "1px solid rgba(0,212,170,0.3)",
          borderRadius: "14px",
          padding: "14px 20px",
          marginBottom: "28px",
        }}
      >
        <div style={{ fontSize: "14px", fontWeight: 800, color: "#F0F2FF", letterSpacing: "0.01em" }}>
          New Year Sale — up to {Math.max(...PLAN_MODELS.flatMap((m) => m.plans.map((p) => Math.round((1 - effectiveSalePrice(p) / p.listPrice) * 100))))}% off every plan
        </div>
        <div style={{ fontSize: "12px", color: "#00D4AA", fontWeight: 700 }}>
          Ends January 15 · applied automatically — no code needed
        </div>
      </div>

      {/* Model tabs */}
      <div
        role="tablist"
        aria-label="Evaluation model"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        {PLAN_MODELS.map((m) => {
          const active = m.id === modelId;
          return (
            <button
              key={m.id}
              role="tab"
              aria-selected={active}
              onClick={() => selectModel(m.id)}
              style={{
                textAlign: "left",
                padding: "14px 18px",
                borderRadius: "12px",
                cursor: "pointer",
                background: active ? "rgba(0,212,170,0.10)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${active ? "rgba(0,212,170,0.45)" : "rgba(255,255,255,0.08)"}`,
                color: "#F0F2FF",
                transition: "all 0.15s",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 800, marginBottom: "3px" }}>{m.label}</div>
              <div style={{ fontSize: "12px", color: active ? "#7ED9C3" : "#6B7090", lineHeight: 1.5 }}>
                {m.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* Size selector */}
      <div style={{ marginBottom: "8px", fontSize: "11px", fontWeight: 700, color: "#4A5268", textTransform: "uppercase", letterSpacing: "0.1em" }}>
        Simulated account size
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
        {model.plans.map((p) => {
          const active = p.planId === plan.planId;
          return (
            <button
              key={p.planId}
              onClick={() => setPlanId(p.planId)}
              style={{
                padding: "10px 18px",
                borderRadius: "100px",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s",
                ...(active
                  ? {
                      background: "linear-gradient(135deg, #00D4AA, #00FFCC)",
                      color: "#0F1117",
                      border: "1px solid transparent",
                      boxShadow: "0 4px 20px rgba(0,212,170,0.3)",
                    }
                  : {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#8A8FA8",
                    }),
              }}
            >
              {p.sizeLabel}
              {p.variant && (
                <span style={{ fontSize: "11px", fontWeight: 800, marginLeft: "7px", opacity: 0.85 }}>
                  {p.variant}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Split selector */}
      <div style={{ marginBottom: "8px", fontSize: "11px", fontWeight: 700, color: "#4A5268", textTransform: "uppercase", letterSpacing: "0.1em" }}>
        Your share of performance rewards
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "28px" }}>
        {splitOptions.map((s, i) => {
          const active = i === activeSplitIdx;
          return (
            <button
              key={s.split}
              onClick={() => setSplitIdx(i)}
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
                background: active ? "rgba(0,212,170,0.10)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${active ? "rgba(0,212,170,0.45)" : "rgba(255,255,255,0.08)"}`,
                color: "#F0F2FF",
              }}
            >
              <span style={{ fontSize: "16px", fontWeight: 800 }}>{s.label}</span>{" "}
              <span style={{ fontSize: "12px", color: active ? "#7ED9C3" : "#6B7090", fontWeight: 600 }}>
                {s.multiplier === 1 ? "included" : `+${Math.round((s.multiplier - 1) * 100)}% to the fee`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Summary card */}
      <div
        style={{
          background: "#1A1D27",
          border: "1px solid rgba(0,212,170,0.35)",
          boxShadow: "0 0 50px rgba(0,212,170,0.08)",
          borderRadius: "16px",
          padding: "32px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div style={{ fontSize: "13px", color: "#8A8FA8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "6px" }}>
              {model.label}
              {plan.variant ? ` · ${plan.variant}` : ""}
            </div>
            <div style={{ fontSize: "26px", fontWeight: 800, color: "#E0E8FF", letterSpacing: "-0.01em" }}>
              {plan.sizeLabel} simulated account
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#22C55E",
                fontWeight: 600,
                marginTop: "8px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Undo2 size={13} aria-hidden="true" /> Fee credited back with your first approved reward
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
              <span style={{ fontSize: "18px", color: "#6B7090", textDecoration: "line-through", fontWeight: 600 }}>
                {formatUsd(plan.listPrice)}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  padding: "4px 10px",
                  borderRadius: "100px",
                  background: "rgba(0,212,170,0.14)",
                  border: "1px solid rgba(0,212,170,0.35)",
                  color: "#00D4AA",
                  letterSpacing: "0.04em",
                }}
              >
                SAVE {formatUsd(save.amount)} ({save.pct}%)
              </span>
            </div>
            <div
              className="num-serif"
              style={{
                fontSize: "52px",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                background: "linear-gradient(135deg, #00D4AA, #00FFCC)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {formatUsd(total)}
            </div>
            {isPromoActive(plan) && (
              <div style={{ fontSize: "12px", color: "#00D4AA", fontWeight: 700, marginBottom: "4px" }}>
                {plan.promoLabel} — {formatUsd(effectiveSalePrice(plan))} until January 15
                {" · "}regular {formatUsd(plan.salePrice)}
              </div>
            )}
            <div style={{ fontSize: "12px", color: "#555A72" }}>
              one-time fee
              {split.multiplier > 1 &&
                ` · includes the ${split.split}% reward split (+${Math.round((split.multiplier - 1) * 100)}%)`}
            </div>
          </div>
        </div>

        {/* Rules with tooltips */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "12px",
            padding: "18px",
            marginBottom: "24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "18px 14px",
          }}
        >
          {rules.map((r) => (
            <RuleCell key={r.label} rule={r} />
          ))}
        </div>

        <a
          href={purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            textAlign: "center",
            padding: "15px 24px",
            background: "linear-gradient(135deg, #00D4AA, #00FFCC)",
            borderRadius: "12px",
            color: "#0F1117",
            fontWeight: 800,
            fontSize: "16px",
            letterSpacing: "0.02em",
            textDecoration: "none",
            boxShadow: "0 4px 20px rgba(0,212,170,0.25)",
          }}
        >
          Start Evaluation — {formatUsd(total)}
        </a>
        <p style={{ fontSize: "12px", color: "#555A72", textAlign: "center", marginTop: "12px", lineHeight: 1.6 }}>
          Simulated account · No subscription · Sale applied automatically
        </p>
      </div>

      <PaymentStrip />

      {home && (
        <div
          style={{
            marginTop: "24px",
            padding: "14px 18px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.015)",
            border: "1px solid rgba(255,255,255,0.04)",
            fontSize: "11px",
            color: "#454A5E",
            textAlign: "center",
            lineHeight: 1.7,
          }}
        >
          All accounts are simulated trading environments; no real capital is deployed. Evaluation
          fees are one-time payments — no subscription. The fee is credited back with the first
          approved performance reward upon meeting all program conditions. Performance rewards are
          discretionary, are paid by Probcapital LLC from its own operating funds, and require
          completed KYC verification. Past performance does not guarantee future results. Prices are
          in USD and may exclude applicable taxes.
        </div>
      )}
    </div>
  );

  if (home) {
    return (
      <section id="challenges" style={{ padding: "clamp(88px, 11vw, 140px) 24px" }}>
        {inner}
      </section>
    );
  }
  return <div>{inner}</div>;
}
