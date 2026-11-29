import type { OrgMarkKind } from "@/src/data/experience";

export { TechLogo, type TechKey } from "@/src/components/dashboard/TechLogo";

export function OrganizationMark({ kind }: { kind: OrgMarkKind }) {
  switch (kind) {
    case "neural":
      return (
        <svg viewBox="0 0 28 28" className="org-mark-svg" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="20"
            height="20"
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.35"
          />
          <path
            d="M9 17.5V10.5l5 3.5 5-3.5v7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="10.5" r="1.6" fill="#93c5fd" />
          <circle cx="19" cy="10.5" r="1.6" fill="#93c5fd" />
          <circle cx="14" cy="14" r="1.8" fill="#60a5fa" />
        </svg>
      );
    case "vision":
      return (
        <svg viewBox="0 0 28 28" className="org-mark-svg" aria-hidden="true">
          <path
            d="M5 10V6.5A1.5 1.5 0 0 1 6.5 5H10M18 5h3.5A1.5 1.5 0 0 1 23 6.5V10M23 18v3.5a1.5 1.5 0 0 1-1.5 1.5H18M10 23H6.5A1.5 1.5 0 0 1 5 21.5V18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle
            cx="14"
            cy="14"
            r="4.2"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="1.6"
          />
          <circle cx="14" cy="14" r="1.5" fill="#67e8f9" />
        </svg>
      );
    case "agents":
      return (
        <svg viewBox="0 0 28 28" className="org-mark-svg" aria-hidden="true">
          <path
            d="M8.5 9.5h11M8.5 18.5h11M8.5 9.5 14 14l5.5-4.5M8.5 18.5 14 14l5.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.7"
          />
          <circle cx="8.5" cy="9.5" r="2.1" fill="#c4b5fd" />
          <circle cx="19.5" cy="9.5" r="2.1" fill="#93c5fd" />
          <circle cx="8.5" cy="18.5" r="2.1" fill="#93c5fd" />
          <circle cx="19.5" cy="18.5" r="2.1" fill="#c4b5fd" />
          <circle cx="14" cy="14" r="2.3" fill="#e0e7ff" />
        </svg>
      );
  }
}
