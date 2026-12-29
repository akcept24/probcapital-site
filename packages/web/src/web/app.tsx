import { Suspense, lazy, useEffect } from "react";
import { Route, Switch, Redirect, useLocation } from "wouter";
import LiveChat from "./components/LiveChat";
import CookieConsent from "./components/CookieConsent";
import { Provider } from "./components/provider";
import { LangProvider } from "./i18n/LangContext";

// Route-based code splitting: each page becomes its own chunk so the
// initial bundle stays lean (the blog article page alone pulls in
// react-markdown + remark/rehype, which most visitors never need).
const Index = lazy(() => import("./pages/index"));
const HelpPage = lazy(() => import("./pages/help"));
const ContactPage = lazy(() => import("./pages/contact"));
const RulesPage = lazy(() => import("./pages/rules"));
const PayoutsPage = lazy(() => import("./pages/payouts"));
const TermsPage = lazy(() => import("./pages/terms"));
const PrivacyPage = lazy(() => import("./pages/privacy"));
const RiskPage = lazy(() => import("./pages/risk"));
const AmlPage = lazy(() => import("./pages/aml"));
const RefundPage = lazy(() => import("./pages/refund"));
const AboutPage = lazy(() => import("./pages/about"));
const PricingPage = lazy(() => import("./pages/pricing"));
const FuturesPage = lazy(() => import("./pages/futures"));
const ScalingPage = lazy(() => import("./pages/scaling"));
const BlogPage = lazy(() => import("./pages/blog"));
const BlogArticlePage = lazy(() => import("./pages/blog-article"));

// Shown while a route chunk loads — replaces the previous blank dark
// screen (fallback={null}) visitors saw on slow connections.
function LoadingScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F1117",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          color: "#00D4AA",
          fontWeight: 800,
          letterSpacing: "0.12em",
          fontSize: 14,
          textTransform: "uppercase",
          animation: "pc-pulse 1.2s ease-in-out infinite",
        }}
      >
        ProbCapital
      </div>
    </div>
  );
}

// Scroll to the element named by the URL hash once it actually exists.
// Footer / cross-page links are plain anchors ("/#faq", "/privacy#ccpa"):
// the browser's native anchor jump fires before the lazy route chunk has
// rendered, so without this the visitor lands at the top of the page and
// the link looks dead. Poll briefly — chunks render within a few frames.
function HashScroller() {
  const [location] = useLocation();
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
        window.clearInterval(timer);
      } else if (++tries >= 30) {
        window.clearInterval(timer);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [location]);
  return null;
}

// Warm every route chunk during idle time after the first page renders.
// Without this, each first visit to a route shows the Suspense splash
// ("ProbCapital" pulse) for as long as its chunk takes to download.
function PrefetchRoutes() {
  useEffect(() => {
    const loaders = [
      () => import("./pages/index"),
      () => import("./pages/pricing"),
      () => import("./pages/futures"),
      () => import("./pages/scaling"),
      () => import("./pages/payouts"),
      () => import("./pages/rules"),
      () => import("./pages/about"),
      () => import("./pages/help"),
      () => import("./pages/contact"),
      () => import("./pages/blog"),
      () => import("./pages/blog-article"),
      () => import("./pages/terms"),
      () => import("./pages/privacy"),
      () => import("./pages/risk"),
      () => import("./pages/aml"),
      () => import("./pages/refund"),
    ];
    let i = 0;
    let cancelled = false;
    let timer = 0;
    const step = () => {
      if (cancelled || i >= loaders.length) return;
      loaders[i++]().catch(() => {});
      timer = window.setTimeout(step, 350);
    };
    timer = window.setTimeout(step, 1500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);
  return null;
}

function App() {
  return (
    <Provider>
      <LangProvider>
        <HashScroller />
        <PrefetchRoutes />
        <Suspense fallback={<LoadingScreen />}>
          <Switch>
            <Route path="/" component={Index} />
            <Route path="/help" component={HelpPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/rules" component={RulesPage} />
            <Route path="/payouts" component={PayoutsPage} />
            <Route path="/terms" component={TermsPage} />
            <Route path="/privacy" component={PrivacyPage} />
            <Route path="/risk" component={RiskPage} />
            <Route path="/aml" component={AmlPage} />
            <Route path="/refund" component={RefundPage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/pricing" component={PricingPage} />
            <Route path="/futures" component={FuturesPage} />
            <Route path="/scaling" component={ScalingPage} />
            {/* /plans is the URL people know from the app — send them to pricing
                instead of the blank dark screen an unmatched route used to show. */}
            <Route path="/plans">
              <Redirect to="/pricing" />
            </Route>
            <Route path="/blog/prop-trading-makes-money">
              <Redirect to="/blog/prop-trading-vs-traditional-trading" />
            </Route>
            <Route path="/blog/:slug" component={BlogArticlePage} />
            <Route path="/blog" component={BlogPage} />
            {/* Catch-all (wouter: a pathless Route in a Switch matches anything
                not matched above) — unknown URLs go home, never a blank screen. */}
            <Route>
              <Redirect to="/" />
            </Route>
          </Switch>
        </Suspense>

        {/* Global support chat bubble — mounted once for every route so the
            contact page "Open Chat" button always has a listener. */}
        <LiveChat />

        {/* Cookie consent — also the gate for analytics: OneDollarStats is
            loaded only after the visitor accepts (see CookieConsent.tsx). */}
        <CookieConsent />
      </LangProvider>
    </Provider>
  );
}

export default App;
