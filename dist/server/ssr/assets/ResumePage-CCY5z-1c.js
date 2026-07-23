import { t as require_jsx_runtime } from "../index.js";
import { t as Link, useSite } from "./SiteProvider-CbjZ09ey.js";
//#region app/components/ResumePage.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Renders a concise résumé that can later be paired with a downloadable PDF. */
function ResumePage() {
	const { locale } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "page-main resume-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-hero resume-hero section-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "eyebrow",
					children: ["04 · ", locale === "en" ? "Resume" : "Резюме"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Abdulla Chukhray" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "resume-intro",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Full-Stack Developer" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "Product-minded developer working across React interfaces, Next.js applications and Node.js services." : "Разработчик с продуктовым мышлением: React-интерфейсы, Next.js-приложения и Node.js-сервисы." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "button button-primary",
							href: "/contact",
							children: [locale === "en" ? "Request PDF resume" : "Запросить PDF-резюме", " ↗"]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "resume-content section-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "resume-block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: locale === "en" ? "Profile" : "Профиль"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "resume-large",
						children: locale === "en" ? "I turn product ideas into accessible, production-ready software with a focus on clarity, performance and maintainable architecture." : "Превращаю продуктовые идеи в доступные и готовые к продакшену решения с фокусом на ясность, скорость и поддерживаемую архитектуру."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "resume-block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: locale === "en" ? "Core capabilities" : "Ключевые навыки"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "resume-columns",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "React 19" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Next.js" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "TypeScript" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "HTML / CSS" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Node.js" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Express" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "PostgreSQL" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Prisma" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Git & GitHub" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Vercel" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Figma" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Docker · learning" })
							] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "resume-block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: locale === "en" ? "Selected experience" : "Избранный опыт"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "resume-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2026 — Now" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: locale === "en" ? "Independent Full-Stack Developer" : "Независимый Full-Stack разработчик" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "End-to-end web products, interface systems and performance work." : "Веб-продукты полного цикла, интерфейсные системы и оптимизация." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "resume-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2025 — 2026" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: locale === "en" ? "Frontend projects & product studies" : "Frontend-проекты и продуктовая практика" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "React, accessibility, responsive systems and modern web foundations." : "React, доступность, адаптивные системы и современная веб-основа." })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "resume-block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: locale === "en" ? "Languages" : "Языки"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "resume-language",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "English" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Professional" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "resume-language",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Русский" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Свободно" })]
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { ResumePage };
