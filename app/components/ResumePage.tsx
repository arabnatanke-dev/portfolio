"use client";

import Link from "next/link";
import { useSite } from "./SiteProvider";

/** Renders a concise résumé that can later be paired with a downloadable PDF. */
export function ResumePage() {
  const { locale } = useSite();

  return (
    <main id="main-content" className="page-main resume-page">
      <section className="page-hero resume-hero section-shell">
        <p className="eyebrow">04 · {locale === "en" ? "Resume" : "Резюме"}</p>
        <h1>Abdulla Chukhray</h1>
        <div className="resume-intro">
          <h2>Full-Stack Developer</h2>
          <p>
            {locale === "en"
              ? "Product-minded developer working across React interfaces, Next.js applications and Node.js services."
              : "Разработчик с продуктовым мышлением: React-интерфейсы, Next.js-приложения и Node.js-сервисы."}
          </p>
          <Link className="button button-primary" href="/contact">
            {locale === "en" ? "Request PDF resume" : "Запросить PDF-резюме"} ↗
          </Link>
        </div>
      </section>

      <section className="resume-content section-shell">
        <article className="resume-block">
          <p className="eyebrow">{locale === "en" ? "Profile" : "Профиль"}</p>
	          <p className="resume-large">
	            {locale === "en"
	              ? "I turn product ideas into accessible, production-ready software with a focus on clarity, performance and maintainable architecture."
	              : "Превращаю продуктовые идеи в доступные и готовые к продакшену решения с фокусом на ясность, скорость и поддерживаемую архитектуру."}
	          </p>
	        </article>

        <article className="resume-block">
          <p className="eyebrow">{locale === "en" ? "Core capabilities" : "Ключевые навыки"}</p>
          <div className="resume-columns">
            <ul><li>React 19</li><li>Next.js</li><li>TypeScript</li><li>HTML / CSS</li></ul>
            <ul><li>Node.js</li><li>Express</li><li>PostgreSQL</li><li>Prisma</li></ul>
            <ul><li>Git & GitHub</li><li>Vercel</li><li>Figma</li><li>Docker · learning</li></ul>
          </div>
        </article>

        <article className="resume-block">
          <p className="eyebrow">{locale === "en" ? "Selected experience" : "Избранный опыт"}</p>
          <div className="resume-row">
            <span>2026 — Now</span>
            <h3>{locale === "en" ? "Independent Full-Stack Developer" : "Независимый Full-Stack разработчик"}</h3>
            <p>{locale === "en" ? "End-to-end web products, interface systems and performance work." : "Веб-продукты полного цикла, интерфейсные системы и оптимизация."}</p>
          </div>
          <div className="resume-row">
            <span>2025 — 2026</span>
            <h3>{locale === "en" ? "Frontend projects & product studies" : "Frontend-проекты и продуктовая практика"}</h3>
            <p>{locale === "en" ? "React, accessibility, responsive systems and modern web foundations." : "React, доступность, адаптивные системы и современная веб-основа."}</p>
          </div>
        </article>

        <article className="resume-block">
          <p className="eyebrow">{locale === "en" ? "Languages" : "Языки"}</p>
          <div className="resume-language"><span>English</span><b>Professional</b></div>
          <div className="resume-language"><span>Русский</span><b>Свободно</b></div>
        </article>
      </section>
    </main>
  );
}
