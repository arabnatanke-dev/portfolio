"use client";

import Link from "next/link";
import { Reveal, useSite } from "./SiteProvider";

/** Renders the about page as a concise professional manifesto rather than a biography. */
export function AboutPage() {
  const { locale } = useSite();

  const principles = [
    {
      title: locale === "en" ? "Clarity before cleverness" : "Ясность важнее эффектности",
      text: locale === "en" ? "The best solution is the one the team can understand, maintain and extend." : "Лучшее решение — то, которое команда может понять, поддерживать и развивать.",
    },
    {
      title: locale === "en" ? "Performance is design" : "Производительность — это дизайн",
      text: locale === "en" ? "A fast interface feels more trustworthy, focused and respectful." : "Быстрый интерфейс ощущается более надёжным, понятным и уважительным.",
    },
    {
      title: locale === "en" ? "Systems over one-offs" : "Системы вместо разовых решений",
      text: locale === "en" ? "Reusable foundations make every next feature faster and more consistent." : "Переиспользуемая основа ускоряет каждую следующую функцию и сохраняет целостность.",
    },
  ];

  return (
    <main id="main-content" className="page-main">
      <section className="page-hero about-hero section-shell">
        <p className="eyebrow">02 · {locale === "en" ? "About me" : "Обо мне"}</p>
        <h1>
          {locale === "en" ? "I care about the " : "Мне важен "}
          <em>{locale === "en" ? "whole experience." : "весь опыт целиком."}</em>
        </h1>
        <div className="about-hero-grid">
          <p>
            {locale === "en"
              ? "I’m Abdulla, a full-stack developer working remotely with international teams. I build modern web products with equal attention to how they work, how they feel and how they grow."
              : "Я Абдулла, full-stack разработчик, работающий удалённо с международными командами. Создаю современные веб-продукты, уделяя одинаковое внимание их работе, ощущениям и дальнейшему росту."}
          </p>
          <div className="portrait-placeholder" aria-label="Abdulla Chukhray monogram portrait">
            <span>AC</span>
            <i>Remote · 2026</i>
          </div>
        </div>
      </section>

      <section className="manifesto section-shell">
        <Reveal>
          <blockquote>
            “{locale === "en"
              ? "Great software is not only correct. It is calm, clear and considerate."
              : "Сильный продукт не только работает правильно. Он спокойный, ясный и внимательный."}”
          </blockquote>
        </Reveal>
      </section>

      <section className="principles section-shell">
        <div className="section-heading">
          <p className="eyebrow">{locale === "en" ? "Working principles" : "Принципы работы"}</p>
          <h2>{locale === "en" ? "How I make decisions." : "Как я принимаю решения."}</h2>
        </div>
        <div className="principle-list">
          {principles.map((principle, index) => (
            <Reveal key={principle.title}>
              <article>
                <span>0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact-cta section-shell">
        <p className="eyebrow">{locale === "en" ? "Next step" : "Следующий шаг"}</p>
        <h2>{locale === "en" ? "Let’s build the right thing, well." : "Давайте создадим правильный продукт — качественно."}</h2>
        <Link className="button button-light" href="/contact">
          {locale === "en" ? "Work with me" : "Работать со мной"} ↗
        </Link>
      </section>
    </main>
  );
}
