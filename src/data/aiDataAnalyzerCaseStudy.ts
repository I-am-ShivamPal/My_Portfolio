import type { ProjectCaseStudyContent } from "@/src/data/caseStudyTypes";

export const AI_DATA_ANALYZER_CASE_STUDY: ProjectCaseStudyContent = {
  accentVariant: "violet",
  eyebrow: "PROJECT CASE STUDY · SOURCE AUDITED",
  subtitle: "Natural-Language Analytics Over Large CSV Files",
  purposeHeadline:
    "Full-stack application for uploading CSV datasets up to 1 GB and querying them in natural language—separating Qwen2.5-7B language understanding from deterministic DuckDB SQL computation.",
  statusLabel: "Development Build · Backend Implemented · Frontend UI Uses Mock Data",
  heroTags: [
    "Python",
    "FastAPI",
    "DuckDB",
    "Qwen2.5-7B-Instruct",
    "PostgreSQL",
    "Next.js",
  ],
  visualCaptionLeft: "SYSTEM PREVIEW",
  visualCaptionRight: "Qwen Intent + DuckDB SQL",
  workflowCaption:
    "LLM handles intent & phrasing · DuckDB computes verified results",
  overview: {
    summary:
      "AI Data Analyzer lets authenticated users upload CSV datasets and ask analytical questions in natural language. Its architecture isolates language tasks from numerical calculation: Qwen2.5-7B-Instruct parses the question into a structured JSON intent, DuckDB executes deterministic SQL directly against disk-backed CSV files, and Qwen generates a natural-language explanation strictly from the verified output context.",
    documentationNotice:
      "Audited from repository source (`backend/app/data_engine/analysis_pipeline.py`, `backend/app/ai/qwen_model.py`, `backend/app/api/routes/analysis.py`). API tests mock Qwen; GPU latency and production deployment are unverified.",
    noticeLabel: "Audit Scope",
  },
  problemStatement: {
    summary:
      "Large datasets cannot be safely placed inside an LLM prompt or loaded wholesale into Python memory without exhaustion, and LLMs frequently hallucinate arithmetic or aggregations. AI Data Analyzer solves this by pushing every calculation to DuckDB SQL over CSV files on disk (`query_executor.py`) while restricting Qwen to semantic intent parsing (`question_parser.py`) and grounded narrative summarization (`answer_generator.py`).",
    toBeDocumented:
      "In the backend pipeline, Qwen receives only column schemas and verified SQL aggregates—never raw multi-megabyte tables (`result_context_builder.py`).",
    noticeLabel: "Design Boundary",
  },
  objectivesHeading: "Key Implemented Features",
  objectives: [
    "Authenticated local user registration, login, and HttpOnly server-side PostgreSQL sessions.",
    "Google OAuth 2.0 / OIDC login flow via Authlib (`GET /api/auth/google/login` & callback).",
    "Streamed CSV upload in 8 KB chunks enforcing a strict 1 GB (1,073,741,824 bytes) limit.",
    "User-scoped dataset management (upload, list, inspect, delete) with tenant ownership checks.",
    "Natural-language analytical queries via `POST /api/analyze` returning structured intent, data, and answer.",
    "Supports `group` (single and multi-dimension), `total`, `count`, `overview`, and `top` query operations.",
    "Supports dimension filters (`product`, `location`, `channel`, etc.) and date range filters.",
    "Dataset inspection (100,000-row chunked Pandas scanning) and column statistical profiling utilities.",
    "PostgreSQL metadata persistence (`users`, `sessions`, `datasets`) via SQLAlchemy/Alembic plus local CSV storage.",
  ],
  techStack: [
    {
      key: "python",
      name: "Python",
      category: "Backend Runtime",
      role: "Core language driving FastAPI routes, data engine modules, and Qwen inference wrappers.",
    },
    {
      key: "fastapi",
      name: "FastAPI",
      category: "API Framework",
      role: "Serves `/api/auth`, `/api/datasets`, and `/api/analyze` routes with Pydantic validation and CORS.",
    },
    {
      key: "duckdb",
      name: "DuckDB",
      category: "Analytical SQL Engine",
      role: "Runs deterministic SQL queries (`read_csv_auto`) directly on CSV files without loading full datasets into RAM.",
    },
    {
      key: "qwen",
      name: "Qwen2.5-7B-Instruct",
      category: "Language Model",
      role: "Converts questions into `<intent>` JSON and turns verified SQL result context into readable answers.",
    },
    {
      key: "pytorch",
      name: "PyTorch",
      category: "Deep Learning",
      role: "Executes CUDA tensor inference and manages GPU memory allocation (`torch.inference_mode`).",
    },
    {
      key: "huggingface",
      name: "Hugging Face Transformers",
      category: "Model Loading & 4-bit NF4",
      role: "Loads tokenizer and 4-bit quantized `AutoModelForCausalLM` via `BitsAndBytesConfig`.",
    },
    {
      key: "pandas",
      name: "Pandas",
      category: "Data Inspection",
      role: "Performs chunked CSV inspection (`100,000` rows/chunk), sample previews, and summary profiling.",
    },
    {
      key: "postgresql",
      name: "PostgreSQL",
      category: "Relational Database",
      role: "Stores user accounts, active session metadata, and uploaded dataset records (`docker-compose.yml`).",
    },
    {
      key: "sqlalchemy",
      name: "SQLAlchemy",
      category: "ORM & Migrations",
      role: "Defines `User`, `Session`, and `Dataset` ORM models paired with Alembic schema migrations.",
    },
    {
      key: "nextjs",
      name: "Next.js",
      category: "Frontend Framework",
      role: "Hosts auth, dashboard, datasets, analyze, history, and admin routes in `frontend/src/app`.",
    },
    {
      key: "react",
      name: "React",
      category: "UI Library",
      role: "Powers interactive frontend views, protected route guards, and auth context providers.",
    },
    {
      key: "typescript",
      name: "TypeScript",
      category: "Type Safety",
      role: "Types the frontend API client (`api.ts`), auth service (`auth.ts`), and page state.",
    },
    {
      key: "tailwind",
      name: "Tailwind CSS",
      category: "Styling",
      role: "Styles the Next.js application UI across authentication and analytics views.",
    },
  ],
  workflowLegend: [
    { label: "Ingestion & Storage", lane: "ingestion" },
    { label: "LLM Interpretation (Qwen2.5-7B)", lane: "llm" },
    { label: "Deterministic SQL & Verification (DuckDB)", lane: "deterministic" },
  ],
  workflow: [
    {
      step: "01",
      title: "CSV Upload",
      component: "POST /api/datasets/upload",
      summary: "Validates `.csv` extension and authenticated user session.",
      stageKey: "upload",
      lane: "ingestion",
      laneLabel: "Ingestion",
    },
    {
      step: "02",
      title: "Stream to Local Storage",
      component: "dataset_service.py",
      summary: "Streams 8 KB chunks to `storage/datasets/{uuid}.csv` (1 GB limit).",
      stageKey: "storage",
      lane: "ingestion",
      laneLabel: "Storage",
    },
    {
      step: "03",
      title: "DuckDB Registration",
      component: "read_csv_auto View",
      summary: "Registers CSV as a DuckDB view and counts rows without full RAM load.",
      stageKey: "duckdb",
      lane: "deterministic",
      laneLabel: "DuckDB SQL",
    },
    {
      step: "04",
      title: "Semantic Schema Mapping",
      component: "SchemaMapper",
      summary: "Maps raw headers (e.g., `product_name`, `units_sold`) to semantic fields.",
      stageKey: "schema",
      lane: "deterministic",
      laneLabel: "Deterministic",
    },
    {
      step: "05",
      title: "Qwen Question Parsing",
      component: "QuestionParser",
      summary: "Prompts Qwen2.5-7B (`QwenModel`) to interpret the natural-language query.",
      stageKey: "qwen",
      lane: "llm",
      laneLabel: "LLM Parse",
    },
    {
      step: "06",
      title: "Structured Analysis Intent",
      component: "JSON <intent>",
      summary: "Extracts validated operation, metric, grouping, and filter intent JSON.",
      stageKey: "intent",
      lane: "llm",
      laneLabel: "LLM Output",
    },
    {
      step: "07",
      title: "Analysis Executor",
      component: "AnalysisExecutor",
      summary: "Routes `group`, `total`, `count`, `overview`, or `top` intent safely.",
      stageKey: "executor",
      lane: "deterministic",
      laneLabel: "Deterministic",
    },
    {
      step: "08",
      title: "DuckDB SQL Computation",
      component: "QueryExecutor",
      summary: "Executes exact SQL aggregations, filters, and rankings in DuckDB.",
      stageKey: "sql",
      lane: "deterministic",
      laneLabel: "DuckDB SQL",
    },
    {
      step: "09",
      title: "Verified Result Context",
      component: "ResultContextBuilder",
      summary: "Packages verified rows, row counts, and `available_context` flags.",
      stageKey: "context",
      lane: "deterministic",
      laneLabel: "Verified",
    },
    {
      step: "10",
      title: "Qwen Answer Generation",
      component: "AnswerGenerator",
      summary: "Generates concise natural-language phrasing solely from verified context.",
      stageKey: "answer",
      lane: "llm",
      laneLabel: "LLM Answer",
    },
  ],
  workflowNotice:
    "Architecture verified from `backend/app/api/routes/analysis.py`, `backend/app/data_engine/analysis_pipeline.py`, and `backend/app/services/dataset_service.py`.",
  implementation: [
    {
      title: "Qwen2.5-7B Shared Singleton",
      status: "4-bit NF4 · CUDA",
      summary:
        "Loads `Qwen/Qwen2.5-7B-Instruct` once via `get_qwen_model()` using `BitsAndBytesConfig` (NF4 4-bit, float16 compute, double quantization) targeted at 6 GB VRAM and reused across parsing and answer phrasing.",
      toBeDocumented:
        "API integration tests in `test_analysis_api.py` mock Qwen; live GPU throughput and latency are unverified here.",
    },
    {
      title: "DuckDB & Schema Data Engine",
      status: "CSV SQL · Chunked Pandas",
      summary:
        "`QueryExecutor` creates an in-memory DuckDB view over each uploaded CSV while `SchemaMapper` translates column aliases into semantic sales/commerce fields and derived metrics.",
      toBeDocumented:
        "DuckDB queries run deterministically with zero LLM arithmetic; Parquet is supported in `QueryExecutor` only.",
    },
    {
      title: "FastAPI, Auth & Storage",
      status: "PostgreSQL · Alembic",
      summary:
        "Handles local and Google OAuth 2.0 authentication, HttpOnly sessions in PostgreSQL (`sessions`), dataset ownership enforcement, and path-traversal-safe resolution inside `storage/datasets/`.",
      toBeDocumented:
        "ML packages (`torch`, `transformers`, `bitsandbytes`, `pandas`) are not yet pinned in `backend/requirements.txt`.",
    },
  ],
  challengesHeading: "Limitations & Current Status",
  challenges: [
    {
      title: "Frontend Pages Still Use Mock Data",
      status: "Mocked UI",
      detail:
        "While `auth.ts` connects to `/api/auth/*`, the `/datasets`, `/analyze`, and `/history` Next.js pages still render `INITIAL_DATASETS`, `MOCK_DATASETS`, and `MOCK_HISTORY` rather than live backend endpoints.",
    },
    {
      title: "NVIDIA CUDA GPU Requirement",
      status: "CUDA Required",
      detail:
        "`QwenModel.load()` raises a `RuntimeError` if `torch.cuda.is_available()` is false—there is currently no CPU execution path or remote inference API fallback.",
    },
    {
      title: "Domain-Focused Schema Mapping",
      status: "Domain Scope",
      detail:
        "`SchemaMapper` and `QuestionParser` are rule-scoped primarily around sales and commerce concepts (`product`, `price`, `quantity`, `revenue`, `location`, `channel`, `date`).",
    },
    {
      title: "Excel Upload Not Implemented",
      status: "Not Implemented",
      detail:
        "Excel support is noted only as planned work in `DatasetInspector` (`inspector.py`); Excel files are rejected at upload and inspection.",
    },
    {
      title: "Upload Endpoint Accepts CSV Only",
      status: "CSV Upload Only",
      detail:
        "`QueryExecutor._register_dataset()` includes a `read_parquet` branch for `.parquet`, but `/api/datasets/upload`, `DatasetInspector`, and `DatasetProfiler` enforce `.csv` only.",
    },
    {
      title: "No Persisted History or Exports",
      status: "Not Implemented",
      detail:
        "PostgreSQL (`models.py`) has no analysis-history table and `storage/exports/` contains only `.gitkeep`; past queries are not saved server-side.",
    },
    {
      title: "Deployment & Benchmarks Unverified",
      status: "Unverified",
      detail:
        "`docker-compose.yml` covers PostgreSQL only, auth cookies use `secure=False` for local dev, and no production deployment or verified GPU benchmark logs exist in the repository.",
    },
  ],
  futureImprovements: [
    {
      title: "Wire Live Frontend Dataset & Analysis Flows",
      status: "Planned",
      detail:
        "Connect `/datasets`, `/analyze`, and `/history` pages to FastAPI `/api/datasets/*` and `/api/analyze`, and persist query history in PostgreSQL.",
    },
    {
      title: "Parquet Uploads & Excel Support",
      status: "Planned",
      detail:
        "Expose `.parquet` uploads in `dataset_service.py` (matching `QueryExecutor`) and implement Excel parsing noted in `inspector.py`.",
    },
    {
      title: "Broader Schema Mapping & Benchmarks",
      status: "Planned",
      detail:
        "Add LLM-assisted semantic mapping for general non-sales CSV schemas, pin ML dependencies in `requirements.txt`, and record reproducible test and GPU benchmark reports.",
    },
  ],
};
