"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Database,
  Download,
  Layers,
  Mail,
} from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import { GithubIcon, LinkedinIcon } from "@/src/components/ui/SocialIcons";
import { CONTACT_INFO } from "@/src/data/contact";
import { PROJECTS } from "@/src/data/projects";

function BarSparkline({ heights }: { heights: number[] }) {
  const gradId = useId();

  return (
    <svg
      className="sparkline-svg"
      viewBox="0 0 120 34"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#589bff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {heights.map((h, i) => {
        const x = 3 + i * 11;
        const y = 34 - h;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="5"
              height={h}
              rx="2.5"
              fill={`url(#${gradId})`}
            />
            <rect
              x={x}
              y={y}
              width="5"
              height="3"
              rx="1.5"
              fill="#93c5fd"
              opacity="0.9"
            />
          </g>
        );
      })}
    </svg>
  );
}

function WaveSparkline({
  variant,
}: {
  variant: "blue" | "purple" | "cyan";
}) {
  const uid = useId();
  const palette = {
    blue: {
      stroke: "#60a5fa",
      fillTop: "#3b82f6",
      path: "M2 27 C 18 24, 24 14, 38 18 C 52 22, 62 28, 76 16 C 88 6, 102 18, 118 11",
    },
    purple: {
      stroke: "#a78bfa",
      fillTop: "#8b5cf6",
      path: "M2 26 C 18 25, 26 12, 42 19 C 56 25, 68 12, 82 14 C 96 16, 106 8, 118 15",
    },
    cyan: {
      stroke: "#2dd4bf",
      fillTop: "#14b8a6",
      path: "M2 28 C 18 26, 28 20, 42 22 C 56 24, 68 13, 82 15 C 96 17, 106 7, 118 9",
    },
  }[variant];

  const gradId = `waveGrad-${variant}-${uid}`;

  return (
    <svg
      className="sparkline-svg"
      viewBox="0 0 120 34"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.fillTop} stopOpacity="0.32" />
          <stop offset="100%" stopColor={palette.fillTop} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${palette.path} L 118 34 L 2 34 Z`} fill={`url(#${gradId})`} />
      <path
        d={palette.path}
        fill="none"
        stroke={palette.stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const overviewProjects = PROJECTS.slice(0, 4);
const displayedProjectsCount = String(overviewProjects.length).padStart(2, "0");
const featuredProjectsCount = String(
  overviewProjects.filter((project) => project.featured).length
).padStart(2, "0");

const metrics = [
  {
    label: "Projects",
    value: displayedProjectsCount,
    icon: Layers,
    chart: "bars" as const,
    bars: [12, 18, 14, 24, 16, 28, 20, 30, 17, 25, 22],
    wave: "blue" as const,
  },
  {
    label: "Featured",
    value: featuredProjectsCount,
    icon: Cpu,
    chart: "wave" as const,
    bars: [],
    wave: "blue" as const,
  },
  {
    label: "Role",
    value: "ML Intern",
    icon: Database,
    chart: "bars" as const,
    bars: [10, 16, 22, 15, 26, 19, 28, 21, 30, 18, 24],
    wave: "blue" as const,
  },
  {
    label: "Focus",
    value: "AI / ML",
    icon: Activity,
    chart: "wave" as const,
    bars: [],
    wave: "cyan" as const,
  },
];

export default function HomePage() {
  const [activeProject, setActiveProject] = useState(0);

  const cycleProject = (direction: -1 | 1) => {
    setActiveProject(
      (prev) =>
        (prev + direction + overviewProjects.length) % overviewProjects.length
    );
  };

  return (
    <DashboardShell variant="overview">
      <section className="hero-column" id="overview">
        <div className="hero-copy">
          <p className="eyebrow">AI / ML DEVELOPER</p>
          <h1>
            Building <br />
            Intelligent Systems
          </h1>
          <p className="hero-description">
            From real-world data to intelligent AI systems.
          </p>
        </div>

        <div className="brain-visual">
          <div className="brain-glow-backdrop" aria-hidden="true" />
          <div className="brain-orbit orbit-one" aria-hidden="true" />
          <div className="brain-orbit orbit-two" aria-hidden="true" />

          <div className="brain-media">
            <Image
              src="/images/ai-brain.jpg"
              alt="Glowing 3D AI neural brain visualization"
              width={440}
              height={440}
              loading="eager"
              className="brain-image"
            />
          </div>

          <span className="orbit-node node-one" aria-hidden="true" />
          <span className="orbit-node node-two" aria-hidden="true" />
          <span className="orbit-node node-three" aria-hidden="true" />

          <div className="brain-info-card">
            <div className="brain-info-top">
              <div className="brain-chip-icon">
                <Cpu size={17} />
              </div>
              <div>
                <span>Case Studies</span>
                <strong>{displayedProjectsCount}</strong>
              </div>
            </div>
            <div className="mini-wave">
              <WaveSparkline variant="purple" />
            </div>
          </div>
        </div>
      </section>

      <section className="workspace-column">
        <div className="overview-grid" id="skills">
          <div className="system-overview" id="experience">
            <div className="section-heading">
              <span className="section-dot" />
              <h2>System Overview</h2>
            </div>

            <div className="metrics-grid">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <article className="metric-card" key={metric.label}>
                    <div className="metric-top">
                      <div className="metric-icon-wrap">
                        <Icon size={16} />
                      </div>
                      <div className="metric-meta">
                        <span>{metric.label}</span>
                        <strong>{metric.value}</strong>
                      </div>
                    </div>
                    <div className="metric-chart">
                      {metric.chart === "bars" ? (
                        <BarSparkline heights={metric.bars} />
                      ) : (
                        <WaveSparkline variant={metric.wave} />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="quick-actions" id="contact">
            <div className="section-heading">
              <span className="section-dot" />
              <h2>Quick Actions</h2>
            </div>

            <div className="action-list">
              <Link className="action-button" href="/projects">
                <Download size={14} />
                <span>Explore Projects</span>
                <ArrowRight size={13} />
              </Link>

              <a
                className="action-button"
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={14} />
                <span>View GitHub</span>
                <ArrowRight size={13} />
              </a>

              <a
                className="action-button"
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn Profile</span>
                <ArrowRight size={13} />
              </a>

              <a
                className="action-button primary"
                href={`mailto:${CONTACT_INFO.email}`}
              >
                <Mail size={14} />
                <span>Contact Me</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="projects-section" id="projects">
          <div className="projects-header">
            <div className="section-heading">
              <span className="section-dot" />
              <h2>Selected Projects</h2>
            </div>

            <div className="project-carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={() => cycleProject(-1)}
                aria-label="Previous featured project"
              >
                <ArrowLeft size={13} />
              </button>
              <button
                type="button"
                className="carousel-btn"
                onClick={() => cycleProject(1)}
                aria-label="Next featured project"
              >
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="projects-grid">
            {overviewProjects.map((project, index) => {
              const Icon = project.icon;
              const isActive = activeProject === index;
              return (
                <article
                  key={project.slug}
                  className={`project-card ${isActive ? "active" : ""}`}
                  onClick={() => setActiveProject(index)}
                >
                  <div className="project-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.overviewSubtitle}</p>
                  {isActive && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="project-link"
                      aria-label={`View ${project.title} case study`}
                    >
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
