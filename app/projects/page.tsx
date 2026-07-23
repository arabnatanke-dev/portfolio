import type { Metadata } from "next";
import { ProjectsPage } from "../components/ProjectsPage";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack, frontend and backend projects by Abdulla Chukhray.",
};

/** Renders the filterable project archive. */
export default function Projects() {
  return <ProjectsPage />;
}
