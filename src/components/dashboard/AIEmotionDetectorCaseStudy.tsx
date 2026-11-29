"use client";

import { CaseStudyView } from "@/src/components/dashboard/CaseStudyView";
import { AI_EMOTION_DETECTOR_CASE_STUDY } from "@/src/data/aiEmotionDetectorCaseStudy";
import type {
  SerializableNextProject,
  SerializableProject,
} from "@/src/data/caseStudyTypes";

interface AIEmotionDetectorCaseStudyProps {
  project: SerializableProject;
  nextProject: SerializableNextProject;
}

export function AIEmotionDetectorCaseStudy({
  project,
  nextProject,
}: AIEmotionDetectorCaseStudyProps) {
  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      content={AI_EMOTION_DETECTOR_CASE_STUDY}
    />
  );
}
