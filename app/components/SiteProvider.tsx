"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Locale } from "../content";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const labels = {
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    resume: "Resume",
    contact: "Let’s talk",
    availability: "Available for projects",
    footerNote: "Built with intention, React and plenty of good coffee.",
    backTop: "Back to top",
  },
  ru: {
    home: "Главная",
    about: "Обо мне",
    projects: "Проекты",
    resume: "Резюме",
    contact: "Обсудить проект",
    availability: "Открыт к проектам",
    footerNote: "Сделано с вниманием, на React и с хорошим кофе.",
    backTop: "Наверх",
  },
};

/** Stores the language preference, theme and shared navigation for every page. */
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Restores local preferences after hydration without blocking the first render.
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const savedLocale = window.localStorage.getItem("portfolio-locale");
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      const preferredTheme = window.matchMedia("(prefers-color-scheme: light)")
        .matches
        ? "light"
        : "dark";

      if (savedLocale === "ru" || savedLocale === "en") {
        setLocale(savedLocale);
      }

      setTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferredTheme);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  // Synchronizes language and theme with the document for CSS and accessibility.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-locale", locale);
    window.localStorage.setItem("portfolio-theme", theme);
  }, [locale, theme]);

  // Closes the mobile navigation after a route change.
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  // Memoizes the shared language state so consumers only update when it changes.
  const contextValue = useMemo(() => ({ locale, setLocale }), [locale]);
  const copy = labels[locale];
  const navItems = [
    { href: "/", label: copy.home },
    { href: "/about", label: copy.about },
    { href: "/projects", label: copy.projects },
    { href: "/resume", label: copy.resume },
  ];

  /** Toggles between the light and dark palettes. */
  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  /** Opens or closes the compact navigation on smaller screens. */
  function toggleMenu() {
    setMenuOpen((currentState) => !currentState);
  }

  /** Scrolls the document back to the beginning with a gentle transition. */
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Switches between the English and Russian interfaces. */
  function toggleLocale() {
    setLocale(locale === "en" ? "ru" : "en");
  }

  return (
    <SiteContext.Provider value={contextValue}>
      <a className="skip-link" href="#main-content">
        {locale === "en" ? "Skip to content" : "Перейти к контенту"}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Abdulla Chukhray — home">
            AC<span className="brand-dot">.</span>
          </Link>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={pathname === item.href ? "active" : ""}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="icon-button"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
            >
              <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
            </button>
            <button
              className="language-button"
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Переключить на русский" : "Switch to English"}
            >
              {locale === "en" ? "RU" : "EN"}
            </button>
            <Link className="header-cta" href="/contact">
              {copy.contact} <span aria-hidden="true">↗</span>
            </Link>
            <button
              className="menu-button"
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="availability-rail" aria-hidden="true">
        <span className="status-dot" />
        {copy.availability}
      </div>

      {children}

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <Link className="brand footer-brand" href="/">
              AC<span className="brand-dot">.</span>
            </Link>
            <p>{copy.footerNote}</p>
          </div>
          <div className="footer-links">
            <span>{locale === "en" ? "Explore" : "Навигация"}</span>
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <span>{locale === "en" ? "Connect" : "Контакты"}</span>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">Telegram ↗</a>
          </div>
          <button className="back-top" type="button" onClick={scrollToTop}>
            ↑ <span>{copy.backTop}</span>
          </button>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Abdulla Chukhray</span>
          <span>Remote · Worldwide</span>
        </div>
      </footer>
    </SiteContext.Provider>
  );
}

/** Exposes the active locale to client-side page components. */
export function useSite() {
  const context = useContext(SiteContext);

  if (!context) {
    throw new Error("useSite must be used within SiteProvider");
  }

  return context;
}

/** Reveals content once it approaches the viewport while respecting reduced motion. */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Observes this block once and disconnects after it becomes visible.
  useEffect(() => {
    const element = elementRef.current;

    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
