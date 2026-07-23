"use client";

import Link from "next/link";
import type { Project } from "../content";
import { t } from "../content";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal, useSite } from "./SiteProvider";

/** Renders a detailed project story from challenge through future improvements. */
export function ProjectDetailPage({ project }: { project: Project }) {
  const { locale } = useSite();

  const storyBlocks = [
    {
      number: "01",
      title: locale === "en" ? "The challenge" : "Задача",
      text: t(project.challenge, locale),
    },
    {
      number: "02",
      title: locale === "en" ? "The solution" : "Решение",
      text: t(project.solution, locale),
    },
    {
      number: "03",
      title: locale === "en" ? "Architecture" : "Архитектура",
      text: t(project.architecture, locale),
    },
  ];

  return (
    <main id="main-content" className="page-main case-page">
      <section className="case-hero section-shell">
        <Link className="back-link" href="/projects">← {locale === "en" ? "All projects" : "Все проекты"}</Link>
        <div className="case-title-row">
          <div>
            <p className="eyebrow">{project.index} · {project.category} · {project.year}</p>
            <h1>{project.title}</h1>
          </div>
          <p>{t(project.summary, locale)}</p>
        </div>
        <ProjectVisual project={project} large />
      </section>

      <section className="case-metrics section-shell">
        {project.metrics.map((metric) => (
          <div key={metric.value}>
            <strong>{metric.value}</strong>
            <span>{t(metric.label, locale)}</span>
          </div>
        ))}
      </section>

      <section className="case-story section-shell">
        {storyBlocks.map((block) => (
          <Reveal key={block.number}>
            <article className="story-block">
              <span>{block.number}</span>
              <h2>{block.title}</h2>
              <p>{block.text}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="case-system section-shell">
          <div>
            <p className="eyebrow">{locale === "en" ? "The system" : "Система"}</p>
            <h2>{locale === "en" ? "Designed to stay clear as the product grows." : "Спроектировано так, чтобы сохранять ясность при росте."}</h2>
          </div>
          <div className="architecture-map" aria-label="Project architecture diagram">
            <div className="architecture-node">Next.js<br /><small>Interface</small></div>
            <span>→</span>
            <div className="architecture-node">Service layer<br /><small>Business logic</small></div>
            <span>→</span>
            <div className="architecture-node">PostgreSQL<br /><small>Data</small></div>
          </div>
          <div className="case-tech">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="walkthrough section-shell" id="walkthrough">
          <div className="walkthrough-screen">
            <ProjectVisual project={project} />
            <div className="play-pulse"><span>▶</span></div>
            <div className="walkthrough-caption">
              <span>01:12</span>
              <b>{locale === "en" ? "Product walkthrough" : "Обзор продукта"}</b>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="case-retrospective section-shell">
        <Reveal>
          <article>
            <p className="eyebrow">{locale === "en" ? "What got difficult" : "Сложности"}</p>
            <h2>{locale === "en" ? "The hard part was the useful part." : "Сложная часть оказалась самой полезной."}</h2>
            <p>{t(project.difficulties, locale)}</p>
          </article>
        </Reveal>
        <Reveal>
          <article>
            <p className="eyebrow">{locale === "en" ? "What I learned" : "Чему научился"}</p>
            <h2>{locale === "en" ? "A stronger product mindset." : "Более сильное продуктовое мышление."}</h2>
            <p>{t(project.learning, locale)}</p>
          </article>
        </Reveal>
        <Reveal>
          <article>
            <p className="eyebrow">{locale === "en" ? "What comes next" : "Что дальше"}</p>
            <h2>{locale === "en" ? "The next version is already visible." : "Следующая версия уже видна."}</h2>
            <p>{t(project.future, locale)}</p>
          </article>
        </Reveal>
      </section>

      <section className="case-links section-shell">
        <div>
          <p className="eyebrow">{locale === "en" ? "Explore the build" : "Посмотреть проект"}</p>
          <h2>{locale === "en" ? "See it in context." : "Посмотрите в контексте."}</h2>
        </div>
        <div>
          <a className="button button-primary" href="#walkthrough">{locale === "en" ? "Live demo" : "Live demo"} ↗</a>
          <a className="button button-ghost" href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </section>
    </main>
  );
}
