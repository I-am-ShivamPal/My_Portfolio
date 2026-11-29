import type { ProjectCaseStudyContent } from "@/src/data/caseStudyTypes";

export const NEUROLENS_CASE_STUDY: ProjectCaseStudyContent = {
  accentVariant: "cyan",
  eyebrow: "PROJECT CASE STUDY · FEATURED",
  subtitle: "Mood & Stress Detection",
  purposeHeadline:
    "AI-powered mood and stress detection. Built around computer vision detection, portable ONNX inference, and FastAPI service integration.",
  statusLabel: "Case Study · Benchmarks & Deployment To Be Documented",
  heroTags: ["YOLOv8", "ONNX Runtime", "FastAPI", "Python", "OpenCV", "Streamlit"],
  visualCaptionLeft: "SYSTEM PREVIEW",
  visualCaptionRight: "Mood & Stress Pipeline",
  workflowCaption: "Input -> Detection -> Inference -> API Delivery",
  overview: {
    summary:
      "NeuroLens is an AI/ML and computer vision project designed for mood and stress detection. Within the portfolio, it pairs YOLOv8 visual detection, ONNX Runtime model inference, and FastAPI service integration alongside Python, OpenCV, and Streamlit tooling.",
    documentationNotice:
      "Verified scope reflects portfolio metadata only. Dataset sources, training configuration, model accuracy, latency benchmarks, and deployment status are intentionally marked as To be documented.",
  },
  problemStatement: {
    summary:
      "Building an automated mood and stress detection pipeline requires connecting visual frame capture, neural detection, efficient model execution, and an accessible API layer into a cohesive workflow without tightly coupling inference execution to the user-facing layer.",
    toBeDocumented:
      "To be documented: Specific target use-case environment, input conditions, and evaluation rubric for stress and mood labels.",
  },
  objectives: [
    "Design an AI-powered mood and stress detection workflow under the NeuroLens system.",
    "Use YOLOv8 as the computer vision detection component within the pipeline.",
    "Run portable model inference through ONNX Runtime.",
    "Expose backend prediction handling via FastAPI for downstream client or UI consumption.",
    "To be documented: Quantitative accuracy, precision/recall, and latency targets once verified.",
  ],
  techStack: [
    {
      key: "yolo" as const,
      name: "YOLOv8",
      category: "Computer Vision",
      role: "Visual detection stage for isolating relevant subjects or regions from input frames.",
    },
    {
      key: "onnx" as const,
      name: "ONNX Runtime",
      category: "Inference Engine",
      role: "Cross-platform runtime for executing exported model weights in the inference stage.",
    },
    {
      key: "fastapi" as const,
      name: "FastAPI",
      category: "Backend & API",
      role: "Service layer associated with exposing inference workflows over structured HTTP endpoints.",
    },
    {
      key: "python" as const,
      name: "Python",
      category: "Core Language",
      role: "Primary implementation language connecting vision, inference, and backend components.",
    },
    {
      key: "opencv" as const,
      name: "OpenCV",
      category: "Vision Processing",
      role: "Frame handling and image preprocessing tooling listed in the project archive.",
    },
    {
      key: "streamlit",
      name: "Streamlit",
      category: "Interface Tooling",
      role: "Interactive UI tooling listed in the project archive for visual inspection.",
    },
  ],
  workflow: [
    {
      step: "01",
      title: "Frame Intake",
      component: "Python · OpenCV",
      summary: "Ingests visual frames and prepares inputs for the detection stage.",
      stageKey: "capture",
    },
    {
      step: "02",
      title: "Visual Detection",
      component: "YOLOv8",
      summary: "Detects target regions of interest within each input frame.",
      stageKey: "detect",
    },
    {
      step: "03",
      title: "Model Inference",
      component: "ONNX Runtime",
      summary: "Executes exported mood and stress detection inference.",
      stageKey: "infer",
    },
    {
      step: "04",
      title: "API & UI Delivery",
      component: "FastAPI · Streamlit",
      summary: "Exposes prediction results to downstream clients or interactive views.",
      stageKey: "serve",
    },
  ],
  workflowNotice:
    "Exact frame dimensions, confidence thresholds, and API schemas are To be documented.",
  implementation: [
    {
      title: "Detection & Inference Path",
      status: "YOLOv8 + ONNX Runtime",
      summary:
        "Combines YOLOv8 detection with ONNX Runtime execution so visual detection and model inference stay decoupled from the serving interface.",
      toBeDocumented:
        "To be documented: Model variant/weights, export settings, and input preprocessing shapes.",
    },
    {
      title: "API & Visualization Layer",
      status: "FastAPI + Streamlit",
      summary:
        "Uses FastAPI for backend request handling alongside Python, OpenCV, and Streamlit tooling referenced in the portfolio project entry.",
      toBeDocumented:
        "To be documented: Endpoint routes, request/response schemas, and local run workflow.",
    },
    {
      title: "Validation & Metrics",
      status: "To be documented",
      summary:
        "No dataset counts, confusion matrices, FPS readings, or classification accuracy scores are claimed here until benchmark logs are verified.",
      toBeDocumented:
        "To be documented: Dataset split, sample counts, validation metrics, and runtime benchmarks.",
    },
  ],
  challenges: [
    {
      title: "Benchmark & Evaluation Coverage",
      status: "To be documented",
      detail:
        "Controlled evaluation metrics across lighting conditions, camera angles, and expression variance still need to be documented.",
    },
    {
      title: "Stress & Mood Label Nuance",
      status: "To be documented",
      detail:
        "Visual cues for mood and stress vary across individuals; labeling definitions and boundary cases remain to be documented.",
    },
    {
      title: "Runtime & Environment Profiling",
      status: "To be documented",
      detail:
        "Hardware execution targets, throughput limits, and deployment configuration remain to be documented (not claimed as deployed).",
    },
  ],
  futureImprovements: [
    {
      title: "Verified Benchmark Suite",
      status: "To be documented",
      detail:
        "Document reproducible evaluation metrics, dataset details, and ONNX Runtime latency measurements.",
    },
    {
      title: "Complete Architecture & API Docs",
      status: "To be documented",
      detail:
        "Add verified FastAPI endpoint specifications, error-handling notes, and system sequence diagrams.",
    },
    {
      title: "Deployment Verification",
      status: "To be documented",
      detail:
        "Record containerization, environment setup, and live verification steps once deployed and tested.",
    },
  ],
};
