import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";

export const metadata: Metadata = {
  title: "Priyanshu Shukla — AI Engineer | Generative AI & LLM Systems",
  description:
    "Portfolio of Priyanshu Shukla, an AI Engineer building LLM applications, RAG pipelines, AI agents and production-ready intelligent systems.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
    </>
  );
}
