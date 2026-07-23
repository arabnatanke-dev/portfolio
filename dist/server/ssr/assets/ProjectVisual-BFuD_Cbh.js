import { t as require_jsx_runtime } from "../index.js";
//#region app/content.ts
var projects = [
	{
		slug: "saasboard",
		index: "01",
		title: "SaaSboard",
		category: "Full Stack",
		year: "2026",
		summary: {
			en: "A multi-workspace analytics platform that turns complex product data into clear decisions.",
			ru: "Мультипространственная аналитическая платформа, превращающая сложные продуктовые данные в понятные решения."
		},
		challenge: {
			en: "Design a dashboard that stays fast and understandable while processing thousands of live events across multiple workspaces.",
			ru: "Спроектировать дашборд, который остаётся быстрым и понятным при обработке тысяч событий в нескольких рабочих пространствах."
		},
		solution: {
			en: "I built a modular dashboard with progressive data loading, reusable chart primitives and role-aware navigation.",
			ru: "Я создал модульный дашборд с прогрессивной загрузкой данных, переиспользуемыми графиками и навигацией по ролям."
		},
		architecture: {
			en: "Next.js App Router handles the product shell and server rendering. PostgreSQL stores event data, Prisma models the domain, and a typed service layer keeps UI logic independent from storage.",
			ru: "Next.js App Router отвечает за оболочку и серверный рендеринг. PostgreSQL хранит события, Prisma описывает домен, а типизированный сервисный слой отделяет UI от хранилища."
		},
		difficulties: {
			en: "The main challenge was avoiding expensive chart rerenders. I normalized incoming data and memoized only the derived series that actually change.",
			ru: "Главной сложностью были дорогие перерисовки графиков. Я нормализовал входящие данные и мемоизировал только действительно изменяющиеся серии."
		},
		learning: {
			en: "I learned to treat perceived speed as a product feature, not a late optimization task.",
			ru: "Я научился относиться к воспринимаемой скорости как к продуктовой функции, а не поздней оптимизации."
		},
		future: {
			en: "Add anomaly detection, shared dashboards and background exports for larger datasets.",
			ru: "Добавить поиск аномалий, общие дашборды и фоновые экспорты для больших наборов данных."
		},
		technologies: [
			"Next.js",
			"TypeScript",
			"PostgreSQL",
			"Prisma",
			"Tailwind"
		],
		metrics: [
			{
				value: "38%",
				label: {
					en: "faster workflows",
					ru: "быстрее работа"
				}
			},
			{
				value: "92",
				label: {
					en: "Lighthouse score",
					ru: "оценка Lighthouse"
				}
			},
			{
				value: "6wk",
				label: {
					en: "from brief to MVP",
					ru: "от идеи до MVP"
				}
			}
		],
		accent: "lime"
	},
	{
		slug: "noble-finance",
		index: "02",
		title: "Noble Finance",
		category: "Frontend",
		year: "2026",
		summary: {
			en: "A focused personal finance experience that makes budgets and goals feel calm, not overwhelming.",
			ru: "Спокойный сервис личных финансов, который делает бюджеты и цели понятными, а не перегруженными."
		},
		challenge: {
			en: "Turn dense financial information into an interface people can understand in a few seconds.",
			ru: "Превратить плотную финансовую информацию в интерфейс, понятный за несколько секунд."
		},
		solution: {
			en: "I introduced a strong visual hierarchy, contextual explanations and a compact design system tuned for everyday use.",
			ru: "Я выстроил сильную визуальную иерархию, добавил контекстные подсказки и компактную дизайн-систему для ежедневного использования."
		},
		architecture: {
			en: "Feature-oriented React modules isolate goals, transactions and reports. A shared query layer controls caching and optimistic updates.",
			ru: "React-модули по функциям разделяют цели, транзакции и отчёты. Общий query-слой управляет кешем и оптимистичными обновлениями."
		},
		difficulties: {
			en: "Data density created accessibility issues on smaller screens. I redesigned tables into semantic cards without losing scanability.",
			ru: "Плотность данных создавала проблемы доступности на малых экранах. Я переработал таблицы в семантические карточки без потери обзорности."
		},
		learning: {
			en: "Good financial UX comes from reducing decisions, not adding more charts.",
			ru: "Хороший финансовый UX рождается из сокращения числа решений, а не добавления новых графиков."
		},
		future: {
			en: "Add bank integrations, recurring transaction detection and collaborative household budgets.",
			ru: "Добавить банковские интеграции, определение регулярных платежей и совместные семейные бюджеты."
		},
		technologies: [
			"React",
			"TypeScript",
			"CSS Modules",
			"TanStack Query"
		],
		metrics: [
			{
				value: "1.2s",
				label: {
					en: "interactive load",
					ru: "до интерактивности"
				}
			},
			{
				value: "AA",
				label: {
					en: "WCAG standard",
					ru: "стандарт WCAG"
				}
			},
			{
				value: "24",
				label: {
					en: "reusable patterns",
					ru: "UI-паттерна"
				}
			}
		],
		accent: "violet"
	},
	{
		slug: "atelier-commerce",
		index: "03",
		title: "Atelier Commerce",
		category: "Full Stack",
		year: "2025",
		summary: {
			en: "A content-rich commerce experience for an independent furniture studio with a global audience.",
			ru: "Контентный e-commerce для независимой мебельной студии с международной аудиторией."
		},
		challenge: {
			en: "Balance editorial storytelling with a frictionless, technically robust purchasing journey.",
			ru: "Совместить редакционную подачу с быстрым и технически надёжным процессом покупки."
		},
		solution: {
			en: "I paired immersive product pages with a resilient cart, transparent delivery logic and SEO-ready structured content.",
			ru: "Я объединил выразительные страницы товаров с надёжной корзиной, прозрачной логикой доставки и SEO-структурой."
		},
		architecture: {
			en: "Next.js renders product content at the edge, while server actions handle cart operations. The catalog schema supports localized copy and variant-level inventory.",
			ru: "Next.js рендерит каталог на edge, а server actions обрабатывают корзину. Схема каталога поддерживает локализацию и остатки по вариантам."
		},
		difficulties: {
			en: "Large product imagery threatened performance. Responsive image sizing and route-level prefetching kept navigation fast.",
			ru: "Большие изображения угрожали производительности. Адаптивные размеры и prefetch по маршрутам сохранили быструю навигацию."
		},
		learning: {
			en: "Brand expression and performance can reinforce each other when the content model is designed early.",
			ru: "Бренд и производительность усиливают друг друга, если заранее продумать модель контента."
		},
		future: {
			en: "Add AR previews, regional pricing and a trade-customer portal.",
			ru: "Добавить AR-примерку, региональные цены и портал для профессиональных клиентов."
		},
		technologies: [
			"Next.js",
			"Node.js",
			"PostgreSQL",
			"Stripe",
			"Vercel"
		],
		metrics: [
			{
				value: "31%",
				label: {
					en: "higher conversion",
					ru: "рост конверсии"
				}
			},
			{
				value: "0.05",
				label: {
					en: "layout shift",
					ru: "layout shift"
				}
			},
			{
				value: "3",
				label: {
					en: "market locales",
					ru: "локали рынка"
				}
			}
		],
		accent: "orange"
	}
];
/** Returns localized text without duplicating language conditionals in components. */
function t(value, locale) {
	return value[locale];
}
//#endregion
//#region app/components/ProjectVisual.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Draws a lightweight product preview using semantic HTML and CSS only. */
function ProjectVisual({ project, large = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `project-visual visual-${project.accent} ${large ? "is-large" : ""}`,
		"aria-label": `${project.title} interface preview`,
		role: "img",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "visual-window",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: project.title })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "visual-sidebar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
							className: "visual-logo",
							children: project.title.slice(0, 1)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "selected" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "visual-content",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "visual-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: project.year })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "visual-stats",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: project.metrics[0].value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: project.metrics[1].value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: project.metrics[2].value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "visual-chart",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "chart-grid" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "chart-line line-one" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "chart-line line-two" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chart-point point-one" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chart-point point-two" })
							]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { projects as n, t as r, ProjectVisual as t };
