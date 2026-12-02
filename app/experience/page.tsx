"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, Layers, MapPin, Sparkles } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import {
  OrganizationMark,
  TechLogo,
} from "@/src/components/dashboard/ExperienceVisuals";
import { TechStackLink } from "@/src/components/dashboard/TechStackLink";
import { EXPERIENCE_TIMELINE } from "@/src/data/experience";

export default function ExperiencePage() {
  const shouldReduceMotion = useReducedMotion();
  const workCount = EXPERIENCE_TIMELINE.filter(
    (entry) => entry.category === "work"
  ).length;
  const projectTracksCount = EXPERIENCE_TIMELINE.filter(
    (entry) => entry.category === "projects"
  ).length;

  return (
    <DashboardShell variant="experience">
      <motion.div
        className="experience-column"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <header className="experience-header">
          <div className="experience-title-block">
            <p className="eyebrow">CAREER TIMELINE</p>
            <h1>Experience &amp; Engineering</h1>
            <p className="experience-intro">
              AI / ML developer building computer vision systems,
              large-file data analysis tools, and document automation pipelines.
            </p>
          </div>

          <div className="archive-meta-badges">
            <div className="archive-stat-pill">
              <Sparkles size={13} />
              <span>{String(workCount).padStart(2, "0")} Internship</span>
            </div>
            <div className="archive-status-pill">
              <Layers size={12} />
              <span>{String(projectTracksCount).padStart(2, "0")} Project Tracks</span>
            </div>
          </div>
        </header>

        <div className="timeline-track" role="list" aria-label="Career timeline">
          {EXPERIENCE_TIMELINE.map((entry, index) => (
            <motion.article
              key={entry.id}
              role="listitem"
              className={`timeline-item accent-${entry.accent}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.3,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <div className="timeline-rail" aria-hidden="true">
                <span
                  className={`timeline-node ${entry.isCurrent ? "current" : ""}`}
                />
              </div>

              <motion.div
                className="timeline-card"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }
                }
              >
                <div className="timeline-card-header">
                  <div className="timeline-org-group">
                    <div className="timeline-org-mark">
                      <OrganizationMark kind={entry.orgMark} />
                    </div>
                    <div className="timeline-role-meta">
                      <div className="timeline-role-row">
                        <h2>{entry.role}</h2>
                        <span className="placeholder-badge">
                          {entry.categoryLabel}
                        </span>
                      </div>
                      <p className="timeline-org-name">{entry.organization}</p>
                    </div>
                  </div>

                  <div className="timeline-meta-chips">
                    <span className="timeline-meta-chip">
                      <Briefcase size={11} aria-hidden="true" />
                      <span>{entry.employmentType}</span>
                    </span>
                    {entry.dates && (
                      <span className="timeline-meta-chip">
                        <Calendar size={11} aria-hidden="true" />
                        <span>{entry.dates}</span>
                      </span>
                    )}
                    {entry.location && (
                      <span className="timeline-meta-chip">
                        <MapPin size={11} aria-hidden="true" />
                        <span>{entry.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                {entry.highlights.length > 0 && (
                  <ul className="timeline-highlights">
                    {entry.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                {entry.tech.length > 0 && (
                  <div className="timeline-tech-row" aria-label="Technologies used">
                    {entry.tech.map((techItem) => (
                      <TechStackLink
                        key={techItem.label}
                        tech={techItem.key}
                        label={techItem.label}
                        className="timeline-tech-pill"
                      >
                        <TechLogo tech={techItem.key} />
                        <span>{techItem.label}</span>
                      </TechStackLink>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
