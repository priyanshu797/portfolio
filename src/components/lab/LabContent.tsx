"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github, Play } from "lucide-react";
import { projects } from "@/data/projects";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";
import AnimateIn from "@/components/ui/AnimateIn";
import Tag from "@/components/ui/Tag";
import { ShatterLink } from "@/components/layout/ShatterTransition";

export default function LabContent() {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const activeProject = projects.find((p) => p.slug === activeSlug)!;

  return (
    <div className="pt-28 pb-24">
      {/* Header */}
      <section className="container-main mb-16" aria-labelledby="lab-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">AI Lab</p>
          <h1
            id="lab-heading"
            className="font-serif text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.05] mb-4 max-w-2xl"
          >
            Explore the systems
            <br />
            <em
              className="italic"
              style={{
                background: "linear-gradient(135deg, #A87528, #C9A84C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              behind my projects.
            </em>
          </h1>
          <p className="text-base text-brown-600 max-w-lg leading-relaxed">
            An interactive engineering notebook. Select a project to explore its architecture,
            data flow, and the design decisions behind each system.
          </p>
        </AnimateIn>
      </section>

      {/* Lab interface */}
      <div className="container-main">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 items-start">

          {/* Sidebar */}
          <AnimateIn direction="left" delay={0.1}>
            <aside aria-label="Project selector" className="sticky top-28">
              <p className="text-[10px] tracking-[0.2em] uppercase text-brown-600 font-medium mb-4">
                Projects
              </p>
              <nav className="flex flex-col gap-1">
                {projects.map((project) => {
                  const isActive = project.slug === activeSlug;
                  return (
                    <button
                      key={project.slug}
                      onClick={() => setActiveSlug(project.slug)}
                      className="flex items-center gap-3 px-4 py-3 text-left border transition-all duration-200 focus-ring group"
                      style={{
                        background: isActive ? "#242119" : "#FFFDF8",
                        borderColor: isActive ? "#A87528" : "#DED5C5",
                      }}
                      aria-current={isActive ? "true" : undefined}
                      aria-label={`View ${project.title} architecture`}
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: isActive ? "#C9A84C" : "#C9BCA8" }}
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className="text-[12px] font-medium tracking-wide"
                          style={{ color: isActive ? "#FBF8F2" : "#242119" }}
                        >
                          {project.title}
                        </p>
                        <p
                          className="text-[10px] mt-0.5"
                          style={{ color: isActive ? "#C9BCA8" : "#716A5D" }}
                        >
                          {project.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Legend */}
              <div className="mt-8 p-4 border border-cream-400" style={{ background: "#F7F1E7" }}>
                <p className="text-[10px] tracking-widest uppercase text-brown-600 font-medium mb-3">
                  Architecture Legend
                </p>
                <div className="space-y-2">
                  {[
                    { color: "#DED5C5", label: "Processing step" },
                    { color: "#EDE4D3", label: "Retrieval layer" },
                    { color: "#3A3629", label: "AI / LLM" },
                    { color: "#A87528", label: "Output" },
                  ].map(({ color, label }) => (
                    <div key={label} className="flex items-center gap-2">
                      <div
                        className="w-4 h-3 border border-cream-400 flex-shrink-0"
                        style={{ background: color }}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] text-brown-600">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </AnimateIn>

          {/* Main content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlug}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="border border-cream-400 p-8 md:p-10" style={{ background: "#FFFDF8" }}>
                {/* Project header */}
                <div className="mb-8 pb-8 border-b border-cream-400">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-gold-600 font-medium mb-2">
                    {activeProject.category}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-brown-900 mb-2">
                    {activeProject.title}
                  </h2>
                  <p className="text-sm text-brown-600 italic mb-4">
                    {activeProject.subtitle}
                  </p>
                  <p className="text-sm text-brown-600 leading-relaxed max-w-2xl">
                    {activeProject.longDescription}
                  </p>
                </div>

                {/* Architecture */}
                <div className="mb-10">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-brown-900 font-semibold mb-5">
                    System Architecture
                  </p>
                  <ArchitectureDiagram type={activeProject.architectureType} />
                </div>

                {/* Data flow annotations */}
                <div className="mb-10">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-brown-900 font-semibold mb-5">
                    How It Works
                  </p>
                  <div className="space-y-3">
                    {activeProject.features.slice(0, 4).map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <span
                          className="text-[10px] font-semibold tracking-wide text-gold-600 mt-0.5 w-5 flex-shrink-0"
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm text-brown-600 leading-relaxed">{feature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-10 pb-8 border-b border-cream-400">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-brown-900 font-semibold mb-4">
                    Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <Tag key={tech} label={tech} />
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-5">
                  <ShatterLink
                    href={`/projects/${activeProject.slug}`}
                    className="flex items-center gap-2 text-[11px] tracking-widest uppercase font-semibold text-brown-900 hover:text-gold-600 transition-colors focus-ring"
                    aria-label={`Full case study for ${activeProject.title}`}
                  >
                    Full Case Study
                    <ArrowRight size={12} aria-hidden="true" />
                  </ShatterLink>

                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
                      aria-label={`Launch live demo for ${activeProject.title}`}
                    >
                      <ExternalLink size={11} aria-hidden="true" />
                      Launch Demo
                    </a>
                  )}

                  {activeProject.videoUrl && (
                    <a
                      href={activeProject.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
                      aria-label={`Watch demo video for ${activeProject.title}`}
                    >
                      <Play size={11} aria-hidden="true" />
                      Watch Demo
                    </a>
                  )}

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring ml-auto"
                      aria-label={`GitHub repository for ${activeProject.title}`}
                    >
                      <Github size={11} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
