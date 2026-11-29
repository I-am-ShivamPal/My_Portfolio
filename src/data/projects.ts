import type { LucideIcon } from "lucide-react";
import {
  Activity,
  FileAudio,
  Layers,
  ScanFace,
} from "lucide-react";

export type ProjectCategory =
  | "All"
  | "AI / ML"
  | "Computer Vision"
  | "Automation";

export type ProjectSlug =
  | "neurolens"
  | "ai-emotion-detector"
  | "pdf-to-audiobook-converter"
  | "ai-data-analyzer";

export interface ProjectItem {
  slug: ProjectSlug;
  title: string;
  overviewSubtitle: string;
  description: string;
  categories: Exclude<ProjectCategory, "All">[];
  tech: string[];
  icon: LucideIcon;
  accent: "blue" | "cyan" | "violet" | "indigo";
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Computer Vision",
  "Automation",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "neurolens",
    title: "NeuroLens",
    overviewSubtitle: "Mood & Stress Detection",
    description: "AI-powered mood and stress detection",
    categories: ["AI / ML", "Computer Vision"],
    tech: [
      "Python",
      "YOLOv8",
      "ONNX Runtime",
      "FastAPI",
      "OpenCV",
      "Streamlit",
    ],
    icon: Activity,
    accent: "cyan",
    featured: true,
  },
  {
    slug: "ai-emotion-detector",
    title: "AI Emotion Detector",
    overviewSubtitle: "Emotion Recognition",
    description: "Emotion detection from facial expressions and images",
    categories: ["AI / ML", "Computer Vision"],
    tech: ["Python", "ML Pipeline", "MongoDB"],
    icon: ScanFace,
    accent: "blue",
    featured: true,
  },
  {
    slug: "pdf-to-audiobook-converter",
    title: "PDF-to-Audiobook Converter",
    overviewSubtitle: "Document to Audio",
    description: "Converts PDF documents into spoken audiobook output",
    categories: ["Automation", "AI / ML"],
    tech: ["Python", "Django", "PDF Parsing", "Text-to-Speech"],
    icon: FileAudio,
    accent: "violet",
    featured: true,
  },
  {
    slug: "ai-data-analyzer",
    title: "AI Data Analyzer",
    overviewSubtitle: "Large File Analysis",
    description: "Natural-language CSV analytics using Qwen2.5-7B and DuckDB",
    categories: ["AI / ML", "Automation"],
    tech: [
      "Python",
      "FastAPI",
      "DuckDB",
      "Qwen2.5-7B",
      "PostgreSQL",
      "Next.js",
    ],
    icon: Layers,
    accent: "violet",
  },
];
