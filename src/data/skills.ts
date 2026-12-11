export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Generative AI & LLM",
    icon: "brain",
    skills: [
      "Large Language Models",
      "Agentic AI",
      "RAG",
      "Hybrid RAG",
      "LangChain",
      "LlamaIndex",
      "Prompt Engineering",
      "MCP",
      "Groq API",
      "Gemini API",
      "OpenAI API",
    ],
  },
  {
    title: "Programming & Backend",
    icon: "code",
    skills: [
      "Python",
      "Flask",
      "FastAPI",
      "REST APIs",
      "JavaScript",
      "SQL",
    ],
  },
  {
    title: "Vector Databases & Storage",
    icon: "database",
    skills: [
      "ChromaDB",
      "FAISS",
      "Redis",
      "MongoDB",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    title: "Machine Learning",
    icon: "layers",
    skills: [
      "Scikit-learn",
      "Logistic Regression",
      "TF-IDF",
      "Embeddings",
      "Intent Classification",
      "Model Fine-Tuning",
      "LoRA",
    ],
  },
  {
    title: "AI Evaluation & Observability",
    icon: "server",
    skills: [
      "Langfuse",
      "LLM Evaluation",
      "Groundedness Evaluation",
      "Prompt Versioning",
      "Distributed Tracing",
      "OpenTelemetry",
      "Pytest",
    ],
  },
  {
    title: "Tools & Infrastructure",
    icon: "layers",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "Linux",
      "VS Code",
    ],
  },
];
