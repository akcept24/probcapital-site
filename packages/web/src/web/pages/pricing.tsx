import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PlanConfigurator from "../components/PlanConfigurator";
import CostComparison from "../components/CostComparison";
import MoneyFaq from "../components/MoneyFaq";
import { FREE_TRIAL_URL } from "../lib/links";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

/* ─── Primitives ─── */
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span style={{
    display: "inline-block", padding: "5px 16px", borderRadius: "100px",
    background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.2)",
    color: "#00D4AA", fontSize: "11px", fontWeight: 700,
    textTransform: "uppercase" as const, letterSpacing: "0.12em", marginBottom: "20px",
  }}>
    {children}
  </span>
);

const Chip = ({ label, accent }: { label: string; accent?: boolean }) => (
  <span style={{
    display: "inline-block", padding: "3px 10px", borderRadius: "6px",
    background: accent ? "rgba(0,212,170,0.12)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${accent ? "rgba(0,212,170,0.25)" : "rgba(255,255,255,0.08)"}`,
    color: accent ? "#00D4AA" : "#8A92A8", fontSize: "11px", fontWeight: 700,
    letterSpacing: "0.06em", textTransform: "uppercase" as const,
  }}>
    {label}
  </span>
);

const InfoNote = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: "rgba(0,212,170,0.04)", border: "1px solid rgba(0,212,170,0.14)",
    borderRadius: "12px", padding: "16px 20px",
    color: "#7A8298", fontSize: "13px", lineHeight: 1.85,
  }}>
    {children}
  </div>
);

/* ─── Page ─── */
export default function PricingPage() {
  const { lang, tr } = useLang();
  usePageHead({
    title: "ProbCapital Pricing — Evaluation Fees, New Year Sale",
    description: "ProbCapital pricing: FX Standard and Aggressive evaluations ($5K–$400K simulated accounts) and Futures evaluations ($25K–$150K), one-time fees, configurable reward split up to 100%.",
    path: "/pricing",
    lang,
  });
  
  return (
    <div style={{ background: "#04080F", minHeight: "100vh", color: "#F0F4FF" }}>
      <Navbar />

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "130px 24px 96px" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: "56px", textAlign: "center" }}>
          <Badge>{"Pricing"}</Badge>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "16px", lineHeight: 1.05 }}>
            {"Transparent pricing. No hidden charges."}
          </h1>
          <p style={{ color: "#606880", fontSize: "15px", lineHeight: 1.8, maxWidth: "560px", margin: "0 auto" }}>
            {"One-time evaluation fees on every plan — and every fee is credited back with your first approved performance reward. Configure your account below: model, size and reward split, priced instantly."}
          </p>
          <div style={{ marginTop: "16px" }}>
            <Chip label={"Simulated Account"} />
            {" "}
            <Chip label={"Fee Rebate on First Reward"} accent />
          </div>
        </div>

        {/* ── Simulated account disclosure ── */}
        <div style={{
          background: "rgba(255,200,50,0.04)", border: "1px solid rgba(255,200,50,0.15)",
          borderRadius: "14px", padding: "18px 24px", marginBottom: "36px",
          display: "flex", gap: "14px", alignItems: "flex-start",
        }}>
          <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>⚠️</span>
          <p style={{ color: "#A09060", fontSize: "13px", lineHeight: 1.85, margin: 0 }}>
            {"All ProbCapital accounts are simulated trading accounts operating under live market data conditions. No real capital is deployed or put at risk by clients or the Company. The evaluation fee is a program participation fee and does not constitute an investment in financial instruments."}
          </p>
        </div>

        {/* ── US availability note (EN) ── */}
        <div style={{
            background: "rgba(0,140,255,0.05)", border: "1px solid rgba(0,140,255,0.22)",
            borderRadius: "14px", padding: "18px 24px", marginBottom: "36px",
            display: "flex", gap: "14px", alignItems: "flex-start",
          }}>
            <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>🇺🇸</span>
            <p style={{ color: "#B8C4DE", fontSize: "14px", lineHeight: 1.85, margin: 0, fontWeight: 600 }}>
              United States: Futures simulation subscription only, via Web Terminal. Not available in AR, DE, LA, MT, SC.
            </p>
        </div>

        {/* ── Plan configurator (models, sizes, paid split, sale anchors) ── */}
        <PlanConfigurator />

        {/* ── Rebate note ── */}
        <div style={{
          marginTop: "36px",
          background: "linear-gradient(135deg, rgba(0,212,170,0.07) 0%, rgba(0,140,255,0.03) 100%)",
          border: "1px solid rgba(0,212,170,0.2)", borderRadius: "16px",
          padding: "24px 28px",
        }}>
          <div style={{ fontSize: "10px", color: "#00D4AA", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: "10px" }}>
            💰&nbsp;&nbsp;{"Fee Rebate Condition"}
          </div>
          <p style={{ color: "#C0C8E0", fontSize: "14px", lineHeight: 1.85, margin: 0 }}>
            {"The full evaluation fee is credited back as part of your first approved performance reward. This means your first reward includes your earned profit split plus an amount equal to the fee you paid. Conditions: all program rules must be met and KYC verification must be completed."}
          </p>
        </div>

        {/* ── Full-cost comparison (50K futures, listed prices) ── */}
        <CostComparison />

        {/* ── Spreads ── */}
        <div style={{ marginTop: "72px" }}>
          <div style={{ marginBottom: "32px", textAlign: "center" }}>
            <Badge>{"Trading Conditions"}</Badge>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "12px", lineHeight: 1.15 }}>
              {"Typical Spreads"}
            </h2>
            <p style={{ color: "#606880", fontSize: "17px", lineHeight: 1.65, maxWidth: "640px", margin: "0 auto" }}>
              {"The spread is built into the quote: buys execute at the ask, sells at the bid. There is no separate per-trade commission."}
            </p>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            padding: "0 0 12px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ color: "#4A5268", fontSize: "11px", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em", paddingLeft: "24px" }}>
              {"Instrument"}
            </div>
            <div style={{ color: "#4A5268", fontSize: "11px", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em", textAlign: "center" as const }}>
              {"Typical Spread"}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              { symbol: "EUR/USD", spread: "1.0 pip" },
              { symbol: "GBP/USD", spread: "1.2 pips" },
              { symbol: "USD/JPY", spread: "1.0 pip" },
              { symbol: "EUR/GBP", spread: "1.2 pips" },
              { symbol: "AUD/USD", spread: "1.2 pips" },
              { symbol: "USD/CAD", spread: "1.5 pips" },
              { symbol: "XAU/USD (Gold)", spread: "$0.30" },
              { symbol: "BTC/USD", spread: "$30" },
            ].map((row, i) => (
              <div
                key={row.symbol}
                style={{
                  display: "grid", gridTemplateColumns: "1fr 1fr",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.012)",
                }}
              >
                <div style={{ paddingLeft: "24px" }}>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: "#E0E8FF", letterSpacing: "-0.01em" }}>
                    {row.symbol}
                  </span>
                </div>
                <div style={{ textAlign: "center" as const }}>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: "#C8D0E8" }}>
                    {row.spread}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "20px" }}>
            <InfoNote>
              {"Typical spreads in the simulated environment. Values are indicative: the actual spread depends on market liquidity and may widen around news releases and low-liquidity hours. Execution always uses the live quote at the time of the trade."}
            </InfoNote>
          </div>
        </div>

        {/* ── Money questions FAQ ── */}
        <MoneyFaq />

        {/* ── What's included ── */}
        <div style={{ marginTop: "48px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#E0E8FF", marginBottom: "24px", letterSpacing: "-0.01em" }}>
            {"What's included"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
            {([
              ["📊", "Simulated Account", "Live market data in real-time"],
              ["💸", "Up to 100% Performance Reward", "Your chosen share of simulated results, paid on approval"],
              ["🔄", "1 Free Re-take", "On Aggressive plans, on first failed attempt"],
              ["📞", "Email & Telegram Support", "support@probcapital.com · replies within 1–2 business days"],
              ["🛡️", "No Hidden Fees", "One-time fee on every plan"],
              ["📋", "All Instruments", "Forex, indices, metals, crypto"],
            ]).map(([icon, title, desc]) => (
              <div key={title as string} style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "14px", padding: "20px 22px",
              }}>
                <div style={{ fontSize: "22px", marginBottom: "10px" }}>{icon}</div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#D0D8F0", marginBottom: "4px" }}>{title}</div>
                <div style={{ fontSize: "12px", color: "#5A6278", lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Legal notes ── */}
        <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <InfoNote>
            <strong style={{ color: "#9A9E98", fontWeight: 700 }}>
              {"Simulated Account: "}
            </strong>
            {"All ProbCapital accounts are simulated. No real trading, investment, or custody of assets occurs. Evaluation results do not guarantee or reflect future real-market performance."}
          </InfoNote>
          <InfoNote>
            <strong style={{ color: "#9A9E98", fontWeight: 700 }}>
              {"Tax & VAT: "}
            </strong>
            {"Evaluation fees may be subject to VAT or other local taxes depending on your jurisdiction. Prices shown exclude any applicable taxes. Clients are responsible for their own tax obligations in their jurisdiction."}
          </InfoNote>
          <InfoNote>
            <strong style={{ color: "#9A9E98", fontWeight: 700 }}>
              {"Payment & Refund: "}
            </strong>
            {"Card payments are accepted via our payment providers. Full refund terms are set out in the "}
            <a href="/refund" style={{ color: "#00D4AA", textDecoration: "none", fontWeight: 600 }}>
              {"Refund Policy"}
            </a>
            {"."}
          </InfoNote>
          <InfoNote>
            <strong style={{ color: "#9A9E98", fontWeight: 700 }}>
              {"Jurisdictional Restrictions: "}
            </strong>
            {"Services are unavailable in jurisdictions subject to US/EU/UN sanctions. Clients are responsible for verifying local law compliance. See the "}
            <a href="/risk" style={{ color: "#00D4AA", textDecoration: "none", fontWeight: 600 }}>
              {"Risk Disclosure"}
            </a>
            {"."}
          </InfoNote>
        </div>

        {/* ── CTA ── */}
        <div style={{
          marginTop: "56px", textAlign: "center" as const,
          padding: "48px 32px",
          background: "linear-gradient(135deg, rgba(0,212,170,0.06) 0%, rgba(0,140,255,0.03) 100%)",
          border: "1px solid rgba(0,212,170,0.15)", borderRadius: "20px",
        }}>
          <h2 style={{ fontSize: "26px", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "12px" }}>
            {"Ready to start?"}
          </h2>
          <p style={{ color: "#606880", fontSize: "14px", marginBottom: "28px" }}>
            {"Pick your account size and pass the evaluation. Your fee is credited with your first approved performance reward."}
          </p>
          <a
            href="/#challenges"
            style={{
              display: "inline-block", padding: "14px 36px",
              background: "linear-gradient(135deg, #00D4AA 0%, #00B894 100%)",
              borderRadius: "12px", color: "#04080F", fontWeight: 800,
              fontSize: "15px", letterSpacing: "0.02em", textDecoration: "none",
              boxShadow: "0 4px 20px rgba(0,212,170,0.3)",
            }}
          >
            {"Start Evaluation"}
          </a>
          <div style={{ marginTop: "16px" }}>
            <a
              href={FREE_TRIAL_URL}
              style={{ color: "#00D4AA", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}
            >
              {"or try a free 14-day trial →"}
            </a>
            <div style={{ color: "#555A72", fontSize: "12.5px", marginTop: "10px", lineHeight: 1.6 }}>
              {tr.ts_trial}
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
