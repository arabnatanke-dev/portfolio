import { t as require_jsx_runtime } from "../index.js";
import { Reveal, t as Link, useSite } from "./SiteProvider-CbjZ09ey.js";
//#region app/components/AboutPage.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Renders the about page as a concise professional manifesto rather than a biography. */
function AboutPage() {
	const { locale } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "page-main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "page-hero about-hero section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: ["02 · ", locale === "en" ? "About me" : "Обо мне"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [locale === "en" ? "I care about the " : "Мне важен ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: locale === "en" ? "whole experience." : "весь опыт целиком." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-hero-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "I’m Abdulla, a full-stack developer working remotely with international teams. I build modern web products with equal attention to how they work, how they feel and how they grow." : "Я Абдулла, full-stack разработчик, работающий удалённо с международными командами. Создаю современные веб-продукты, уделяя одинаковое внимание их работе, ощущениям и дальнейшему росту." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "portrait-placeholder",
							"aria-label": "Abdulla Chukhray monogram portrait",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AC" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Remote · 2026" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "manifesto section-shell",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { children: [
					"“",
					locale === "en" ? "Great software is not only correct. It is calm, clear and considerate." : "Сильный продукт не только работает правильно. Он спокойный, ясный и внимательный.",
					"”"
				] }) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "principles section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: locale === "en" ? "Working principles" : "Принципы работы"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "How I make decisions." : "Как я принимаю решения." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "principle-list",
					children: [
						{
							title: locale === "en" ? "Clarity before cleverness" : "Ясность важнее эффектности",
							text: locale === "en" ? "The best solution is the one the team can understand, maintain and extend." : "Лучшее решение — то, которое команда может понять, поддерживать и развивать."
						},
						{
							title: locale === "en" ? "Performance is design" : "Производительность — это дизайн",
							text: locale === "en" ? "A fast interface feels more trustworthy, focused and respectful." : "Быстрый интерфейс ощущается более надёжным, понятным и уважительным."
						},
						{
							title: locale === "en" ? "Systems over one-offs" : "Системы вместо разовых решений",
							text: locale === "en" ? "Reusable foundations make every next feature faster and more consistent." : "Переиспользуемая основа ускоряет каждую следующую функцию и сохраняет целостность."
						}
					].map((principle, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: principle.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: principle.text })
					] }) }, principle.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "contact-cta section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: locale === "en" ? "Next step" : "Следующий шаг"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "Let’s build the right thing, well." : "Давайте создадим правильный продукт — качественно." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "button button-light",
						href: "/contact",
						children: [locale === "en" ? "Work with me" : "Работать со мной", " ↗"]
					})
				]
			})
		]
	});
}
//#endregion
export { AboutPage };
