import { useEffect, useState } from "react";

/**
 * Cookie consent bar (own implementation — no third-party widget).
 *
 * The site's only analytics is OneDollarStats (public/runable.js). It used
 * to be injected into every page at build time by the vite plugin; now it
 * is loaded ONLY after the visitor clicks "Accept" here. The choice is
 * stored in localStorage and the bar is not shown again. "Decline" (or no
 * choice yet) means the analytics script is never requested.
 */

const STORAGE_KEY = "pc-cookie-consent";

type Choice = "accepted" | "declined";

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Private mode / storage disabled — the bar simply stays session-only.
  }
}

let analyticsLoaded = false;

function loadAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/runable.js";
  script.dataset.url = "https://r.lilstts.com/events";
  script.dataset.hostname = window.location.hostname;
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === "accepted") {
      loadAnalytics();
      return;
    }
    if (choice === "declined") return;
    // Small delay so the bar doesn't fight the first paint / splash screen.
    const timer = window.setTimeout(() => setVisible(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const accept = () => {
    saveChoice("accepted");
    loadAnalytics();
    setVisible(false);
  };

  const decline = () => {
    saveChoice("declined");
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 45,
        background: "#15181F",
        borderTop: "1px solid rgba(0,212,170,0.25)",
        boxShadow: "0 -8px 32px rgba(0,0,0,0.45)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "12px 24px",
          // Keep the buttons clear of the fixed support bubble
          // (bottom-6 / right-6, ~56px wide) on the right edge.
          paddingRight: "96px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <p
          style={{
            margin: 0,
            flex: "1 1 320px",
            fontSize: "13px",
            lineHeight: 1.6,
            color: "#C6CBDE",
          }}
        >
          We use cookies to improve your experience and analyze traffic. See
          our{" "}
          <a
            href="/privacy"
            style={{ color: "#00D4AA", textDecoration: "underline" }}
          >
            Privacy Policy
          </a>
          .
        </p>
        <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
          <button
            onClick={decline}
            style={{
              padding: "8px 18px",
              borderRadius: "10px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#A8AEBE",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Decline
          </button>
          <button
            onClick={accept}
            style={{
              padding: "8px 18px",
              borderRadius: "10px",
              background: "#00D4AA",
              border: "1px solid #00D4AA",
              color: "#0B0E14",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
