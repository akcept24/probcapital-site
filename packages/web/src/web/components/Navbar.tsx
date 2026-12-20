import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useLang } from "../i18n/LangContext";
import { APP_LOGIN_URL, TRIAL_SIGNUP_URL } from "../lib/links";

const navItems = [
  { key: "nav_howItWorks" as const, id: "how-it-works" },
  { key: "nav_challenges" as const, id: "challenges" },
  { key: "nav_features" as const, id: "features" },
  { key: "nav_faq" as const, id: "faq" },
];

// The target sections live on the lazily-loaded home page: after navigating
// from another route the element may not exist for a second or more. Poll
// for it (same approach as HashScroller in app.tsx) instead of a fixed
// timeout — a fixed delay silently lost the race and left the user at the
// top of the page (QA finding 2026-12-13, repeated 2026-12-20).
let scrollPoll: number | undefined;
function scrollToSection(id: string) {
  if (scrollPoll !== undefined) window.clearInterval(scrollPoll);
  let tries = 0;
  const attempt = (): boolean => {
    const el = document.getElementById(id);
    if (!el) return false;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
    return true;
  };
  if (attempt()) return;
  scrollPoll = window.setInterval(() => {
    if (attempt() || ++tries >= 30) {
      if (scrollPoll !== undefined) window.clearInterval(scrollPoll);
      scrollPoll = undefined;
    }
  }, 100);
}

export default function Navbar({ sticky = false }: { sticky?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, tr } = useLang();
  const [location, navigate] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1280) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function handleNavClick(id: string) {
    setMenuOpen(false);
    if (location !== "/") {
      navigate("/");
    }
    scrollToSection(id);
  }

  function handleLogoClick(e: React.MouseEvent) {
    e.preventDefault();
    setMenuOpen(false);
    if (location === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  }

  return (
    <nav
      // sticky variant (homepage): sits in normal flow below the announcement
      // bar and sticks to the top on scroll. fixed variant (default): overlays
      // content like before, for pages without the announcement bar.
      className={sticky ? "sticky top-0 z-50 transition-all duration-500" : "fixed top-0 left-0 right-0 z-50 transition-all duration-500"}
      style={{
        background: scrolled ? "rgba(10,10,11,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-5">

        {/* Logo */}
        <a href="/" onClick={handleLogoClick} className="flex items-center gap-2 shrink-0">
          <img src="/logo.png" alt="ProbCapital" className="w-9 h-9 rounded-lg object-cover" />
          <span className="font-bold text-[17px] tracking-tight whitespace-nowrap">
            <span className="gold-text">Prob</span>
            <span className="text-[#F0F2FF]">Capital</span>
          </span>
        </a>

        {/* Desktop links — only at xl (1280px+) */}
        <div className="hidden xl:flex items-center gap-3 2xl:gap-4">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.id)}
              className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium bg-transparent border-none cursor-pointer p-0 whitespace-nowrap"
            >
              {tr[item.key]}
            </button>
          ))}
          <a
            href="/about"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/about"); }}
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {lang === "ru" ? "О нас" : "About"}
          </a>
          <a
            href="/pricing"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/pricing"); }}
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {lang === "ru" ? "Тарифы" : "Pricing"}
          </a>
          <a
            href="/futures"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/futures"); }}
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {tr.nav_futures}
          </a>
          <a
            href="/scaling"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/scaling"); }}
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {tr.nav_scaling}
          </a>
          <a
            href="/blog"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/blog"); }}
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {lang === "ru" ? "Блог" : "Blog"}
          </a>
        </div>

        {/* Right side — only at xl (1280px+) */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          {/* Lang switcher */}
          <div
            className="flex items-center rounded-lg overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)" }}
          >
            {(["ru", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-2.5 py-1.5 text-[12px] font-semibold uppercase transition-all duration-200"
                style={
                  lang === l
                    ? { background: "linear-gradient(135deg,#00D4AA,#00FFCC)", color: "#0F1117" }
                    : { color: "#8A8FA8" }
                }
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer"
            className="text-[13px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium px-3 py-2 whitespace-nowrap"
          >
            {tr.nav_login}
          </a>
          <a
            href={TRIAL_SIGNUP_URL} target="_blank" rel="noopener noreferrer"
            className="gold-gradient text-[#0F1117] text-[13px] font-bold px-4 py-2.5 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {tr.nav_getFunded}
          </a>
        </div>

        {/* Hamburger — shows below xl (< 1280px) */}
        <button
          className="xl:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={lang === "ru" ? "Меню" : "Menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "pc-navbar-mobile" : undefined}
        >
          <span className="block w-5 h-0.5 bg-[#F0F2FF] transition-all duration-200"
            style={{ transform: menuOpen ? "rotate(45deg) translate(3px,3px)" : "none" }} />
          <span className="block w-5 h-0.5 bg-[#F0F2FF] transition-all duration-200"
            style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-5 h-0.5 bg-[#F0F2FF] transition-all duration-200"
            style={{ transform: menuOpen ? "rotate(-45deg) translate(3px,-3px)" : "none" }} />
        </button>
      </div>

      {/* Mobile/Tablet menu — below xl */}
      {menuOpen && (
        <div id="pc-navbar-mobile" className="xl:hidden border-t border-white/5 bg-[#0F1117]">
          <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col gap-4">

            {/* Lang switcher */}
            <div className="flex gap-2">
              {(["ru", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-4 py-1.5 rounded-lg text-[13px] font-bold uppercase transition-all duration-200"
                  style={
                    lang === l
                      ? { background: "linear-gradient(135deg,#00D4AA,#00FFCC)", color: "#0F1117" }
                      : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#8A8FA8" }
                  }
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Nav links */}
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.id)}
                className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1 bg-transparent border-none cursor-pointer text-left w-full"
              >
                {tr[item.key]}
              </button>
            ))}

            <a
              href="/about"
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/about"); }}
              className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1"
            >
              {lang === "ru" ? "О нас" : "About"}
            </a>

            <a
              href="/pricing"
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/pricing"); }}
              className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1"
            >
              {lang === "ru" ? "Тарифы" : "Pricing"}
            </a>

            <a
              href="/blog"
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/blog"); }}
              className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1"
            >
              {lang === "ru" ? "Блог" : "Blog"}
            </a>

            <a
              href="/futures"
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/futures"); }}
              className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1"
            >
              {tr.nav_futures}
            </a>

            <a
              href="/scaling"
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate("/scaling"); }}
              className="text-[15px] text-[#8A8FA8] hover:text-[#F0F2FF] transition-colors font-medium py-1"
            >
              {tr.nav_scaling}
            </a>

            <div className="flex gap-3 mt-1">
              <a
                href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer"
                className="flex-1 text-center text-[14px] text-[#8A8FA8] border border-white/10 font-medium px-4 py-3 rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                {tr.nav_login}
              </a>
              <a
                href={TRIAL_SIGNUP_URL} target="_blank" rel="noopener noreferrer"
                className="flex-1 text-center gold-gradient text-[#0F1117] text-[14px] font-bold px-4 py-3 rounded-full"
                onClick={() => setMenuOpen(false)}
              >
                {tr.nav_getFunded}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
