import { ArrowRight, Building2, ChevronRight, ClipboardCheck, CircleHelp, ShieldCheck } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { TRIAL_SIGNUP_URL, FREE_TRIAL_URL } from "../lib/links";
import { SectionIcon } from "./SectionIcon";
import "./hero.css";

export default function Hero() {
  const { lang } = useLang();
  
  return (
    <section className="pc-home-hero" data-home-hero>
      <div className="pc-home-hero__grid">
        <div className="pc-home-hero__intro">
          <p className="pc-home-hero__eyebrow">
            <ClipboardCheck size={16} aria-hidden="true" />
            {"Trading skill evaluation"}
          </p>
          <h1 className="font-display pc-home-hero__title">
            {<>Prove your <span>trading discipline.</span></>}
          </h1>
          <p className="pc-home-hero__lead">
            {<>Take the evaluation with up to <strong>$400,000</strong> in simulated capital and keep up to <strong>90%</strong> of approved performance rewards.</>}
          </p>
        </div>

        <figure className="pc-home-hero__visual">
          <img
            src="/hero-trader-1100.webp"
            srcSet="/hero-trader-640.webp 640w, /hero-trader-1100.webp 1100w, /hero-trader-1500.webp 1500w"
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1230px) 48vw, 595px"
            width={1500}
            height={1125}
            fetchPriority="high"
            alt=""
          />
          <figcaption className="pc-home-hero__caption">
            <span>{"The trader’s desk"}</span>
            <small>{"Illustrative image"}</small>
          </figcaption>
        </figure>

        <div className="pc-home-hero__actions">
          <div className="pc-home-hero__buttons">
            <a className="pc-home-hero__button pc-home-hero__button--primary" href={TRIAL_SIGNUP_URL} target="_blank" rel="noopener noreferrer">
              {"Start Evaluation"} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="pc-home-hero__button pc-home-hero__button--secondary" href="#how-it-works">
              <CircleHelp size={17} aria-hidden="true" /> {"How It Works"}
            </a>
          </div>
          <a className="pc-home-hero__trial" href={FREE_TRIAL_URL}>
            {"Try a free 14-day trial"} <ChevronRight size={16} aria-hidden="true" />
          </a>
          <p className="pc-home-hero__note">
            {"Free 25K trial runs on FX evaluation rules; paid futures plans use different targets and rules."}
          </p>
        </div>

        <div className="pc-home-hero__meta">
          <div className="pc-home-hero__company">
            <SectionIcon icon={Building2} />
            <div>
              <strong>Probcapital LLC · {"Delaware, USA"}</strong>
              <a href="/about">{"Company & Legal Information"} <ChevronRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <p className="pc-home-hero__disclosure">
            <ShieldCheck size={19} aria-hidden="true" />
            <span>{"All accounts are simulated trading environments. No real capital is deployed. Performance rewards are paid by Probcapital LLC from its own operating funds based on evaluation metrics. Past results do not guarantee future outcomes."}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
