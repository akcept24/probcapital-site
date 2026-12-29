import { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * "Money questions" FAQ for the pricing page.
 * Copy follows the Purdia model and the published Refund Policy (/refund):
 * simulated evaluation on our own platform, not a broker; rewards are
 * discretionary performance rewards paid by Probcapital LLC.
 */

const ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is this real-money trading?",
    a: "No. Every ProbCapital account is a software simulation that runs on live market data. You never deposit funds, and no real capital is traded — by you or by us. The fee you pay buys access to our simulated trading platform and the skill evaluation itself.",
  },
  {
    q: "What is the most I can lose?",
    a: "The evaluation fee for the plan you bought — that is the full extent of your exposure. There are no deposits, no margin calls and no negative balances. If an evaluation ends on a rule breach, you lose nothing beyond the fee you already paid.",
  },
  {
    q: "Are performance rewards real money?",
    a: "Yes. Rewards are real payments made by Probcapital LLC from its own operating funds, based on your simulated results. They are discretionary performance rewards under the program rules — not withdrawals of trading profits, because no live-market trading takes place.",
  },
  {
    q: "How and when do I get paid?",
    a: "Once you pass the evaluation and complete identity verification (KYC), you can request a reward on demand. You receive the split you selected for your plan — 80%, 90% or 100% — of the approved reward amount, paid to your verified payout method. Your evaluation fee is credited back as part of your first approved reward.",
  },
  {
    q: "Can I get my evaluation fee back?",
    a: (
      <>
        Two different things. First, every plan includes a fee rebate: the full fee is credited back
        as part of your first approved performance reward — that is a rebate, not a refund. Second,
        if you never activated or used your account, you can request a refund within 14 days of
        purchase (a $50 administration fee applies), and billing errors are refunded in full within
        30 days. Once an account is activated or used, the fee is non-refundable. Full terms are in
        our{" "}
        <a href="/refund" style={{ color: "#00D4AA", textDecoration: "none", fontWeight: 600 }}>
          Refund Policy
        </a>
        .
      </>
    ),
  },
];

export default function MoneyFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div style={{ marginTop: "72px" }}>
      <div style={{ marginBottom: "32px", textAlign: "center" }}>
        <span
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
          Money Questions
        </span>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "12px",
            lineHeight: 1.15,
          }}
        >
          Straight answers about the money
        </h2>
        <p style={{ color: "#606880", fontSize: "16px", lineHeight: 1.65, maxWidth: "600px", margin: "0 auto" }}>
          What you pay, what you can lose, and how rewards work — before you buy.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${isOpen ? "rgba(0,212,170,0.3)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "14px",
                overflow: "hidden",
              }}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  padding: "18px 22px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "#E0E8FF",
                  fontSize: "15px",
                  fontWeight: 700,
                }}
              >
                {item.q}
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    color: "#00D4AA",
                    transform: isOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                />
              </button>
              {isOpen && (
                <div style={{ padding: "0 22px 20px", color: "#9AA2BC", fontSize: "14px", lineHeight: 1.8 }}>
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
