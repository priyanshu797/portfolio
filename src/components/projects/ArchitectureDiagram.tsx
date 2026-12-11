"use client";

import { motion } from "framer-motion";

interface ArchitectureDiagramProps {
  type: "rag" | "hybrid-rag" | "agent" | "data-ai" | "generic" | "centrix" | "yolov8";
}

/* ─── existing step arrays ─── */
const ragSteps = [
  { label: "User Query", color: "#DED5C5" },
  { label: "Query Processing", color: "#DED5C5" },
  { label: "Embedding", color: "#DED5C5" },
  { label: "Semantic Retrieval", color: "#EDE4D3" },
  { label: "Vector Database", color: "#C9BCA8" },
  { label: "Context Assembly", color: "#EDE4D3" },
  { label: "LLM", color: "#3A3629", textColor: "#FBF8F2" },
  { label: "Response", color: "#A87528", textColor: "#FBF8F2" },
];

const agentSteps = [
  { label: "Voice / Text Input", color: "#DED5C5" },
  { label: "Intent Understanding", color: "#EDE4D3" },
  { label: "Task Planner", color: "#C9BCA8" },
  { label: "Tool Selection", color: "#EDE4D3" },
  { label: "Tool Execution", color: "#DED5C5" },
  { label: "Memory Update", color: "#DED5C5" },
  { label: "LLM Synthesis", color: "#3A3629", textColor: "#FBF8F2" },
  { label: "Response / Action", color: "#A87528", textColor: "#FBF8F2" },
];

const dataAISteps = [
  { label: "Dataset Upload", color: "#DED5C5" },
  { label: "Structure Analysis", color: "#EDE4D3" },
  { label: "NL Instruction", color: "#DED5C5" },
  { label: "LLM Translation", color: "#3A3629", textColor: "#FBF8F2" },
  { label: "Pandas Transform", color: "#EDE4D3" },
  { label: "Preview & Validate", color: "#DED5C5" },
  { label: "Export Clean Data", color: "#A87528", textColor: "#FBF8F2" },
];

/* ─── helpers ─── */
function FlowSteps({ steps }: { steps: Array<{ label: string; color: string; textColor?: string }> }) {
  return (
    <div className="flex flex-col items-center gap-0 py-4">
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-center px-6 py-3 min-w-[220px] text-center text-sm font-medium border"
            style={{
              background: step.color,
              color: step.textColor ?? "#242119",
              borderColor: step.textColor ? "#A87528" : "#C9BCA8",
            }}
          >
            {step.label}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.08 + 0.05 }}
              className="flex flex-col items-center"
              aria-hidden="true"
            >
              <div className="w-px h-4 bg-cream-400" />
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: "5px solid transparent",
                  borderRight: "5px solid transparent",
                  borderTop: "6px solid #C9BCA8",
                }}
              />
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex flex-col items-center my-0" aria-hidden="true">
      <div className="w-px h-4 bg-cream-400" />
      <div
        className="w-0 h-0"
        style={{
          borderLeft: "5px solid transparent",
          borderRight: "5px solid transparent",
          borderTop: "6px solid #C9BCA8",
        }}
      />
    </div>
  );
}

function HybridRagDiagram() {
  return (
    <div className="flex flex-col items-center gap-0 py-4 min-w-[340px]">
      {["User Query", "Cache Lookup"].map((label, i) => (
        <div key={label} className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-center px-6 py-3 min-w-[200px] text-center text-sm font-medium border border-cream-400"
            style={{ background: i === 0 ? "#DED5C5" : "#EDE4D3", color: "#242119" }}
          >
            {label}
          </motion.div>
          <div className="w-px h-3 bg-cream-400" aria-hidden="true" />
          {i === 0 && <div className="w-px h-1 bg-cream-400" aria-hidden="true" />}
        </div>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-start gap-12 my-2"
        aria-label="Cache branches"
      >
        <div className="flex flex-col items-center gap-0">
          <div className="w-px h-4 bg-cream-400" aria-hidden="true" />
          <div
            className="flex items-center justify-center px-4 py-2 min-w-[130px] text-center text-xs font-medium border border-cream-400"
            style={{ background: "#F7F1E7", color: "#716A5D" }}
          >
            L1 In-Memory
          </div>
        </div>
        <div className="flex flex-col items-center gap-0">
          <div className="w-px h-4 bg-cream-400" aria-hidden="true" />
          <div
            className="flex items-center justify-center px-4 py-2 min-w-[130px] text-center text-xs font-medium border"
            style={{ background: "#EDE4D3", borderColor: "#A87528", color: "#A87528" }}
          >
            L2 Redis
          </div>
        </div>
      </motion.div>
      <div className="flex flex-col items-center">
        <div className="w-px h-4 bg-cream-400" aria-hidden="true" />
        {["Cache Miss → Retriever", "Vector Search", "LLM", "Response"].map((label, i) => (
          <div key={label} className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="flex items-center justify-center px-6 py-3 min-w-[220px] text-center text-sm font-medium border"
              style={{
                background: label === "LLM" ? "#3A3629" : label === "Response" ? "#A87528" : "#DED5C5",
                color: label === "LLM" || label === "Response" ? "#FBF8F2" : "#242119",
                borderColor: label === "LLM" || label === "Response" ? "#A87528" : "#C9BCA8",
              }}
            >
              {label}
            </motion.div>
            {i < 3 && <div className="w-px h-4 bg-cream-400" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CentrixSupport: 6-stage Agentic RAG pipeline ─── */
function CentrixDiagram() {
  const stages = [
    {
      num: "01",
      title: "User Input & Ingestion",
      items: [
        "Text Chat Input",
        "Voice Input → Whisper Audio-to-Text",
        "Document Upload (PDF, DOCX, TXT, Images)",
        "SHA-256 Deduplication & Token Chunking",
      ],
      accent: false,
    },
    {
      num: "02",
      title: "Request Analysis & Semantic Cache",
      items: [
        "ML Intent Classifier (TF-IDF + Logistic Regression)",
        "Emotion Detection Engine",
        "Semantic Cache Lookup (cosine ≥ 0.88)",
        "Cache Hit → Direct fast streaming response",
      ],
      accent: false,
    },
    {
      num: "03",
      title: "Agent Runner & MCP Tool-Calling Loop",
      items: [
        "Agentic Tool-Calling Loop (up to 8 iterations)",
        "MCP Servers: centrix_knowledge_mcp + centrix_data_mcp",
        "Document RAG Engine (LlamaIndex + FAISS, Cross-Encoder reranking)",
        "Web Search: SerpApi + DuckDuckGo fallback",
        "Tools: Mood Tracking, Task Management, Self-Care Plan, Mental Exercises",
      ],
      accent: true,
    },
    {
      num: "04",
      title: "LLM Synthesis & Dual-Model Fallback",
      items: [
        "Primary LLM: Groq (openai/gpt-oss-120b)",
        "Fallback: Google Gemini (gemini-2.0-flash)",
        "LLM-as-Judge Quality Guard",
        "Groundedness Check + Retrieval Quality Scoring",
      ],
      accent: false,
    },
    {
      num: "05",
      title: "Observability & Metrics",
      items: [
        "Langfuse v2 Observability (traces, spans, latency, precision & recall)",
        "SQLite RAG Metrics Store & Dashboard",
        "MongoDB Storage (conversations, moods, tasks)",
      ],
      accent: false,
    },
    {
      num: "06",
      title: "Live Streaming Frontend & SSE Output",
      items: [
        "SSE Streaming Chat Interface (Server-Sent Events)",
        "Live Execution Timeline",
        "User Deliverables: Empathetic Response, Emotion Pill, 7-Day Wellness Plan, Task Board, Mood Log",
      ],
      accent: false,
    },
  ];

  return (
    <div className="w-full py-4" role="img" aria-label="CentrixSupport Agentic RAG pipeline diagram">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.09 }}
            className="border p-4"
            style={{
              background: stage.accent ? "#3A3629" : "#FFFDF8",
              borderColor: stage.accent ? "#A87528" : "#DED5C5",
            }}
          >
            {/* Stage header */}
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-[10px] font-semibold tracking-widest px-2 py-0.5 border"
                style={{
                  color: stage.accent ? "#C9A84C" : "#A87528",
                  borderColor: stage.accent ? "#A87528" : "#DED5C5",
                  background: stage.accent ? "transparent" : "#F7F1E7",
                }}
              >
                {stage.num}
              </span>
              <h4
                className="text-[11px] font-semibold tracking-wide leading-tight"
                style={{ color: stage.accent ? "#FBF8F2" : "#242119" }}
              >
                {stage.title}
              </h4>
            </div>
            {/* Items */}
            <ul className="space-y-1.5">
              {stage.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-[11px] leading-snug"
                  style={{ color: stage.accent ? "#C9BCA8" : "#716A5D" }}
                >
                  <span
                    className="mt-1 w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: stage.accent ? "#C9A84C" : "#A87528" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Flow legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-5 pt-4 border-t border-cream-400"
      >
        <p className="text-[10px] tracking-widest uppercase text-brown-600 mb-2">System Flow</p>
        <div className="flex flex-wrap items-center gap-1 text-[11px] text-brown-600">
          {[
            "User Input",
            "→ Semantic Cache",
            "→ Agent Loop",
            "→ MCP Tools / RAG / Web",
            "→ LLM Synthesis",
            "→ Quality Guard",
            "→ Streaming Response",
          ].map((step, i) => (
            <span
              key={i}
              className="px-2 py-0.5 border border-cream-400"
              style={{ background: "#F7F1E7" }}
            >
              {step}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ─── YOLOv8: 4-stage CV pipeline ─── */
function YoloV8Diagram() {
  const stages = [
    {
      num: "01",
      title: "Input Source Selection & CLI Parsing",
      items: [
        "Webcam Stream (live capture, --device 0/1)",
        "Video File (MP4, AVI, etc.)",
        "Static Image (JPG, PNG)",
        "Entrypoint: main.py — argument parsing & configuration",
        "Frame Ingestion: cv2.VideoCapture + frame iteration loop",
      ],
      accent: false,
    },
    {
      num: "02",
      title: "YOLOv8 Inference Engine",
      items: [
        "Model Loading: Ultralytics YOLOv8 (.pt files)",
        "Hardware Dispatch: CPU / NVIDIA CUDA GPU auto-detection",
        "Inference: frame preprocessing, confidence thresholding, bounding box regression",
        "Class probability scores across 80 COCO classes",
        "Output: standardised list of [Detection(bbox, label, confidence, class_id)]",
      ],
      accent: true,
    },
    {
      num: "03",
      title: "Annotation & Rendering Pipeline",
      items: [
        "draw_detections(): color-coded bounding boxes per class ID",
        "draw_label(): label + confidence percentage overlay",
        "draw_fps(): real-time frames-per-second calculation",
        "draw_header(): status bar — model name, confidence, device mode",
      ],
      accent: false,
    },
    {
      num: "04",
      title: "Display, Interaction & Output Export",
      items: [
        "Real-Time Display via cv2.imshow",
        "Keyboard listener: q to Quit / any key to close image",
        "Output Recording: cv2.VideoWriter → saves annotated stream to output.avi",
        "--save flag activates export",
      ],
      accent: false,
    },
  ];

  return (
    <div className="w-full py-4" role="img" aria-label="YOLOv8 real-time object detection pipeline diagram">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.09 }}
            className="border p-4"
            style={{
              background: stage.accent ? "#3A3629" : "#FFFDF8",
              borderColor: stage.accent ? "#A87528" : "#DED5C5",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-[10px] font-semibold tracking-widest px-2 py-0.5 border"
                style={{
                  color: stage.accent ? "#C9A84C" : "#A87528",
                  borderColor: stage.accent ? "#A87528" : "#DED5C5",
                  background: stage.accent ? "transparent" : "#F7F1E7",
                }}
              >
                {stage.num}
              </span>
              <h4
                className="text-[11px] font-semibold tracking-wide leading-tight"
                style={{ color: stage.accent ? "#FBF8F2" : "#242119" }}
              >
                {stage.title}
              </h4>
            </div>
            <ul className="space-y-1.5">
              {stage.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-[11px] leading-snug"
                  style={{ color: stage.accent ? "#C9BCA8" : "#716A5D" }}
                >
                  <span
                    className="mt-1 w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: stage.accent ? "#C9A84C" : "#A87528" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Project structure callout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-5 p-4 border border-cream-400"
        style={{ background: "#F7F1E7" }}
      >
        <p className="text-[10px] tracking-widests uppercase text-brown-600 font-medium mb-2">
          Project Structure
        </p>
        <div className="flex flex-wrap items-center gap-1 text-[11px] text-brown-600 font-mono">
          {["main.py", "→", "detector/yolo_detector.py", "→", "utils/draw_utils.py"].map((part, i) => (
            <span
              key={i}
              className={part === "→" ? "text-gold-600 font-sans" : "px-2 py-0.5 border border-cream-400 bg-cream-200"}
            >
              {part}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ─── main export ─── */
export default function ArchitectureDiagram({ type }: ArchitectureDiagramProps) {
  return (
    <div
      className="overflow-x-auto rounded-sm border border-cream-400 p-6 md:p-8"
      style={{ background: "#FFFDF8" }}
      role="img"
      aria-label={`Architecture diagram — ${type}`}
    >
      {type === "centrix" ? (
        <CentrixDiagram />
      ) : type === "yolov8" ? (
        <YoloV8Diagram />
      ) : type === "hybrid-rag" ? (
        <HybridRagDiagram />
      ) : type === "agent" ? (
        <FlowSteps steps={agentSteps} />
      ) : type === "data-ai" ? (
        <FlowSteps steps={dataAISteps} />
      ) : (
        <FlowSteps steps={ragSteps} />
      )}
    </div>
  );
}
