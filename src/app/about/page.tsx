import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Priyanshu Shukla — an AI Engineer specializing in LLM applications, RAG pipelines, and production-ready intelligent systems.",
};

export default function AboutPage() {
  return <AboutContent />;
}
