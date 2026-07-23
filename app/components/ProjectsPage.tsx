"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projects, t } from "../content";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal, useSite } from "./SiteProvider";

type Filter = "All" | "Frontend" | "Backend" | "Full Stack" | "React" | "Next.js";

const filters: Filter[] = ["All", "Frontend", "Backend", "Full Stack", "React", "Next.js"];

/** Renders the complete project archive with client-side technology filters. */
export function ProjectsPage() {
  const { locale } = useSite();
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  // Recomputes the archive only when the visitor selects a different filter.
  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.category === activeFilter ||
        project.technologies.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <main id="main-content" className="page-main">
      <section className="page-hero section-shell">
        <p className="eyebrow">03 · {locale === "en" ? "Project archive" : "Архив проектов"}</p>
        <h1>
          {locale === "en" ? "Selected work, " : "Избранные проекты, "}
          <em>{locale === "en" ? "explained." : "с объяснением."}</em>
        </h1>
        <p>
          {locale === "en"
            ? "Not just what I built, but why I built it this way, what got difficult and what the work taught me."
            : "Не только что я создал, но почему сделал именно так, какие сложности возникли и чему научила работа."}
        </p>
      </section>

      <section className="project-archive section-shell">
        <div className="filter-bar" role="group" aria-label="Project filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === "All" && locale === "ru" ? "Все" : filter}
            </button>
          ))}
        </div>

        <div className="archive-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <Reveal key={project.slug}>
              <article className="archive-card">
                <Link href={`/projects/${project.slug}`} className="archive-visual-link">
                  <ProjectVisual project={project} />
                </Link>
                <div className="archive-copy">
                  <div className="project-meta">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h2>{project.title}</h2>
                  <p>{t(project.summary, locale)}</p>
                  <div className="tag-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <Link className="text-link" href={`/projects/${project.slug}`}>
                      {locale === "en" ? "Open case study" : "Открыть кейс"} <span>↗</span>
                    </Link>
                    <a className="muted-link" href="https://github.com/" target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          {visibleProjects.length === 0 && (
            <div className="empty-state">
              <span>0</span>
              <p>{locale === "en" ? "No projects in this filter yet." : "В этой категории пока нет проектов."}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
