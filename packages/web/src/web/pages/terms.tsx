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

const Ul = ({ items }: { items: string[] }) => (
  <ul style={{ margin: "10px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
    {items.map((item, i) => (
      <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <span style={{
          flexShrink: 0, marginTop: "8px",
          width: "5px", height: "5px", borderRadius: "50%",
          background: "#00D4AA", boxShadow: "0 0 5px rgba(0,212,170,0.4)",
        }} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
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

const WarnBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: "rgba(255,160,60,0.05)", border: "1px solid rgba(255,160,60,0.18)",
    borderRadius: "12px", padding: "16px 20px", marginTop: "12px",
    color: "#C8BEA8", fontSize: "13.5px", lineHeight: 1.8,
  }}>⚠️ &nbsp;{children}</div>
);

/* ─── Page ─── */
export default function TermsPage() {
  const { lang } = useLang();
  usePageHead({
    title: "Terms & Conditions — ProbCapital",
    description: "Terms & Conditions for the ProbCapital simulated trading platform and evaluation services.",
    path: "/terms",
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
            {"Terms & Conditions"}
          </h1>
          <p style={{ color: "#606880", fontSize: "13px", lineHeight: 1.7 }}>
            {"Last updated: December 30, 2026 · Probcapital LLC · Delaware, USA · File #10541343"}
          </p>
        </div>

        {/* ── Entity card ── */}
        <div style={{
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px", padding: "22px 28px", marginBottom: "28px",
        }}>
          <div style={{ fontSize: "10px", color: "#5A6278", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            {"Contracting Entity"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
            {[
              { l: "Legal Name", v: "Probcapital LLC" },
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
        </div>

        {/* ── Legal Disclaimer Box ── */}
        {(
          <DisclaimerBox>
            <strong style={{ color: "#E0E8FF" }}>Probcapital LLC is a software and education company that provides access to a simulated trading platform and trading-skill evaluation services.</strong> The Company is <strong style={{ color: "#E0E8FF" }}>NOT a broker, broker-dealer, futures commission merchant, introducing broker, investment adviser, asset manager, bank, or other financial institution</strong>, and it does NOT accept, hold, manage, or control client funds for trading or investment purposes. All accounts — evaluation accounts and Simulated Funded accounts alike — are software simulations. No orders are routed to any exchange or live market on your behalf, no real instruments are bought or sold, and no real capital is allocated to you or traded by you. Nothing in the Service is investment advice, a recommendation, or an offer or solicitation to buy or sell any security, futures contract, currency, or other instrument.
          </DisclaimerBox>
        )}

        {/* ── Sections ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {(
            <>
          <S title="1. Agreement">
            <p>These Terms &amp; Conditions (the "Terms") form a binding agreement between you (the "User", "you") and <strong style={{ color: "#E0E8FF" }}>Probcapital LLC</strong> (the "Company", "ProbCapital", "we"). By creating an account, purchasing any plan, or using the website probcapital.com, the client area, or any related software (together, the "Service"), you confirm that you have read, understood, and accepted these Terms, the Refund Policy, the Risk Disclosure, the Privacy Policy, and the Trading Rules, each of which is incorporated into these Terms by reference.</p>
            <p style={{ marginTop: "12px" }}>If you do not agree with any part of these Terms, do not use the Service.</p>
          </S>

          <S title="2. What the Service Is">
            <p style={{ marginBottom: "12px" }}>2.1. ProbCapital sells <strong style={{ color: "#E0E8FF" }}>access to a simulated trading platform</strong> and <strong style={{ color: "#E0E8FF" }}>trading-skill evaluation services</strong>. The Service consists of:</p>
            <Ul items={[
              "a software simulation environment that reproduces market price feeds for practice and assessment purposes;",
              "a structured evaluation process (an “Evaluation” or “Challenge”) in which your simulated trading activity is measured against published risk and performance parameters;",
              "performance analytics, dashboards, and educational materials supporting the evaluation process.",
            ]} />
            <p style={{ marginTop: "12px" }}>2.2. <strong style={{ color: "#E0E8FF" }}>Everything on the platform is simulated.</strong> Every account — evaluation accounts and "Simulated Funded" accounts alike — is a software simulation. No orders are routed to any exchange or live market on your behalf, no real instruments are bought or sold, and no real capital is allocated to you or traded by you.</p>
            <p style={{ marginTop: "12px" }}>2.3. Account sizes shown on the website (for example "$100K") are <strong style={{ color: "#E0E8FF" }}>nominal simulated balances</strong> used solely to measure simulated performance. They are not deposits, not funds held for you, and not an extension of credit. The balances are <strong style={{ color: "#E0E8FF" }}>fictitious</strong>: they are bookkeeping figures inside the simulation, you acquire no right, title, or claim to them, and you are not entitled to withdraw or be paid the balance of any simulated account, except through the performance-reward programme described in Section 7.</p>
          </S>

          <S title="3. What the Company Is Not">
            <p>3.1. Probcapital LLC is a <strong style={{ color: "#E0E8FF" }}>software and education company</strong>. The Company is <strong style={{ color: "#E0E8FF" }}>not</strong> a broker, broker-dealer, futures commission merchant, introducing broker, investment adviser, asset manager, bank, or other financial institution, and it is not licensed or regulated as any of the foregoing.</p>
            <p style={{ marginTop: "12px" }}>3.2. The Company <strong style={{ color: "#E0E8FF" }}>does not accept, hold, manage, or control client funds</strong> for trading or investment purposes. The only money you pay to the Company is the price of the Service (evaluation fees and subscription fees). Those payments are purchases of software access and evaluation services — they are not deposits, investments, or trading capital, and they are never traded.</p>
            <p style={{ marginTop: "12px" }}>3.3. Nothing in the Service is investment advice, a recommendation, or an offer or solicitation to buy or sell any security, futures contract, currency, or other instrument.</p>
          </S>

          <S title="4. Eligibility">
            <p>4.1. You must be at least 18 years old (or the age of majority in your jurisdiction, if higher) and legally capable of entering into this agreement.</p>
            <p style={{ marginTop: "12px" }}>4.2. One person — one account. Registering multiple accounts, or registering on behalf of another person, is prohibited.</p>
            <p style={{ marginTop: "12px" }}>4.3. You must not be a resident of, or located in, any jurisdiction subject to comprehensive sanctions administered by the United States (OFAC), the European Union, or the United Nations, and you must not appear on any applicable sanctions list.</p>
            <p style={{ marginTop: "12px" }}>4.4. <strong style={{ color: "#E0E8FF" }}>United States residents.</strong> For users located in the United States, the Service is offered <strong style={{ color: "#E0E8FF" }}>only</strong> in the form of the Futures simulation subscription, delivered through the Company's web-based terminal. The FX Challenge products are not offered to U.S. residents.</p>
            <p style={{ marginTop: "12px" }}>4.5. You are responsible for confirming that your use of the Service is lawful in your jurisdiction of residence.</p>
            <p style={{ marginTop: "12px" }}>4.6. Before any performance reward can be paid, you must complete identity verification (KYC) and provide a completed IRS Form W-9 (U.S. persons) or Form W-8BEN (non-U.S. persons), as applicable. The name on your verification documents must match the name on your payout method.</p>
          </S>

          <S title="5. Products and Fees">
            <p>5.1. <strong style={{ color: "#E0E8FF" }}>FX Challenges (one-time fee).</strong> A single payment grants access to one Evaluation at the selected simulated account size, in 1-Step or 2-Step format as described on the Pricing page (currently: $5,000 — $39; $10,000 — $79/$99; $25,000 — $149/$189; $50,000 — $249/$329; $100,000 — $349/$449; $200,000 — $599/$799; $400,000 — $999/$1,299, Standard/Aggressive where both are offered). Prices are stated on the Pricing page at the time of purchase and may change for future purchases.</p>
            <p style={{ marginTop: "12px" }}>5.2. <strong style={{ color: "#E0E8FF" }}>Futures Subscriptions (recurring fee).</strong> Futures plans are billed monthly (currently: $25,000 — $67/month; $50,000 — $149/month; $100,000 — $249/month; $150,000 — $327/month; 1-Step $50,000 — $199/month) until cancelled. You may cancel at any time; cancellation takes effect at the end of the current billing period and does not retroactively refund fees already charged.</p>
            <p style={{ marginTop: "12px" }}>5.3. <strong style={{ color: "#E0E8FF" }}>Trial.</strong> A free 14-day trial of a $25,000 simulated account may be offered. The trial carries no payment obligation and no eligibility for performance rewards.</p>
            <p style={{ marginTop: "12px" }}>5.4. Fees are charged in U.S. dollars at the time of purchase through independent third-party payment processors. The Company does not collect or store your full card details.</p>
            <p style={{ marginTop: "12px" }}>5.5. <strong style={{ color: "#E0E8FF" }}>Fee rebate.</strong> Where the Pricing page states that a fee is rebated on payout, the amount of your first evaluation fee for a given account is credited to you together with your first approved performance reward for that account. The rebate is part of the reward programme, not a refund of the purchase price.</p>
          </S>

          <S title="6. How the Evaluation Works">
            <p>6.1. Each plan has published parameters — profit target(s), maximum loss limits (overall and, where applicable, daily), minimum trading days, and consistency requirements — set out on the Pricing page and in the Trading Rules. Those parameters are part of these Terms.</p>
            <p style={{ marginTop: "12px" }}>6.2. Breaching any loss limit ends the Evaluation immediately, regardless of the account's other results. Reaching a profit target does not by itself guarantee progression or any payment; results are reviewed for compliance with the Trading Rules before any decision is made.</p>
            <p style={{ marginTop: "12px" }}>6.3. On successful completion of an Evaluation, you may be granted access to a Simulated Funded account. Progression to a Simulated Funded account is <strong style={{ color: "#E0E8FF" }}>not automatic</strong>: it is granted at the Company's sole discretion following the compliance review described in Section 6.2, and the Simulated Funded stage is governed by the Funded Account Agreement — which you accept before the stage begins — together with these Terms, the Trading Rules, and the Payout Policy. A Simulated Funded account remains a simulation under Section 2.2; the word "funded" in product names refers exclusively to the simulated environment and to the reward programme described in Section 7.</p>
          </S>

          <S title="7. Performance Rewards">
            <p>7.1. Users whose simulated performance satisfies all applicable parameters may become eligible to request a <strong style={{ color: "#E0E8FF" }}>performance reward</strong> — a payment by the Company calculated by reference to simulated results, at the profit-share percentage published for the relevant plan (up to 90%).</p>
            <p style={{ marginTop: "12px" }}>7.2. <strong style={{ color: "#E0E8FF" }}>Rewards are governed by the Payout Policy.</strong> A reward is not a salary, not trading profit, and not a return on any deposit (no deposit exists). Simulated results alone do not entitle you to a payment: each request is reviewed individually under the Payout Policy, and the Company may approve, reduce, defer, or decline a request where:</p>
            <Ul items={[
              "any provision of these Terms or the Trading Rules has been breached, whether or not the breach was detected in real time;",
              "results were produced by prohibited strategies or by activity inconsistent with genuine, independent, risk-managed trading;",
              "identity, tax, or verification requirements are incomplete;",
              "a payment dispute or chargeback involving the User is open (see Section 11).",
            ]} />
            <p style={{ marginTop: "12px" }}>7.3. Reward requests are processed only after completion of KYC under Section 4.6. The minimum reward amount, the request procedure, and the review of requests are set out in the Payout Policy.</p>
            <p style={{ marginTop: "12px" }}>7.4. You are solely responsible for any taxes arising from rewards you receive.</p>
          </S>

          <S title="8. Prohibited Conduct">
            <p style={{ marginBottom: "12px" }}>The following are prohibited and constitute a material breach of these Terms:</p>
            <Ul items={[
              "trading strategies designed to exploit the simulation environment rather than market behaviour, including latency arbitrage, tick scalping, grid/martingale systems intended to game loss limits, and exploiting price-feed errors or platform defects;",
              "hedging the same exposure across accounts, or coordinating trades with other users;",
              "copying another trader's activity, or allowing another person to trade your account; account sharing, sale, or transfer;",
              "use of automated systems where the plan's Trading Rules do not permit them;",
              "trading designed to pass evaluation parameters without genuine market risk (“gambling-style” all-or-nothing behaviour);",
              "providing false identity or payment information, or circumventing verification;",
              "any activity constituting fraud, market manipulation, money laundering, or sanctions evasion.",
            ]} />
            <p style={{ marginTop: "12px" }}>Consequences of a breach may include immediate termination of all accounts, cancellation of pending and unpaid rewards, and refusal of future service, in each case without refund.</p>
          </S>

          <S title="9. Intellectual Property and Licence">
            <p>The platform, software, content, and branding are the property of the Company or its licensors. We grant you a personal, non-exclusive, non-transferable, revocable licence to use the Service for its intended purpose during your active plan. You may not copy, reverse-engineer, resell, or sublicense the Service.</p>
          </S>

          <S title="10. Availability and Changes to the Service">
            <p>We may modify, suspend, or discontinue features, parameters for future purchases, supported platforms, and price feeds from time to time. Simulated environments may experience interruptions, data errors, or maintenance downtime; simulated results affected by a verified platform error will be reviewed and, where appropriate, adjusted or the affected Evaluation restarted.</p>
          </S>

          <S title="11. Chargebacks and Payment Disputes">
            <p>11.1. If you believe a charge is incorrect, contact support@probcapital.com first. Billing errors are handled under the Refund Policy, and the overwhelming majority of issues can be resolved directly and faster than through a bank dispute.</p>
            <p style={{ marginTop: "12px" }}>11.2. <strong style={{ color: "#E0E8FF" }}>Initiating a chargeback or payment dispute without first completing the process in the Refund Policy is a material breach of these Terms.</strong> Upon notice of a chargeback or dispute:</p>
            <Ul items={[
              "all of your accounts are suspended immediately;",
              "all pending reward requests are frozen and unpaid rewards are cancelled;",
              "access to the Service is terminated; and",
              "the Company may permanently refuse future service.",
            ]} />
            <p style={{ marginTop: "12px" }}>11.3. Nothing in this section removes any right that applicable law grants you and that cannot be waived.</p>
          </S>

          <S title="12. Termination">
            <p>You may stop using the Service at any time. The Company may suspend or terminate your access for breach of these Terms, for legal or compliance reasons, or if the Service is discontinued. Sections that by their nature should survive termination (including Sections 3, 7.2, 9, 11, 13, and 15) survive.</p>
          </S>

          <S title="13. Disclaimers and Limitation of Liability">
            <p>13.1. The Service is provided "as is" and "as available", without warranties of any kind, express or implied, including fitness for a particular purpose and uninterrupted operation.</p>
            <p style={{ marginTop: "12px" }}>13.2. Simulated performance is not indicative of real-market results. Hypothetical and simulated performance results have inherent limitations, as described in the Risk Disclosure.</p>
            <p style={{ marginTop: "12px" }}>13.3. To the maximum extent permitted by law, the Company's aggregate liability arising from or relating to the Service is limited to the fees you paid to the Company in the three months preceding the event giving rise to the claim. The Company is not liable for indirect, incidental, or consequential damages, or for lost profits or lost opportunities.</p>
            <p style={{ marginTop: "12px" }}>13.4. <strong style={{ color: "#E0E8FF" }}>Simulated performance (CFTC Rule 4.41).</strong> <strong style={{ color: "#E0E8FF" }}>CFTC RULE 4.41 — HYPOTHETICAL OR SIMULATED PERFORMANCE RESULTS HAVE CERTAIN LIMITATIONS. UNLIKE AN ACTUAL PERFORMANCE RECORD, SIMULATED RESULTS DO NOT REPRESENT ACTUAL TRADING. ALSO, SINCE THE TRADES HAVE NOT BEEN EXECUTED, THE RESULTS MAY HAVE UNDER-OR-OVER COMPENSATED FOR THE IMPACT, IF ANY, OF CERTAIN MARKET FACTORS, SUCH AS LACK OF LIQUIDITY. SIMULATED TRADING PROGRAMS IN GENERAL ARE ALSO SUBJECT TO THE FACT THAT THEY ARE DESIGNED WITH THE BENEFIT OF HINDSIGHT. NO REPRESENTATION IS BEING MADE THAT ANY ACCOUNT WILL OR IS LIKELY TO ACHIEVE PROFIT OR LOSSES SIMILAR TO THOSE SHOWN.</strong></p>
          </S>

          <S title="14. Amendments">
            <p>We may amend these Terms. Material changes will be announced on the website and/or by email at least 14 calendar days before taking effect. Continued use of the Service after the effective date constitutes acceptance of the amended Terms.</p>
          </S>

          <S title="15. Governing Law and Disputes">
            <p>15.1. These Terms are governed by the laws of the State of Delaware, USA, without regard to conflict-of-law rules.</p>
            <p style={{ marginTop: "12px" }}>15.2. The parties will first attempt to resolve any dispute informally for 30 days. Unresolved disputes will be settled by binding arbitration administered by the American Arbitration Association, seated in Delaware or conducted remotely, and each party waives class-action participation to the extent permitted by law.</p>
            <p style={{ marginTop: "12px" }}>15.3. <strong style={{ color: "#E0E8FF" }}>Arbitration opt-out.</strong> You may opt out of Section 15.2 by written notice to legal@probcapital.com within 30 days of first accepting these Terms, stating your full name, registered email, and that you opt out of arbitration. If you opt out, disputes will be resolved in the state or federal courts located in Delaware.</p>
          </S>

          <S title="16. General">
            <p>These Terms, together with the documents incorporated by reference, are the entire agreement regarding the Service. If any provision is held unenforceable, the remaining provisions continue in full effect. Failure to enforce a provision is not a waiver. The English version of these Terms prevails over any translation.</p>
            <p style={{ marginTop: "12px" }}><strong style={{ color: "#E0E8FF" }}>Probcapital LLC · 8 The Green, Suite B, Dover, DE 19901, USA · support@probcapital.com</strong></p>
          </S>
            </>
          )}
        </div>

        {/* Footer note */}
        <div style={{
          marginTop: "48px", padding: "20px 24px", borderRadius: "14px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          fontSize: "13px", color: "#4A5268", lineHeight: 1.7,
        }}>
          {"These Terms are available in English and Russian. In the event of any discrepancy, the English language version shall prevail. Effective date: December 28, 2026. Last amended: December 30, 2026."}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
            <span>{"Related documents:"}</span>
            {[
              { href: "/refund", label: "Refund Policy" },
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

      </div>
      <Footer />
    </div>
  );
}
