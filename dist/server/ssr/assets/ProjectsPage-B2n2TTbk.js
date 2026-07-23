import { C as __toESM, t as require_jsx_runtime, y as require_react } from "../index.js";
import { Reveal, t as Link, useSite } from "./SiteProvider-CbjZ09ey.js";
import { n as projects, r as t, t as ProjectVisual } from "./ProjectVisual-BFuD_Cbh.js";
//#region app/components/ProjectsPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var filters = [
	"All",
	"Frontend",
	"Backend",
	"Full Stack",
	"React",
	"Next.js"
];
/** Renders the complete project archive with client-side technology filters. */
function ProjectsPage() {
	const { locale } = useSite();
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("All");
	const visibleProjects = (0, import_react.useMemo)(() => {
		if (activeFilter === "All") return projects;
		return projects.filter((project) => project.category === activeFilter || project.technologies.includes(activeFilter));
	}, [activeFilter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "page-main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "page-hero section-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "eyebrow",
					children: ["03 · ", locale === "en" ? "Project archive" : "Архив проектов"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [locale === "en" ? "Selected work, " : "Избранные проекты, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: locale === "en" ? "explained." : "с объяснением." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "Not just what I built, but why I built it this way, what got difficult and what the work taught me." : "Не только что я создал, но почему сделал именно так, какие сложности возникли и чему научила работа." })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "project-archive section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "filter-bar",
				role: "group",
				"aria-label": "Project filters",
				children: filters.map((filter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: activeFilter === filter ? "active" : "",
					onClick: () => setActiveFilter(filter),
					children: filter === "All" && locale === "ru" ? "Все" : filter
				}, filter))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "archive-grid",
				"aria-live": "polite",
				children: [visibleProjects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "archive-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						href: `/projects/${project.slug}`,
						className: "archive-visual-link",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, { project })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "archive-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-meta",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.index }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.category }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.year })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: project.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(project.summary, locale) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "tag-list",
								children: project.technologies.map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: technology }, technology))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-links",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "text-link",
									href: `/projects/${project.slug}`,
									children: [
										locale === "en" ? "Open case study" : "Открыть кейс",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "muted-link",
									href: "https://github.com/",
									target: "_blank",
									rel: "noreferrer",
									children: "GitHub ↗"
								})]
							})
						]
					})]
				}) }, project.slug)), visibleProjects.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "empty-state",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: locale === "en" ? "No projects in this filter yet." : "В этой категории пока нет проектов." })]
				})]
			})]
		})]
	});
}
//#endregion
export { ProjectsPage };
