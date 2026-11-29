import { useId } from "react";
import type { ProjectSlug } from "@/src/data/projects";

export function ProjectMark({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case "neurolens":
      return (
        <svg viewBox="0 0 28 28" className="project-mark-svg" aria-hidden="true">
          <circle
            cx="14"
            cy="14"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.35"
          />
          <path
            d="M5 14h4l2.2-5 3.4 10 2.4-5H23"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="1.6" fill="#67e8f9" />
        </svg>
      );
    case "ai-emotion-detector":
      return (
        <svg viewBox="0 0 28 28" className="project-mark-svg" aria-hidden="true">
          <circle
            cx="14"
            cy="14"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <circle cx="10.8" cy="12" r="1.4" fill="#93c5fd" />
          <circle cx="17.2" cy="12" r="1.4" fill="#93c5fd" />
          <path
            d="M10 16.5c1.2 1.6 2.6 2.3 4 2.3s2.8-.7 4-2.3"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pdf-to-audiobook-converter":
      return (
        <svg viewBox="0 0 28 28" className="project-mark-svg" aria-hidden="true">
          <rect
            x="5.5"
            y="5.5"
            width="10"
            height="17"
            rx="2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8.5 10h4M8.5 13.5h4M19 10.5v7M22 8.5v11"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "ai-data-analyzer":
      return (
        <svg viewBox="0 0 28 28" className="project-mark-svg" aria-hidden="true">
          <path
            d="M14 4.5 23 9l-9 4.5L5 9l9-4.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5 14l9 4.5 9-4.5M5 19l9 4.5 9-4.5"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ProjectThumbnail({ slug }: { slug: ProjectSlug }) {
  const uid = useId();

  switch (slug) {
    case "neurolens": {
      const grad = `nl-grad-${uid}`;
      return (
        <svg
          viewBox="0 0 260 116"
          className="project-thumb-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="260" height="116" fill={`url(#${grad})`} />
          <g stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1">
            <line x1="0" y1="29" x2="260" y2="29" />
            <line x1="0" y1="58" x2="260" y2="58" />
            <line x1="0" y1="87" x2="260" y2="87" />
            <line x1="65" y1="0" x2="65" y2="116" />
            <line x1="130" y1="0" x2="130" y2="116" />
            <line x1="195" y1="0" x2="195" y2="116" />
          </g>
          <ellipse
            cx="72"
            cy="58"
            rx="30"
            ry="34"
            fill="rgba(34, 211, 238, 0.08)"
            stroke="rgba(103, 232, 249, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <path
            d="M55 52l9-8 8 4 8-4 9 8M59 68c7 7 19 7 26 0M72 44v28"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="1.2"
            opacity="0.75"
          />
          <circle cx="63" cy="51" r="2.2" fill="#67e8f9" />
          <circle cx="81" cy="51" r="2.2" fill="#67e8f9" />
          <circle cx="72" cy="60" r="2.2" fill="#93c5fd" />
          <path
            d="M112 64h22l8-22 10 40 11-30 9 12h72"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M112 72c24-12 46 10 70-4s38-14 62-4"
            fill="none"
            stroke="#818cf8"
            strokeWidth="1.4"
            opacity="0.7"
          />
          <circle cx="152" cy="82" r="3" fill="#38bdf8" />
          <circle cx="163" cy="52" r="3" fill="#a78bfa" />
        </svg>
      );
    }

    case "ai-emotion-detector": {
      const grad = `ed-grad-${uid}`;
      return (
        <svg
          viewBox="0 0 260 116"
          className="project-thumb-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="260" height="116" fill={`url(#${grad})`} />
          <rect
            x="44"
            y="18"
            width="74"
            height="80"
            rx="12"
            fill="rgba(37, 99, 235, 0.12)"
            stroke="#60a5fa"
            strokeWidth="1.4"
          />
          <circle cx="81" cy="58" r="24" fill="none" stroke="#93c5fd" strokeWidth="1.2" opacity="0.65" />
          <circle cx="72" cy="51" r="2.5" fill="#93c5fd" />
          <circle cx="90" cy="51" r="2.5" fill="#93c5fd" />
          <path d="M71 66c3 4 7 6 10 6s7-2 10-6" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M126 38h28M126 58h28M126 78h28" stroke="rgba(147, 197, 253, 0.45)" strokeWidth="1.3" strokeDasharray="3 3" />
          <rect x="158" y="28" width="66" height="14" rx="7" fill="rgba(59, 130, 246, 0.24)" stroke="rgba(147, 197, 253, 0.35)" />
          <rect x="158" y="51" width="52" height="14" rx="7" fill="rgba(56, 189, 248, 0.2)" stroke="rgba(125, 211, 252, 0.35)" />
          <rect x="158" y="74" width="40" height="14" rx="7" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(196, 181, 253, 0.35)" />
        </svg>
      );
    }

    case "pdf-to-audiobook-converter": {
      const grad = `pa-grad-${uid}`;
      return (
        <svg
          viewBox="0 0 260 116"
          className="project-thumb-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="260" height="116" fill={`url(#${grad})`} />
          <rect
            x="34"
            y="22"
            width="54"
            height="72"
            rx="8"
            fill="rgba(139, 92, 246, 0.16)"
            stroke="#a78bfa"
            strokeWidth="1.4"
          />
          <line x1="45" y1="38" x2="77" y2="38" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="45" y1="50" x2="74" y2="50" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <line x1="45" y1="62" x2="77" y2="62" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <line x1="45" y1="74" x2="68" y2="74" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          <path d="M96 58h30" stroke="#60a5fa" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="111" cy="58" r="3" fill="#c4b5fd" />
          {[32, 54, 42, 64, 48, 58, 36, 50, 28].map((h, i) => (
            <rect
              key={i}
              x={136 + i * 10}
              y={58 - h / 2}
              width="5"
              height={h}
              rx="2.5"
              fill={i % 2 === 0 ? "#a78bfa" : "#60a5fa"}
              opacity="0.88"
            />
          ))}
        </svg>
      );
    }

    case "ai-data-analyzer": {
      const grad = `da-grad-${uid}`;
      return (
        <svg
          viewBox="0 0 260 116"
          className="project-thumb-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="260" height="116" fill={`url(#${grad})`} />
          {[22, 36, 50, 64, 78].map((y, idx) => (
            <g key={y}>
              <rect
                x="24"
                y={y}
                width={54 - idx * 4}
                height="7"
                rx="3.5"
                fill="rgba(167, 139, 250, 0.28)"
              />
              <path
                d={`M82 ${y + 3.5} C 106 ${y + 3.5}, 110 58, 132 58`}
                fill="none"
                stroke="rgba(167, 139, 250, 0.45)"
                strokeWidth="1.2"
              />
            </g>
          ))}
          <circle
            cx="144"
            cy="58"
            r="20"
            fill="rgba(139, 92, 246, 0.2)"
            stroke="#a78bfa"
            strokeWidth="1.5"
          />
          <circle cx="144" cy="58" r="7" fill="#c4b5fd" />
          <path
            d="M164 58h18M178 44l14-10M178 72l14 10"
            stroke="#60a5fa"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="192" y="26" width="44" height="14" rx="5" fill="rgba(59, 130, 246, 0.22)" stroke="rgba(147, 197, 253, 0.35)" />
          <rect x="184" y="51" width="52" height="14" rx="5" fill="rgba(139, 92, 246, 0.24)" stroke="rgba(196, 181, 253, 0.4)" />
          <rect x="192" y="76" width="44" height="14" rx="5" fill="rgba(45, 212, 191, 0.18)" stroke="rgba(94, 234, 212, 0.35)" />
        </svg>
      );
    }
  }
}
