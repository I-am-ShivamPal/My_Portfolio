import type { TechKey } from "@/src/components/dashboard/TechLogo";

export interface TechLinkTarget {
  href: string;
  external: boolean;
  title: string;
}

const OFFICIAL_TECH_URLS: Partial<Record<TechKey, { href: string; name: string }>> = {
  qwen: {
    href: "https://qwenlm.github.io/",
    name: "Qwen official website",
  },
  onnx: {
    href: "https://onnxruntime.ai/",
    name: "ONNX Runtime official website",
  },
  python: {
    href: "https://www.python.org/",
    name: "Python official website",
  },
  typescript: {
    href: "https://www.typescriptlang.org/",
    name: "TypeScript official website",
  },
  yolo: {
    href: "https://docs.ultralytics.com/",
    name: "Ultralytics YOLO documentation",
  },
  opencv: {
    href: "https://opencv.org/",
    name: "OpenCV official website",
  },
  fastapi: {
    href: "https://fastapi.tiangolo.com/",
    name: "FastAPI official website",
  },
  django: {
    href: "https://www.djangoproject.com/",
    name: "Django official website",
  },
  nextjs: {
    href: "https://nextjs.org/",
    name: "Next.js official website",
  },
  react: {
    href: "https://react.dev/",
    name: "React official website",
  },
  duckdb: {
    href: "https://duckdb.org/",
    name: "DuckDB official website",
  },
  postgresql: {
    href: "https://www.postgresql.org/",
    name: "PostgreSQL official website",
  },
  sqlalchemy: {
    href: "https://www.sqlalchemy.org/",
    name: "SQLAlchemy official website",
  },
  pytorch: {
    href: "https://pytorch.org/",
    name: "PyTorch official website",
  },
  huggingface: {
    href: "https://huggingface.co/docs/transformers/",
    name: "Hugging Face Transformers documentation",
  },
  pandas: {
    href: "https://pandas.pydata.org/",
    name: "Pandas official website",
  },
  recharts: {
    href: "https://recharts.org/",
    name: "Recharts official website",
  },
  streamlit: {
    href: "https://streamlit.io/",
    name: "Streamlit official website",
  },
  tailwind: {
    href: "https://tailwindcss.com/",
    name: "Tailwind CSS official website",
  },
  eslint: {
    href: "https://eslint.org/",
    name: "ESLint official website",
  },
};

export function getTechLinkTarget(
  key: TechKey,
  label: string
): TechLinkTarget | null {
  const normalized = label.trim().toLowerCase();

  if (key === "data" && normalized.includes("mongo")) {
    return {
      href: "https://www.mongodb.com/",
      external: true,
      title: "Open MongoDB official website",
    };
  }

  const official = OFFICIAL_TECH_URLS[key];
  if (official) {
    return {
      href: official.href,
      external: true,
      title: `Open ${official.name}`,
    };
  }

  if (normalized.includes("ml pipeline")) {
    return {
      href: "/projects/ai-emotion-detector",
      external: false,
      title: "View AI Emotion Detector case study",
    };
  }

  if (key === "tts" || key === "pdf" || key === "automation") {
    return {
      href: "/projects/pdf-to-audiobook-converter",
      external: false,
      title: "View PDF-to-Audiobook Converter case study",
    };
  }

  if (key === "largefiles") {
    return {
      href: "/projects/ai-data-analyzer",
      external: false,
      title: "View AI Data Analyzer case study",
    };
  }

  return null;
}
