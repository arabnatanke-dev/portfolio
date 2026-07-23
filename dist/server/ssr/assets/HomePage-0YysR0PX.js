import { C as __toESM, t as require_jsx_runtime, y as require_react } from "../index.js";
import { Reveal, t as Link, useSite } from "./SiteProvider-CbjZ09ey.js";
import { n as projects, r as t, t as ProjectVisual } from "./ProjectVisual-BFuD_Cbh.js";
//#region app/components/HomePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var pageCopy = {
	en: {
		eyebrow: "Full-Stack Developer · Remote",
		headlineA: "I build digital products",
		headlineB: "that feel",
		headlineAccent: "inevitable.",
		intro: "From thoughtful interfaces to reliable infrastructure — I turn complex ideas into fast, accessible products people enjoy using.",
		viewProjects: "Explore selected work",
		contact: "Start a conversation",
		scroll: "Scroll to discover",
		aboutLabel: "Why me",
		aboutTitle: "A developer who sees the whole product.",
		aboutBody: "I combine engineering discipline with a strong eye for product and detail. The result is clean code, clear interfaces and systems designed to grow — not just launch.",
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
		ctaButton: "Tell me about your project"
	},
	ru: {
		eyebrow: "Full-Stack разработчик · Удалённо",
		headlineA: "Создаю цифровые продукты,",
		headlineB: "которые кажутся",
		headlineAccent: "неизбежными.",
		intro: "От продуманных интерфейсов до надёжной инфраструктуры — превращаю сложные идеи в быстрые и доступные продукты, которыми приятно пользоваться.",
		viewProjects: "Смотреть проекты",
		contact: "Начать разговор",
		scroll: "Листайте дальше",
		aboutLabel: "Почему я",
		aboutTitle: "Разработчик, который видит продукт целиком.",
		aboutBody: "Объединяю инженерную дисциплину с вниманием к продукту и деталям. Результат — чистый код, ясные интерфейсы и системы, готовые не только к запуску, но и к росту.",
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
		ctaButton: "Рассказать о проекте"
	}
};
var englishTypingPhrases = [
	"clean interfaces.",
	"scalable systems.",
	"useful products."
];
var russianTypingPhrases = [
	"чистые интерфейсы.",
	"масштабируемые системы.",
	"полезные продукты."
];
var stackGroups = [
	{
		label: "Frontend",
		items: [
			"React",
			"Next.js",
			"TypeScript",
			"Tailwind CSS"
		]
	},
	{
		label: "Backend",
		items: [
			"Node.js",
			"Express",
			"PostgreSQL",
			"Prisma"
		]
	},
	{
		label: "Workflow",
		items: [
			"Git",
			"GitHub",
			"Vercel",
			"Figma"
		]
	}
];
var skills = [
	{
		name: "React / Next.js",
		value: 92
	},
	{
		name: "TypeScript",
		value: 88
	},
	{
		name: "CSS & Motion",
		value: 94
	},
	{
		name: "Node.js",
		value: 84
	}
];
var pathItems = [
	{
		year: "2025",
		title: "HTML & CSS",
		note: {
			en: "The foundation",
			ru: "Основа"
		}
	},
	{
		year: "2025",
		title: "JavaScript",
		note: {
			en: "Logic became interactive",
			ru: "Логика стала интерактивной"
		}
	},
	{
		year: "2025",
		title: "React",
		note: {
			en: "Interfaces became systems",
			ru: "Интерфейсы стали системами"
		}
	},
	{
		year: "2026",
		title: "Next.js",
		note: {
			en: "Products became scalable",
			ru: "Продукты стали масштабируемыми"
		}
	},
	{
		year: "Now",
		title: "Full Stack",
		note: {
			en: "The complete picture",
			ru: "Полная картина"
		}
	}
];
var values = [
	{
		number: "01",
		title: "Responsive by default",
		text: {
			en: "Every layout is considered from wide screens to the smallest phone.",
			ru: "Каждый интерфейс продуман для любого экрана — от широкого монитора до телефона."
		}
	},
	{
		number: "02",
		title: "Performance-minded",
		text: {
			en: "Speed is part of the experience, measured from the start.",
			ru: "Скорость — часть опыта, и она измеряется с самого начала."
		}
	},
	{
		number: "03",
		title: "Accessible & SEO-ready",
		text: {
			en: "Semantic, inclusive foundations that people and search engines understand.",
			ru: "Семантичная и доступная основа, понятная людям и поисковым системам."
		}
	},
	{
		number: "04",
		title: "Built to evolve",
		text: {
			en: "Reusable components and architecture that support the next version.",
			ru: "Переиспользуемые компоненты и архитектура, готовая к следующей версии."
		}
	}
];
var processItems = [
	{
		number: "01",
		en: "Discussion",
		ru: "Обсуждение"
	},
	{
		number: "02",
		en: "Planning",
		ru: "Планирование"
	},
	{
		number: "03",
		en: "Development",
		ru: "Разработка"
	},
	{
		number: "04",
		en: "Testing",
		ru: "Тестирование"
	},
	{
		number: "05",
		en: "Delivery",
		ru: "Запуск"
	}
];
var faqItems = [
	{
		q: {
			en: "What technologies do you use?",
			ru: "Какие технологии вы используете?"
		},
		a: {
			en: "My core stack is React, Next.js, TypeScript and Node.js, with PostgreSQL and Prisma for data-heavy products.",
			ru: "Мой основной стек — React, Next.js, TypeScript и Node.js, а для работы с данными — PostgreSQL и Prisma."
		}
	},
	{
		q: {
			en: "How long does a project take?",
			ru: "Сколько занимает разработка?"
		},
		a: {
			en: "A focused landing page usually takes 1–2 weeks; a product MVP typically takes 4–8 weeks, depending on scope.",
			ru: "Сфокусированный лендинг обычно занимает 1–2 недели, а MVP продукта — 4–8 недель в зависимости от объёма."
		}
	},
	{
		q: {
			en: "Can you work with an existing codebase?",
			ru: "Работаете ли вы с существующими проектами?"
		},
		a: {
			en: "Yes. I can audit, improve and extend an existing React or Next.js product without forcing a full rewrite.",
			ru: "Да. Я могу провести аудит, улучшить и развить существующий React или Next.js продукт без полной переработки."
		}
	},
	{
		q: {
			en: "Can I hire you for frontend only?",
			ru: "Можно заказать только Frontend?"
		},
		a: {
			en: "Absolutely. I can join for a focused interface build, a design-system sprint or frontend performance work.",
			ru: "Конечно. Я могу подключиться к созданию интерфейса, дизайн-системы или оптимизации производительности фронтенда."
		}
	}
];
/** Creates the subtle typewriter phrase in the hero without hiding core text from SEO. */
function TypingLine() {
	const { locale } = useSite();
	const phrases = locale === "en" ? englishTypingPhrases : russianTypingPhrases;
	const [phraseIndex, setPhraseIndex] = (0, import_react.useState)(0);
	const [text, setText] = (0, import_react.useState)("");
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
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
	}, [
		deleting,
		phraseIndex,
		phrases,
		text
	]);
	(0, import_react.useEffect)(() => {
		setText("");
		setPhraseIndex(0);
		setDeleting(false);
	}, [locale]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "typing-line",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "typing-prompt",
				children: ">"
			}),
			" ",
			text,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "typing-caret",
				"aria-hidden": "true"
			})
		]
	});
}
/** Renders a compact interactive accordion item for the FAQ section. */
function FaqItem({ item }) {
	const { locale } = useSite();
	const [open, setOpen] = (0, import_react.useState)(false);
	/** Toggles the answer while preserving native button keyboard behavior. */
	function toggleAnswer() {
		setOpen((current) => !current);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `faq-item ${open ? "is-open" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: toggleAnswer,
			"aria-expanded": open,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(item.q, locale) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
				"aria-hidden": "true",
				children: open ? "−" : "+"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "faq-answer",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(item.a, locale) })
		})]
	});
}
/** Animates the selected-project total when the section enters the React tree. */
function AnimatedProjectCount() {
	const [count, setCount] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const startTime = window.performance.now();
		const duration = 900;
		let frameId = 0;
		/** Advances the count toward the project total with an eased curve. */
		function updateCount(currentTime) {
			const progress = Math.min((currentTime - startTime) / duration, 1);
			const easedProgress = 1 - Math.pow(1 - progress, 3);
			setCount(Math.round(projects.length * easedProgress));
			if (progress < 1) frameId = window.requestAnimationFrame(updateCount);
		}
		frameId = window.requestAnimationFrame(updateCount);
		return () => window.cancelAnimationFrame(frameId);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "project-count",
		children: [
			String(count).padStart(2, "0"),
			" / ",
			String(projects.length).padStart(2, "0")
		]
	});
}
/** Composes the full narrative home page and its major portfolio sections. */
function HomePage() {
	const { locale } = useSite();
	const copy = pageCopy[locale];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "hero section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hero-noise",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "eyebrow hero-eyebrow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot" }), copy.eyebrow]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.headlineA }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								copy.headlineB,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: copy.headlineAccent })
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hero-intro",
								children: copy.intro
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "button button-primary",
									href: "/projects",
									children: [
										copy.viewProjects,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "↗"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "button button-ghost",
									href: "/contact",
									children: copy.contact
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypingLine, {})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-orbit",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit-ring ring-one" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit-ring ring-two" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "orbit-core",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AC" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "FULL STACK" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "orbit-tag tag-react",
								children: "React"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "orbit-tag tag-next",
								children: "Next.js"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "orbit-tag tag-ts",
								children: "TypeScript"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "orbit-tag tag-node",
								children: "Node.js"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "scroll-cue",
						href: "#about",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.scroll }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
							"aria-hidden": "true",
							children: "↓"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "marquee",
				"aria-label": "Core values",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "marquee-track",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRODUCT THINKING" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLEAN CODE" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FAST INTERFACES" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SCALABLE SYSTEMS" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRODUCT THINKING" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLEAN CODE" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "about-section section-shell",
				id: "about",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "section-index",
						children: "01"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.aboutLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.aboutTitle })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: copy.aboutBody }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "text-link",
							href: "/about",
							children: [
								copy.aboutLink,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-principles",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01 · Product mindset" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02 · Detail oriented" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03 · Clear communication" })
						]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "stack-section section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "section-index",
						children: "02"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading wide-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.stackLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.stackTitle })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stack-grid",
						children: stackGroups.map((group, groupIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "stack-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "card-number",
									children: ["0", groupIndex + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: group.label }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item)) })
							]
						}, group.label))
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "skills-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "skills-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.skillsLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.skillsTitle }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-body",
							children: locale === "en" ? "Balanced skills create better products. I work across interaction, architecture and delivery." : "Сбалансированные навыки создают лучшие продукты. Я работаю с интерфейсом, архитектурой и запуском."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "skill-bars",
					children: skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "skill-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: skill.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [skill.value, "%"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "skill-track",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${skill.value}%` } })
						})]
					}, skill.name))
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "work-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "work-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.workLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.workTitle })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "work-heading-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedProjectCount, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "button button-ghost",
							href: "/projects",
							children: [copy.allProjects, " ↗"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "project-list",
					children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "project-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							className: "project-image-link",
							href: `/projects/${project.slug}`,
							"aria-label": `${copy.caseStudy}: ${project.title}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, { project })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-card-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "project-meta",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.index }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.category }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.year })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: project.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.summary, locale) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "tag-list",
									children: project.technologies.map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: technology }, technology))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "project-links",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											className: "text-link",
											href: `/projects/${project.slug}`,
											children: [
												copy.caseStudy,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											className: "muted-link",
											href: `/projects/${project.slug}#walkthrough`,
											children: [copy.demo, " ↗"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "muted-link",
											href: "https://github.com/",
											target: "_blank",
											rel: "noreferrer",
											children: "GitHub ↗"
										})
									]
								})
							]
						})]
					}) }, project.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "path-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.pathLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.pathTitle })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "timeline",
					children: pathItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "timeline-item",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "timeline-year",
								children: item.year
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "timeline-dot" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(item.note, locale) })] }),
							index < pathItems.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "timeline-arrow",
								children: "→"
							})
						]
					}, `${item.year}-${item.title}`))
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "value-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "value-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.valueLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.valueTitle })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "value-grid",
					children: values.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "value-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value.number }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: value.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(value.text, locale) })
						]
					}) }, value.number))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "process-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "process-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.processLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.processTitle })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "process-list",
					children: processItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "process-step",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.number }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item[locale] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
								"aria-hidden": "true",
								children: "↘"
							})
						]
					}, item.number))
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "faq-section section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "faq-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.faqLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.faqTitle })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "faq-list",
					children: faqItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqItem, { item }, item.q.en))
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "contact-cta section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.ctaLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.ctaTitle }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "button button-light",
						href: "/contact",
						children: [
							copy.ctaButton,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cta-orbit",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AC" })
					})
				]
			})
		]
	});
}
//#endregion
export { HomePage };
