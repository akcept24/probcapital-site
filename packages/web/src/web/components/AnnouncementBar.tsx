import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { FREE_TRIAL_URL } from "../lib/links";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const { lang } = useLang();

  if (!visible) return null;

  return (
    <div
      // In normal document flow above the (sticky) navbar — no z-index above the nav.
      className="relative flex items-center justify-center px-10 py-2.5 text-center text-[13px] font-medium text-[#0F1117]"
      style={{ background: "linear-gradient(90deg, #0ea97a, #10b981, #34d399, #10b981, #0ea97a)" }}
    >
      <span>
        {lang === "ru" ? "Триал $25K на 14 дней по правилам FX." : "Free $25K FX trial for 14 days."}{" "}
        <a
          href={FREE_TRIAL_URL}
          className="font-bold underline"
          style={{ color: "#0F1117" }}
        >
          {lang === "ru" ? "Начать" : "Start now"} →
        </a>
      </span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 text-[#0F1117] hover:bg-black/10 rounded text-lg font-bold"
        aria-label={lang === "ru" ? "Закрыть объявление" : "Close announcement"}
      >
        ×
      </button>
    </div>
  );
}
