import { planPromo } from "../lib/plans";

/**
 * "What a 50K account really costs" — honest total-cost comparison
 * for a $50,000 futures evaluation (pricing page).
 *
 * Figures are ONLY from the futures pricing study of 2026-12-30
 * (futures-pricing-study-2026-12-30.md), each firm's published list
 * prices: ProbCapital one-time $149 (no subscription, no activation
 * fee); Topstep $95/mo on the no-activation plan ($285 over three
 * months) or $49/mo + $149 activation; Apex from $348 for the first
 * month at list ($249 evaluation + $99 activation). Calm tone by
 * design: competitor names appear only as table rows — this is a
 * comparison of published facts, not an attack.
 */
export default function CostComparison() {
  const promo = planPromo("futures-50k");

  const rows: { firm: string; billing: string; math: string; ours?: boolean }[] = [
    {
      firm: "ProbCapital",
      billing: "One payment. No subscription, no activation fee, no time limit.",
      math: promo?.active
        ? `$99 total — New Year Sale until January 15 (regular $149)`
        : "$149 total — that is the full cost",
      ours: true,
    },
    {
      firm: "Topstep",
      billing: "Monthly subscription until you pass, or an activation fee when you do.",
      math: "$95/mo on the no-activation plan — $285 over three months · or $49/mo + a $149 activation fee",
    },
    {
      firm: "Apex Trader Funding",
      billing: "Evaluation fee plus an activation fee, inside a 30-day window.",
      math: "From $348 for the first month at list price ($249 + $99 activation)",
    },
  ];

  return (
    <div style={{ marginTop: "72px" }}>
      <div style={{ marginBottom: "32px", textAlign: "center" }}>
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
          Full Cost
        </div>
        <h2
          className="font-display"
          style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "12px", lineHeight: 1.15 }}
        >
          What a 50K account really costs
        </h2>
        <p style={{ color: "#606880", fontSize: "17px", lineHeight: 1.65, maxWidth: "640px", margin: "0 auto" }}>
          The monthly sticker is not the whole bill. An evaluation can take weeks or
          months — here is the full cost of a $50,000 futures account at listed prices.
        </p>
      </div>

      <div
        style={{
          background: "#1A1D27",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        {rows.map((row, i) => (
          <div
            key={row.firm}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(140px, 1fr) 2fr 2fr",
              gap: "16px",
              alignItems: "center",
              padding: "20px 24px",
              borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              background: row.ours ? "rgba(0,212,170,0.05)" : "transparent",
            }}
          >
            <div style={{ fontSize: "15px", fontWeight: 800, color: row.ours ? "#00D4AA" : "#E0E8FF", letterSpacing: "-0.01em" }}>
              {row.firm}
            </div>
            <div style={{ fontSize: "14px", color: "#8A8FA8", lineHeight: 1.6 }}>{row.billing}</div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#C8D0E8", lineHeight: 1.6 }}>{row.math}</div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "16px", fontSize: "12px", color: "#555A72", textAlign: "center", lineHeight: 1.7 }}>
        Competitor prices as listed, December 2026.
      </p>
    </div>
  );
}
