import { useLang } from "../i18n/LangContext";
import { FREE_TRIAL_URL } from "../lib/links";

const labels = {
  en: {
    badge: "How Rewards Work",
    h2_1: "From Profit",
    h2_2: "to Reward.",
    sub: "Four steps — every one of them visible in your dashboard, and every rule published before you start.",
    steps: [
      { n: "01", t: "Pass the Evaluation", d: "Reach the profit target inside the drawdown rules — 10% target, 10% max drawdown, 5% daily loss on Standard." },
      { n: "02", t: "Request in the Dashboard", d: "One request in your account: the amount and a payment method registered in your name." },
      { n: "03", t: "Compliance Check", d: "Rule compliance and KYC identity verification — the same checks described in the Terms, no surprises after the fact." },
      { n: "04", t: "Receive Your Reward", d: "Reward requests anytime on every plan; each request is reviewed by our team, and approved rewards are sent by your chosen method. Your evaluation fee rebate lands with your first approved reward." },
    ],
    stripBig: "Up to 90%",
    stripText: "of your performance is yours — the split depends on your plan and is fixed before you start",
    cta: "Start Free Trial →",
  },
  
};

export default function PayoutProof() {
  const { lang } = useLang();
  const l = labels[lang];

  return (
    <section style={{ paddingTop: "clamp(88px, 11vw, 140px)", paddingBottom: "clamp(88px, 11vw, 140px)" }} className="px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-[12px] font-semibold uppercase tracking-widest"
            style={{ background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)", color: "#00D4AA" }}>
            {l.badge}
          </div>
          <h2 className="font-display mb-4" style={{ fontWeight: 800, fontSize: "clamp(34px, 4.6vw, 64px)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {l.h2_1} <span className="gold-text">{l.h2_2}</span>
          </h2>
          <p className="text-[#8A8FA8] max-w-[640px] mx-auto text-[17px] leading-[1.65]">{l.sub}</p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {l.steps.map((s) => (
            <div key={s.n} className="rounded-2xl p-6"
              style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="font-black gold-text mb-3" style={{ fontSize: "30px", letterSpacing: "-0.02em" }}>{s.n}</div>
              <div className="text-[15px] font-bold text-[#F0F2FF] mb-2">{s.t}</div>
              <p className="text-[13px] text-[#8A8FA8] leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        {/* Split strip */}
        <div className="rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-6 mt-12"
          style={{ background: "rgba(0,212,170,0.05)", border: "1px solid rgba(0,212,170,0.15)" }}>
          <div className="flex items-center gap-4">
            <div className="text-[40px] font-black gold-text" style={{ letterSpacing: "-0.03em" }}>{l.stripBig}</div>
            <div className="text-[15px] text-[#8A8FA8] max-w-[340px] leading-snug">{l.stripText}</div>
          </div>
          <a href={FREE_TRIAL_URL} target="_blank" rel="noopener noreferrer"
            className="gold-gradient text-[#0F1117] text-[15px] font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap"
            style={{ boxShadow: "0 4px 20px rgba(0,212,170,0.25)" }}>
            {l.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
