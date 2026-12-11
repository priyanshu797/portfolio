import type { Metadata } from "next";
import ProjectsContent from "@/components/projects/ProjectsContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI systems and applications built by Priyanshu Shukla — RAG pipelines, AI agents, voice assistants, and intelligent data tools.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
