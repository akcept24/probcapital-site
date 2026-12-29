import { useLang } from "../i18n/LangContext";

export default function SimDisclaimer() {
  const { lang } = useLang();
  
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      padding: "12px 24px",
      textAlign: "center",
    }}>
      <p style={{ margin: 0, fontSize: "12px", color: "#6B7090", lineHeight: 1.6, maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
        {<>
              <strong style={{ color: "#8A8FA8" }}>Important:</strong>{" "}
              ProbCapital is a trader evaluation service. All accounts are simulated. No real capital is placed in markets. Performance rewards are discretionary and are paid by the Company from its own funds based on simulated trading performance.{" "}
              <a href="/risk" style={{ color: "#00D4AA", textDecoration: "none" }}>Risk Disclosure</a>
              {" · "}
              <a href="/terms" style={{ color: "#00D4AA", textDecoration: "none" }}>Terms</a>
              {" · "}
              <a href="/refund" style={{ color: "#00D4AA", textDecoration: "none" }}>Refund Policy</a>
            </>
        }
      </p>
    </div>
  );
}
