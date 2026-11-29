"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Search, Sparkles, X } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import {
  ProjectMark,
  ProjectThumbnail,
} from "@/src/components/dashboard/ProjectVisuals";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/src/data/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchable = [
        project.title,
        project.description,
        project.overviewSubtitle,
        ...project.categories,
        ...project.tech,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const formattedCount = String(filteredProjects.length).padStart(2, "0");

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <DashboardShell variant="projects">
      <motion.div
        className="projects-archive-column"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="archive-header">
          <div className="archive-title-block">
            <p className="eyebrow">PROJECT ARCHIVE</p>
            <h1>Projects &amp; Experiments</h1>
            <p className="archive-description">
              Intelligent systems built through experimentation, engineering,
              and real-world problem solving.
            </p>
          </div>

          <div className="archive-meta-badges">
            <div className="archive-stat-pill">
              <Sparkles size={13} />
              <span>{formattedCount} Projects</span>
            </div>
            <div className="archive-status-pill">
              <span className="archive-status-dot" aria-hidden="true" />
              <span>Active · AI / ML Systems</span>
            </div>
          </div>
        </header>

        <div className="archive-controls">
          <div
            className="filter-pills"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-pill ${isSelected ? "active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="archive-search-box">
            <Search size={14} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name, description, tech..."
              aria-label="Search projects by name, description, or technology"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key="grid"
              className="archive-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  className={`archive-card accent-${project.accent}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div className="archive-card-top">
                    <div className="archive-project-mark">
                      <ProjectMark slug={project.slug} />
                    </div>
                    <span className="archive-card-category">
                      {project.categories[0]}
                    </span>
                  </div>

                  <div className="archive-thumb-frame">
                    <ProjectThumbnail slug={project.slug} />
                  </div>

                  <div className="archive-card-body">
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>

                    <div className="archive-tech-list">
                      {project.tech.map((item) => (
                        <span className="archive-tech-tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="archive-card-footer">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="case-study-link"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="archive-empty-state"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p>
                No projects match{" "}
                {searchQuery ? `"${searchQuery}"` : selectedCategory}.
              </p>
              <button
                type="button"
                className="reset-filters-btn"
                onClick={resetFilters}
              >
                <RotateCcw size={13} />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </DashboardShell>
  );
}
