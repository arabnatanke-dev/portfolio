import type { Project } from "../content";

/** Draws a lightweight product preview using semantic HTML and CSS only. */
export function ProjectVisual({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <div
      className={`project-visual visual-${project.accent} ${large ? "is-large" : ""}`}
      aria-label={`${project.title} interface preview`}
      role="img"
    >
      <div className="visual-window">
        <div className="visual-topbar">
          <span />
          <span />
          <span />
          <b>{project.title}</b>
        </div>
        <div className="visual-layout">
          <div className="visual-sidebar">
            <i className="visual-logo">{project.title.slice(0, 1)}</i>
            <span className="selected" />
            <span />
            <span />
            <span />
          </div>
          <div className="visual-content">
            <div className="visual-heading">
              <span />
              <small>{project.year}</small>
            </div>
            <div className="visual-stats">
              <div><b>{project.metrics[0].value}</b><span /></div>
              <div><b>{project.metrics[1].value}</b><span /></div>
              <div><b>{project.metrics[2].value}</b><span /></div>
            </div>
            <div className="visual-chart">
              <div className="chart-grid" />
              <div className="chart-line line-one" />
              <div className="chart-line line-two" />
              <span className="chart-point point-one" />
              <span className="chart-point point-two" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
