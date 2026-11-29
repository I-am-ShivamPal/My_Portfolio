"use client";

import { CaseStudyView } from "@/src/components/dashboard/CaseStudyView";
import type {
  SerializableNextProject,
  SerializableProject,
} from "@/src/data/caseStudyTypes";
import { NEUROLENS_CASE_STUDY } from "@/src/data/neurolensCaseStudy";

export type { SerializableNextProject, SerializableProject };

interface NeuroLensCaseStudyProps {
  project: SerializableProject;
  nextProject: SerializableNextProject;
}

export function NeuroLensCaseStudy({
  project,
  nextProject,
}: NeuroLensCaseStudyProps) {
  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      content={NEUROLENS_CASE_STUDY}
    />
  );
}
