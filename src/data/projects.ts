export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  image: string;
  demoUrl: string | null;
  videoUrl: string | null;
  githubUrl: string | null;
  architectureType: "rag" | "hybrid-rag" | "agent" | "data-ai" | "generic" | "centrix" | "yolov8";
  featured: boolean;
  order: number;
}

export const projects: Project[] = [
  {
    slug: "centrix-support",
    title: "CentrixSupport",
    subtitle: "Advanced AI Wellness Support Platform with Agentic RAG",
    category: "Agentic AI · Hybrid RAG · LLM Applications",
    tags: ["Agentic AI", "Hybrid RAG", "LlamaIndex", "Flask", "Langfuse", "MCP", "Pinecone", "Redis"],
    description:
      "An empathetic AI wellness companion built on a full Agentic RAG pipeline. Answers mental health questions, processes uploaded documents, searches the web in real time, tracks mood and tasks, generates self-care plans, and transcribes audio — all through a streaming chat interface.",
    longDescription:
      "CentrixSupport is a production-oriented AI wellness platform that combines Agentic RAG, real-time web search, emotion detection, and an ML-based intent classifier to deliver accurate, context-aware, and empathetic responses. It goes well beyond simple Q&A — it understands user intent, selects the right tool or retrieval path dynamically, verifies answers for groundedness, and adapts its tone based on emotional context.",
    problem:
      "Generic chatbots fail in mental health and wellness contexts. They lack real document understanding, cannot retrieve live information, ignore emotional state, and produce hallucinated responses with no verification. Users are left with generic, unreliable answers at moments when accuracy and empathy matter most.",
    solution:
      "CentrixSupport uses an Agentic LLM-driven tool-calling workflow that dynamically decides whether to retrieve from uploaded documents (PDF, DOCX, TXT, images), search the web via SerpApi/DuckDuckGo, draw from conversational memory, or answer directly. A TF-IDF + Logistic Regression intent classifier (trained on CLINC150-OOS, 92.6% accuracy) routes queries before the agent acts. Redis L1/L2 semantic caching reduces latency for repeated queries. Langfuse provides end-to-end RAG observability and groundedness evaluation.",
    features: [
      "Agentic LLM tool-calling workflow with dynamic tool selection",
      "Document RAG for PDF, DOCX, TXT, and images using LlamaIndex + FAISS/ChromaDB",
      "Live web search with SerpApi and DuckDuckGo fallback",
      "TF-IDF + Logistic Regression intent classifier — 92.6% in-scope accuracy, 96.0% RAG route accuracy",
      "Emotion detection and mood tracking for empathetic responses",
      "Task management and self-care plan generation",
      "Whisper-based audio transcription",
      "Hindi and English language support",
      "L1 in-memory + L2 Redis HNSW semantic caching",
      "LLM-based groundedness verification to reduce hallucinations",
      "MCP integration with knowledge and data tools",
      "Real-time token streaming responses",
      "Langfuse observability and RAG evaluation",
    ],
    technologies: [
      "Python",
      "Flask",
      "Groq",
      "Gemini",
      "LlamaIndex",
      "Pinecone",
      "ChromaDB",
      "Sentence Transformers",
      "Cross-Encoder",
      "MongoDB",
      "SQLite",
      "Langfuse",
      "MCP",
      "Scikit-learn",
      "Whisper",
    ],
    image: "/images/projects/centrix-support.jpg",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "centrix",
    featured: true,
    order: 1,
  },
  {
    slug: "lumiq-textsense-ai",
    title: "Lumiq — TextSense AI",
    subtitle: "AI Chrome extension with nine real-time actions on selected text",
    category: "Generative AI · Chrome Extension · Browser Automation",
    tags: ["Chrome Extension", "Groq API", "LLaMA 3.3 70B", "JavaScript", "Streaming"],
    description:
      "An AI-powered Chrome extension that brings an intelligent assistant to every webpage. Select any text, click the floating AI button, and choose from nine instant AI actions — all without switching tabs. Powered by Groq's LLaMA 3.3 70B inference engine with token streaming.",
    longDescription:
      "Lumiq eliminates the need to copy-paste content into external AI tools. It injects a floating AI button on any text selection, opens a draggable response panel, and delivers AI results in under two seconds via token-by-token streaming. Nine actions cover explanation, summarization, translation, examples, ASCII diagrams, email replies, social comments, quizzes, and simplification. A custom FIFO request queue with rate limiting and exponential retry ensures reliability for concurrent users.",
    problem:
      "Switching between a webpage and an external AI tool breaks reading flow, loses context, and wastes time. Developers, students, and professionals constantly copy-paste content into ChatGPT or similar tools when they need a quick explanation, translation, or summary — a friction point that interrupts deep work.",
    solution:
      "Lumiq injects directly into the browser. When text is selected, a floating button appears. The user picks an action from a 3×3 grid. The request is routed through a FIFO queue, rate-limited to stay within Groq's API limits, and streamed token-by-token back into the panel. Voice input (Web Speech API) and read-aloud output (SpeechSynthesis) make it hands-free capable. All usage data stays in chrome.storage.local — nothing is sent to any external server besides Groq.",
    features: [
      "Nine AI actions: Explain, Summarize, Simplify, Example, Diagram, Translate, Reply, Comment, Quiz",
      "LLaMA 3.3 70B via Groq API — responses in under 2 seconds with token streaming",
      "FIFO request queue with rate limiter (25 req/min), exponential retry (2s→4s→8s), and 50-request overflow protection",
      "Floating AI button that appears on any text selection",
      "Draggable response panel — read and scroll the page while results load",
      "Voice input via Web Speech API and read-aloud via SpeechSynthesis",
      "Keyboard shortcuts: Ctrl+Shift+E (Explain), Ctrl+Shift+S (Summarize), Ctrl+Shift+V (Voice), Ctrl+Shift+P (Explain Page)",
      "Translate into 9 languages: Hindi, Spanish, French, German, Arabic, Chinese, Japanese, Portuguese, Russian",
      "Context menu integration and Explain This Page functionality",
      "Usage tracker and daily limit display in popup",
      "Zero external servers — text goes directly from browser to Groq",
    ],
    technologies: [
      "JavaScript",
      "Chrome Extension Manifest V3",
      "Groq API",
      "LLaMA 3.3 70B",
      "Web Speech API",
      "SpeechSynthesis API",
      "Chrome Storage API",
      "HTML",
      "CSS",
    ],
    image: "/images/projects/lumic-textsense.png",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "generic",
    featured: true,
    order: 2,
  },
  {
    slug: "agentic-rag",
    title: "Agentic RAG",
    subtitle: "Autonomous research assistant with multi-agent orchestration",
    category: "Agentic AI · RAG · Multi-Agent Systems",
    tags: ["Agentic AI", "RAG", "LlamaIndex", "Redis", "Groq", "Async"],
    description:
      "A fully agentic retrieval-augmented generation system that runs in the terminal. An orchestrator agent autonomously decides whether to search documents, query the web, perform multi-query deep research, access conversation memory, or answer directly — using a THINK → ACT → OBSERVE → REFINE execution loop.",
    longDescription:
      "Agentic RAG is a purpose-built autonomous research assistant that demonstrates production-grade agentic design patterns. The orchestrator agent reasons about query intent and selects from a tool registry — document retrieval, web search, deep research, memory access, or direct answering. Cross-encoder reranking improves retrieval quality. Async parallel deep research handles multi-context queries efficiently. A two-tier cache (L1 LRU + L2 Redis HNSW) reduces repeated retrieval costs. Hallucination and groundedness verification runs on every generated response.",
    problem:
      "Single-pass RAG systems are brittle — they retrieve once, generate, and return, with no ability to verify the answer, refine the query, or pull from multiple sources when needed. For complex research questions, this produces incomplete and sometimes incorrect responses.",
    solution:
      "The orchestrator agent operates a THINK → ACT → OBSERVE → REFINE loop. It classifies intent using an LLM, routes to the appropriate tool, observes the result quality, and either refines the query and retries or assembles the final response through a reasoning agent. A verifier agent checks groundedness before the response is returned. The L1 + L2 Redis cache intercepts semantically similar queries before they reach the retriever.",
    features: [
      "LLM-driven intent classification and dynamic tool selection via tool registry",
      "THINK → ACT → OBSERVE → REFINE agentic execution loop",
      "Document retrieval using LlamaIndex and ChromaDB with cross-encoder reranking",
      "Parallel deep research using asyncio for multi-context queries",
      "Web search integration with Tavily API",
      "Session-based conversational memory",
      "Automatic query rewriting and retry on low-quality retrievals",
      "Hallucination and groundedness verification agent",
      "L1 in-memory LRU cache + L2 Redis HNSW semantic cache",
      "Multi-format document ingestion: PDF, DOCX, CSV, JSON, images, audio",
    ],
    technologies: [
      "Python",
      "Groq",
      "LlamaIndex",
      "ChromaDB",
      "Redis",
      "Sentence Transformers",
      "Cross-Encoder",
      "Tavily",
      "aiohttp",
      "asyncio",
      "Whisper",
      "pdfplumber",
    ],
    image: "/images/projects/hybrid-rag.jpg",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "hybrid-rag",
    featured: true,
    order: 3,
  },
  {
    slug: "cleansera",
    title: "Cleansera",
    subtitle: "Universal AI Data Analyst — natural language for data operations",
    category: "Agentic AI · Data Analytics · AI Automation",
    tags: ["Agentic AI", "Flask", "Groq", "Pandas", "Docker", "Pytest"],
    description:
      "An AI-powered data analysis agent that works like Excel using natural language. Upload CSV, Excel, JSON, XML, PDF, or Word files and ask the AI to clean, analyze, visualize, or export data — no code required.",
    longDescription:
      "Cleansera is a production-oriented AI data analyst built with a Flask backend, Groq-powered NL operation parsing, and a full Plotly visualization layer. It supports Excel-style operations, business report generation, and multi-format export. The application ships with 58 automated tests (44 unit, 24 API integration), Docker containerization, GitHub Actions CI/CD, and is deployed to Render.",
    problem:
      "Data preprocessing and analysis require Python expertise most analysts don't have. Writing custom cleaning scripts for every dataset is slow, repetitive, and error-prone — and professional BI tools are expensive and complex to configure for ad-hoc analysis tasks.",
    solution:
      "Cleansera uses Groq LLM to parse natural language instructions and translate them into Pandas operations. The user uploads a file and describes what they want. The AI generates and executes the transformation, renders an interactive Plotly chart, and allows one-click export. CI/CD via GitHub Actions and Pytest suites ensure production reliability.",
    features: [
      "Natural language data analysis — describe operations in plain English",
      "Supports CSV, Excel, JSON, XML, PDF, and Word file formats",
      "Data cleaning: missing values, duplicates, outliers, type normalization",
      "Excel-style operations: VLOOKUP, XLOOKUP, SUMIF, COUNTIF, Pivot Tables",
      "Automatic Plotly visualizations from natural language requests",
      "Business report generation and export to Excel, PDF, and CSV",
      "58 automated tests: 44 unit tests + 24 API integration tests",
      "Docker containerization and GitHub Actions CI/CD pipeline",
      "Deployed to Render",
    ],
    technologies: [
      "Python",
      "Flask",
      "Groq",
      "Pandas",
      "NumPy",
      "Plotly",
      "JavaScript",
      "HTML",
      "CSS",
      "Docker",
      "GitHub Actions",
      "Pytest",
      "Render",
    ],
    image: "/images/projects/cleansera.jpg",
    demoUrl: "https://cleansera-data-cleaning-chatbot.onrender.com",
    videoUrl: null,
    githubUrl: null,
    architectureType: "data-ai",
    featured: true,
    order: 4,
  },
  {
    slug: "aura-voice-assistant",
    title: "AURA — AI Voice Assistant",
    subtitle: "Conversational voice assistant with Hindi and English support",
    category: "Voice AI · Conversational AI · Automation",
    tags: ["Voice AI", "LangChain", "RAG", "Python", "Groq API"],
    description:
      "An AI-powered voice assistant designed to enhance productivity through natural voice interactions, LLM-based responses, and text-to-speech. Supports Hindi and English, real-time web lookups, task management, and system control.",
    longDescription:
      "AURA is a voice-first AI assistant that combines speech recognition, LLM-based reasoning, RAG-backed knowledge retrieval, and a range of tool integrations — from live weather and news to cryptocurrency prices, Wikipedia lookups, and task management. It is designed to feel genuinely conversational, not just command-driven, with persistent chat history and both Hindi and English interaction modes.",
    problem:
      "Most voice assistants are command-driven and mechanical. They respond to keywords, fail on natural phrasing, cannot chain tasks, and have no conversational memory — making them useful only for trivial one-shot queries.",
    solution:
      "AURA uses an LLM for intent understanding and response generation, backed by LangChain RAG for knowledge-grounded answers and tool integrations for live data retrieval. Speech-to-text handles voice input; text-to-speech delivers natural output. Session memory maintains conversation context across turns.",
    features: [
      "Speech-to-text and text-to-speech for natural voice interaction",
      "Hindi and English language support",
      "LLM-based natural language conversation via LangChain + Groq/OpenAI",
      "Google Search and Wikipedia real-time lookup",
      "Live cryptocurrency market updates",
      "Weather and news information",
      "To-do lists, reminders, alarms, and timers",
      "Dictionary and thesaurus functionality",
      "System control commands",
      "Persistent chat history storage",
    ],
    technologies: [
      "Python",
      "SpeechRecognition",
      "Text-to-Speech",
      "LangChain",
      "RAG",
      "Groq API",
      "OpenAI API",
      "Weather API",
      "News API",
      "SQLite",
    ],
    image: "/images/projects/aura-assistant.jpg",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "agent",
    featured: false,
    order: 5,
  },
  {
    slug: "yolov8-object-detection",
    title: "Real-Time Object Detection",
    subtitle: "YOLOv8 + OpenCV modular detection pipeline",
    category: "Computer Vision · Machine Learning · Deep Learning",
    tags: ["YOLOv8", "OpenCV", "PyTorch", "Computer Vision", "Python"],
    description:
      "A modular Python computer vision application that performs real-time object detection using a pre-trained YOLOv8 model and an OpenCV video processing pipeline. Detects 80 COCO classes from webcam, video files, or static images.",
    longDescription:
      "This project is a clean, production-structured computer vision pipeline built around YOLOv8. It supports multiple input sources, configurable confidence thresholds, real-time FPS monitoring, bounding box and label overlay, and annotated video export. The modular architecture makes it easy to swap YOLOv8 model variants (n, s, m, l, x) and extend to custom-trained models.",
    problem:
      "Most YOLOv8 tutorials produce monolithic scripts that work once but are impossible to extend, configure, or deploy. A proper computer vision application needs a modular pipeline, configurable parameters, and support for multiple input sources and output formats.",
    solution:
      "The pipeline is structured into a clean module hierarchy: input source handler, model loader, inference engine, visualization overlay, and output writer. Configuration is centralized. The inference engine processes each frame, runs YOLOv8 detection, overlays bounding boxes with class labels and confidence scores, tracks live FPS, and writes the annotated output stream.",
    features: [
      "Detects 80 COCO object classes in real time",
      "Supports webcam, video file, and static image inputs",
      "Bounding box visualization with class labels and confidence scores",
      "Live FPS counter during real-time detection",
      "Annotated video export",
      "Configurable detection confidence threshold",
      "Support for multiple YOLOv8 model variants: n, s, m, l, x",
      "Modular architecture — easy to extend to custom-trained models",
    ],
    technologies: [
      "Python",
      "YOLOv8",
      "Ultralytics",
      "OpenCV",
      "PyTorch",
      "Computer Vision",
    ],
    image: "/images/projects/yolov8.jpg",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "yolov8",
    featured: false,
    order: 6,
  },
  {
    slug: "llm-fine-tuning",
    title: "LLM Fine-Tuning Practice",
    subtitle: "Full fine-tuning and LoRA parameter-efficient fine-tuning experiments",
    category: "Generative AI · NLP · Model Fine-Tuning",
    tags: ["LoRA", "PEFT", "Hugging Face", "PyTorch", "Fine-Tuning"],
    description:
      "A practical collection of experiments exploring how pre-trained Large Language Models can be adapted to specific tasks using full fine-tuning and parameter-efficient fine-tuning techniques, with a focus on LoRA and adapter-based approaches.",
    longDescription:
      "This project documents hands-on experiments comparing classical full fine-tuning against parameter-efficient approaches using PEFT and LoRA. Each experiment tracks training behavior, memory consumption, convergence speed, and task performance — building practical intuition for when and how to fine-tune LLMs given real hardware and task constraints.",
    problem:
      "Fine-tuning large language models from papers and documentation alone leaves significant gaps in practical understanding — specifically around when to use LoRA versus full fine-tuning, how to manage overfitting, and how parameter-efficient methods trade off compute and performance.",
    solution:
      "A structured notebook-based experimental setup compares training from scratch, full fine-tuning, and LoRA-based fine-tuning on the same base models and tasks. Experiments document training curves, memory usage, overfitting behavior, and adapter efficiency — producing reusable code patterns and documented learnings.",
    features: [
      "Classical full fine-tuning experiments on pre-trained LLMs",
      "LoRA-based parameter-efficient fine-tuning with PEFT library",
      "Base model parameter freezing and adapter layer training",
      "Training behavior comparison: full vs. PEFT approaches",
      "Compute and memory efficiency analysis across configurations",
      "Overfitting risk analysis and mitigation strategies",
      "Reusable fine-tuning code templates for Hugging Face models",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT",
      "LoRA",
      "Jupyter Notebook",
    ],
    image: "/images/projects/llm-fine-tuning.jpg",
    demoUrl: null,
    videoUrl: null,
    githubUrl: null,
    architectureType: "generic",
    featured: false,
    order: 7,
  },
];

export const getFeaturedProjects = () =>
  projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
