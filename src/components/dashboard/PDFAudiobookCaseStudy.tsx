"use client";

import { CaseStudyView } from "@/src/components/dashboard/CaseStudyView";
import type {
  SerializableNextProject,
  SerializableProject,
} from "@/src/data/caseStudyTypes";
import { PDF_AUDIOBOOK_CASE_STUDY } from "@/src/data/pdfAudiobookCaseStudy";

interface PDFAudiobookCaseStudyProps {
  project: SerializableProject;
  nextProject: SerializableNextProject;
}

export function PDFAudiobookCaseStudy({
  project,
  nextProject,
}: PDFAudiobookCaseStudyProps) {
  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      content={PDF_AUDIOBOOK_CASE_STUDY}
    />
  );
}
