import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Code2,
  Database,
  Eye,
  Server,
  Wrench,
} from "lucide-react";
import type { TechKey } from "@/src/components/dashboard/TechLogo";

export interface SkillItem {
  key: TechKey;
  label: string;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: "blue" | "cyan" | "violet";
  items: SkillItem[];
}

export interface PipelineStage {
  id: "data" | "processing" | "model" | "inference" | "application";
  label: string;
  detail: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  { id: "data", label: "Data", detail: "Images, PDFs & Large Files" },
  { id: "processing", label: "Processing", detail: "OpenCV & Text Extraction" },
  { id: "model", label: "Model", detail: "YOLO · Qwen · ML" },
  { id: "inference", label: "Inference", detail: "ONNX Runtime" },
  { id: "application", label: "Application", detail: "FastAPI · Django · Streamlit" },
];

/* Only technologies directly present in verified project data or package.json */
export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    subtitle: "Models, inference & synthesis",
    icon: BrainCircuit,
    accent: "blue",
    items: [
      { key: "qwen", label: "Qwen" },
      { key: "onnx", label: "ONNX Runtime" },
      { key: "tts", label: "Text-to-Speech" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core implementation stack",
    icon: Code2,
    accent: "cyan",
    items: [
      { key: "python", label: "Python" },
      { key: "typescript", label: "TypeScript" },
    ],
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    subtitle: "Detection & image analysis",
    icon: Eye,
    accent: "cyan",
    items: [
      { key: "yolo", label: "YOLO" },
      { key: "opencv", label: "OpenCV" },
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    subtitle: "Service & web runtimes",
    icon: Server,
    accent: "blue",
    items: [
      { key: "fastapi", label: "FastAPI" },
      { key: "django", label: "Django" },
      { key: "nextjs", label: "Next.js" },
      { key: "react", label: "React" },
    ],
  },
  {
    id: "data-databases",
    title: "Data & Databases",
    subtitle: "Storage, files & visualization",
    icon: Database,
    accent: "violet",
    items: [
      { key: "data", label: "MongoDB" },
      { key: "largefiles", label: "Large-File Analysis" },
      { key: "pdf", label: "PDF Parsing" },
      { key: "recharts", label: "Recharts" },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    subtitle: "UI, automation & tooling",
    icon: Wrench,
    accent: "violet",
    items: [
      { key: "streamlit", label: "Streamlit" },
      { key: "automation", label: "Automation" },
      { key: "tailwind", label: "Tailwind CSS" },
      { key: "eslint", label: "ESLint" },
    ],
  },
];
