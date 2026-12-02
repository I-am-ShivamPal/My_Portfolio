"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Layers } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import { AiPipelineVisual } from "@/src/components/dashboard/SkillsVisuals";
import { TechLogo } from "@/src/components/dashboard/TechLogo";
import { TechStackLink } from "@/src/components/dashboard/TechStackLink";
import { SKILL_CATEGORIES } from "@/src/data/skills";

export default function SkillsPage() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const totalSkillsCount = SKILL_CATEGORIES.reduce(
    (sum, category) => sum + category.items.length,
    0
  );

  return (
    <DashboardShell variant="skills">
      <motion.div
        className="skills-column"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <header className="skills-header">
          <div className="skills-title-block">
            <p className="eyebrow">TECHNICAL ARSENAL</p>
            <h1>Skills &amp; Technologies</h1>
            <p className="skills-intro">
              Core languages, computer vision runtimes, AI models, and web
              engineering tools powering my intelligent systems.
            </p>
          </div>

          <div className="archive-meta-badges">
            <div className="archive-stat-pill">
              <Layers size={13} />
              <span>06 Categories</span>
            </div>
            <div className="archive-status-pill">
              <Cpu size={12} />
              <span>{totalSkillsCount} Tools &amp; Tech</span>
            </div>
          </div>
        </header>

        <AiPipelineVisual reducedMotion={shouldReduceMotion} />

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.id}
                className={`skill-card accent-${category.accent}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.28,
                        delay: index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              >
                <div className="skill-card-header">
                  <div className="skill-card-icon">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div className="skill-card-title">
                    <h2>{category.title}</h2>
                    <span>{category.subtitle}</span>
                  </div>
                </div>

                <div className="skill-pill-list">
                  {category.items.map((item) => (
                    <TechStackLink
                      key={item.label}
                      tech={item.key}
                      label={item.label}
                      className="skill-tech-pill"
                    >
                      <TechLogo tech={item.key} />
                      <span>{item.label}</span>
                    </TechStackLink>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
