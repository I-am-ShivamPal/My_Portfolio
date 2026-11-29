import {
  BarChart3,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Flame,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Volume2,
  Workflow,
} from "lucide-react";

export type TechKey =
  | "python"
  | "typescript"
  | "yolo"
  | "onnx"
  | "opencv"
  | "fastapi"
  | "django"
  | "streamlit"
  | "qwen"
  | "pytorch"
  | "huggingface"
  | "duckdb"
  | "pandas"
  | "postgresql"
  | "sqlalchemy"
  | "automation"
  | "pdf"
  | "tts"
  | "data"
  | "largefiles"
  | "nextjs"
  | "react"
  | "tailwind"
  | "recharts"
  | "eslint";

export function TechLogo({ tech }: { tech: TechKey }) {
  switch (tech) {
    case "python":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M8 1.5c-2.6 0-2.4 1.1-2.4 1.1v1.2h2.5v.4H4.6S2.5 4 2.5 6.8s1.8 2.7 1.8 2.7h1.1V8.1s-.1-1.8 1.8-1.8h2.6s1.5 0 1.5-1.5V2.9S11.5 1.5 8 1.5Zm-1.3.9a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1Z"
            fill="#60a5fa"
          />
          <path
            d="M8 14.5c2.6 0 2.4-1.1 2.4-1.1v-1.2H7.9v-.4h3.5s2.1.2 2.1-2.6-1.8-2.7-1.8-2.7h-1.1v1.4s.1 1.8-1.8 1.8H6.2s-1.5 0-1.5 1.5v1.9s-.2 1.4 3.3 1.4Zm1.3-.9a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1Z"
            fill="#facc15"
            opacity="0.9"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <rect
            x="1.5"
            y="1.5"
            width="13"
            height="13"
            rx="3"
            fill="rgba(59, 130, 246, 0.25)"
            stroke="#60a5fa"
            strokeWidth="1.2"
          />
          <path
            d="M4.2 6.4h3.6M6 6.4v5.4M9.4 11.2c.4.4 1 .6 1.7.6.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.4-1.2-.8-.2-1.4-.4-1.4-1.1 0-.7.6-1.1 1.4-1.1.6 0 1.1.2 1.4.5"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "yolo":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M2.5 5.5V3a.5.5 0 0 1 .5-.5h2.5M10.5 2.5H13a.5.5 0 0 1 .5.5v2.5M13.5 10.5V13a.5.5 0 0 1-.5.5h-2.5M5.5 13.5H3a.5.5 0 0 1-.5-.5v-2.5"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="8" cy="8" r="2.2" fill="#93c5fd" />
        </svg>
      );
    case "onnx":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <polygon
            points="8,1.8 13.4,4.9 13.4,11.1 8,14.2 2.6,11.1 2.6,4.9"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.35"
          />
          <circle cx="8" cy="8" r="2" fill="#e2e8f0" />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <circle cx="8" cy="4.2" r="2.2" fill="none" stroke="#f87171" strokeWidth="1.6" />
          <circle cx="4.5" cy="10.8" r="2.2" fill="none" stroke="#4ade80" strokeWidth="1.6" />
          <circle cx="11.5" cy="10.8" r="2.2" fill="none" stroke="#60a5fa" strokeWidth="1.6" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2" fill="rgba(20, 184, 166, 0.2)" stroke="#2dd4bf" strokeWidth="1.2" />
          <path d="M8.6 3.5 4.8 8.6h2.8L7.2 12.5l4-5.1H8.4l.2-3.9Z" fill="#5eead4" />
        </svg>
      );
    case "streamlit":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M2.2 11.2 4.5 5.2 8 8.2l3.5-3 2.3 6H2.2Z"
            fill="rgba(251, 113, 133, 0.25)"
            stroke="#fb7185"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2" fill="rgba(255, 255, 255, 0.08)" stroke="#cbd5e1" strokeWidth="1.2" />
          <path
            d="M5.6 11V5.2l5.4 6.8M10.4 5.2v3.6"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <circle cx="8" cy="8" r="1.4" fill="#38bdf8" />
          <ellipse cx="8" cy="8" rx="6" ry="2.4" fill="none" stroke="#38bdf8" strokeWidth="1.1" />
          <ellipse
            cx="8"
            cy="8"
            rx="6"
            ry="2.4"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.1"
            transform="rotate(60 8 8)"
          />
          <ellipse
            cx="8"
            cy="8"
            rx="6"
            ry="2.4"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.1"
            transform="rotate(-60 8 8)"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 16 16" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M4.5 6.8c.6-2.1 1.9-3.1 3.9-2.8 1.5.2 2.2 1.2 3 1.4.7.2 1.3-.1 1.9-.7-.6 2.1-1.9 3.1-3.9 2.8-1.5-.2-2.2-1.2-3-1.4-.7-.2-1.3.1-1.9.7Zm-2.3 3.8c.6-2.1 1.9-3.1 3.9-2.8 1.5.2 2.2 1.2 3 1.4.7.2 1.3-.1 1.9-.7-.6 2.1-1.9 3.1-3.9 2.8-1.5-.2-2.2-1.2-3-1.4-.7-.2-1.3.1-1.9.7Z"
            fill="#38bdf8"
          />
        </svg>
      );
    case "qwen":
      return <Sparkles size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    case "automation":
      return <Workflow size={12} className="tech-logo-lucide text-cyan" aria-hidden="true" />;
    case "data":
      return <Database size={12} className="tech-logo-lucide text-blue" aria-hidden="true" />;
    case "largefiles":
      return <FileSpreadsheet size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    case "recharts":
      return <BarChart3 size={12} className="tech-logo-lucide text-cyan" aria-hidden="true" />;
    case "eslint":
      return <ShieldCheck size={12} className="tech-logo-lucide text-indigo" aria-hidden="true" />;
    case "django":
      return <Server size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    case "pdf":
      return <FileText size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    case "tts":
      return <Volume2 size={12} className="tech-logo-lucide text-blue" aria-hidden="true" />;
    case "pytorch":
      return <Flame size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    case "huggingface":
      return <Sparkles size={12} className="tech-logo-lucide text-blue" aria-hidden="true" />;
    case "duckdb":
      return <Database size={12} className="tech-logo-lucide text-cyan" aria-hidden="true" />;
    case "pandas":
      return <FileSpreadsheet size={12} className="tech-logo-lucide text-blue" aria-hidden="true" />;
    case "postgresql":
      return <Database size={12} className="tech-logo-lucide text-indigo" aria-hidden="true" />;
    case "sqlalchemy":
      return <Layers size={12} className="tech-logo-lucide text-violet" aria-hidden="true" />;
    default:
      return <Cpu size={12} className="tech-logo-lucide" aria-hidden="true" />;
  }
}
