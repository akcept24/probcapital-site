import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

const sectionsEn = [
  {
    title: "1. Data Controller",
    text: `Probcapital LLC ("Company", "we", "us") is a Limited Liability Company registered in the State of Delaware, USA (File #10541343), with registered address at 8 The Green, Suite B, Dover, DE 19901. The Company is the data controller responsible for the processing of your personal data collected through probcapital.com and associated services. For all privacy-related inquiries, please contact: privacy@probcapital.com.`,
  },
  {
    title: "2. Personal Data We Collect",
    text: `We collect and process the following categories of personal data: (a) Identity data: full name, date of birth, nationality, government-issued identification document, tax identification number (for example SSN, ITIN, or EIN where applicable); (b) Contact data: email address, phone number, country of residence; (c) Financial data: payment method details, transaction history, payout information, tax documentation (for example IRS Forms W-9/W-8); (d) Technical data: IP address, browser type, operating system, device identifiers, cookies and similar tracking technologies; (e) Usage data: pages visited, features used, session duration, click-through patterns; (f) Trading data: all trading activity, account performance metrics, evaluation results.`,
  },
  {
    title: "3. Legal Basis for Processing",
    text: `We process your personal data on the following legal bases: (a) Performance of a contract — processing necessary to provide the Service, process payments, and facilitate payouts; (b) Legal obligation — processing required by applicable AML/CFT, tax, and regulatory laws; (c) Legitimate interests — improving our services, preventing fraud, and ensuring platform security; (d) Consent — for marketing communications, where such consent is required by applicable law. You may withdraw consent at any time without affecting the lawfulness of prior processing.`,
  },
  {
    title: "4. How We Use Your Data",
    text: `Your personal data is used for the following purposes: (a) creating and maintaining your account; (b) processing evaluation fees and performance-based compensation; (c) verifying your identity in compliance with KYC/AML requirements; (d) providing customer support and responding to inquiries; (e) detecting, preventing, and investigating fraud and rule violations; (f) sending service-related communications, including policy updates and payout notifications; (g) analysing platform usage to improve functionality and user experience; (h) complying with applicable legal and regulatory obligations; (i) calculating and processing performance-based rewards and fulfilling tax reporting obligations.`,
  },
  {
    title: "5. Data Sharing and Third Parties",
    text: `We do not sell, rent, or trade your personal data to third parties for marketing purposes. We may share your data with: (a) payment processors and financial institutions for transaction processing (see Section 13 for the full sub-processor list); (b) identity verification (KYC) service providers; (c) cloud hosting and infrastructure providers operating under strict data processing agreements; (d) regulatory, law enforcement, or governmental authorities when required by law or to protect our legal rights; (e) professional advisers including lawyers, auditors, and accountants under obligations of confidentiality. All third-party processors are contractually bound to handle your data in accordance with applicable data protection laws.`,
  },
  {
    title: "6. International Data Transfers",
    text: `Your data may be transferred to and processed in countries outside your jurisdiction. Where such transfers occur, we ensure appropriate safeguards are in place, including standard contractual clauses approved by relevant data protection authorities, or reliance on adequacy decisions where applicable.`,
  },
  {
    title: "7. Data Retention",
    text: `We retain your personal data for as long as necessary to fulfil the purposes for which it was collected, including: (a) account data — for the duration of the account and 5 years thereafter; (b) financial and transaction data — 7 years in accordance with applicable financial record-keeping obligations; (c) identity verification data — as required by AML/CFT regulations; (d) technical and usage data — up to 24 months. Upon expiry of the applicable retention period, data is securely deleted or anonymised.`,
  },
  {
    title: "8. Your Rights",
    text: `Subject to applicable law, you have the following rights regarding your personal data: (a) Right of access — to obtain a copy of the personal data we hold about you; (b) Right to rectification — to correct inaccurate or incomplete data; (c) Right to erasure — to request deletion of your data where no legitimate basis exists for continued processing; (d) Right to restriction — to restrict processing in certain circumstances; (e) Right to data portability — to receive your data in a structured, machine-readable format; (f) Right to object — to object to processing based on legitimate interests; (g) Right to withdraw consent — where processing is based on consent. To exercise any of these rights, contact privacy@probcapital.com. We will respond within 30 days.`,
  },
  {
    title: "9. Cookies",
    text: `We use cookies and similar technologies to operate and improve the Service. Strictly necessary cookies are required for the website to function and cannot be disabled. Analytical and performance cookies help us understand how users interact with the platform; these are only set with your consent where required by applicable law, and may be disabled at any time via your browser settings. We do not use third-party advertising or behavioural tracking cookies. On this website, our analytics tool is not loaded at all until you click "Accept" in the cookie banner shown on your first visit; if you decline, no analytics is loaded and only strictly necessary storage is used.`,
  },
  {
    title: "10. Security",
    text: `We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration, or destruction. These include TLS/SSL encryption for data in transit, access controls, regular security assessments, and staff confidentiality obligations. No method of transmission over the internet is 100% secure; however, we are committed to maintaining industry-standard protections.`,
  },
  {
    title: "11. Changes to This Policy",
    text: `We may update this Privacy Policy periodically. Material changes will be communicated to registered users via email or a prominent notice on the website. The updated policy will indicate the date of the most recent revision. Continued use of the Service after changes take effect constitutes acceptance.`,
  },
  {
    title: "12. Contact",
    text: `For privacy-related questions, data subject requests, or complaints, contact our Data Protection Officer at: privacy@probcapital.com`,
  },
  {
    title: "13. Third-Party Sub-Processors",
    text: `The following third-party service providers may process your personal data on our behalf under data processing agreements. This list may be updated as our service providers change.

— OneDollarStats (website analytics): processes page-view data — pages visited, referrer and UTM parameters — only if you accept analytics in the cookie banner; it is not loaded before your consent, and you can withdraw consent at any time by clearing this site's data in your browser and declining the banner on your next visit.

— Other providers (for example identity verification, cloud hosting and platform analytics vendors) process data only under written data processing agreements and only for the purposes described in this policy.

Where any sub-processor is located outside your jurisdiction, appropriate safeguards (including standard contractual clauses) are in place. For an up-to-date list, contact privacy@probcapital.com.`,
  },
  {
    title: "14. California Privacy Rights (CCPA/CPRA)",
    text: `If you are a California resident, you have the following additional rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA):

(a) Right to Know: you may request disclosure of the categories and specific pieces of personal information we have collected about you, the categories of sources, our business purposes, and the categories of third parties with whom we share data.

(b) Right to Delete: you may request deletion of your personal information, subject to certain exceptions.

(c) Right to Correct: you may request correction of inaccurate personal information we hold about you.

(d) Right to Opt Out of Sale or Sharing: we do not sell or share your personal information for cross-context behavioural advertising as defined by the CPRA.

(e) Right to Limit Use of Sensitive Personal Information: we only use sensitive personal information (such as identity documents) to the extent necessary to provide the Service and comply with legal obligations.

(f) Right to Non-Discrimination: we will not discriminate against you for exercising any of your CCPA/CPRA rights.

To exercise your California privacy rights, contact: privacy@probcapital.com. We will respond to verifiable requests within 45 days as required by law.`,
  }
];


export default function PrivacyPage() {
  const { lang } = useLang();
  usePageHead({
    title: "Privacy Policy — ProbCapital",
    description: "ProbCapital Privacy Policy: how we handle your data.",
    path: "/privacy",
    lang,
  });
    const sections = sectionsEn;

  return (
    <div style={{ background: "#0F1117", minHeight: "100vh", color: "#F0F2FF" }}>
      <Navbar />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", color: "#00D4AA", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
            {"Legal"}
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "12px" }}>
            {"Privacy Policy"}
          </h1>
          <p style={{ color: "#555A72", fontSize: "14px" }}>{"Last updated: September 2026"}</p>
        </div>

        {/* Entity block */}
        <div style={{
          background: "linear-gradient(135deg, rgba(0,212,170,0.05) 0%, rgba(0,150,255,0.03) 100%)",
          border: "1px solid rgba(0,212,170,0.15)", borderRadius: "16px",
          padding: "20px 24px", marginBottom: "40px",
        }}>
          <div style={{ fontSize: "10px", color: "#00D4AA", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            {"Legal Entity — Data Controller"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "14px" }}>
            {[
              { l: "Company", v: "Probcapital LLC" },
              { l: "State", v: "Delaware, USA" },
              { l: "File Number", v: "#10541343" },
              { l: "Registered Office", v: "8 The Green, Suite B, Dover, DE 19901" },
            ].map(item => (
              <div key={item.l}>
                <div style={{ fontSize: "10px", color: "#5A6278", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{item.l}</div>
                <div style={{ fontSize: "13px", color: "#D0D8F0", fontWeight: 600 }}>{item.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {sections.map((s) => {
            const isCCPA = s.title.startsWith("14.");
            return (
              <div key={s.title} id={isCCPA ? "ccpa" : undefined} style={{ borderLeft: "2px solid rgba(0,212,170,0.25)", paddingLeft: "20px" }}>
                <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#00D4AA", marginBottom: "10px" }}>{s.title}</h2>
                <p style={{ color: "#B0B8D1", fontSize: "15px", lineHeight: 1.85, margin: 0, whiteSpace: "pre-line" }}>{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
