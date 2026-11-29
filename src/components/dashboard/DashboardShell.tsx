"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  ChartNoAxesColumn,
  ChevronLeft,
  ChevronRight,
  Copy,
  Home,
  Lock,
  Mail,
  PanelLeft,
  Plus,
  Power,
  RotateCw,
  Search,
  Share,
  UserRound,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/src/components/ui/SocialIcons";
import { CONTACT_INFO } from "@/src/data/contact";

interface DashboardShellProps {
  children: ReactNode;
  variant?: "overview" | "projects" | "experience" | "skills" | "contact";
}

const navItems = [
  { id: "overview", label: "Overview", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "skills", label: "Skills", href: "/skills" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export function DashboardShell({
  children,
  variant = "overview",
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isProjectsRoute = pathname.startsWith("/projects");
  const isExperienceRoute = pathname.startsWith("/experience");
  const isSkillsRoute = pathname.startsWith("/skills");
  const isContactRoute = pathname.startsWith("/contact");
  const isOverviewRoute = pathname === "/";

  const addressLabel =
    pathname === "/" ? "shivampal.dev" : `shivampal.dev${pathname}`;

  const activeNavId = isProjectsRoute
    ? "projects"
    : isExperienceRoute
      ? "experience"
      : isSkillsRoute
        ? "skills"
        : isContactRoute
          ? "contact"
          : "overview";

  return (
    <main className="portfolio-scene">
      <div
        className="room-backdrop"
        style={{ position: "fixed", inset: 0 }}
        aria-hidden="true"
      >
        <Image
          src="/images/room-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className="room-photo"
        />
        <div className="room-lighting" />
      </div>

      <div className="browser-frame">
        <div className="browser-floor-shadow" aria-hidden="true" />

        <div className="browser-toolbar">
          <div className="browser-controls">
            <span className="toolbar-icon-btn" aria-hidden="true">
              <PanelLeft size={15} />
            </span>
            <span className="toolbar-nav-group">
              <button
                type="button"
                className="toolbar-nav-btn"
                onClick={() => router.back()}
                aria-label="Go back"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="toolbar-nav-btn"
                onClick={() => router.forward()}
                aria-label="Go forward"
              >
                <ChevronRight size={15} />
              </button>
            </span>
          </div>

          <div className="browser-address">
            <span className="address-aa"></span>
            <span className="address-domain">
              <Lock size={11} />
              <span>{addressLabel}</span>
            </span>
            <RotateCw size={13} className="address-refresh" />
          </div>

          <div className="browser-toolbar-icons" aria-hidden="true">
            <Share size={15} />
            <Plus size={16} />
            <Copy size={14} />
          </div>
        </div>

        <section className="dashboard">
          <header className="dashboard-header">
            <Link href="/" className="brand" aria-label="Shivam Pal home">
              SP<span>+</span>
            </Link>

            <nav className="top-navigation" aria-label="Primary navigation">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`nav-pill ${
                    activeNavId === item.id ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/projects"
              className="dashboard-search"
              aria-label="Open project search on Projects page"
              title="Open search on Projects page"
            >
              <span>Open project search...</span>
              <Search size={14} />
            </Link>

            <div className="header-actions">
              <div className="social-links">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
              </div>

              <div className="profile-avatar" aria-label="Shivam Pal profile">
                <span>SP</span>
                <span className="status-dot" aria-hidden="true" />
              </div>
            </div>
          </header>

          <div
            className={`dashboard-body ${
              variant !== "overview" ? "dashboard-body--projects" : ""
            }`}
          >
            <aside className="sidebar" aria-label="Quick section links">
              <div className="sidebar-icons">
                <Link
                  className={`sidebar-icon ${isOverviewRoute ? "selected" : ""}`}
                  href="/"
                  aria-label="Overview"
                >
                  <Home size={16} />
                </Link>
                <Link
                  className={`sidebar-icon ${isProjectsRoute ? "selected" : ""}`}
                  href="/projects"
                  aria-label="Projects"
                >
                  <Box size={16} />
                </Link>
                <Link
                  className={`sidebar-icon ${isSkillsRoute ? "selected" : ""}`}
                  href="/skills"
                  aria-label="Skills"
                >
                  <ChartNoAxesColumn size={16} />
                </Link>
                <Link
                  className={`sidebar-icon ${
                    isExperienceRoute ? "selected" : ""
                  }`}
                  href="/experience"
                  aria-label="Experience"
                >
                  <UserRound size={16} />
                </Link>
                <Link
                  className={`sidebar-icon ${isContactRoute ? "selected" : ""}`}
                  href="/contact"
                  aria-label="Contact"
                >
                  <Mail size={16} />
                </Link>
              </div>

              <div className="sidebar-bottom" aria-hidden="true">
                <Power size={16} />
              </div>
            </aside>

            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
