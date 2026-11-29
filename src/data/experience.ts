import type { TechKey } from "@/src/components/dashboard/TechLogo";

export type OrgMarkKind = "neural" | "vision" | "agents";

export interface ExperienceTechItem {
  key: TechKey;
  label: string;
}

export interface ExperienceItem {
  id: string;
  category: "work" | "projects";
  categoryLabel: string;
  role: string;
  organization: string;
  employmentType: string;
  dates?: string;
  location?: string;
  isCurrent?: boolean;
  orgMark: OrgMarkKind;
  accent: "blue" | "cyan" | "violet";
  highlights: string[];
  tech: ExperienceTechItem[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "blackhole-infiverse-intern",
    category: "work",
    categoryLabel: "Work Experience",
    role: "Machine Learning Engineer Intern",
    organization: "Blackhole Infiverse",
    employmentType: "Internship",
    isCurrent: true,
    orgMark: "neural",
    accent: "blue",
    highlights: [],
    tech: [],
  },
  {
    id: "cv-systems-projects",
    category: "projects",
    categoryLabel: "Independent Projects",
    role: "Computer Vision Systems",
    organization: "Independent Portfolio Projects",
    employmentType: "Independent Projects",
    orgMark: "vision",
    accent: "cyan",
    highlights: [
      "Built NeuroLens for AI-powered mood and stress detection using Python, YOLOv8, ONNX Runtime, FastAPI, OpenCV, and Streamlit.",
      "Developed AI Emotion Detector for emotion detection from facial expressions and images using Python, an ML pipeline, and MongoDB.",
    ],
    tech: [
      { key: "python", label: "Python" },
      { key: "yolo", label: "YOLOv8" },
      { key: "onnx", label: "ONNX Runtime" },
      { key: "fastapi", label: "FastAPI" },
      { key: "opencv", label: "OpenCV" },
      { key: "streamlit", label: "Streamlit" },
      { key: "data", label: "MongoDB" },
    ],
  },
  {
    id: "automation-data-projects",
    category: "projects",
    categoryLabel: "Independent Projects",
    role: "Document Automation & Data Analytics",
    organization: "Independent Portfolio Projects",
    employmentType: "Independent Projects",
    orgMark: "agents",
    accent: "violet",
    highlights: [
      "Built PDF-to-Audiobook Converter to convert PDF documents into audio using Django, Python, PDF parsing, and text-to-speech.",
      "Developed AI Data Analyzer for natural-language analytics over CSV files using Qwen2.5-7B-Instruct, DuckDB, FastAPI, PostgreSQL, and Next.js.",
    ],
    tech: [
      { key: "python", label: "Python" },
      { key: "django", label: "Django" },
      { key: "pdf", label: "PDF Parsing" },
      { key: "tts", label: "Text-to-Speech" },
      { key: "fastapi", label: "FastAPI" },
      { key: "duckdb", label: "DuckDB" },
      { key: "qwen", label: "Qwen2.5-7B" },
      { key: "postgresql", label: "PostgreSQL" },
      { key: "nextjs", label: "Next.js" },
    ],
  },
];
