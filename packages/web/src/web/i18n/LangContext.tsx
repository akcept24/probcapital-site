import { createContext, useContext, useEffect, ReactNode } from "react";
import { Lang, t, Translations } from "./translations";

// The site is English-only. The provider is kept as a thin shim so all
// existing useLang() call sites keep working; it always serves English.
const STORAGE_KEY = "pc_lang";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: Translations;
  geoLoading: boolean;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  tr: t.en,
  geoLoading: false,
});

export function LangProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Clear any legacy saved locale (older visitors may have "ru" stored):
    // the site no longer reads it, and removing it avoids stale state.
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  return (
    <LangContext.Provider
      value={{ lang: "en", setLang: () => {}, tr: t.en, geoLoading: false }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
