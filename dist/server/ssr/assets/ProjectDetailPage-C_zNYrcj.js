import { t as require_jsx_runtime } from "../index.js";
import { Reveal, t as Link, useSite } from "./SiteProvider-CbjZ09ey.js";
import { r as t, t as ProjectVisual } from "./ProjectVisual-BFuD_Cbh.js";
//#region app/components/ProjectDetailPage.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Renders a detailed project story from challenge through future improvements. */
function ProjectDetailPage({ project }) {
	const { locale } = useSite();
	const storyBlocks = [
		{
			number: "01",
			title: locale === "en" ? "The challenge" : "Задача",
			text: t(project.challenge, locale)
		},
		{
			number: "02",
			title: locale === "en" ? "The solution" : "Решение",
			text: t(project.solution, locale)
		},
		{
			number: "03",
			title: locale === "en" ? "Architecture" : "Архитектура",
			text: t(project.architecture, locale)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "page-main case-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "case-hero section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "back-link",
						href: "/projects",
						children: ["← ", locale === "en" ? "All projects" : "Все проекты"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "case-title-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: [
								project.index,
								" · ",
								project.category,
								" · ",
								project.year
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: project.title })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.summary, locale) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, {
						project,
						large: true
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "case-metrics section-shell",
				children: project.metrics.map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: metric.value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(metric.label, locale) })] }, metric.value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "case-story section-shell",
				children: storyBlocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "story-block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: block.number }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: block.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block.text })
					]
				}) }, block.number))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "case-system section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: locale === "en" ? "The system" : "Система"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "Designed to stay clear as the product grows." : "Спроектировано так, чтобы сохранять ясность при росте." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "architecture-map",
						"aria-label": "Project architecture diagram",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "architecture-node",
								children: [
									"Next.js",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Interface" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "architecture-node",
								children: [
									"Service layer",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Business logic" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "architecture-node",
								children: [
									"PostgreSQL",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Data" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "case-tech",
						children: project.technologies.map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: technology }, technology))
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "walkthrough section-shell",
				id: "walkthrough",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "walkthrough-screen",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, { project }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "play-pulse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "▶" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "walkthrough-caption",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01:12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: locale === "en" ? "Product walkthrough" : "Обзор продукта" })]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "case-retrospective section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: locale === "en" ? "What got difficult" : "Сложности"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "The hard part was the useful part." : "Сложная часть оказалась самой полезной." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.difficulties, locale) })
					] }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: locale === "en" ? "What I learned" : "Чему научился"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "A stronger product mindset." : "Более сильное продуктовое мышление." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.learning, locale) })
					] }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: locale === "en" ? "What comes next" : "Что дальше"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "The next version is already visible." : "Следующая версия уже видна." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.future, locale) })
					] }) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "case-links section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: locale === "en" ? "Explore the build" : "Посмотреть проект"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "See it in context." : "Посмотрите в контексте." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "button button-primary",
					href: "#walkthrough",
					children: [locale === "en" ? "Live demo" : "Live demo", " ↗"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "button button-ghost",
					href: "https://github.com/",
					target: "_blank",
					rel: "noreferrer",
					children: "GitHub ↗"
				})] })]
			})
		]
	});
}
//#endregion
export { ProjectDetailPage };
