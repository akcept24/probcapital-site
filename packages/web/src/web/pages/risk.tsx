import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";

const sectionsEn = [
  {
    title: "1. The Service Is a Simulation",
    text: `ProbCapital provides access to a simulated trading platform and trading-skill evaluation services. All accounts, balances, and trades on the platform are simulated. No real money is traded, no orders are executed in any live market, and no account on the platform represents real capital, a deposit, or an investment. Simulated account sizes are nominal measurement balances only. Because no live trading takes place through the Service, you cannot lose real trading capital by using the platform. The financial commitment you make is limited to the fees you pay for the Service, which are generally non-refundable once the Service is activated (see the Refund Policy). Trading real markets with your own money outside the Service involves a substantial risk of loss and is a separate activity that ProbCapital does not provide, facilitate, or advise on.`,
  },
  {
    title: "2. CFTC Rule 4.41 — Hypothetical / Simulated Performance",
    text: `CFTC RULE 4.41 — HYPOTHETICAL OR SIMULATED PERFORMANCE RESULTS HAVE CERTAIN LIMITATIONS. UNLIKE AN ACTUAL PERFORMANCE RECORD, SIMULATED RESULTS DO NOT REPRESENT ACTUAL TRADING. ALSO, SINCE THE TRADES HAVE NOT BEEN EXECUTED, THE RESULTS MAY HAVE UNDER-OR-OVER COMPENSATED FOR THE IMPACT, IF ANY, OF CERTAIN MARKET FACTORS, SUCH AS LACK OF LIQUIDITY. SIMULATED TRADING PROGRAMS IN GENERAL ARE ALSO SUBJECT TO THE FACT THAT THEY ARE DESIGNED WITH THE BENEFIT OF HINDSIGHT. NO REPRESENTATION IS BEING MADE THAT ANY ACCOUNT WILL OR IS LIKELY TO ACHIEVE PROFIT OR LOSSES SIMILAR TO THOSE SHOWN. This disclosure applies to all performance figures shown anywhere in the Service, including evaluation statistics, leaderboards, examples, testimonials, and any payout examples: all of them derive from simulated activity and hypothetical results.`,
  },
  {
    title: "3. No Guarantee of Any Outcome",
    text: `Passing an evaluation is difficult. Most users do not complete the evaluation, do not qualify for a Simulated Funded account, and never receive a performance reward. Past simulated performance — yours or anyone else's — does not predict future simulated or real-market results. Performance rewards are discretionary payments under the Terms & Conditions. Nothing on this website, in the client area, or in any Company communication guarantees that you will pass an evaluation, qualify for a reward, or receive any particular amount.`,
  },
  {
    title: "4. General Trading Risk (Educational)",
    text: `Trading foreign exchange, futures, and other leveraged instruments in real markets carries a high level of risk, including the possible loss of all invested capital, and may not be suitable for all investors. Prices can move rapidly, leverage magnifies both gains and losses, and past performance of any strategy or trader is not a reliable indicator of future results. The educational and simulation materials provided through the Service are learning aids only; they are not investment advice and must not be relied upon as a basis for real-money trading decisions. Seek advice from an independent, licensed financial adviser if you have any doubts about real-market trading.`,
  },
  {
    title: "5. Technology and Data Risk",
    text: `Simulated environments depend on software, price feeds, and third-party platforms that may experience errors, delays, or outages. Feed prices in the simulation may differ from prices on live venues. The Company reviews verified platform errors under the Terms & Conditions, but does not warrant uninterrupted or error-free operation.`,
  },
  {
    title: "6. Acknowledgement",
    text: `By using the Service you acknowledge that you have read and understood this Risk Disclosure, that you understand the simulated nature of the platform, and that you accept the limitations of hypothetical and simulated performance described above. Probcapital LLC · 8 The Green, Suite B, Dover, DE 19901, USA · support@probcapital.com`,
  },
];

const sectionsRu = [
  {
    title: "1. Важное уведомление",
    text: `Настоящее Заявление о раскрытии рисков предоставляется Probcapital LLC («Компания»), поставщиком технологий, зарегистрированным в штате Делавэр, США (Рег. №10541343), с целью обеспечить полное понимание Пользователями характера и масштабов рисков, связанных с имитационной торговлей в рамках нашего программного обеспечения для оценки навыков. Пожалуйста, внимательно ознакомьтесь с настоящим документом перед участием в Процессе оценки или Образовательной симуляции торговли.`,
  },
  {
    title: "2. Характер торговой деятельности",
    text: `Все торговые счета, предоставляемые ProbCapital, являются имитационными средами с использованием данных рынка в режиме реального времени. Реальные финансовые инструменты от имени Трейдеров на живых рынках не покупаются и не продаются. Прошлые результаты имитационной торговли не свидетельствуют о результатах, которые были бы достигнуты в реальных рыночных условиях, ввиду различий в исполнении, проскальзывании, ликвидности и психологических факторах.`,
  },
  {
    title: "3. Рыночный риск",
    text: `Финансовые рынки подвержены постоянным колебаниям цен под влиянием публикаций экономических данных, решений центральных банков, геополитических событий, корпоративных новостей и изменений настроений участников рынка. Такие движения могут быть стремительными, существенными и непредсказуемыми. Позиция, представляющаяся прибыльной в один момент, может превратиться в значительный убыток в течение нескольких секунд. Трейдеры должны понимать, что ни одна торговая стратегия не гарантирует результата.`,
  },
  {
    title: "4. Риск кредитного плеча",
    text: `Использование кредитного плеча увеличивает как потенциальную прибыль, так и потенциальные убытки. Относительно небольшое неблагоприятное движение рынка может привести к убыткам, превышающим первоначальные вложения. Чем выше применяемое плечо (оба плана: 1:20 по умолчанию, 1:100 с аддоном High Leverage), тем больше подверженность риску на единицу капитала. Трейдерам следует использовать только те уровни плеча, которые они полностью понимают и умеют контролировать.`,
  },
  {
    title: "5. Риск волатильности и ликвидности",
    text: `Отдельные инструменты в рамках симулированной среды, в особенности экзотические валютные пары и индексы с малой капитализацией, могут переживать периоды экстремальной волатильности или сниженной ликвидности в базовых потоках данных в реальном времени. В такие периоды спреды могут существенно расшириться, исполнение ордеров в симуляции может задерживаться, а стоп-лосс ордера могут исполняться по значительно худшим ценам, чем предполагалось (проскальзывание).`,
  },
  {
    title: "6. Технологический риск и риск связи",
    text: `Торговля через электронные платформы подвержена рискам, включая, но не ограничиваясь: сбоями интернет-соединения, неисправностями оборудования, программными ошибками, перебоями в потоке данных и отказами серверов. В случае технического сбоя при открытой позиции Трейдер несёт риск возникших прибылей или убытков. ProbCapital не несёт ответственности за убытки, обусловленные технологическими сбоями вне прямого контроля Компании.`,
  },
  {
    title: "7. Психологический риск",
    text: `Торговля предъявляет высокие психологические требования. Принятие решений под влиянием эмоций, самонадеянность после серии выигрышных сделок и импульсивные действия после убытков являются одними из наиболее распространённых причин неудовлетворительных торговых результатов. Трейдерам рекомендуется разработать и строго соблюдать заранее определённый торговый план и систему управления рисками.`,
  },
  {
    title: "8. Регуляторный и правовой риск",
    text: `Нормативно-правовая среда, регулирующая финансовую торговлю, различается в разных юрисдикциях и может изменяться. Изменения в налоговом законодательстве, финансовом регулировании или правовом статусе отдельных инструментов могут существенно повлиять на деятельность Трейдера или способность Компании осуществлять деятельность в определённых регионах. Ни одна из услуг не подпадает под действие законодательства, регулирующего финансовый сектор США; Компания не регулируется Комиссией по торговле товарными фьючерсами (CFTC), Национальной фьючерсной ассоциацией (NFA) или аналогичным органом, и в отношении услуг вам не предоставляется защита, связанная с регулированием финансового сектора.`,
  },
  {
    title: "9. Отсутствие инвестиционных рекомендаций",
    text: `Ничто на сайте probcapital.com или в каких-либо сообщениях от ProbCapital не является инвестиционной, финансовой, торговой или иной консультацией. Компания не рекомендует какую-либо конкретную торговую стратегию. Любые торговые решения, принятые Пользователем, принимаются исключительно на его собственный риск и усмотрение.`,
  },
  {
    title: "10. Подтверждение",
    text: `Регистрируясь в Probcapital LLC и участвуя в Процессе оценки или Образовательной симуляции торговли, вы подтверждаете, что ознакомились с настоящим раскрытием рисков, понимаете его содержание и принимаете описанные риски. Вы подтверждаете, что добровольно пользуетесь программным обеспечением для имитации торговли и что ваше участие соответствует вашим знаниям и опыту.`,
  },
  {
    title: "11. Ограниченные юрисдикции",
    text: `Сервис недоступен для лиц, находящихся в юрисдикциях, на которые распространяются комплексные санкции США, ЕС или ООН, либо включённых в список FATF юрисдикций с высоким уровнем риска. Вы несёте единоличную ответственность за проверку законности использования данного Сервиса в стране вашего проживания. Компания не гарантирует доступность Сервиса во всех регионах. Доступ из ограниченных юрисдикций запрещён и может повлечь немедленное закрытие аккаунта. Сервис также недоступен резидентам штатов США Арканзас, Делавэр, Луизиана, Монтана и Южная Каролина.`,
  },
];

export default function RiskPage() {
  const { lang } = useLang();
  usePageHead({
    title: lang === "ru" ? "Раскрытие рисков — ProbCapital" : "Risk Disclosure — ProbCapital",
    description: lang === "ru" ? "Раскрытие рисков ProbCapital. Торговля сопряжена с риском." : "ProbCapital Risk Disclosure. Trading involves risk.",
    path: "/risk",
    lang,
  });
  const ru = lang === "ru";
  const sections = ru ? sectionsRu : sectionsEn;

  return (
    <div style={{ background: "#0F1117", minHeight: "100vh", color: "#F0F2FF" }}>
      <Navbar />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#FCA5A5", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
            {ru ? "Правовая информация" : "Legal"}
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "12px" }}>
            {ru ? "Раскрытие рисков" : "Risk Disclosure"}
          </h1>
          <p style={{ color: "#555A72", fontSize: "14px" }}>{ru ? "Последнее обновление: сентябрь 2026" : "Last updated: December 28, 2026"}</p>
        </div>

        <div style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "14px", padding: "20px 24px", marginBottom: "36px", display: "flex", gap: "14px" }}>
          <span style={{ fontSize: "20px", flexShrink: 0 }}>⚠️</span>
          <p style={{ color: "#FCA5A5", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>
            {ru
              ? "Торговля финансовыми инструментами сопряжена с высоким уровнем риска. Убедитесь, что вы полностью понимаете все риски, прежде чем приступить к торговле."
              : "All accounts, balances, and trades on this platform are simulated. No real money is traded, and no orders are executed in any live market."}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {sections.map((s) => (
            <div key={s.title} style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "24px" }}>
              <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#F0F2FF", marginBottom: "10px" }}>{s.title}</h2>
              <p style={{ color: "#B0B8D1", fontSize: "15px", lineHeight: 1.85, margin: 0 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
