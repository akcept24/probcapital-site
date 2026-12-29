import { useLang } from "../i18n/LangContext";
import { TRIAL_SIGNUP_URL } from "../lib/links";

import { ClipboardCheck, ShieldCheck, ChartNoAxesCombined, Layers3 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionIcon } from "./SectionIcon";

const icons = [ClipboardCheck, ShieldCheck, ChartNoAxesCombined, Layers3];

export default function HowItWorks() {
  const { lang } = useLang();
  const ru = lang === "ru";

  const badge = ru ? "Программа масштабирования" : "Scaling Program";
  const h2_1 = ru ? "Ваш путь к" : "Your Path to";
  const h2_2 = ru ? "масштабируемому симулированному счёту" : "a Scaled Simulated Account";
  const sub = ru
    ? "Четыре этапа от первичной оценки до масштабируемого симулированного финансируемого счёта."
    : "Four structured stages from initial evaluation to a scaled simulated funded-stage account.";

  const steps = ru
    ? [
        {
          num: "01",
          tag: "Этап 1",
          title: "Оценка навыков",
          desc: "Торгуйте в симулированной среде, отражающей реальные рыночные условия. Докажите свою стратегию при соблюдении дисциплины риска: дневная просадка −5%, максимальная −10%, цель прибыли +10%.",
          highlight: "Без ограничений по времени",
        },
        {
          num: "02",
          tag: "Этап 2",
          title: "Верификация результатов",
          desc: "Подтвердите последовательность на второй фазе с целью +5%. Наш аналитический модуль проверяет соответствие риск-параметров перед допуском к финансированию.",
          highlight: "Анализ в реальном времени",
        },
        {
          num: "03",
          tag: "Этап 3",
          title: "Масштабирование капитала",
          desc: "Прошли верификацию — получайте финансируемый симулированный счёт. Масштабирование — только после ручной проверки: +10% чистой прибыли может дать +25% к размеру счёта, не чаще раза в 30 дней, вплоть до $2 000 000.",
          highlight: "+25% за одобренный цикл +10%",
        },
        {
          num: "04",
          tag: "Потолок",
          title: "Потолок масштабирования",
          desc: "Финансируемые счета могут вырасти до $2 000 000 по программе масштабирования. Каждое увеличение — только вручную, после проверок KYC, правил торговли и злоупотреблений; автоматически размер счёта не растёт.",
          highlight: "До $2 000 000",
        },
      ]
    : [
        {
          num: "01",
          tag: "Phase 1",
          title: "Skill Evaluation",
          desc: "Trade in a simulated environment that mirrors live market conditions. Prove your strategy under real risk discipline: −5% daily drawdown, −10% max drawdown, +10% profit target.",
          highlight: "No time limit",
        },
        {
          num: "02",
          tag: "Phase 2",
          title: "Performance Verification",
          desc: "Confirm consistency in the second phase with a +5% profit target. Our analytics module verifies risk parameter compliance before granting Simulated Funded access.",
          highlight: "Real-time analytics review",
        },
        {
          num: "03",
          tag: "Phase 3",
          title: "Capital Scaling",
          desc: "Pass verification — receive your Simulated Funded account. Scaling is reviewed manually: +10% net profit can earn a +25% account increase, at most once per 30 days, up to $2,000,000.",
          highlight: "+25% per approved +10% cycle",
        },
        {
          num: "04",
          tag: "Cap",
          title: "Scaling Cap",
          desc: "Simulated Funded accounts can grow up to $2,000,000 through the scaling program. Every increase is manual — KYC, trading-rules and abuse checks — never automatic.",
          highlight: "Up to $2,000,000",
        },
      ];

  return (
    <section id="how-it-works" style={{ padding: "clamp(88px, 11vw, 140px) 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 999, marginBottom: 20,
            background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)",
            color: "#00D4AA", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.12em", textTransform: "uppercase",
          }}>
            {badge}
          </div>
          <h2 className="font-display" style={{
            fontSize: "clamp(34px, 4.6vw, 64px)", fontWeight: 800,
            letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 16,
            color: "#F0F4FF", overflowWrap: "break-word",
          }}>
            {h2_1}{" "}
            <span style={{ background: "linear-gradient(135deg, #00D4AA, #00B8E6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {h2_2}
            </span>
          </h2>
          <p style={{ color: "#9098B8", maxWidth: "640px", margin: "0 auto", fontSize: "17px", lineHeight: 1.65 }}>
            {sub}
          </p>
        </div>

        {/* Steps grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 20,
          position: "relative",
        }}>
          {/* Connector line removed */}

          {steps.map((step, i) => (
            <StepCard key={i} step={step} icon={icons[i]} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <a
            href={TRIAL_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "14px 32px", borderRadius: 999,
              background: "linear-gradient(135deg, #00D4AA, #00B8E6)",
              color: "#04080F", fontSize: 14, fontWeight: 700,
              textDecoration: "none", boxShadow: "0 4px 24px rgba(0,212,170,0.3)",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.88"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
          >
            {ru ? "Начать оценку →" : "Start Evaluation →"}
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, icon }: { step: any; icon: LucideIcon }) {
  return (
    <div
      style={{
        position: "relative", padding: "28px 24px", borderRadius: 20,
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        transition: "border-color 0.25s, box-shadow 0.25s",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.35)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,212,170,0.07)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Step tag + number */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{
          padding: "3px 10px", borderRadius: 999,
          background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.2)",
          fontSize: 11, fontWeight: 700, color: "#00D4AA", letterSpacing: "0.06em",
        }}>
          {step.tag}
        </div>
        <span style={{ fontSize: 36, fontWeight: 900, color: "rgba(255,255,255,0.04)", lineHeight: 1, letterSpacing: "-0.04em" }}>
          {step.num}
        </span>
      </div>

      <div style={{ marginBottom: 18 }}><SectionIcon icon={icon} /></div>

      {/* Title */}
      <h3 style={{ fontSize: 17, fontWeight: 700, color: "#F0F4FF", marginBottom: 10, lineHeight: 1.3 }}>
        {step.title}
      </h3>

      {/* Description */}
      <p style={{ fontSize: 13.5, color: "#9098B8", lineHeight: 1.7, marginBottom: 18 }}>
        {step.desc}
      </p>

      {/* Highlight pill */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "4px 12px", borderRadius: 999,
        background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.15)",
        fontSize: 12, fontWeight: 600, color: "#00D4AA",
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00D4AA", display: "inline-block" }} />
        {step.highlight}
      </div>
    </div>
  );
}
