import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

const faqs = [
  {
    category: "Getting Started",
    
    items: [
      { q: "How do I start an evaluation?",  a: "Register on app.probcapital.com, choose your account size and evaluation plan, complete payment, and receive your login credentials within minutes.",  },
      { q: "What trading platforms are supported?",  a: "Trading runs on ProbTrader, our in-house web terminal, in your browser — no MetaTrader account or download is required.",  },
      { q: "What instruments can I trade?",  a: "The simulation environment supports Forex pairs, indices, commodities, and metals. All major and minor pairs are available within the evaluation software.",  },
    ],
  },
  {
    category: "Evaluation Rules",
    
    items: [
      { q: "What is the profit target for Phase 1?",  a: "Standard plan: 10% (Phase 1) / 5% (Phase 2). Aggressive plan: 10% (Phase 1) / 5% (Phase 2).",  },
      { q: "Is there a minimum trading days requirement?",  a: "Standard plan requires a minimum of 5 trading days. Aggressive plan has no minimum days requirement.",  },
      { q: "What happens if I breach a rule?",  a: "If you breach a drawdown rule, your evaluation account will be closed. On Aggressive plans, you get 1 free re-take on your first attempt.",  },
    ],
  },
  {
    category: "Rewards",
    
    items: [
      { q: "How do I request a performance reward?",  a: "Log in to your dashboard, go to the Finance section, and request a performance reward with the amount and your payment details. Every request is reviewed by our team, and approved rewards are sent by the method you selected.",  },
      { q: "What reward payment methods are available?",  a: "Approved performance-based rewards are sent in USDT (TRC-20 or ERC-20) or via Wise, to a wallet or account registered in your name. All rewards require completed KYC verification.",  },
      { q: "How is performance-based compensation calculated?",  a: "Performance-based compensation is paid by Probcapital LLC from its own operating funds based on your Evaluation Process metrics. The applicable rate depends on your selected evaluation plan.",  },
    ],
  },
];

export default function HelpPage() {
  const { lang } = useLang();
  usePageHead({
    title: "Help Center — ProbCapital",
    description: "Answers to common questions about ProbCapital challenges, rewards and rules.",
    path: "/help",
    lang,
  });
  
  return (
    <div style={{ background: "#0F1117", minHeight: "100vh", color: "#F0F2FF" }}>
      <Navbar />
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", color: "#00D4AA", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
            {"Support"}
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "16px" }}>
            {"Help Center"}
          </h1>
          <p style={{ color: "#8A8FA8", fontSize: "17px" }}>
            {"Answers to frequently asked questions"}
          </p>
        </div>

        {faqs.map((section) => (
          <div key={section.category} style={{ marginBottom: "48px" }}>
            <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#00D4AA", marginBottom: "20px" }}>
              {section.category}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {section.items.map((item, i) => (
                <div key={i} style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "24px" }}>
                  <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "10px", color: "#F0F2FF" }}>
                    {item.q}
                  </div>
                  <div style={{ color: "#8A8FA8", fontSize: "15px", lineHeight: 1.7 }}>
                    {item.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.25)", borderRadius: "20px", padding: "32px", textAlign: "center", marginTop: "32px" }}>
          <div style={{ fontSize: "24px", marginBottom: "12px" }}>💬</div>
          <div style={{ fontWeight: 700, fontSize: "18px", marginBottom: "8px" }}>
            {"Didn't find your answer?"}
          </div>
          <div style={{ color: "#8A8FA8", marginBottom: "20px" }}>
            {"Our support team is always here to help"}
          </div>
          <a href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "12px 28px", borderRadius: "50px", background: "#00D4AA", color: "#0a0e17", fontWeight: 700, fontSize: "15px", textDecoration: "none" }}>
            {"Contact Us"}
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}
