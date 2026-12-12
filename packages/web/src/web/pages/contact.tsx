import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { OPEN_CHAT_EVENT } from "../components/LiveChat";
import { useLang } from "../i18n/LangContext";
import { usePageHead } from "../hooks/usePageHead";
import { useState } from "react";

export default function ContactPage() {
  const { lang } = useLang();
  usePageHead({
    title: lang === "ru" ? "Связаться с нами — ProbCapital" : "Contact Us — ProbCapital",
    description: lang === "ru" ? "Свяжитесь с ProbCapital по почте support@probcapital.com или в Telegram @probcapital_support." : "Contact ProbCapital: email support@probcapital.com and Telegram @probcapital_support.",
    path: "/contact",
    lang,
  });
  const ru = lang === "ru";
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const openChat = () => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));

  const channels = [
    { icon: "💬", title: ru ? "Каналы поддержки" : "Support channels", desc: ru ? "Почта и Telegram" : "Choose email or Telegram", action: ru ? "Открыть панель поддержки" : "Open support panel", onClick: openChat },
    { icon: "📧", title: "Email", desc: "support@probcapital.com", action: ru ? "Написать" : "Send Email", href: "mailto:support@probcapital.com" },
    { icon: "📱", title: "Telegram", desc: "@probcapital_support", action: ru ? "Написать в Telegram" : "Message on Telegram", href: "https://t.me/probcapital_support" },
  ];

  return (
    <div style={{ background: "#0F1117", minHeight: "100vh", color: "#F0F2FF" }}>
      <Navbar />
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", color: "#00D4AA", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>
            {ru ? "Поддержка" : "Support"}
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "16px" }}>
            {ru ? "Связаться с нами" : "Contact Us"}
          </h1>
          <p style={{ color: "#8A8FA8", fontSize: "17px" }}>
            {ru ? "Поддержка по почте и в Telegram" : "Contact us by email or Telegram"}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", marginBottom: "48px" }}>
          {channels.map((c) => (
            <div key={c.title} style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "32px" }}>{c.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "18px" }}>{c.title}</div>
              <div style={{ color: "#8A8FA8", fontSize: "14px", flex: 1 }}>{c.desc}</div>
              {"onClick" in c && c.onClick ? (
                <button onClick={c.onClick} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "10px 20px", borderRadius: "50px", background: "rgba(0,212,170,0.12)", border: "1px solid rgba(0,212,170,0.3)", color: "#00D4AA", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}>
                  {c.action}
                </button>
              ) : (
                <a href={"href" in c ? c.href : "#"} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "10px 20px", borderRadius: "50px", background: "rgba(0,212,170,0.12)", border: "1px solid rgba(0,212,170,0.3)", color: "#00D4AA", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}>
                  {c.action}
                </a>
              )}
            </div>
          ))}
        </div>

        <div style={{ background: "#1A1D27", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "32px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "24px" }}>
            {ru ? "Отправить сообщение" : "Send a Message"}
          </h2>
          <form onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const name = String(data.get("name") || "").trim();
            const email = String(data.get("email") || "").trim();
            const subject = String(data.get("subject") || "").trim();
            const message = String(data.get("message") || "").trim();
            setSending(true);
            setSent(false);
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, subject, message }),
              });
              if (!res.ok) throw new Error("contact request failed");
              form.reset();
              setSent(true);
            } catch {
              // Fallback: never leave the visitor stuck — open their mail client.
              const mailSubject = encodeURIComponent(subject);
              const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
              window.location.href = `mailto:support@probcapital.com?subject=${mailSubject}&body=${mailBody}`;
            } finally {
              setSending(false);
            }
          }} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="contact-name-email" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label htmlFor="contact-name" style={{ display: "block", fontSize: "13px", color: "#8A8FA8", marginBottom: "8px" }}>{ru ? "Имя" : "Name"}</label>
                <input id="contact-name" className="contact-field" name="name" required style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F2FF", fontSize: "15px", outline: "none", boxSizing: "border-box" }} placeholder={ru ? "Ваше имя" : "Your name"} />
              </div>
              <div>
                <label htmlFor="contact-email" style={{ display: "block", fontSize: "13px", color: "#8A8FA8", marginBottom: "8px" }}>Email</label>
                <input id="contact-email" className="contact-field" name="email" required type="email" style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F2FF", fontSize: "15px", outline: "none", boxSizing: "border-box" }} placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" style={{ display: "block", fontSize: "13px", color: "#8A8FA8", marginBottom: "8px" }}>{ru ? "Тема" : "Subject"}</label>
              <input id="contact-subject" className="contact-field" name="subject" required style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F2FF", fontSize: "15px", outline: "none", boxSizing: "border-box" }} placeholder={ru ? "Тема сообщения" : "Subject"} />
            </div>
            <div>
              <label htmlFor="contact-message" style={{ display: "block", fontSize: "13px", color: "#8A8FA8", marginBottom: "8px" }}>{ru ? "Сообщение" : "Message"}</label>
              <textarea id="contact-message" className="contact-field" name="message" required rows={5} style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#F0F2FF", fontSize: "15px", outline: "none", resize: "vertical", boxSizing: "border-box" }} placeholder={ru ? "Ваше сообщение..." : "Your message..."} />
            </div>
            {sent && (
              <div style={{ padding: "12px 16px", borderRadius: "12px", background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.3)", color: "#00D4AA", fontWeight: 600, fontSize: "14px" }}>
                {ru ? "Сообщение отправлено. Ответим по электронной почте." : "Message sent. We’ll reply by email."}
              </div>
            )}
            <button type="submit" disabled={sending} style={{ padding: "14px 32px", borderRadius: "50px", background: "linear-gradient(135deg, #00D4AA, #00FFCC)", color: "#0a0e17", fontWeight: 700, fontSize: "15px", border: "none", cursor: sending ? "default" : "pointer", opacity: sending ? 0.65 : 1, alignSelf: "flex-start" }}>
              {sending ? (ru ? "Отправка…" : "Sending…") : (ru ? "Отправить" : "Send Message")}
            </button>
          </form>
        </div>
        {/* Additional contacts + registered office */}
        <div style={{
          marginTop: "32px", background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px 32px",
        }}>
          <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "20px" }}>
            {ru ? "Специализированные контакты" : "Specialised Contacts"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "28px" }}>
            {[
              { label: ru ? "Общая поддержка" : "General Support", email: "support@probcapital.com" },
              { label: ru ? "Биллинг и платежи" : "Billing & Payments", email: "billing@probcapital.com" },
              { label: ru ? "Юридические вопросы" : "Legal Inquiries", email: "legal@probcapital.com" },
              { label: ru ? "Конфиденциальность / CCPA" : "Privacy / CCPA", email: "privacy@probcapital.com" },
            ].map((c) => (
              <div key={c.email} style={{ background: "rgba(0,212,170,0.04)", border: "1px solid rgba(0,212,170,0.12)", borderRadius: "12px", padding: "16px 20px" }}>
                <div style={{ fontSize: "11px", color: "#A5AFC5", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px" }}>{c.label}</div>
                <a href={"mailto:" + c.email} style={{ color: "#00D4AA", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}>{c.email}</a>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "20px" }}>
            <div style={{ fontSize: "11px", color: "#A5AFC5", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
              {ru ? "Юридический адрес" : "Registered Office"}
            </div>
            <div style={{ color: "#B0B8D1", fontSize: "14px", lineHeight: 1.7 }}>
              ProbCapital LLC · 8 The Green, Suite B · Dover, DE 19901 · USA
            </div>
            <div style={{ color: "#A5AFC5", fontSize: "12px", marginTop: "6px" }}>
              {ru
                ? "Поддержка по почте и в Telegram"
                : "Contact us by email or Telegram"}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
