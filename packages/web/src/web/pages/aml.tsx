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

const InfoBox = ({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) => (
  <div style={{
    background: "linear-gradient(135deg, rgba(0,212,170,0.06) 0%, rgba(0,140,255,0.03) 100%)",
    border: "1px solid rgba(0,212,170,0.18)", borderRadius: "14px",
    padding: "20px 24px", marginBottom: "16px",
  }}>
    <div style={{ fontSize: "10px", color: "#00D4AA", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>
      {icon}&nbsp;&nbsp;{label}
    </div>
    <div style={{ color: "#C0C8E0", fontSize: "14px", lineHeight: 1.85 }}>{children}</div>
  </div>
);

const SanctionBadge = ({ name }: { name: string }) => (
  <span style={{
    display: "inline-block", padding: "4px 12px", borderRadius: "8px",
    background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.16)",
    color: "#00D4AA", fontSize: "12px", fontWeight: 700,
    letterSpacing: "0.04em", margin: "4px 4px 0 0",
  }}>{name}</span>
);

/* ─── Page ─── */
export default function AmlPage() {
  const { lang } = useLang();
  usePageHead({
    title: "AML Policy — ProbCapital",
    description: "ProbCapital Anti-Money Laundering policy.",
    path: "/aml",
    lang,
  });
  
  return (
    <div style={{ background: "#04080F", minHeight: "100vh", color: "#F0F4FF" }}>
      <Navbar />

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "130px 24px 96px" }}>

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
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "14px", lineHeight: 1.05 }}>
            {"AML / KYC Policy"}
          </h1>
          <p style={{ color: "#606880", fontSize: "13px", lineHeight: 1.7 }}>
            {"Last updated: April 2026 · Probcapital LLC · Delaware, USA · File #10541343"}
          </p>
        </div>

        {/* ── Entity card ── */}
        <div style={{
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px", padding: "22px 28px", marginBottom: "28px",
        }}>
          <div style={{ fontSize: "10px", color: "#5A6278", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            {"Policy Issuing Entity"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
            {[
              { l: "Legal Name", v: "Probcapital LLC" },
              { l: "State of Formation", v: "Delaware, USA" },
              { l: "File Number", v: "#10541343" },
              { l: "Registered Address", v: "8 The Green, Suite B, Dover, DE 19901" },
            ].map(item => (
              <div key={item.l}>
                <div style={{ fontSize: "10px", color: "#4A5268", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{item.l}</div>
                <div style={{ fontSize: "13px", color: "#D0D8F0", fontWeight: 600 }}>{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Key highlights ── */}
        <div style={{ marginBottom: "40px" }}>
          <InfoBox icon="🛡️" label={"KYC Required Before Any Payout"}>
            {"Probcapital LLC requires complete Know Your Customer (KYC) identity verification from all clients before processing any payout of any amount. Verification cannot be bypassed or deferred regardless of payout amount or evaluation program status."}
          </InfoBox>
          <InfoBox icon="🔍" label={"Sanctions List Screening"}>
            {"All users are screened against OFAC, EU, UN, and HM Treasury sanctions lists at registration and on an ongoing basis. Any match results in immediate account suspension pending Compliance Officer review."}
          </InfoBox>
        </div>

        {/* ── Sections ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>

          <S title={"1. Purpose and Scope"}>
            {(
              <p><strong style={{ color: "#E0E8FF" }}>Probcapital LLC</strong> (the "Company"), a Limited Liability Company registered in the State of Delaware, USA (File Number: 10541343; Registered Address: 8 The Green, Suite B, Dover, DE 19901), is committed to the highest standards of Anti-Money Laundering (AML), Counter-Terrorism Financing (CTF), and sanctions compliance. This AML/KYC Policy (the "Policy") is developed in accordance with applicable US federal law, including the Bank Secrecy Act (BSA), FinCEN regulations, OFAC sanctions programs, and the laws of the State of Delaware. This Policy applies to all clients, employees, contractors, and third-party service providers of the Company.</p>
            )}
          </S>

          <S title={"2. Regulatory Framework"}>
            {(
              <>
                <p style={{ marginBottom: "12px" }}>This Policy is developed in compliance with the following regulatory frameworks:</p>
                <Ul items={[
                  "US Bank Secrecy Act (BSA), 31 U.S.C. §§ 5311–5336;",
                  "US Department of the Treasury Financial Crimes Enforcement Network (FinCEN) regulations;",
                  "US Department of the Treasury Office of Foreign Assets Control (OFAC) sanctions programs;",
                  "Financial Action Task Force (FATF) Recommendations and Guidance;",
                  "State of Delaware financial crimes and commercial law;",
                  "UN Security Council resolutions on sanctions and terrorist financing.",
                ]} />
              </>
            )}
          </S>

          <S title={"3. Know Your Customer (KYC) Requirements"}>
            {(
              <>
                <p style={{ marginBottom: "10px" }}>
                  <strong style={{ color: "#E0E8FF" }}>Probcapital LLC requires successful completion of KYC verification from all clients before processing any payout of any kind.</strong> This requirement is mandatory, unconditional, and admits no exceptions. Verification comprises the following components:
                </p>
                <p style={{ margin: "14px 0 8px", fontWeight: 700, color: "#D0D8F0" }}>Standard Customer Due Diligence (CDD):</p>
                <Ul items={[
                  "A current, government-issued photo identity document: passport, national identity card, or driver's license;",
                  "Proof of residential address issued within the preceding 90 days: utility bill, bank statement, or official government correspondence;",
                  "Confirmation that the payment instrument used for the evaluation fee is registered in the client's own name.",
                ]} />
                <p style={{ margin: "14px 0 8px", fontWeight: 700, color: "#D0D8F0" }}>Enhanced Due Diligence (EDD) — required for:</p>
                <Ul items={[
                  "Clients identified as Politically Exposed Persons (PEPs) or their close associates;",
                  "Clients from FATF-designated high-risk or non-cooperative jurisdictions;",
                  "Activity patterns or transaction profiles that trigger internal risk indicators;",
                  "Payout requests materially exceeding the client's established activity profile.",
                ]} />
              </>
            )}
          </S>

          <S title={"4. Sanctions Screening"}>
            {(
              <>
                <p style={{ marginBottom: "12px" }}>
                  The Company screens all registering users, payment details, and beneficiaries against the following sanctions lists — at registration, at KYC submission, and on an ongoing basis:
                </p>
                <div style={{ marginBottom: "16px" }}>
                  <SanctionBadge name="OFAC (USA)" />
                  <SanctionBadge name="UN Security Council" />
                  <SanctionBadge name="EU Consolidated List" />
                  <SanctionBadge name="HM Treasury (UK)" />
                  <SanctionBadge name="FATF High-Risk Jurisdictions" />
                  <SanctionBadge name="FinCEN" />
                </div>
                <Ul items={[
                  "Any sanctions list match triggers immediate account suspension and escalation to the Compliance Officer.",
                  "The account remains suspended until the Compliance Officer has completed review and made a determination.",
                  "Where a match is confirmed, the Company fulfils all mandatory reporting obligations to relevant authorities.",
                  "Fees associated with a suspended account due to a sanctions match are not eligible for refund.",
                ]} />
              </>
            )}
          </S>

          <S title={"5. Prohibited Jurisdictions"}>
            {(
              <p>The Company does not provide services to individuals who are residents, nationals, or located in jurisdictions subject to comprehensive US, EU, or UN sanctions, or designated by FATF as high-risk or subject to enhanced monitoring. Registrations from prohibited jurisdictions are automatically declined. Accounts identified as operating from prohibited jurisdictions following registration are suspended without prior notice and without refund of fees paid. The Company reserves the right to update its list of prohibited jurisdictions in line with changes to applicable sanctions law.</p>
            )}
          </S>

          <S title={"6. Source of Funds and Payment Controls"}>
            {(
              <>
                <p style={{ marginBottom: "10px" }}>The following controls apply to all payment operations:</p>
                <Ul items={[
                  "Evaluation fees must be paid exclusively by the registered client from payment instruments held in their own name.",
                  "The Company does not accept payments from third parties on behalf of a client under any circumstances.",
                  "Where source of funds cannot be verified to the Company's satisfaction, the Company may decline the transaction and return funds to their origin.",
                  "All payouts are issued exclusively to a verified account held in the client's name consistent with their KYC identity data.",
                  "Cash, anonymous, or unverified payment method payouts are not available.",
                ]} />
              </>
            )}
          </S>

          <S title={"7. Transaction Monitoring"}>
            {(
              <>
                <p style={{ marginBottom: "10px" }}>The Company employs automated and manual monitoring procedures to identify unusual or suspicious activity. Elevated risk indicators include:</p>
                <Ul items={[
                  "Payment patterns inconsistent with the client's profile or stated source of income;",
                  "Multiple failed payment attempts from different sources;",
                  "Requests to structure or split payments to avoid reporting thresholds;",
                  "Discrepancies between personal details, payment instrument data, and KYC documentation;",
                  "Payout requests to third-party accounts or accounts inconsistent with KYC identity;",
                  "Transactions involving counterparties associated with high-risk jurisdictions.",
                ]} />
              </>
            )}
          </S>

          <S title={"8. Suspicious Activity Reporting (SAR)"}>
            {(
              <p>The Company maintains internal escalation procedures and, where required under applicable law, files Suspicious Activity Reports (SARs) or equivalent disclosures with FinCEN or the relevant competent authority. Reports are filed without notifying the subject of the report (tipping-off prohibition). All personnel and contractors with access to client operations are required to escalate suspected suspicious activity to the Compliance Officer immediately. Failure to do so constitutes a disciplinary violation.</p>
            )}
          </S>

          <S title={"9. Record Retention"}>
            {(
              <p>The Company retains all KYC documentation, transaction records, sanctions screening results, and related correspondence for a minimum period of <strong style={{ color: "#E0E8FF" }}>five (5) years</strong> from the date of the last transaction or account closure, in accordance with BSA and applicable FinCEN record-keeping requirements. Records are maintained in secure, AES-256 encrypted storage and are made available to competent authorities upon lawful request without delay.</p>
            )}
          </S>

          <S title={"10. Staff Training and Awareness"}>
            {(
              <p>All employees and contractors with access to client data, payment operations, or KYC/compliance systems receive mandatory AML/KYC training upon onboarding and at least annually thereafter. The training program covers: recognition of money laundering and terrorist financing indicators; applicable legal obligations under the BSA, OFAC, and FinCEN; internal reporting procedures; use of sanctions screening systems; and consequences of non-compliance including potential criminal liability.</p>
            )}
          </S>

          <S title={"11. Compliance Officer"}>
            {(
              <>
                <p style={{ marginBottom: "12px" }}>The Company has appointed a designated Compliance Officer with the following responsibilities:</p>
                <Ul items={[
                  "Overseeing the implementation and enforcement of this Policy;",
                  "Monitoring regulatory developments in AML/KYC law;",
                  "Conducting periodic internal reviews and compliance audits;",
                  "Managing reporting obligations to FinCEN and OFAC;",
                  "Reviewing account suspensions arising from sanctions screening matches.",
                ]} />
                <div style={{
                  marginTop: "16px", background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px 20px",
                }}>
                  <div style={{ fontSize: "12px", color: "#5A6278", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Contact</div>
                  <a href="mailto:compliance@probcapital.com" style={{ color: "#00D4AA", fontWeight: 600, textDecoration: "none", fontSize: "14px" }}>compliance@probcapital.com</a>
                  <div style={{ fontSize: "12px", color: "#4A5268", marginTop: "4px" }}>Probcapital LLC · 8 The Green, Suite B · Dover, DE 19901 · USA</div>
                </div>
              </>
            )}
          </S>

          <S title={"12. Policy Review and Updates"}>
            {(
              <p>This Policy is reviewed at minimum annually and following any material change in applicable law or operational circumstances. Updates are approved by senior management and promptly communicated to all relevant employees and contractors. The Company reserves the right to amend this Policy at any time without advance client notice where required to maintain compliance with applicable law.</p>
            )}
          </S>

        </div>

        {/* Footer links */}
        <div style={{
          marginTop: "48px", padding: "20px 24px", borderRadius: "14px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "13px", color: "#4A5268", lineHeight: 1.7,
        }}>
          <span>{"Related documents:"}</span>
          {[
            { href: "/terms", label: "Terms of Service" },
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/risk", label: "Risk Disclosure" },
            { href: "/refund", label: "Refund Policy" },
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
