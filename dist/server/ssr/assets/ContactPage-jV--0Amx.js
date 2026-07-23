import { t as require_jsx_runtime } from "../index.js";
import { useSite } from "./SiteProvider-CbjZ09ey.js";
//#region app/components/ContactPage.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Presents a focused contact page with direct, low-friction ways to connect. */
function ContactPage() {
	const { locale } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "page-main contact-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "page-hero contact-hero section-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: ["05 · ", locale === "en" ? "Contact" : "Контакты"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [locale === "en" ? "Have a challenge worth " : "Есть задача, которую стоит ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: locale === "en" ? "solving?" : "решить?" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "Tell me what you’re building, where it is stuck and what a successful outcome looks like. I usually reply within one business day." : "Расскажите, что вы создаёте, где возникла сложность и каким должен быть успешный результат. Обычно отвечаю в течение одного рабочего дня." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "contact-grid section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "contact-primary",
					href: "mailto:hello@abdullachukhray.dev",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locale === "en" ? "Best way to reach me" : "Лучший способ связаться" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "hello@abdullachukhray.dev" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "↗" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "contact-links",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://github.com/",
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GitHub" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "↗" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.linkedin.com/",
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LinkedIn" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "↗" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://t.me/",
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Telegram" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "↗" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.fiverr.com/",
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fiverr" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "↗" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "project-fit section-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: locale === "en" ? "A good fit" : "Подходящие задачи"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: locale === "en" ? "The work I can help with." : "С чем я могу помочь." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), locale === "en" ? "Product MVPs and internal tools" : "MVP продуктов и внутренние сервисы"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), locale === "en" ? "React and Next.js frontend builds" : "Frontend на React и Next.js"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), locale === "en" ? "Design systems and interface refactors" : "Дизайн-системы и рефакторинг интерфейсов"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "04" }), locale === "en" ? "Performance and accessibility improvements" : "Улучшение скорости и доступности"] })
				] })]
			})
		]
	});
}
//#endregion
export { ContactPage };
