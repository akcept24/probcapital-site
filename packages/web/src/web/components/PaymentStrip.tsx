import { Apple, Link2, Lock } from "lucide-react";

/**
 * Payment-method strip shown under the pricing widget.
 * Text/SVG marks in the site's own style — no third-party image assets.
 * Only methods that are actually live in the app checkout are listed:
 * card (Visa / Mastercard), Apple Pay, Google Pay, Link — all via Stripe.
 */

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "7px 14px",
  borderRadius: "8px",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.09)",
  color: "#C8D0E8",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.02em",
  lineHeight: 1,
};

function MastercardMark() {
  return (
    <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true" style={{ display: "block" }}>
      <circle cx="10" cy="8" r="6.5" fill="#EB001B" fillOpacity="0.85" />
      <circle cx="16" cy="8" r="6.5" fill="#F79E1B" fillOpacity="0.85" />
    </svg>
  );
}

export default function PaymentStrip() {
  return (
    <div
      style={{
        marginTop: "22px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "12px",
          color: "#6B7090",
          fontWeight: 600,
        }}
      >
        <Lock size={13} aria-hidden="true" /> Secure checkout
      </span>
      <span style={badgeStyle}>
        <span style={{ fontStyle: "italic", fontWeight: 900, letterSpacing: "0.06em" }}>VISA</span>
      </span>
      <span style={badgeStyle}>
        <MastercardMark /> Mastercard
      </span>
      <span style={badgeStyle}>
        <Apple size={14} aria-hidden="true" /> Pay
      </span>
      <span style={badgeStyle}>
        <span style={{ fontWeight: 900 }}>G</span> Pay
      </span>
      <span style={badgeStyle}>
        <Link2 size={13} aria-hidden="true" /> Link
      </span>
      <span style={badgeStyle}>
        <span style={{ fontWeight: 800 }}>stripe</span>
      </span>
    </div>
  );
}
