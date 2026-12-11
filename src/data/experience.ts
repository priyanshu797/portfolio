export interface Experience {
  id: string;
  title: string;
  company: string | null;
  type: "work" | "freelance" | "self" | "education";
  period: string;
  current: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "qwikgig-auditsail",
    title: "AI Developer — AuditSail",
    company: "QwikGig Tech Solutions · Mohali, India",
    type: "work",
    period: "Jan 2026 – Present",
    current: true,
    description:
      "AuditSail is an AI-powered marketing compliance platform that helps organizations in regulated industries review, validate, and monitor marketing assets across multiple formats before publication. I work on the core AI services powering compliance checks — building Agentic RAG workflows, implementing resilient error handling, establishing production observability, and conducting multi-provider AI architecture audits.",
    highlights: [
      "Built Agentic RAG applications to retrieve, cross-reference, and evaluate marketing assets against regulatory compliance rules and domain guidelines.",
      "Implemented structured error handling for malformed LLM outputs and upstream provider failures; developed Pytest suites with mocked provider responses and failure-path fixtures for LLM adapters and scoring modules.",
      "Instrumented Langfuse across two Gemini-backed Python/FastAPI compliance services — generation-level tracing, version-pinned prompt management, and token-cost tracking to make per-request model behavior visible.",
      "Worked with structlog JSON logging, correlation IDs, and OpenTelemetry spans; extended instrumentation into unmonitored execution paths to improve failure investigation.",
      "Conducted a technical audit of four AI services spanning Gemini, OpenAI, and AWS Bedrock; documented gaps in output validation, retry logic, and cost tracking in a prioritized engineering roadmap.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Agentic RAG",
      "LLMs",
      "Prompt Engineering",
      "Redis",
      "MCP",
      "Langfuse",
      "Pytest",
      "structlog",
      "OpenTelemetry",
      "Gemini",
      "OpenAI",
      "AWS Bedrock",
    ],
  },
  {
    id: "rmsi-gis",
    title: "Junior Developer — AI & GIS Mapping",
    company: "RMSI",
    type: "work",
    period: "2024 – 2025",
    current: false,
    description:
      "Worked on AI-based GIS mapping and data annotation workflows involving structured datasets, image annotation, and data quality processes.",
    highlights: [
      "Performed image annotation and data labeling for structured geospatial datasets.",
      "Completed 2D and 3D bounding box annotations for computer vision pipelines.",
      "Supported data validation and quality improvement workflows.",
      "Worked with structured datasets and data processing pipelines.",
    ],
    technologies: [
      "Python",
      "Data Annotation",
      "GIS",
      "Structured Datasets",
      "Data Validation",
    ],
  },
];
