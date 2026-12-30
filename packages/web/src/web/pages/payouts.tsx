import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

export default function PayoutsPage() {
  const { lang, tr } = useLang();
  usePageHead({
    title: "ProbCapital Performance Rewards — How Rewards Work",
    description: "How ProbCapital performance rewards work: up to 90% splits, $50 minimum, processed within 24–48 hours after approval.",
    path: "/payouts",
    lang,
  });
  
  const steps = [
    { n: "01", title: "Open Dashboard", desc: "Log in at app.probcapital.com and go to the Finance section." },
    { n: "02", title: "Select Amount", desc: "Enter the reward amount. Minimum is $50. Maximum is your full accumulated simulated profit share." },
    { n: "03", title: "Choose Method", desc: "USDT (TRC-20 or ERC-20) or Wise, to a wallet or account registered in your name." },
    { n: "04", title: "Receive Reward", desc: "Processed within 24–48 hours after approval." },
  ];

  const splits = [
    { plan: "Standard", split: "80%", freq: "Request anytime", min: "$50" },
    { plan: "Aggressive", split: "90%", freq: "Request anytime", min: "$50" },
    { plan: "Futures", split: "90%", freq: "Request anytime", min: "$50" },
  ];

  return (
    <div style={{ background: "#0F1117", minHeight: "100vh", color: "#F0F2FF" }}>
      <Navbar />
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", color: "#00D4AA", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
            {"Performance Rewards"}
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "16px" }}>
            {"How Performance Rewards Work"}
          </h1>
          <p style={{ color: "#8A8FA8", fontSize: "17px" }}>
            {"Transparent, fast, no hidden fees"}
          </p>
          <div style={{ marginTop: "20px", padding: "14px 22px", borderRadius: "14px", background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.22)", fontSize: "16px", fontWeight: 800, color: "#F0F2FF", lineHeight: 1.5 }}>
            {tr.ts_pair}
          </div>
        </div>

        {/* Splits table */}
        <div style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", overflow: "hidden", marginBottom: "32px" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 style={{ fontSize: "17px", fontWeight: 700, margin: 0 }}>{"Plan Conditions"}</h2>
          </div>
          <div className="pc-scroll-x">
            <table style={{ width: "100%", minWidth: "560px", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {["Plan", "Profit Split", "Frequency", "Minimum"].map(h => (
                    <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", color: "#555A72", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {splits.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < splits.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                    <td style={{ padding: "16px 24px", fontWeight: 600, fontSize: "15px" }}>{row.plan}</td>
                    <td style={{ padding: "16px 24px", color: "#00D4AA", fontWeight: 700, fontSize: "18px" }}>{row.split}</td>
                    <td style={{ padding: "16px 24px", color: "#B0B8D1", fontSize: "15px" }}>{row.freq}</td>
                    <td style={{ padding: "16px 24px", color: "#B0B8D1", fontSize: "15px" }}>{row.min}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payout policy summary */}
        <div style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "24px", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 16px" }}>{tr.pop_h2}</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            {[tr.pop_1, tr.pop_2, tr.pop_3, tr.pop_4, tr.pop_5].map((item) => (
              <li key={item} style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#B0B8D1", fontSize: "14.5px", lineHeight: 1.6 }}>
                <span style={{ color: "#00D4AA", fontWeight: 800, flexShrink: 0 }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "20px" }}>{"How to Request a Reward"}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: "16px", marginBottom: "32px" }}>
          {steps.map((s) => (
            <div key={s.n} style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "24px" }}>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#00D4AA", marginBottom: "12px", lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "8px" }}>{s.title}</div>
              <div style={{ color: "#8A8FA8", fontSize: "14px", lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Methods */}
        <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "20px" }}>{"Reward Payment Methods"}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: "12px" }}>
          {[
            { icon: "₮", name: "USDT (TRC-20)", detail: "TRON network, wallet in your name", time: "24–48 hours after approval" },
            { icon: "₮", name: "USDT (ERC-20)", detail: "Ethereum network, wallet in your name", time: "24–48 hours after approval" },
            { icon: "🏦", name: "Wise", detail: "To an account in your name", time: "24–48 hours after approval" },
          ].map((m) => (
            <div key={m.name} style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "20px" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{m.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>{m.name}</div>
              <div style={{ color: "#8A8FA8", fontSize: "13px", marginBottom: "8px" }}>{m.detail}</div>
              <div style={{ display: "inline-block", padding: "4px 10px", borderRadius: "100px", background: "rgba(34,197,94,0.12)", color: "#22C55E", fontSize: "12px", fontWeight: 600 }}>{m.time}</div>
            </div>
          ))}
        </div>
        {/* Payout Policy */}
        <div style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "24px", marginTop: "40px" }}>
          <h2 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 8px" }}>{"Payout Policy"}</h2>
          <p style={{ color: "#8A8FA8", fontSize: "13px", lineHeight: 1.6, margin: "0 0 20px" }}>
            {"This Payout Policy forms part of the Terms & Conditions and governs performance rewards on Simulated Funded accounts."}
          </p>
          {[
            {
              h: "1. What a performance reward is",
              p: "A performance reward is a payment made by Probcapital LLC from its own operating funds, calculated by reference to the simulated results achieved on your Simulated Funded account at the profit split of your plan. A reward is not trading profit, not investment income, and not a return on a deposit: every account on the platform is a simulation, no client money is held or traded, and simulated balances are fictitious figures used only to measure performance.",
            },
            {
              h: "2. Profit splits",
              p: "Your share of simulated profit is 80% on FX Standard plans, 90% on FX Aggressive plans, and 90% on Futures plans. The split that applies to an account is the split in the plan terms you purchased; if you purchased the 90% profit-split add-on, your split is 90%. The applicable split is applied when your request is created and is shown in the request confirmation.",
            },
            {
              h: "3. Before your first reward",
              p: "No reward is paid until you have: (a) completed identity verification (KYC); (b) provided a completed IRS Form W-9 (U.S. persons) or Form W-8BEN (non-U.S. persons), as applicable; and (c) registered a payout destination in your own name that matches your verification documents. The Company may request additional documents where required for compliance, including source-of-funds checks.",
            },
            {
              h: "4. How to request a reward",
              p: "Requests are made in the client area (Finance section): you enter the amount — the minimum request is $50 and the maximum is your available reward balance; you choose a payout method — USDT (TRC-20), USDT (ERC-20), or Wise — to a wallet or account in your own name; you confirm the request with the one-time code we email you, which is tied to the amount and destination you entered (changing either requires a new code); and your request then enters the compliance review described in Section 5. Approved requests are paid to the destination you confirmed. Payment-provider fees and currency-conversion charges, where any, are those of the third-party provider.",
            },
            {
              h: "5. Review of requests",
              p: "Every request is reviewed against the Terms & Conditions and the Trading Rules before payment. A request may be declined, reduced, or deferred where: any provision of the Terms or the Trading Rules has been breached, whether or not the breach was detected in real time; results were produced by prohibited strategies or by activity inconsistent with genuine, independent, risk-managed trading; identity, tax, or verification requirements are incomplete; or a payment dispute or chargeback involving you is open.",
            },
            {
              h: "6. Stage progression",
              p: "Progression from an Evaluation to a Simulated Funded account is granted at the Company's sole discretion following a compliance review; reaching a profit target alone does not create an entitlement to progress. This Policy governs reward requests once you hold a Simulated Funded account.",
            },
            {
              h: "7. Status and taxes",
              p: "Participants act as independent contractors; nothing in the programme creates an employment, agency, or partnership relationship with Probcapital LLC. For U.S. persons, rewards are reported on IRS Form 1099-NEC where required by law. Non-U.S. persons are responsible for reporting rewards under the laws of their own jurisdiction. You are solely responsible for any taxes arising from rewards you receive, and ProbCapital does not provide tax advice.",
            },
          ].map((s) => (
            <div key={s.h} style={{ marginBottom: "18px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 6px", color: "#F0F2FF" }}>{s.h}</h3>
              <p style={{ color: "#B0B8D1", fontSize: "14.5px", lineHeight: 1.7, margin: 0 }}>{s.p}</p>
            </div>
          ))}
        </div>

        {/* Operating funds disclaimer */}
        <div style={{
          marginTop: "40px", background: "rgba(255,160,60,0.04)",
          border: "1px solid rgba(255,160,60,0.15)", borderRadius: "16px",
          padding: "24px 28px",
        }}>
          <div style={{ fontSize: "10px", color: "#FFA03C", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px" }}>
            ⚠️ &nbsp;{"Important Reward Disclosure"}
          </div>
          <p style={{ color: "#C8BEA8", fontSize: "13.5px", lineHeight: 1.85, margin: 0 }}>
            {"All performance rewards are discretionary payments made by Probcapital LLC from its own operating funds. They do not constitute investment returns, securities income, or any form of guaranteed earnings. Rewards are subject to successful completion of all required evaluation phases, KYC identity verification, compliance with all trading rules, and no outstanding account violations. Rewards may be subject to caps, minimum thresholds, review periods, and conditions set out in the Trading Rules and evaluation program agreement. ProbCapital reserves the right to conduct additional review before processing any reward request. Past evaluation performance does not guarantee future rewards."}
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
