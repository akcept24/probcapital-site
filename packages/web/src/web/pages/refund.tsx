import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

/* ─── Primitives ─── */
const SectionBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ paddingBottom: "32px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
    <h2 style={{
      fontSize: "15px", fontWeight: 700, color: "#00D4AA",
      marginBottom: "12px", letterSpacing: "0.01em",
    }}>{title}</h2>
    <div style={{ color: "#B8BED6", fontSize: "15px", lineHeight: 1.9 }}>{children}</div>
  </div>
);

const InfoBox = ({ icon, children }: { icon: string; children: React.ReactNode }) => (
  <div style={{
    background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.2)",
    borderRadius: "14px", padding: "20px 24px",
    display: "flex", gap: "14px", alignItems: "flex-start",
  }}>
    <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "1px" }}>{icon}</span>
    <div style={{ color: "#B8BED6", fontSize: "14px", lineHeight: 1.8 }}>{children}</div>
  </div>
);

const WarnBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: "rgba(255,160,60,0.05)", border: "1px solid rgba(255,160,60,0.2)",
    borderRadius: "14px", padding: "20px 24px",
    display: "flex", gap: "14px", alignItems: "flex-start",
  }}>
    <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>⚠️</span>
    <div style={{ color: "#C8BEA8", fontSize: "14px", lineHeight: 1.8 }}>{children}</div>
  </div>
);

const Ul = ({ items }: { items: string[] }) => (
  <ul style={{ margin: "8px 0 0", paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
    {items.map((item, i) => (
      <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
        <span style={{
          flexShrink: 0, marginTop: "7px",
          width: "5px", height: "5px", borderRadius: "50%",
          background: "#00D4AA", boxShadow: "0 0 6px rgba(0,212,170,0.5)",
        }} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/* ─── Page ─── */
export default function RefundPage() {
  const { lang } = useLang();
  usePageHead({
    title: "Refund Policy — ProbCapital",
    description: "ProbCapital evaluation fee refund policy.",
    path: "/refund",
    lang,
  });
  
  return (
    <div style={{ background: "#04080F", minHeight: "100vh", color: "#F0F4FF" }}>
      <Navbar />

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "130px 24px 96px" }}>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <span style={{
            display: "inline-block", padding: "5px 16px", borderRadius: "100px",
            background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.2)",
            color: "#00D4AA", fontSize: "11px", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "20px",
          }}>
            {"Legal Document"}
          </span>
          <h1 className="font-display" style={{
            fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800,
            letterSpacing: "-0.03em", marginBottom: "14px", lineHeight: 1.05,
          }}>
            {"Refund Policy"}
          </h1>
          <p style={{ color: "#606880", fontSize: "13px", lineHeight: 1.7 }}>
            {"Last updated: December 28, 2026 · Probcapital LLC · Delaware, USA · File #10541343"}
          </p>
        </div>

        {/* Entity block */}
        <div style={{
          background: "linear-gradient(135deg, rgba(0,212,170,0.05) 0%, rgba(0,150,255,0.03) 100%)",
          border: "1px solid rgba(0,212,170,0.15)", borderRadius: "16px",
          padding: "24px 28px", marginBottom: "36px",
        }}>
          <div style={{ fontSize: "11px", color: "#00D4AA", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            {"Service Provider — Legal Entity"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
            {[
              { l: "Company", v: "Probcapital LLC" },
              { l: "State", v: "Delaware, USA" },
              { l: "File Number", v: "#10541343" },
              { l: "Address", v: "8 The Green, Suite B, Dover, DE 19901" },
            ].map(item => (
              <div key={item.l}>
                <div style={{ fontSize: "10px", color: "#5A6278", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{item.l}</div>
                <div style={{ fontSize: "13px", color: "#D0D8F0", fontWeight: 600 }}>{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key summary boxes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "48px" }}>
          <InfoBox icon="⚡">
            <strong style={{ color: "#E0E6F8" }}>
              {"The service is fully delivered "}
            </strong>
            {"at the earliest of: your account being activated and access credentials issued, your first login, or your first simulated trade. Once the Service has been activated or used, the fee is non-refundable in full."}
          </InfoBox>
          <InfoBox icon="🕐">
            <strong style={{ color: "#E0E6F8" }}>
              {"Never activated or used: "}
            </strong>
            {"if none of the delivery events has occurred, you may request a refund within 14 calendar days of purchase. Approved refunds are issued minus a $50 administration fee."}
          </InfoBox>
          <InfoBox icon="💳">
            <strong style={{ color: "#E0E6F8" }}>
              {"Refund method: "}
            </strong>
            {"all approved refunds are issued exclusively to the original payment method used at the time of purchase. No alternative disbursement methods are available."}
          </InfoBox>
        </div>

        {/* Main sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {(
            <>
          <SectionBlock title="1. What You Are Buying">
            <p>Every ProbCapital purchase is a purchase of <strong style={{ color: "#E0E6F8" }}>access to a simulated trading platform and trading-skill evaluation services</strong> — digital software services delivered electronically. You are not depositing funds, opening a brokerage account, or buying any financial product. This Policy explains the limited circumstances in which the price of the Service can be returned.</p>
          </SectionBlock>

          <SectionBlock title="2. Activation Means Delivery — No Refunds After Use">
            <p style={{ marginBottom: "14px" }}>The Service is <strong style={{ color: "#E0E6F8" }}>fully delivered</strong> at the earliest of:</p>
            <Ul items={[
              "the moment your evaluation or subscription account is activated and access credentials are issued to you;",
              "your first login to the trading terminal or client area for the purchased account; or",
              "the placement of your first simulated trade.",
            ]} />
            <p style={{ marginTop: "14px" }}><strong style={{ color: "#E0E6F8" }}>Once the Service has been activated or used, the fee is non-refundable in full.</strong> This applies regardless of your results, including where an evaluation ends because a profit target was not reached or a loss limit was breached, where you stop using the Service voluntarily, and where your account is terminated for breach of the Terms &amp; Conditions or Trading Rules.</p>
          </SectionBlock>

          <SectionBlock title="3. Accounts Never Activated or Used">
            <p>If you purchased a plan and <strong style={{ color: "#E0E6F8" }}>none</strong> of the delivery events in Section 2 has occurred, you may request a refund within <strong style={{ color: "#E0E6F8" }}>14 calendar days</strong> of purchase by writing to <a href="mailto:support@probcapital.com" style={{ color: "#00D4AA", textDecoration: "none" }}>support@probcapital.com</a> from your registered email address, stating your order/transaction ID. Approved refunds under this section are issued <strong style={{ color: "#E0E6F8" }}>minus a $50 administration fee</strong> reflecting payment-processing and provisioning costs that the Company cannot recover.</p>
            <p style={{ marginTop: "14px" }}>After 14 calendar days, an unused purchase is no longer refundable.</p>
          </SectionBlock>

          <SectionBlock title="4. Billing Errors — 30 Days">
            <p style={{ marginBottom: "14px" }}>A full refund is available where the charge itself was wrong, including:</p>
            <Ul items={[
              "a duplicate charge for the same purchase;",
              "a charge in an incorrect amount;",
              "a charge for a plan that was never provisioned due to a technical failure on the Company's side;",
              "a charge you did not authorise, verified as such.",
            ]} />
            <p style={{ marginTop: "14px" }}>Report the error to <a href="mailto:support@probcapital.com" style={{ color: "#00D4AA", textDecoration: "none" }}>support@probcapital.com</a> <strong style={{ color: "#E0E6F8" }}>within 30 calendar days</strong> of the charge, with your registered email address and transaction ID. Verified billing errors are refunded in full, without any administration fee. Reports made after 30 days are reviewed case-by-case and may be declined where records no longer allow verification.</p>
          </SectionBlock>

          <SectionBlock title="5. Circumstances That Are Never Refundable">
            <p style={{ marginBottom: "14px" }}>No refund is available where:</p>
            <Ul items={[
              "the Service has been activated or used (Section 2), including a passed evaluation — a completed or passed evaluation is a fully consumed service;",
              "a performance reward has been requested or paid in respect of the account;",
              "the account was terminated for breach of the Terms & Conditions, Trading Rules, or AML/KYC requirements;",
              "the reason is a change of mind after activation, dissatisfaction with simulated results, market conditions, connectivity or third-party platform issues on your side, or inactivity;",
              "a chargeback or payment dispute has been opened for the transaction (Section 7 applies instead).",
            ]} />
          </SectionBlock>

          <SectionBlock title="6. Subscriptions">
            <p>Futures subscription fees are charged in advance for each monthly period and are <strong style={{ color: "#E0E6F8" }}>non-refundable for the current period</strong> once that period has begun and the account has been provisioned. Cancelling stops future renewals only. If a subscription account was never activated or used during the first period, Section 3 applies to the first charge.</p>
          </SectionBlock>

          <SectionBlock title="7. Chargebacks and Payment Disputes">
            <p style={{ marginBottom: "14px" }}>7.1. Contact us first. If you believe a charge is incorrect, email <a href="mailto:support@probcapital.com" style={{ color: "#00D4AA", textDecoration: "none" }}>support@probcapital.com</a> before contacting your bank. Most billing problems are billing errors under Section 4 and are refunded in full when verified — faster than a bank dispute, and without the consequences below.</p>
            <p style={{ marginBottom: "14px" }}>7.2. <strong style={{ color: "#E0E6F8" }}>Opening a chargeback or payment dispute is a material breach of the Terms &amp; Conditions.</strong> When a chargeback or dispute is filed for any ProbCapital transaction:</p>
            <Ul items={[
              "all of your accounts are suspended immediately and remain suspended for the duration of the dispute;",
              "all pending performance-reward requests are frozen, and unpaid rewards are cancelled;",
              "no refund is issued by the Company for the disputed transaction while the dispute is open;",
              "if the dispute is resolved in the bank's favour, or was filed for a service that had been activated or used, the Company may permanently refuse future service.",
            ]} />
            <p style={{ marginTop: "14px" }}>7.3. Fraudulent or abusive disputes (for example, claiming non-delivery of a service that platform records show was used) may be reported to payment processors and may affect your ability to purchase from other merchants.</p>
            <p style={{ marginTop: "14px" }}>7.4. Nothing in this section removes any right that applicable law grants you and that cannot be waived. Where a mandatory statutory right applies, it will be honoured.</p>
          </SectionBlock>

          <SectionBlock title="8. Fee Rebate on First Reward Is Not a Refund">
            <p>Where a plan includes a fee rebate, the rebate is a contractual component of the performance-reward programme described in the Terms &amp; Conditions. It is paid together with the first approved reward for the account and is not a refund of the purchase price under this Policy.</p>
          </SectionBlock>

          <SectionBlock title="9. How Approved Refunds Are Paid">
            <p>Approved refunds are issued <strong style={{ color: "#E0E6F8" }}>only to the original payment method</strong> used for the purchase. No alternative payout method is available. Processing by your bank or card issuer may take up to 10 business days after we issue the refund. The Company charges no fee for refunds under Section 4; the administration fee in Section 3 is the only deduction this Policy permits.</p>
          </SectionBlock>

          <SectionBlock title="10. How to Request">
            <p>Email <a href="mailto:support@probcapital.com" style={{ color: "#00D4AA", textDecoration: "none" }}><strong>support@probcapital.com</strong></a> with: your full name, registered email address, order/transaction ID, the plan purchased, and a clear description of the request. We aim to respond to every refund or billing inquiry within <strong style={{ color: "#E0E6F8" }}>2 business days</strong>.</p>
          </SectionBlock>

          <SectionBlock title="11. Changes">
            <p>We may amend this Policy. The version in force at the time of your purchase governs that purchase.</p>
            <p style={{ marginTop: "14px" }}><strong style={{ color: "#E0E6F8" }}>Probcapital LLC · 8 The Green, Suite B, Dover, DE 19901, USA · support@probcapital.com</strong></p>
          </SectionBlock>
            </>
          )}
        </div>

        {/* Footer links */}
        <div style={{
          marginTop: "48px", padding: "20px 24px", borderRadius: "14px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "13px", color: "#5A6278",
        }}>
          <span>{"Related documents:"}</span>
          {[
            { href: "/terms", label: "Terms of Service" },
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/risk", label: "Risk Disclosure" },
          ].map((l, i, arr) => (
            <span key={l.href}>
              <a href={l.href} style={{ color: "#00D4AA", textDecoration: "none", fontWeight: 500 }}>{l.label}</a>
              {i < arr.length - 1 && <span style={{ marginLeft: "6px", color: "#2A3040" }}>·</span>}
            </span>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  );
}
