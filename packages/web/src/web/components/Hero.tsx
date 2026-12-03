import { ArrowRight, ChartCandlestick, ShieldCheck } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { TRIAL_SIGNUP_URL, FREE_TRIAL_URL } from "../lib/links";

const candles = [
  [33, 132, 109, 151, 92], [59, 109, 116, 137, 99], [85, 116, 95, 129, 81],
  [111, 95, 77, 114, 67], [137, 77, 89, 105, 62], [163, 89, 65, 98, 52],
  [189, 65, 79, 98, 54], [215, 79, 96, 114, 68], [241, 96, 79, 106, 60],
  [267, 79, 62, 92, 44], [293, 62, 49, 77, 31], [319, 49, 64, 80, 38],
  [345, 64, 55, 82, 43], [371, 55, 44, 69, 27],
];

export default function Hero() {
  const { lang } = useLang();
  const ru = lang === "ru";

  return (
    <section className="hero-shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">{ru ? "Оценка торговых навыков" : "Trader skill evaluation"}</p>
          <h1 className="font-display hero-title">
            {ru ? "Докажите торговую дисциплину." : "Prove your trading discipline."}
            <span>{ru ? "Торгуйте на симулированном счёте." : "Trade on a simulated account."}</span>
          </h1>
          <p className="hero-desc">
            {ru
              ? <>Пройдите оценку, чтобы получить доступ к симулированному счёту до <strong>$400,000</strong> и до <strong>90%</strong> одобренных выплат по условиям выбранного плана.</>
              : <>Pass an evaluation to qualify for a simulated account of up to <strong>$400,000</strong> and keep up to <strong>90%</strong> of approved performance payouts, depending on your plan.</>}
          </p>
          <div className="hero-actions">
            <a className="hero-main-action" href={FREE_TRIAL_URL}>
              {ru ? "Бесплатный триал на 14 дней" : "Start a free 14-day trial"} <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a className="hero-secondary-action" href={TRIAL_SIGNUP_URL}>
              {ru ? "Посмотреть тарифы" : "View evaluation plans"}
            </a>
          </div>
          <p className="hero-note">
            {ru
              ? "Бесплатный счёт $25K по правилам FX, без карты. У платных планов Futures другие цели и правила."
              : "Free $25K trial under FX rules, with no card required. Paid Futures plans use different targets and rules."}
          </p>
        </div>
        <figure className="hero-preview">
          <div className="hero-preview-bar">
            <span><ChartCandlestick size={18} aria-hidden="true" /> ProbTrader</span>
            <span>{ru ? "СИМУЛЯЦИЯ" : "SIMULATED"}</span>
          </div>
          <div className="hero-preview-body" aria-hidden="true">
            <div className="hero-preview-caption"><span>EUR/USD</span><span>15m</span></div>
            <svg viewBox="0 0 408 185" focusable="false" className="hero-chart">
              <path d="M8 33h392m-392 40h392m-392 40h392m-392 40h392M100 13v157m100-157v157m100-157v157" stroke="#26353e" strokeWidth="1" fill="none" />
              {candles.map(([x, open, close, low, high]) => {
                const color = close < open ? "#20cfa6" : "#f88d98";
                return <g key={x} stroke={color}><line x1={x} y1={high} x2={x} y2={low} /><rect x={x - 4} y={Math.min(open, close)} width="8" height={Math.abs(close - open)} rx="1" fill={color} /></g>;
              })}
            </svg>
          </div>
          <figcaption>{ru ? "Иллюстрация интерфейса. Не рыночные данные." : "Illustrative interface. Not market data."}</figcaption>
        </figure>
        <div className="hero-disclosure">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <p>{ru
              ? "Все счета симулированные. Реальный капитал не используется. ProbCapital LLC выплачивает одобренные вознаграждения из собственных средств по результатам оценки. Прошлые результаты не гарантируют будущих."
              : "All accounts are simulated. No real capital is deployed. Approved performance payouts come from ProbCapital LLC’s own operating funds. Past results do not guarantee future outcomes."}</p>
            <a href="/about">{ru ? "О компании · ProbCapital LLC, Делавэр, США" : "Company information · ProbCapital LLC, Delaware, USA"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
