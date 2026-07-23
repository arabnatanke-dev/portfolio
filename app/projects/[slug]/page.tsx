import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "../../components/ProjectDetailPage";
import { projects } from "../../content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

/** Prebuilds every known portfolio case-study route. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Creates route-specific metadata for social previews and search engines. */
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} case study`,
    description: project.summary.en,
  };
}

/** Resolves a project by slug and renders its complete case study. */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}
