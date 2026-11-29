import type { TechKey } from "@/src/components/dashboard/TechLogo";
import type { ProjectItem } from "@/src/data/projects";

export type SerializableProject = Omit<ProjectItem, "icon">;

export type SerializableNextProject = Pick<ProjectItem, "slug" | "title">;

export type CaseStudyWorkflowStageKey =
  | "capture"
  | "detect"
  | "infer"
  | "serve"
  | "image"
  | "preprocess"
  | "classify"
  | "database"
  | "pdf"
  | "parse"
  | "tts"
  | "audio"
  | "upload"
  | "storage"
  | "duckdb"
  | "schema"
  | "qwen"
  | "intent"
  | "executor"
  | "sql"
  | "context"
  | "answer";

export type CaseStudyWorkflowLane = "ingestion" | "llm" | "deterministic";

export interface CaseStudyTechCard {
  key: TechKey;
  name: string;
  category: string;
  role: string;
}

export interface CaseStudyWorkflowStep {
  step: string;
  title: string;
  component: string;
  summary: string;
  stageKey: CaseStudyWorkflowStageKey;
  lane?: CaseStudyWorkflowLane;
  laneLabel?: string;
}

export interface CaseStudyImplementationPanel {
  title: string;
  status: string;
  summary: string;
  toBeDocumented: string;
  noticeLabel?: string;
}

export interface CaseStudyNoteItem {
  title: string;
  status: string;
  detail: string;
}

export interface ProjectCaseStudyContent {
  accentVariant: "cyan" | "blue" | "violet";
  eyebrow: string;
  subtitle: string;
  purposeHeadline: string;
  statusLabel: string;
  heroTags: string[];
  visualCaptionLeft: string;
  visualCaptionRight: string;
  workflowCaption: string;
  overview: {
    summary: string;
    documentationNotice: string;
    noticeLabel?: string;
  };
  problemStatement: {
    summary: string;
    toBeDocumented: string;
    noticeLabel?: string;
  };
  objectivesHeading?: string;
  objectives: string[];
  techStack: CaseStudyTechCard[];
  workflowLegend?: {
    label: string;
    lane: CaseStudyWorkflowLane;
  }[];
  workflow: CaseStudyWorkflowStep[];
  workflowNotice: string;
  implementation: CaseStudyImplementationPanel[];
  challengesHeading?: string;
  challenges: CaseStudyNoteItem[];
  futureImprovements: CaseStudyNoteItem[];
}
