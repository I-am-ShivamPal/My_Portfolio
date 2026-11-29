import type { ProjectCaseStudyContent } from "@/src/data/caseStudyTypes";

export const PDF_AUDIOBOOK_CASE_STUDY: ProjectCaseStudyContent = {
  accentVariant: "violet",
  eyebrow: "PROJECT CASE STUDY · FEATURED",
  subtitle: "Document to Spoken Audio",
  purposeHeadline:
    "Converts PDF documents into spoken audiobook output, combining Django application handling, PDF text extraction, and text-to-speech synthesis.",
  statusLabel: "Case Study · Libraries, Formats & Deployment To Be Documented",
  heroTags: ["Django", "PDF Parsing", "Text-to-Speech", "Python", "Automation"],
  visualCaptionLeft: "SYSTEM PREVIEW",
  visualCaptionRight: "Document-to-Audio Pipeline",
  workflowCaption: "PDF Upload -> PDF Parsing -> Text-to-Speech -> Audio Output",
  overview: {
    summary:
      "PDF-to-Audiobook Converter is an automation and AI/ML application designed to convert PDF documents into audio output. Within the project stack, Django handles the web application layer alongside PDF parsing and text-to-speech processing in Python.",
    documentationNotice:
      "Exact PDF parsing library, text-to-speech engine, supported languages, audio output formats, processing speed, and deployment status remain To be documented.",
  },
  problemStatement: {
    summary:
      "Reading long PDF documents sequentially can be inconvenient across different workflows and accessibility needs. Automating PDF-to-audio conversion requires coordinating document upload, text extraction from structured pages, speech synthesis, and playable output generation cleanly.",
    toBeDocumented:
      "To be documented: Target document types, maximum file/page handling scope, and specific user workflow requirements.",
  },
  objectives: [
    "Convert PDF document text into spoken audiobook-style audio output.",
    "Manage document intake and conversion workflow within a Django application.",
    "Separate PDF text extraction from text-to-speech synthesis stages cleanly.",
    "To be documented: Supported languages, audio output formats, and conversion throughput targets once verified.",
  ],
  techStack: [
    {
      key: "django",
      name: "Django",
      category: "Web Framework",
      role: "Application layer managing document intake, workflow orchestration, and conversion delivery.",
    },
    {
      key: "pdf",
      name: "PDF Parsing",
      category: "Document Processing",
      role: "Extracts readable text content from uploaded PDF pages for downstream audio synthesis (parser library To be documented).",
    },
    {
      key: "tts",
      name: "Text-to-Speech",
      category: "Audio Synthesis",
      role: "Converts extracted document text into spoken audio output (TTS engine & formats To be documented).",
    },
    {
      key: "python",
      name: "Python",
      category: "Core Language",
      role: "Core runtime connecting Django views, PDF text extraction, and speech synthesis automation.",
    },
  ],
  workflow: [
    {
      step: "01",
      title: "Document Intake",
      component: "Django",
      summary: "Accepts PDF input through the Django workflow for conversion.",
      stageKey: "pdf",
    },
    {
      step: "02",
      title: "PDF Parsing",
      component: "PDF Extraction",
      summary: "Extracts readable text from document pages (parser library To be documented).",
      stageKey: "parse",
    },
    {
      step: "03",
      title: "Speech Synthesis",
      component: "Text-to-Speech",
      summary: "Synthesizes spoken audio from parsed text (TTS engine & languages To be documented).",
      stageKey: "tts",
    },
    {
      step: "04",
      title: "Audiobook Output",
      component: "Audio Delivery",
      summary: "Produces playable audiobook audio output (file format & storage flow To be documented).",
      stageKey: "audio",
    },
  ],
  workflowNotice:
    "Exact PDF parser package, TTS engine, supported languages, audio container formats, and processing latency are To be documented.",
  implementation: [
    {
      title: "Django Application Layer",
      status: "Django + Python",
      summary:
        "Coordinates document submission and conversion stages inside a Django structure without hardcoding unverified route schemas or UI layouts here.",
      toBeDocumented:
        "To be documented: Django views/models, upload validation rules, and temporary file lifecycle.",
    },
    {
      title: "Parsing & Speech Pipeline",
      status: "PDF Parsing + TTS",
      summary:
        "Bridges PDF text extraction with text-to-speech synthesis to turn written pages into spoken audio automatically.",
      toBeDocumented:
        "To be documented: Specific PDF parser library, text-cleaning/chunking logic, and TTS engine configuration.",
    },
    {
      title: "Output & Performance",
      status: "To be documented",
      summary:
        "Audio formats, language support, synthesis speed, and deployment configuration are omitted until benchmarked and verified.",
      toBeDocumented:
        "To be documented: Supported audio formats, language options, processing speed, and runtime environment.",
    },
  ],
  challenges: [
    {
      title: "PDF Layout & Formatting Variance",
      status: "To be documented",
      detail:
        "Multi-column layouts, headers/footers, tables, and scanned pages can complicate text extraction; parser constraints remain to be documented.",
    },
    {
      title: "Long-Document Synthesis Handling",
      status: "To be documented",
      detail:
        "Text chunking limits, memory usage, and conversion timing for larger documents remain to be documented.",
    },
    {
      title: "Audio Output & Deployment Scope",
      status: "To be documented",
      detail:
        "Supported audio formats, language coverage, and hosting or deployment setup remain to be documented (not claimed as deployed).",
    },
  ],
  futureImprovements: [
    {
      title: "Document Parser & TTS Stack Specs",
      status: "To be documented",
      detail:
        "Record exact library versions, supported PDF types, languages, and exported audio formats.",
    },
    {
      title: "Add Conversion Benchmarks",
      status: "To be documented",
      detail:
        "Document extraction reliability and conversion processing times across sample document sizes.",
    },
    {
      title: "Playback & Delivery Enhancements",
      status: "To be documented",
      detail:
        "Document chapter navigation, async job handling, and verified deployment steps once implemented.",
    },
  ],
};
