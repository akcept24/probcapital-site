import { useLang } from "../i18n/LangContext";

const labels = {
  en: {
    badge: "No Fairy Tales",
    h2_1: "Don't Trust",
    h2_2: "Screenshots.",
    sub: "Any firm can post payout screenshots and trader stories. We would rather you tested the product itself — the trial is free.",
    cards: [
      { icon: "🎁", t: "Free $25K Trial First", d: "A full-size $25,000 evaluation account for 14 days. No card, no payment, no catch — judge the platform before spending a cent. Free 25K trial runs on FX evaluation rules; paid futures plans use different targets and rules." },
      { icon: "📜", t: "Rules Before Money", d: "Drawdown, daily loss, targets, reward schedule — published in full on this site before checkout, not after a dispute." },
      { icon: "🖥️", t: "Our Own Terminal", d: "ProbTrader is built in-house for this program. The tool you are judged on is the tool we control." },
      { icon: "1️⃣", t: "One Fee. Once.", d: "On FX challenges: one fee, once. No subscriptions and no monthly platform fees." },
      { icon: "↩️", t: "One Free Re-Take", d: "On Aggressive plans, fail an evaluation and your first retry is on us, under the published program terms." },
      { icon: "🔍", t: "Simulated — and We Say So", d: "Accounts are simulated trading environments, disclosed everywhere on this site. Performance rewards are paid by Probcapital LLC from its own funds." },
    ],
    note: "Individual results vary significantly. Past performance is not indicative of future results. All trading environments are simulations.",
  },
  
};

export default function Testimonials() {
  const { lang } = useLang();
  const l = labels[lang];

  return (
    <section style={{ paddingTop: "clamp(88px, 11vw, 140px)", paddingBottom: "clamp(88px, 11vw, 140px)" }} className="px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-[12px] font-semibold uppercase tracking-widest"
            style={{ background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)", color: "#00D4AA" }}>
            {l.badge}
          </div>
          <h2 className="font-display mb-4" style={{ fontWeight: 800, fontSize: "clamp(34px, 4.6vw, 64px)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {l.h2_1}{" "}<span className="gold-text">{l.h2_2}</span>
          </h2>
          <p className="leading-[1.65] text-[#8A8FA8] max-w-[640px] mx-auto text-[17px]">{l.sub}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {l.cards.map((c, i) => (
            <div key={i} className="p-6 rounded-2xl transition-all duration-300"
              style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
              <div className="text-[22px] mb-4">{c.icon}</div>
              <div className="text-[15px] font-bold text-[#F0F2FF] mb-2">{c.t}</div>
              <p className="text-[14px] text-[#8A8FA8] leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-[#454A5E] mt-8 max-w-[700px] mx-auto leading-relaxed">
          {l.note}
        </p>
      </div>
    </section>
  );
}
