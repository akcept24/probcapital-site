import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

/* ─── Primitives ─── */
const S = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ paddingBottom: "32px", borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
    <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#00D4AA", marginBottom: "12px", letterSpacing: "0.01em" }}>
      {title}
    </h2>
    <div style={{ color: "#B8BED6", fontSize: "15px", lineHeight: 1.9 }}>{children}</div>
  </div>
);

const DisclaimerBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: "linear-gradient(135deg, rgba(0,212,170,0.07) 0%, rgba(0,140,255,0.04) 100%)",
    border: "1px solid rgba(0,212,170,0.22)", borderRadius: "16px",
    padding: "24px 28px", marginBottom: "40px",
  }}>
    <div style={{ fontSize: "10px", color: "#00D4AA", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px" }}>
      ⚖️ &nbsp;Important Legal Notice
    </div>
    <div style={{ color: "#C0C8E0", fontSize: "14px", lineHeight: 1.85 }}>{children}</div>
  </div>
);

/* ─── Page ─── */
export default function FundedAgreementPage() {
  const { lang } = useLang();
  usePageHead({
    title: "Funded Account Agreement — ProbCapital",
    description: "Funded Account Agreement for the ProbCapital Simulated Funded stage: grant of the stage, trader obligations, performance rewards, contractor status, and taxes.",
    path: "/funded-agreement",
    lang,
  });

  return (
    <div style={{ background: "#04080F", minHeight: "100vh", color: "#F0F4FF" }}>
      <Navbar />

      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "130px 24px 96px" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: "48px" }}>
          <span style={{
            display: "inline-block", padding: "5px 16px", borderRadius: "100px",
            background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.2)",
            color: "#00D4AA", fontSize: "11px", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "20px",
          }}>
            {"Legal Document"}
          </span>
          <h1 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 900, letterSpacing: "-0.025em", marginBottom: "14px", lineHeight: 1.1 }}>
            {"Funded Account Agreement"}
          </h1>
          <p style={{ color: "#606880", fontSize: "13px", lineHeight: 1.7 }}>
            {"Version dated December 30, 2026 · Probcapital LLC · Delaware, USA · File #10541343"}
          </p>
        </div>

        {/* ── Entity card ── */}
        <div style={{
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px", padding: "22px 28px", marginBottom: "28px",
        }}>
          <div style={{ fontSize: "10px", color: "#5A6278", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            {"Parties"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
            {[
              { l: "Company", v: "Probcapital LLC" },
              { l: "State of Formation", v: "Delaware, USA" },
              { l: "File Number", v: "#10541343" },
              { l: "Registered Office", v: "8 The Green, Suite B, Dover, DE 19901" },
            ].map(item => (
              <div key={item.l}>
                <div style={{ fontSize: "10px", color: "#4A5268", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{item.l}</div>
                <div style={{ fontSize: "13px", color: "#D0D8F0", fontWeight: 600 }}>{item.v}</div>
              </div>
            ))}
          </div>
          <p style={{ color: "#8A8FA8", fontSize: "13.5px", lineHeight: 1.7, marginTop: "16px" }}>
            {"This Funded Account Agreement (the \"Agreement\") is entered into between Probcapital LLC (the \"Company\") and you, the participant (the \"Trader\"). It governs the Simulated Funded stage of the ProbCapital programme and supplements the Terms & Conditions. Capitalised terms have the meanings given in the Terms & Conditions."}
          </p>
        </div>

        {/* ── Legal Disclaimer Box ── */}
        {(
          <DisclaimerBox>
            The Simulated Funded stage is a <strong style={{ color: "#E0E8FF" }}>simulation</strong>. The Company is <strong style={{ color: "#E0E8FF" }}>NOT a broker, broker-dealer, futures commission merchant, introducing broker, investment adviser, or other financial institution</strong>, and it does NOT accept, hold, manage, or control client funds. No orders are routed to any exchange or live market, no real instruments are bought or sold, and the Trader never trades client money or Company capital in any market.
          </DisclaimerBox>
        )}

        {/* ── Sections ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {(
            <>
          <S title="1. Subject of the Agreement">
            <p>1.1. This Agreement governs the stage of the programme that follows a successful Evaluation: the Simulated Funded stage, in which the Trader continues to trade on the Company's simulated platform with a Simulated Funded account and may become eligible to request performance rewards.</p>
            <p style={{ marginTop: "12px" }}>1.2. The Trader accepts this Agreement before the Simulated Funded stage begins. Trading on a Simulated Funded account is not permitted before acceptance.</p>
          </S>

          <S title="2. Nature of the Stage">
            <p>2.1. The Simulated Funded account is a simulation. Its balance is a <strong style={{ color: "#E0E8FF" }}>fictitious</strong> bookkeeping figure used to measure performance; it is not a deposit, not funds held for the Trader, and not trading capital.</p>
            <p style={{ marginTop: "12px" }}>2.2. The Company is not a broker, broker-dealer, futures commission merchant, introducing broker, investment adviser, or other financial institution. No orders are routed to any exchange or live market on the Trader's behalf, no real instruments are bought or sold, and the Trader never trades client money or Company capital in any market.</p>
            <p style={{ marginTop: "12px" }}>2.3. Nothing in this Agreement is investment advice, or an offer or solicitation to buy or sell any security, futures contract, currency, or other instrument.</p>
          </S>

          <S title="3. Grant of the Stage">
            <p>3.1. Progression to the Simulated Funded stage is <strong style={{ color: "#E0E8FF" }}>not automatic</strong>. It is granted at the Company's sole discretion following the compliance review described in Section 6.2 of the Terms &amp; Conditions, and the Company may decline to grant the stage.</p>
            <p style={{ marginTop: "12px" }}>3.2. The stage is granted for a specific account and plan. It is personal to the Trader and may not be transferred, sold, or shared.</p>
          </S>

          <S title="4. Trader Obligations">
            <p>4.1. The Trading Rules form part of this Agreement. The Trader must comply with the Trading Rules and with Section 8 of the Terms &amp; Conditions (Prohibited Conduct) at all times during the stage.</p>
            <p style={{ marginTop: "12px" }}>4.2. The Trader trades personally and independently. Account sharing, allowing another person to trade the account, and coordinating trades with other participants are prohibited.</p>
            <p style={{ marginTop: "12px" }}>4.3. The Trader must keep account credentials secure and provide accurate information to the Company, including the identity and tax documentation described in Section 6.</p>
          </S>

          <S title="5. Performance Rewards">
            <p>5.1. During the stage, the Trader may request performance rewards under the Payout Policy, which forms part of this Agreement. Rewards are calculated at the profit split of the Trader's plan and are paid by the Company from its own operating funds.</p>
            <p style={{ marginTop: "12px" }}>5.2. A reward is not a salary, not trading profit, and not a return on any deposit. Requests are reviewed and may be approved, reduced, deferred, or declined on the grounds set out in the Payout Policy and Section 7.2 of the Terms &amp; Conditions.</p>
          </S>

          <S title="6. Status and Taxes">
            <p>6.1. The Trader participates as an <strong style={{ color: "#E0E8FF" }}>independent contractor</strong>. Nothing in this Agreement creates an employment, agency, or partnership relationship between the Trader and the Company, and the Trader is not entitled to employee benefits.</p>
            <p style={{ marginTop: "12px" }}>6.2. The Trader is solely responsible for taxes on rewards received. Before the first reward, the Trader must provide a completed IRS Form W-9 (U.S. persons) or Form W-8BEN (non-U.S. persons), as applicable. For U.S. persons, rewards are reported on IRS Form 1099-NEC where required by law. The Company does not provide tax advice.</p>
          </S>

          <S title="7. Term and Termination of the Stage">
            <p>7.1. This Agreement takes effect when the Trader accepts it and remains in force for the duration of the Simulated Funded stage.</p>
            <p style={{ marginTop: "12px" }}>7.2. The Company may end the stage and this Agreement immediately where the Trader breaches this Agreement, the Trading Rules, or the Terms &amp; Conditions — including the prohibited conduct listed in Section 8 of the Terms &amp; Conditions — or where required for legal, sanctions, or anti-money-laundering compliance.</p>
            <p style={{ marginTop: "12px" }}>7.3. The Trader may end participation at any time by written notice to support@probcapital.com. Reward requests already approved at that point are completed under the Payout Policy.</p>
            <p style={{ marginTop: "12px" }}>7.4. On termination of the stage, access to the Simulated Funded account ends. The consequences set out in Section 8 of the Terms &amp; Conditions, including cancellation of pending and unpaid rewards in the case of a breach, apply.</p>
          </S>

          <S title="8. General">
            <p>8.1. This Agreement supplements the Terms &amp; Conditions, the Trading Rules, and the Payout Policy, which remain in full force.</p>
            <p style={{ marginTop: "12px" }}>8.2. The Company may publish an updated version of this Agreement for future stages. The version accepted by the Trader governs the Trader's current stage.</p>
            <p style={{ marginTop: "12px" }}>8.3. Notices under this Agreement are given by email or through the client area. Questions about this Agreement: legal@probcapital.com.</p>
          </S>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
