import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import { AIDataAnalyzerCaseStudy } from "@/src/components/dashboard/AIDataAnalyzerCaseStudy";
import { AIEmotionDetectorCaseStudy } from "@/src/components/dashboard/AIEmotionDetectorCaseStudy";
import { NeuroLensCaseStudy } from "@/src/components/dashboard/NeuroLensCaseStudy";
import { PDFAudiobookCaseStudy } from "@/src/components/dashboard/PDFAudiobookCaseStudy";
import {
  ProjectMark,
  ProjectThumbnail,
} from "@/src/components/dashboard/ProjectVisuals";
import { PROJECTS } from "@/src/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <DashboardShell variant="projects">
      <Suspense
        fallback={
          <div className="case-study-shell" aria-busy="true">
            <div className="case-study-card">
              <p className="archive-description">Loading case study...</p>
            </div>
          </div>
        }
      >
        <ProjectCaseStudyContent params={params} />
      </Suspense>
    </DashboardShell>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const serializableProject = {
    slug: project.slug,
    title: project.title,
    overviewSubtitle: project.overviewSubtitle,
    description: project.description,
    categories: project.categories,
    tech: project.tech,
    accent: project.accent,
    featured: project.featured,
  };

  const serializableNextProject = {
    slug: nextProject.slug,
    title: nextProject.title,
  };

  if (project.slug === "neurolens") {
    return (
      <NeuroLensCaseStudy
        project={serializableProject}
        nextProject={serializableNextProject}
      />
    );
  }

  if (project.slug === "ai-emotion-detector") {
    return (
      <AIEmotionDetectorCaseStudy
        project={serializableProject}
        nextProject={serializableNextProject}
      />
    );
  }

  if (project.slug === "pdf-to-audiobook-converter") {
    return (
      <PDFAudiobookCaseStudy
        project={serializableProject}
        nextProject={serializableNextProject}
      />
    );
  }

  if (project.slug === "ai-data-analyzer") {
    return (
      <AIDataAnalyzerCaseStudy
        project={serializableProject}
        nextProject={serializableNextProject}
      />
    );
  }

  return (
    <div className="case-study-shell">
      <nav className="case-study-nav" aria-label="Case study navigation">
        <Link href="/projects" className="case-study-back">
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="case-study-next"
        >
          <span className="case-study-next-meta">
            <span className="case-study-next-label">Next Project</span>
            <strong>{nextProject.title}</strong>
          </span>
          <ArrowRight size={14} />
        </Link>
      </nav>

      <div className="case-study-card">
        <div className="case-study-head">
          <div className="archive-project-mark">
            <ProjectMark slug={project.slug} />
          </div>
          <div>
            <p className="eyebrow">PROJECT CASE STUDY</p>
            <h1>{project.title}</h1>
            <p className="archive-description">{project.description}</p>
          </div>
        </div>

        <div className="case-study-visual">
          <ProjectThumbnail slug={project.slug} />
        </div>

        <div className="archive-tech-list">
          {project.tech.map((item) => (
            <span className="archive-tech-tag" key={item}>
              {item}
            </span>
          ))}
        </div>

        <p className="case-study-note">
          Detailed architecture notes and write-up for {project.title} will be
          added in a dedicated case study pass.
        </p>
      </div>
    </div>
  );
}
