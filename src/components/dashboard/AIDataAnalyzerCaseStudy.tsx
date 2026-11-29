"use client";

import { CaseStudyView } from "@/src/components/dashboard/CaseStudyView";
import { AI_DATA_ANALYZER_CASE_STUDY } from "@/src/data/aiDataAnalyzerCaseStudy";
import type {
  SerializableNextProject,
  SerializableProject,
} from "@/src/data/caseStudyTypes";

interface AIDataAnalyzerCaseStudyProps {
  project: SerializableProject;
  nextProject: SerializableNextProject;
}

export function AIDataAnalyzerCaseStudy({
  project,
  nextProject,
}: AIDataAnalyzerCaseStudyProps) {
  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      content={AI_DATA_ANALYZER_CASE_STUDY}
    />
  );
}
