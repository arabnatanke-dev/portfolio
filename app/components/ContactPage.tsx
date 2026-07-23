"use client";

import { useSite } from "./SiteProvider";

/** Presents a focused contact page with direct, low-friction ways to connect. */
export function ContactPage() {
  const { locale } = useSite();

  return (
    <main id="main-content" className="page-main contact-page">
      <section className="page-hero contact-hero section-shell">
        <p className="eyebrow">05 · {locale === "en" ? "Contact" : "Контакты"}</p>
        <h1>
          {locale === "en" ? "Have a challenge worth " : "Есть задача, которую стоит "}
          <em>{locale === "en" ? "solving?" : "решить?"}</em>
        </h1>
        <p>
          {locale === "en"
            ? "Tell me what you’re building, where it is stuck and what a successful outcome looks like. I usually reply within one business day."
            : "Расскажите, что вы создаёте, где возникла сложность и каким должен быть успешный результат. Обычно отвечаю в течение одного рабочего дня."}
        </p>
      </section>

      <section className="contact-grid section-shell">
        <a className="contact-primary" href="mailto:hello@abdullachukhray.dev">
          <span>{locale === "en" ? "Best way to reach me" : "Лучший способ связаться"}</span>
          <strong>hello@abdullachukhray.dev</strong>
          <i>↗</i>
        </a>
        <div className="contact-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer"><span>GitHub</span><i>↗</i></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><span>LinkedIn</span><i>↗</i></a>
          <a href="https://t.me/" target="_blank" rel="noreferrer"><span>Telegram</span><i>↗</i></a>
          <a href="https://www.fiverr.com/" target="_blank" rel="noreferrer"><span>Fiverr</span><i>↗</i></a>
        </div>
      </section>

      <section className="project-fit section-shell">
        <div>
          <p className="eyebrow">{locale === "en" ? "A good fit" : "Подходящие задачи"}</p>
          <h2>{locale === "en" ? "The work I can help with." : "С чем я могу помочь."}</h2>
        </div>
        <ul>
          <li><span>01</span>{locale === "en" ? "Product MVPs and internal tools" : "MVP продуктов и внутренние сервисы"}</li>
          <li><span>02</span>{locale === "en" ? "React and Next.js frontend builds" : "Frontend на React и Next.js"}</li>
          <li><span>03</span>{locale === "en" ? "Design systems and interface refactors" : "Дизайн-системы и рефакторинг интерфейсов"}</li>
          <li><span>04</span>{locale === "en" ? "Performance and accessibility improvements" : "Улучшение скорости и доступности"}</li>
        </ul>
      </section>
    </main>
  );
}
