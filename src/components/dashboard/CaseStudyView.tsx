"use client";

import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  FileText,
  HardDrive,
  Headphones,
  Image as ImageIcon,
  Layers,
  ListChecks,
  MessageSquareText,
  ScanSearch,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  UploadCloud,
  Volume2,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  ProjectMark,
  ProjectThumbnail,
} from "@/src/components/dashboard/ProjectVisuals";
import { TechLogo } from "@/src/components/dashboard/TechLogo";
import { TechStackLink } from "@/src/components/dashboard/TechStackLink";
import type {
  CaseStudyWorkflowStageKey,
  ProjectCaseStudyContent,
  SerializableNextProject,
  SerializableProject,
} from "@/src/data/caseStudyTypes";

interface CaseStudyViewProps {
  project: SerializableProject;
  nextProject: SerializableNextProject;
  content: ProjectCaseStudyContent;
}

const workflowIcons: Record<CaseStudyWorkflowStageKey, typeof Camera> = {
  capture: Camera,
  detect: ScanSearch,
  infer: Cpu,
  serve: Server,
  image: ImageIcon,
  preprocess: Workflow,
  classify: BrainCircuit,
  database: Database,
  pdf: FileText,
  parse: Workflow,
  tts: Volume2,
  audio: Headphones,
  upload: UploadCloud,
  storage: HardDrive,
  duckdb: Database,
  schema: Layers,
  qwen: BrainCircuit,
  intent: FileCode2,
  executor: ListChecks,
  sql: Cpu,
  context: ShieldCheck,
  answer: MessageSquareText,
};

export function CaseStudyView({
  project,
  nextProject,
  content,
}: CaseStudyViewProps) {
  const prefersReducedMotion = useReducedMotion();

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
      };

  const sectionEnter = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.28,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={`case-study-shell case-study-theme--${content.accentVariant}`}
        {...enterProps}
      >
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

        {/* Hero Section */}
        <motion.section
          className="case-study-hero"
          aria-labelledby="case-study-title"
          {...sectionEnter(0.03)}
        >
          <div className="case-study-hero-copy">
            <div className="case-study-hero-top">
              <div className="case-study-hero-mark">
                <ProjectMark slug={project.slug} />
              </div>
              <div className="case-study-badges">
                {project.categories.map((category) => (
                  <span className="case-study-category-pill" key={category}>
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <p className="eyebrow">{content.eyebrow}</p>
            <h1 id="case-study-title">
              {project.title}
              <span className="case-study-subtitle">
                {" "}
                — {content.subtitle}
              </span>
            </h1>
            <p className="case-study-purpose">{content.purposeHeadline}</p>

            <div className="case-study-status-pill">
              <span className="case-study-status-dot" aria-hidden="true" />
              <span>{content.statusLabel}</span>
            </div>

            <div className="case-study-hero-tags">
              {content.heroTags.map((tech) => (
                <span className="archive-tech-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="case-study-hero-visual">
            <div className="case-study-visual-caption">
              <span>{content.visualCaptionLeft}</span>
              <span>{content.visualCaptionRight}</span>
            </div>
            <div className="case-study-visual-frame">
              <ProjectThumbnail slug={project.slug} />
            </div>
          </div>
        </motion.section>

        {/* Overview & Problem Statement */}
        <motion.section
          className="case-study-two-col"
          {...sectionEnter(0.06)}
        >
          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <FileText size={13} className="case-study-heading-icon" />
              <h2>Project Overview</h2>
            </div>
            <p className="case-study-body-copy">{content.overview.summary}</p>
            <div className="case-study-tbd-callout">
              <span className="case-study-tbd-badge">
                {content.overview.noticeLabel ?? "To be documented"}
              </span>
              <p>{content.overview.documentationNotice}</p>
            </div>
          </article>

          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <Target size={13} className="case-study-heading-icon" />
              <h2>Problem Statement</h2>
            </div>
            <p className="case-study-body-copy">
              {content.problemStatement.summary}
            </p>
            <div className="case-study-tbd-callout">
              <span className="case-study-tbd-badge">
                {content.problemStatement.noticeLabel ?? "To be documented"}
              </span>
              <p>{content.problemStatement.toBeDocumented}</p>
            </div>
          </article>
        </motion.section>

        {/* Objectives & Technology Stack */}
        <motion.section
          className="case-study-two-col case-study-objectives-row"
          {...sectionEnter(0.09)}
        >
          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <CheckCircle2 size={13} className="case-study-heading-icon" />
              <h2>{content.objectivesHeading ?? "Project Objectives"}</h2>
            </div>
            <ul className="case-study-list">
              {content.objectives.map((objective) => {
                const isTbd = objective.startsWith("To be documented:");
                return (
                  <li key={objective} className={isTbd ? "is-tbd" : undefined}>
                    <span>{objective}</span>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <Layers size={13} className="case-study-heading-icon" />
              <h2>Technology Stack</h2>
            </div>
            <div className="case-study-stack-grid">
              {content.techStack.map((item) => (
                <TechStackLink
                  key={item.name}
                  tech={item.key}
                  label={item.name}
                  className="case-study-tech-card"
                >
                  <div className="case-study-tech-head">
                    <span className="case-study-tech-icon">
                      <TechLogo tech={item.key} />
                    </span>
                    <div className="case-study-tech-meta">
                      <strong>{item.name}</strong>
                      <span>{item.category}</span>
                    </div>
                  </div>
                  <p>{item.role}</p>
                </TechStackLink>
              ))}
            </div>
          </article>
        </motion.section>

        {/* System Workflow */}
        <motion.section
          className="case-study-panel case-study-workflow-panel"
          {...sectionEnter(0.12)}
        >
          <div className="case-study-panel-header">
            <div className="section-heading">
              <span className="section-dot" />
              <h2>System Workflow</h2>
            </div>
            <span className="case-study-panel-caption">
              {content.workflowCaption}
            </span>
          </div>

          {content.workflowLegend && content.workflowLegend.length > 0 && (
            <div
              className="case-study-workflow-legend"
              aria-label="Workflow execution lanes"
            >
              {content.workflowLegend.map((item) => (
                <span
                  key={item.label}
                  className={`case-study-lane-pill lane-${item.lane}`}
                >
                  <span className="lane-dot" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              ))}
            </div>
          )}

          <div
            className={`case-study-workflow-grid ${
              content.workflow.length > 4
                ? "case-study-workflow-grid--dense"
                : ""
            }`}
          >
            {content.workflow.length <= 4 && (
              <svg
                className="case-study-workflow-connector"
                viewBox="0 0 800 24"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="100"
                  y1="12"
                  x2="700"
                  y2="12"
                  stroke="rgba(96, 165, 250, 0.24)"
                  strokeWidth="2"
                />
                <line
                  x1="100"
                  y1="12"
                  x2="700"
                  y2="12"
                  stroke="rgba(56, 189, 248, 0.72)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  className="pipeline-flow-line"
                />
              </svg>
            )}

            {content.workflow.map((stage) => {
              const Icon = workflowIcons[stage.stageKey];
              const laneClass = stage.lane ? `is-lane-${stage.lane}` : "";
              return (
                <div
                  className={`case-study-workflow-step ${laneClass}`}
                  key={stage.step}
                >
                  <div className="case-study-workflow-node">
                    <Icon size={15} />
                    <span
                      className="case-study-workflow-dot"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="case-study-workflow-card">
                    <div className="case-study-workflow-card-top">
                      <span className="case-study-workflow-index">
                        STEP {stage.step}
                      </span>
                      {stage.laneLabel && (
                        <span className="case-study-workflow-lane-tag">
                          {stage.laneLabel}
                        </span>
                      )}
                    </div>
                    <strong>{stage.title}</strong>
                    <span className="case-study-workflow-tech">
                      {stage.component}
                    </span>
                    <p>{stage.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="case-study-workflow-footnote">
            {content.workflowNotice}
          </p>
        </motion.section>

        {/* Implementation */}
        <motion.section className="case-study-panel" {...sectionEnter(0.15)}>
          <div className="section-heading">
            <span className="section-dot" />
            <Wrench size={13} className="case-study-heading-icon" />
            <h2>Implementation</h2>
          </div>

          <div className="case-study-impl-grid">
            {content.implementation.map((block) => (
              <article className="case-study-impl-card" key={block.title}>
                <div className="case-study-impl-head">
                  <h3>{block.title}</h3>
                  <span className="case-study-impl-tag">{block.status}</span>
                </div>
                <p>{block.summary}</p>
                <p className="case-study-impl-tbd">{block.toBeDocumented}</p>
              </article>
            ))}
          </div>
        </motion.section>

        {/* Challenges & Limitations + Future Improvements */}
        <motion.section
          className="case-study-two-col"
          {...sectionEnter(0.18)}
        >
          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <AlertTriangle size={13} className="case-study-heading-icon" />
              <h2>{content.challengesHeading ?? "Challenges & Limitations"}</h2>
            </div>

            <div className="case-study-notes-stack">
              {content.challenges.map((item) => (
                <div className="case-study-note-item" key={item.title}>
                  <div className="case-study-note-head">
                    <strong>{item.title}</strong>
                    <span className="case-study-tbd-badge">{item.status}</span>
                  </div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="case-study-panel">
            <div className="section-heading">
              <span className="section-dot" />
              <Sparkles size={13} className="case-study-heading-icon" />
              <h2>Future Improvements</h2>
            </div>

            <div className="case-study-notes-stack">
              {content.futureImprovements.map((item) => (
                <div className="case-study-note-item" key={item.title}>
                  <div className="case-study-note-head">
                    <strong>{item.title}</strong>
                    <span className="case-study-tbd-badge">{item.status}</span>
                  </div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </motion.section>

        {/* Bottom Navigation */}
        <footer className="case-study-footer-nav">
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
        </footer>
      </motion.div>
    </MotionConfig>
  );
}
