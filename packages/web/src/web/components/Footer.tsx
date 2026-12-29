import { useLang } from "../i18n/LangContext";
import { FREE_TRIAL_URL } from "../lib/links";
import { Instagram, Send } from "lucide-react";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/probcapital", Icon: Instagram },
  { label: "Telegram", href: "https://t.me/probcapital_support_bot", Icon: Send },
];

export default function Footer() {
  const { tr, lang } = useLang();
  
  const groups = [
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Help Center", href: "/help" },
        { label: "Contact Us", href: "/contact" },
        { label: "Trading Rules", href: "/rules" },
      ],
    },
    {
      title: "Program",
      items: [
        { label: "Challenges", href: "/#challenges" },
        { label: "Pricing", href: "/pricing" },
        { label: "Futures", href: "/futures" },
        { label: "Scaling", href: "/scaling" },
        { label: "Features", href: "/#features" },
        { label: "Rewards", href: "/payouts" },
        { label: "FAQ", href: "/#faq" },
        { label: "Free Trial", href: FREE_TRIAL_URL },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Terms of Service", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Refund Policy", href: "/refund" },
        { label: "Risk Disclosure", href: "/risk" },
        { label: "AML Policy", href: "/aml" },
        { label: "Do Not Sell or Share My Personal Information", href: "/privacy#ccpa" },
      ],
    },
  ];

  return (
    <footer className="pc-footer" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "56px", paddingBottom: "32px", paddingLeft: "24px", paddingRight: "24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Top grid: brand + columns */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "40px", marginBottom: "48px" }}>

          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <img src="/logo.png" alt="ProbCapital" style={{ width: "36px", height: "36px", borderRadius: "10px", objectFit: "cover" }} />
              <span style={{ fontWeight: 700, fontSize: "17px" }}>
                <span className="gold-text">Prob</span>
                <span style={{ color: "#F0F2FF" }}>Capital</span>
              </span>
            </div>
            <p style={{ fontSize: "13px", color: "#9098B8", lineHeight: 1.7, maxWidth: "200px", margin: "0 0 20px" }}>
              {"Institutional-grade skill assessment software for professional traders."}
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: "10px" }}>
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href === "#" ? undefined : "_blank"}
                  rel={href === "#" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  style={{
                    width: "34px", height: "34px", borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#9098B8", transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = "#00D4AA"; el.style.borderColor = "rgba(0,212,170,0.35)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = "#9098B8"; el.style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {groups.map((g) => (
            <div key={g.title}>
              <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#9098B8", marginBottom: "16px" }}>
                {g.title}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {g.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}
                      style={{ fontSize: "13px", color: "#A8AEBE", textDecoration: "none", transition: "color 0.15s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#F0F2FF"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#A8AEBE"; }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legitimacy Q&A */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px", marginBottom: "16px",
        }}>
          {[
            {
              q: "Who operates ProbCapital?",
              a: "ProbCapital is operated by Probcapital LLC, a company registered in the State of Delaware, USA — 8 The Green, Suite B, Dover, DE 19901. Questions about the service: support@probcapital.com.",
            },
            {
              q: "Is ProbCapital a broker?",
              a: "No. Probcapital LLC is a software and education company. We do not accept deposits, hold client funds, execute trades in live markets, or provide investment advice.",
            },
            {
              q: "What is the simulated environment?",
              a: "All accounts run on our own simulation software using live market data. No real capital is traded. Performance rewards are discretionary payments by Probcapital LLC from its own operating funds, based on simulated evaluation results.",
            },
          ].map((item) => (
            <div key={item.q} style={{
              padding: "18px 20px", borderRadius: "14px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              fontSize: "12.5px", color: "#9098B8", lineHeight: 1.75,
            }}>
              <strong style={{ color: "#B0B4C8", display: "block", marginBottom: "6px", fontSize: "13px" }}>
                {item.q}
              </strong>
              {item.a}
            </div>
          ))}
        </div>

        {/* Mandatory legal disclaimer */}
        <div style={{
          padding: "20px 24px", borderRadius: "14px", marginBottom: "16px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          fontSize: "12px", color: "#9098B8", lineHeight: 1.75,
        }}>
          <strong style={{ color: "#B0B4C8", display: "block", marginBottom: "6px" }}>
            {"Important Disclosure"}
          </strong>
          {"Probcapital LLC provides Skill Evaluation Software and Educational Trading Simulation services. Probcapital LLC is NOT a financial broker, NOT a registered investment adviser, NOT an investment firm, and does NOT accept client deposits for investment or trading purposes. All evaluation environments are proprietary software simulations using real-time market data feeds — no real capital is deployed in financial markets on behalf of users. Performance-based compensation is paid by Probcapital LLC from its own operating funds based solely on Evaluation Process metrics. Past simulation performance does not indicate future results. Participation fees are non-refundable once the service is rendered. Please read our Terms of Service, Refund Policy, and Risk Disclosure in full before participating."}
        </div>

        {/* Simulated / hypothetical performance disclosure (CFTC Rule 4.41 style) */}
        <div style={{
          padding: "20px 24px", borderRadius: "14px", marginBottom: "16px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          fontSize: "12px", color: "#9098B8", lineHeight: 1.75,
        }}>
          <strong style={{ color: "#B0B4C8", display: "block", marginBottom: "6px" }}>
            {"Simulated (Hypothetical) Performance Disclosure"}
          </strong>
          {"All trading on ProbCapital takes place in a simulated environment. Hypothetical and simulated performance results have certain inherent limitations. Unlike the results shown in an actual performance record, simulated results do not represent actual trading. Because the trades have not actually been executed, the results may have under- or over-compensated for the impact, if any, of certain market factors, such as lack of liquidity. Simulated trading programs in general are also subject to the fact that they are designed with the benefit of hindsight. No representation is being made that any account will or is likely to achieve profits or losses similar to those shown. The trading is simulated; performance rewards, when approved under the reward rules, are discretionary payments by Probcapital LLC based on simulated results — they are not profits from live-market trading."}
        </div>

        {/* Testimonial disclaimer */}
        <div style={{
          padding: "20px 24px", borderRadius: "14px", marginBottom: "16px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          fontSize: "12px", color: "#9098B8", lineHeight: 1.75,
        }}>
          <strong style={{ color: "#B0B4C8", display: "block", marginBottom: "6px" }}>
            {"Testimonials"}
          </strong>
          {"Testimonials appearing on this website may not be representative of the experience of other clients or customers and are not a guarantee of future performance or success. Results are not typical: most evaluations are not completed, and passing an evaluation is difficult."}
        </div>

        {/* Delaware entity block */}
        <div style={{
          padding: "16px 24px", borderRadius: "14px", marginBottom: "28px",
          background: "rgba(0,212,170,0.03)", border: "1px solid rgba(0,212,170,0.1)",
          fontSize: "11px", color: "#5A6880", lineHeight: 1.7,
        }}>
          <strong style={{ color: "#7A8499" }}>Probcapital LLC</strong>
          {" · Registered in the State of Delaware, USA · File #10541343 · Registered Office: 8 The Green, Suite B, Dover, DE 19901"}
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px",
        }}>
          <div style={{ fontSize: "12px", color: "#9098B8" }}>
            {`© ${new Date().getFullYear()} Probcapital LLC. All rights reserved.`}
          </div>
          {/* Right padding keeps these links clear of the fixed LiveChat
              bubble (bottom-6/right-6, 56px wide → 80px zone) at max scroll
              on desktop; on mobile the styles.css .pc-footer rule adds
              bottom room instead. Without it the bubble covers the end of
              "Do Not Sell My Info" (QA finding, 2026-12-21). */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: "12px", paddingRight: "88px" }}>
            {[
              { label: "Terms", href: "/terms" },
              { label: "Privacy", href: "/privacy" },
              { label: "Refund", href: "/refund" },
              { label: "Risk", href: "/risk" },
              { label: "Do Not Sell My Info", href: "/privacy#ccpa" },
            ].map(l => (
              <a key={l.href} href={l.href}
                style={{ color: "#9098B8", textDecoration: "none", transition: "color 0.15s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#A8AEBE"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#9098B8"; }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
