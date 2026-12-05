"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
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
  RotateCw,
  Search,
  Share,
  UserRound,
} from "lucide-react";
import { LiquidPowerButton } from "@/src/components/dashboard/LiquidPowerButton";
import { usePowerControl } from "@/src/components/dashboard/PowerContext";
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

const IRIS_OPEN = "circle(155% at 4.5% 91%)";
const IRIS_CLOSED = "circle(0% at 4.5% 91%)";

export function DashboardShell({
  children,
  variant = "overview",
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const {
    isPoweredOn,
    transitionCount,
    powerOn,
    powerOff,
    shellTriggerRef,
    floatingTriggerRef,
  } = usePowerControl();

  const [settledOffCount, setSettledOffCount] = useState<number | null>(0);
  const restoreFocusOnPowerOnRef = useRef(false);
  const focusFloatingOnPowerOffRef = useRef(false);

  useEffect(() => {
    if (transitionCount === 0) return;

    if (!isPoweredOn && focusFloatingOnPowerOffRef.current) {
      focusFloatingOnPowerOffRef.current = false;
      const id = window.requestAnimationFrame(() => {
        floatingTriggerRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(id);
    }

    if (isPoweredOn && restoreFocusOnPowerOnRef.current) {
      restoreFocusOnPowerOnRef.current = false;
      const id = window.requestAnimationFrame(() => {
        shellTriggerRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [isPoweredOn, transitionCount, floatingTriggerRef, shellTriggerRef]);

  const handlePowerOffClick = () => {
    if (
      typeof document !== "undefined" &&
      document.activeElement === shellTriggerRef.current
    ) {
      focusFloatingOnPowerOffRef.current = true;
    }
    powerOff();
  };

  const handlePowerOnClick = () => {
    if (
      typeof document !== "undefined" &&
      document.activeElement === floatingTriggerRef.current
    ) {
      restoreFocusOnPowerOnRef.current = true;
    }
    powerOn();
  };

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

  const frameHidden = !isPoweredOn && settledOffCount === transitionCount;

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

      <div
        className={`browser-frame ${!isPoweredOn ? "is-powered-off" : ""}`}
        inert={!isPoweredOn}
        aria-hidden={!isPoweredOn}
        style={frameHidden ? { visibility: "hidden" } : undefined}
      >
        <motion.div
          className="browser-floor-shadow"
          aria-hidden="true"
          initial={false}
          animate={{ opacity: isPoweredOn ? 1 : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.14 }
              : { duration: isPoweredOn ? 0.55 : 0.32, ease: "easeOut" }
          }
        />

        <motion.div
          className="browser-frame-stage"
          initial={false}
          animate={
            shouldReduceMotion
              ? {
                  opacity: isPoweredOn ? 1 : 0,
                  scale: 1,
                  clipPath: IRIS_OPEN,
                }
              : isPoweredOn
                ? {
                    clipPath: IRIS_OPEN,
                    scale: 1,
                    opacity: 1,
                    filter: "brightness(1)",
                  }
                : {
                    clipPath: IRIS_CLOSED,
                    scale: 0.94,
                    opacity: 0,
                    filter: "brightness(0.45)",
                  }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.16, ease: "easeOut" }
              : isPoweredOn
                ? {
                    clipPath: {
                      duration: 0.72,
                      delay: 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    scale: { type: "spring", stiffness: 250, damping: 25 },
                    opacity: { duration: 0.28, ease: "easeOut" },
                    filter: { duration: 0.48, ease: "easeOut" },
                  }
                : {
                    clipPath: { duration: 0.56, ease: [0.4, 0, 0.2, 1] },
                    scale: { duration: 0.48, ease: [0.4, 0, 0.2, 1] },
                    opacity: { duration: 0.42, delay: 0.1, ease: "easeIn" },
                    filter: { duration: 0.28, ease: "easeOut" },
                  }
          }
          onAnimationComplete={() => {
            if (!isPoweredOn) {
              setSettledOffCount(transitionCount);
            }
          }}
        >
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
            {transitionCount > 0 && isPoweredOn && !shouldReduceMotion && (
              <motion.div
                key={`power-on-sweep-${transitionCount}`}
                className="power-sweep-overlay"
                aria-hidden="true"
                initial={{ opacity: 0.85, x: "-45%" }}
                animate={{ opacity: 0, x: "115%" }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              />
            )}

            {transitionCount > 0 && !isPoweredOn && !shouldReduceMotion && (
              <motion.div
                key={`power-off-flash-${transitionCount}`}
                className="power-shutdown-glow"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.85, 0] }}
                transition={{ duration: 0.42, ease: "easeOut" }}
              />
            )}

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

                <div className="sidebar-bottom">
                  <LiquidPowerButton
                    mode="on"
                    isPressed={!isPoweredOn}
                    transitionCount={transitionCount}
                    reducedMotion={shouldReduceMotion}
                    buttonRef={shellTriggerRef}
                    onClick={handlePowerOffClick}
                  />
                </div>
              </aside>

              {children}
            </div>
          </section>
        </motion.div>
      </div>

      {!isPoweredOn && (
        <div className="floating-power-portal">
          <LiquidPowerButton
            mode="off"
            isPressed={!isPoweredOn}
            transitionCount={transitionCount}
            reducedMotion={shouldReduceMotion}
            buttonRef={floatingTriggerRef}
            onClick={handlePowerOnClick}
          />
        </div>
      )}
    </main>
  );
}
