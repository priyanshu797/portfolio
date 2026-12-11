import type { Metadata } from "next";
import LabContent from "@/components/lab/LabContent";

export const metadata: Metadata = {
  title: "AI Lab",
  description:
    "Explore the architecture and engineering behind AI systems built by Priyanshu Shukla — RAG pipelines, AI agents, hybrid retrieval, and more.",
};

export default function LabPage() {
  return <LabContent />;
}
