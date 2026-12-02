import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TechKey } from "@/src/components/dashboard/TechLogo";
import { getTechLinkTarget } from "@/src/data/techLinks";

interface TechStackLinkProps {
  tech: TechKey;
  label: string;
  className: string;
  showArrow?: boolean;
  children: ReactNode;
}

export function TechStackLink({
  tech,
  label,
  className,
  showArrow = true,
  children,
}: TechStackLinkProps) {
  const target = getTechLinkTarget(tech, label);

  if (!target) {
    return <span className={className}>{children}</span>;
  }

  const arrow = showArrow ? (
    <ArrowUpRight
      size={10}
      className="tech-link-arrow"
      aria-hidden="true"
    />
  ) : null;

  if (target.external) {
    return (
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${className} is-clickable`}
        title={target.title}
        aria-label={`${label} — ${target.title}`}
      >
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <Link
      href={target.href}
      className={`${className} is-clickable`}
      title={target.title}
      aria-label={`${label} — ${target.title}`}
    >
      {children}
      {arrow}
    </Link>
  );
}
