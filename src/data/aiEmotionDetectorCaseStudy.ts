import type { ProjectCaseStudyContent } from "@/src/data/caseStudyTypes";

export const AI_EMOTION_DETECTOR_CASE_STUDY: ProjectCaseStudyContent = {
  accentVariant: "blue",
  eyebrow: "PROJECT CASE STUDY · FEATURED",
  subtitle: "Facial Expression & Image Emotion Detection",
  purposeHeadline:
    "Emotion detection from facial expressions and images, structured around Python, a modular ML pipeline, and MongoDB persistence.",
  statusLabel: "Case Study · Architecture, Dataset & Metrics To Be Documented",
  heroTags: ["Python", "ML Pipeline", "MongoDB", "AI / ML", "Computer Vision"],
  visualCaptionLeft: "SYSTEM PREVIEW",
  visualCaptionRight: "Expression Analysis Pipeline",
  workflowCaption: "Image Input -> Preprocessing -> ML Inference -> MongoDB",
  overview: {
    summary:
      "AI Emotion Detector is a computer vision and AI/ML project built for emotion detection from facial expressions and images. Verified portfolio metadata pairs Python implementation with an ML pipeline and MongoDB data storage.",
    documentationNotice:
      "Model architecture, dataset source, supported emotion classes, classification accuracy, processing mode, and deployment status are intentionally marked as To be documented until verified.",
  },
  problemStatement: {
    summary:
      "Extracting emotion predictions from facial expressions in images involves coordinating image preparation, machine learning inference inside a repeatable pipeline, and structured storage of records without hardcoding pipeline stages to a single output destination.",
    toBeDocumented:
      "To be documented: Specific target image conditions, supported emotion label set, and evaluation criteria.",
  },
  objectives: [
    "Detect emotions from facial expressions and image inputs using an AI/ML workflow.",
    "Organize preprocessing and inference steps within a Python ML pipeline.",
    "Persist project records or detection outputs cleanly in MongoDB.",
    "To be documented: Model architecture choice, dataset scope, and quantitative accuracy goals once verified.",
  ],
  techStack: [
    {
      key: "python",
      name: "Python",
      category: "Core Language",
      role: "Primary language driving image handling, ML pipeline orchestration, and database integration.",
    },
    {
      key: "automation",
      name: "ML Pipeline",
      category: "Machine Learning",
      role: "End-to-end processing and inference workflow for analyzing facial expression images (model architecture To be documented).",
    },
    {
      key: "data",
      name: "MongoDB",
      category: "Database",
      role: "Document database associated with storing detection outputs and application records (schema To be documented).",
    },
  ],
  workflow: [
    {
      step: "01",
      title: "Image Input",
      component: "Facial Expression Image",
      summary: "Receives image input containing facial expression data for analysis.",
      stageKey: "image",
    },
    {
      step: "02",
      title: "Preprocessing",
      component: "Python · ML Pipeline",
      summary: "Prepares and normalizes visual inputs ahead of model execution.",
      stageKey: "preprocess",
    },
    {
      step: "03",
      title: "Emotion Inference",
      component: "ML Pipeline",
      summary: "Produces emotion predictions (model architecture & label classes To be documented).",
      stageKey: "classify",
    },
    {
      step: "04",
      title: "Record Storage",
      component: "MongoDB",
      summary: "Persists structured detection records in MongoDB (collection schema To be documented).",
      stageKey: "database",
    },
  ],
  workflowNotice:
    "Exact preprocessing transforms, model architecture, supported emotion categories, and MongoDB document fields are To be documented.",
  implementation: [
    {
      title: "Python ML Pipeline",
      status: "Python + ML Pipeline",
      summary:
        "Structures facial expression preparation and prediction inside a Python pipeline without assuming a specific neural architecture in unverified docs.",
      toBeDocumented:
        "To be documented: Model architecture, training configuration, and preprocessing library stack.",
    },
    {
      title: "MongoDB Persistence Layer",
      status: "MongoDB",
      summary:
        "Uses MongoDB alongside the ML pipeline for storing structured output records and project metadata.",
      toBeDocumented:
        "To be documented: Collection names, document schema, and query workflows.",
    },
    {
      title: "Validation & Scope",
      status: "To be documented",
      summary:
        "Dataset details, supported emotion classes, accuracy percentages, real-time capability, and API deployment are omitted until verified.",
      toBeDocumented:
        "To be documented: Dataset composition, emotion label taxonomy, and verified evaluation results.",
    },
  ],
  challenges: [
    {
      title: "Dataset & Model Documentation",
      status: "To be documented",
      detail:
        "Dataset characteristics, class balance, and specific model architecture trade-offs remain to be documented.",
    },
    {
      title: "Visual Input Variance",
      status: "To be documented",
      detail:
        "Variations in lighting, framing, pose, and facial expression intensity require documented evaluation boundaries.",
    },
    {
      title: "Execution & Delivery Mode",
      status: "To be documented",
      detail:
        "Whether execution runs via local script, batch job, or web interface/API remains to be documented (not claimed as real-time or deployed).",
    },
  ],
  futureImprovements: [
    {
      title: "Document Emotion Classes & Metrics",
      status: "To be documented",
      detail:
        "Add verified dataset references, emotion label list, and reproducible evaluation metrics.",
    },
    {
      title: "Publish Pipeline & MongoDB Schemas",
      status: "To be documented",
      detail:
        "Document preprocessing steps, model artifacts, and MongoDB collection structure.",
    },
    {
      title: "Interface & Deployment Verification",
      status: "To be documented",
      detail:
        "Record end-to-end execution steps and any interactive UI or service setup once verified.",
    },
  ],
};
