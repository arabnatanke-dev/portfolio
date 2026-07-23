"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects, t } from "../content";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal, useSite } from "./SiteProvider";

const pageCopy = {
  en: {
    eyebrow: "Full-Stack Developer · Remote",
    headlineA: "I build digital products",
    headlineB: "that feel",
    headlineAccent: "inevitable.",
    intro:
      "From thoughtful interfaces to reliable infrastructure — I turn complex ideas into fast, accessible products people enjoy using.",
    viewProjects: "Explore selected work",
    contact: "Start a conversation",
    scroll: "Scroll to discover",
    aboutLabel: "Why me",
    aboutTitle: "A developer who sees the whole product.",
    aboutBody:
      "I combine engineering discipline with a strong eye for product and detail. The result is clean code, clear interfaces and systems designed to grow — not just launch.",
    aboutLink: "More about my approach",
    stackLabel: "Core toolkit",
    stackTitle: "Built with tools that earn their place.",
    skillsLabel: "Capabilities",
    skillsTitle: "From the first pixel to production.",
    workLabel: "Selected work",
    workTitle: "Projects with a reason behind every decision.",
    allProjects: "View all projects",
    caseStudy: "Read case study",
    demo: "Live demo",
    pathLabel: "My path",
    pathTitle: "Always learning. Always shipping.",
    valueLabel: "The difference",
    valueTitle: "What you can expect when we work together.",
    processLabel: "Process",
    processTitle: "A clear path from idea to delivery.",
    faqLabel: "FAQ",
    faqTitle: "A few useful answers.",
    ctaLabel: "Have a project in mind?",
    ctaTitle: "Let’s make something useful—and memorable.",
    ctaButton: "Tell me about your project",
  },
  ru: {
    eyebrow: "Full-Stack разработчик · Удалённо",
    headlineA: "Создаю цифровые продукты,",
    headlineB: "которые кажутся",
    headlineAccent: "неизбежными.",
    intro:
      "От продуманных интерфейсов до надёжной инфраструктуры — превращаю сложные идеи в быстрые и доступные продукты, которыми приятно пользоваться.",
    viewProjects: "Смотреть проекты",
    contact: "Начать разговор",
    scroll: "Листайте дальше",
    aboutLabel: "Почему я",
    aboutTitle: "Разработчик, который видит продукт целиком.",
    aboutBody:
      "Объединяю инженерную дисциплину с вниманием к продукту и деталям. Результат — чистый код, ясные интерфейсы и системы, готовые не только к запуску, но и к росту.",
    aboutLink: "Подробнее о моём подходе",
    stackLabel: "Основной стек",
    stackTitle: "Инструменты, каждый из которых заслуживает своё место.",
    skillsLabel: "Навыки",
    skillsTitle: "От первого пикселя до продакшена.",
    workLabel: "Избранные проекты",
    workTitle: "Проекты, где за каждым решением есть причина.",
    allProjects: "Все проекты",
    caseStudy: "Читать кейс",
    demo: "Live demo",
    pathLabel: "Мой путь",
    pathTitle: "Всегда учусь. Всегда создаю.",
    valueLabel: "Преимущества",
    valueTitle: "Что вы получаете, работая со мной.",
    processLabel: "Процесс",
    processTitle: "Понятный путь от идеи до результата.",
    faqLabel: "FAQ",
    faqTitle: "Ответы на важные вопросы.",
    ctaLabel: "Есть идея проекта?",
    ctaTitle: "Давайте создадим что-то полезное и запоминающееся.",
    ctaButton: "Рассказать о проекте",
  },
};

const englishTypingPhrases = ["clean interfaces.", "scalable systems.", "useful products."];
const russianTypingPhrases = ["чистые интерфейсы.", "масштабируемые системы.", "полезные продукты."];

const stackGroups = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Prisma"] },
  { label: "Workflow", items: ["Git", "GitHub", "Vercel", "Figma"] },
];

const skills = [
  { name: "React / Next.js", value: 92 },
  { name: "TypeScript", value: 88 },
  { name: "CSS & Motion", value: 94 },
  { name: "Node.js", value: 84 },
];

const pathItems = [
  { year: "2025", title: "HTML & CSS", note: { en: "The foundation", ru: "Основа" } },
  { year: "2025", title: "JavaScript", note: { en: "Logic became interactive", ru: "Логика стала интерактивной" } },
  { year: "2025", title: "React", note: { en: "Interfaces became systems", ru: "Интерфейсы стали системами" } },
  { year: "2026", title: "Next.js", note: { en: "Products became scalable", ru: "Продукты стали масштабируемыми" } },
  { year: "Now", title: "Full Stack", note: { en: "The complete picture", ru: "Полная картина" } },
];

const values = [
  { number: "01", title: "Responsive by default", text: { en: "Every layout is considered from wide screens to the smallest phone.", ru: "Каждый интерфейс продуман для любого экрана — от широкого монитора до телефона." } },
  { number: "02", title: "Performance-minded", text: { en: "Speed is part of the experience, measured from the start.", ru: "Скорость — часть опыта, и она измеряется с самого начала." } },
  { number: "03", title: "Accessible & SEO-ready", text: { en: "Semantic, inclusive foundations that people and search engines understand.", ru: "Семантичная и доступная основа, понятная людям и поисковым системам." } },
  { number: "04", title: "Built to evolve", text: { en: "Reusable components and architecture that support the next version.", ru: "Переиспользуемые компоненты и архитектура, готовая к следующей версии." } },
];

const processItems = [
  { number: "01", en: "Discussion", ru: "Обсуждение" },
  { number: "02", en: "Planning", ru: "Планирование" },
  { number: "03", en: "Development", ru: "Разработка" },
  { number: "04", en: "Testing", ru: "Тестирование" },
  { number: "05", en: "Delivery", ru: "Запуск" },
];

const faqItems = [
  {
    q: { en: "What technologies do you use?", ru: "Какие технологии вы используете?" },
    a: { en: "My core stack is React, Next.js, TypeScript and Node.js, with PostgreSQL and Prisma for data-heavy products.", ru: "Мой основной стек — React, Next.js, TypeScript и Node.js, а для работы с данными — PostgreSQL и Prisma." },
  },
  {
    q: { en: "How long does a project take?", ru: "Сколько занимает разработка?" },
    a: { en: "A focused landing page usually takes 1–2 weeks; a product MVP typically takes 4–8 weeks, depending on scope.", ru: "Сфокусированный лендинг обычно занимает 1–2 недели, а MVP продукта — 4–8 недель в зависимости от объёма." },
  },
  {
    q: { en: "Can you work with an existing codebase?", ru: "Работаете ли вы с существующими проектами?" },
    a: { en: "Yes. I can audit, improve and extend an existing React or Next.js product without forcing a full rewrite.", ru: "Да. Я могу провести аудит, улучшить и развить существующий React или Next.js продукт без полной переработки." },
  },
  {
    q: { en: "Can I hire you for frontend only?", ru: "Можно заказать только Frontend?" },
    a: { en: "Absolutely. I can join for a focused interface build, a design-system sprint or frontend performance work.", ru: "Конечно. Я могу подключиться к созданию интерфейса, дизайн-системы или оптимизации производительности фронтенда." },
  },
];

/** Creates the subtle typewriter phrase in the hero without hiding core text from SEO. */
function TypingLine() {
  const { locale } = useSite();
  const phrases = locale === "en" ? englishTypingPhrases : russianTypingPhrases;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Advances the typewriter one character at a time and pauses at full phrases.
  useEffect(() => {
    const phrase = phrases[phraseIndex];
    const doneTyping = !deleting && text === phrase;
    const doneDeleting = deleting && text.length === 0;
    const delay = doneTyping ? 1500 : doneDeleting ? 280 : deleting ? 32 : 58;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }

      if (doneDeleting) {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
        return;
      }

      setText(deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, phraseIndex, phrases, text]);

  // Resets animation content when the visitor switches language.
  useEffect(() => {
    setText("");
    setPhraseIndex(0);
    setDeleting(false);
  }, [locale]);

  return (
    <p className="typing-line">
      <span className="typing-prompt">&gt;</span> {text}
      <span className="typing-caret" aria-hidden="true" />
    </p>
  );
}

/** Renders a compact interactive accordion item for the FAQ section. */
function FaqItem({
  item,
}: {
  item: (typeof faqItems)[number];
}) {
  const { locale } = useSite();
  const [open, setOpen] = useState(false);

  /** Toggles the answer while preserving native button keyboard behavior. */
  function toggleAnswer() {
    setOpen((current) => !current);
  }

  return (
    <div className={`faq-item ${open ? "is-open" : ""}`}>
      <button type="button" onClick={toggleAnswer} aria-expanded={open}>
        <span>{t(item.q, locale)}</span>
        <i aria-hidden="true">{open ? "−" : "+"}</i>
      </button>
      <div className="faq-answer">
        <p>{t(item.a, locale)}</p>
      </div>
    </div>
  );
}

/** Animates the selected-project total when the section enters the React tree. */
function AnimatedProjectCount() {
  const [count, setCount] = useState(0);

  // Uses a short frame-based animation while keeping the final number deterministic.
  useEffect(() => {
    const startTime = window.performance.now();
    const duration = 900;
    let frameId = 0;

    /** Advances the count toward the project total with an eased curve. */
    function updateCount(currentTime: number) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(projects.length * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateCount);
      }
    }

    frameId = window.requestAnimationFrame(updateCount);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return <span className="project-count">{String(count).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>;
}

/** Composes the full narrative home page and its major portfolio sections. */
export function HomePage() {
  const { locale } = useSite();
  const copy = pageCopy[locale];

  return (
    <main id="main-content">
      <section className="hero section-shell">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            {copy.eyebrow}
          </p>
          <h1>
            <span>{copy.headlineA}</span>
            <span>{copy.headlineB} <em>{copy.headlineAccent}</em></span>
          </h1>
          <p className="hero-intro">{copy.intro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">
              {copy.viewProjects} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-ghost" href="/contact">
              {copy.contact}
            </Link>
          </div>
          <TypingLine />
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-core">
            <span>AC</span>
            <small>FULL STACK</small>
          </div>
          <span className="orbit-tag tag-react">React</span>
          <span className="orbit-tag tag-next">Next.js</span>
          <span className="orbit-tag tag-ts">TypeScript</span>
          <span className="orbit-tag tag-node">Node.js</span>
        </div>
        <a className="scroll-cue" href="#about">
          <span>{copy.scroll}</span>
          <i aria-hidden="true">↓</i>
        </a>
      </section>

      <section className="marquee" aria-label="Core values">
        <div className="marquee-track">
          <span>PRODUCT THINKING</span><i>✦</i>
          <span>CLEAN CODE</span><i>✦</i>
          <span>FAST INTERFACES</span><i>✦</i>
          <span>SCALABLE SYSTEMS</span><i>✦</i>
          <span>PRODUCT THINKING</span><i>✦</i>
          <span>CLEAN CODE</span><i>✦</i>
        </div>
      </section>

      <Reveal>
        <section className="about-section section-shell" id="about">
          <div className="section-index">01</div>
          <div className="section-heading">
            <p className="eyebrow">{copy.aboutLabel}</p>
            <h2>{copy.aboutTitle}</h2>
          </div>
          <div className="about-copy">
            <p>{copy.aboutBody}</p>
            <Link className="text-link" href="/about">
              {copy.aboutLink} <span>↗</span>
            </Link>
          </div>
          <div className="about-principles">
            <span>01 · Product mindset</span>
            <span>02 · Detail oriented</span>
            <span>03 · Clear communication</span>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-section section-shell">
          <div className="section-index">02</div>
          <div className="section-heading wide-heading">
            <p className="eyebrow">{copy.stackLabel}</p>
            <h2>{copy.stackTitle}</h2>
          </div>
          <div className="stack-grid">
            {stackGroups.map((group, groupIndex) => (
              <article className="stack-card" key={group.label}>
                <span className="card-number">0{groupIndex + 1}</span>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="skills-section section-shell">
          <div className="skills-copy">
            <p className="eyebrow">{copy.skillsLabel}</p>
            <h2>{copy.skillsTitle}</h2>
            <p className="section-body">
              {locale === "en"
                ? "Balanced skills create better products. I work across interaction, architecture and delivery."
                : "Сбалансированные навыки создают лучшие продукты. Я работаю с интерфейсом, архитектурой и запуском."}
            </p>
          </div>
          <div className="skill-bars">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>
                <div><span>{skill.name}</span><b>{skill.value}%</b></div>
                <div className="skill-track"><i style={{ width: `${skill.value}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="work-section section-shell">
        <div className="work-heading">
          <div>
            <p className="eyebrow">{copy.workLabel}</p>
            <h2>{copy.workTitle}</h2>
          </div>
          <div className="work-heading-actions">
            <AnimatedProjectCount />
            <Link className="button button-ghost" href="/projects">{copy.allProjects} ↗</Link>
          </div>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <article className="project-card">
                <Link className="project-image-link" href={`/projects/${project.slug}`} aria-label={`${copy.caseStudy}: ${project.title}`}>
                  <ProjectVisual project={project} />
                </Link>
                <div className="project-card-copy">
                  <div className="project-meta">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{t(project.summary, locale)}</p>
                  <div className="tag-list">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-links">
                    <Link className="text-link" href={`/projects/${project.slug}`}>
                      {copy.caseStudy} <span>↗</span>
                    </Link>
                    <Link className="muted-link" href={`/projects/${project.slug}#walkthrough`}>
                      {copy.demo} ↗
                    </Link>
                    <a className="muted-link" href="https://github.com/" target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="path-section section-shell">
          <div className="section-heading">
            <p className="eyebrow">{copy.pathLabel}</p>
            <h2>{copy.pathTitle}</h2>
          </div>
          <div className="timeline">
            {pathItems.map((item, index) => (
              <div className="timeline-item" key={`${item.year}-${item.title}`}>
                <span className="timeline-year">{item.year}</span>
                <i className="timeline-dot" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{t(item.note, locale)}</p>
                </div>
                {index < pathItems.length - 1 && <span className="timeline-arrow">→</span>}
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="value-section section-shell">
        <div className="value-heading">
          <p className="eyebrow">{copy.valueLabel}</p>
          <h2>{copy.valueTitle}</h2>
        </div>
        <div className="value-grid">
          {values.map((value) => (
            <Reveal key={value.number}>
              <article className="value-card">
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{t(value.text, locale)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="process-section section-shell">
          <div className="process-heading">
            <p className="eyebrow">{copy.processLabel}</p>
            <h2>{copy.processTitle}</h2>
          </div>
          <div className="process-list">
            {processItems.map((item) => (
              <div className="process-step" key={item.number}>
                <span>{item.number}</span>
                <h3>{item[locale]}</h3>
                <i aria-hidden="true">↘</i>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="faq-section section-shell">
          <div className="faq-heading">
            <p className="eyebrow">{copy.faqLabel}</p>
            <h2>{copy.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item) => <FaqItem item={item} key={item.q.en} />)}
          </div>
        </section>
      </Reveal>

      <section className="contact-cta section-shell">
        <p className="eyebrow">{copy.ctaLabel}</p>
        <h2>{copy.ctaTitle}</h2>
        <Link className="button button-light" href="/contact">
          {copy.ctaButton} <span>↗</span>
        </Link>
        <div className="cta-orbit" aria-hidden="true"><span>AC</span></div>
      </section>
    </main>
  );
}
