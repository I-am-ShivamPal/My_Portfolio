"use client";

import { useId } from "react";
import {
  AppWindow,
  Brain,
  Database,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import { PIPELINE_STAGES, type PipelineStage } from "@/src/data/skills";

function StageIcon({ id }: { id: PipelineStage["id"] }) {
  switch (id) {
    case "data":
      return <Database size={14} aria-hidden="true" />;
    case "processing":
      return <SlidersHorizontal size={14} aria-hidden="true" />;
    case "model":
      return <Brain size={14} aria-hidden="true" />;
    case "inference":
      return <Zap size={14} aria-hidden="true" />;
    case "application":
      return <AppWindow size={14} aria-hidden="true" />;
  }
}

export function AiPipelineVisual({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const uid = useId();
  const gradId = `pipeline-grad-${uid}`;

  return (
    <section
      className="pipeline-panel"
      aria-label="AI and ML system pipeline architecture"
    >
      <div className="pipeline-panel-head">
        <div className="section-heading">
          <span className="section-dot" />
          <h2>AI / ML Execution Pipeline</h2>
        </div>
        <span className="pipeline-flow-caption">
          Data → Processing → Model → Inference → Application
        </span>
      </div>

      <div className="pipeline-stages">
        <svg
          className="pipeline-connector-svg"
          viewBox="0 0 800 20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <line
            x1="40"
            y1="10"
            x2="760"
            y2="10"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="2"
          />
          <line
            x1="40"
            y1="10"
            x2="760"
            y2="10"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeDasharray="8 8"
            className={reducedMotion ? "" : "pipeline-flow-line"}
          />
        </svg>

        {PIPELINE_STAGES.map((stage, index) => (
          <div className="pipeline-stage-node" key={stage.id}>
            <div className="pipeline-node-badge">
              <StageIcon id={stage.id} />
              <span className="pipeline-node-dot" aria-hidden="true" />
            </div>
            <div className="pipeline-stage-copy">
              <strong>
                <span className="pipeline-step-index">0{index + 1}</span>{" "}
                {stage.label}
              </strong>
              <span>{stage.detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
