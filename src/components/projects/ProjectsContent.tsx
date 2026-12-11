"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Play } from "lucide-react";
import { projects } from "@/data/projects";
import AnimateIn from "@/components/ui/AnimateIn";
import Tag from "@/components/ui/Tag";
import { ShatterLink } from "@/components/layout/ShatterTransition";

export default function ProjectsContent() {
  return (
    <div className="pt-28 pb-24">
      <section className="container-main mb-16" aria-labelledby="projects-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">Work</p>
          <h1
            id="projects-heading"
            className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.05] mb-6 max-w-2xl"
          >
            Systems built to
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
              solve real problems.
            </em>
          </h1>
          <p className="text-base text-brown-600 max-w-lg leading-relaxed">
            Each project below is a production-oriented AI application. Click any project
            to explore the architecture, problem, solution, and technologies in detail.
          </p>
        </AnimateIn>
      </section>

      <div className="container-main space-y-6">
        {projects.map((project, i) => (
          <AnimateIn key={project.slug} delay={Math.min(i * 0.06, 0.24)} direction="up">
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="group relative border border-cream-400 overflow-hidden hover:border-brown-900 transition-colors"
              style={{ background: "#FFFDF8" }}
            >
              {/* Clickable overlay — z-0 so the action links above stay clickable */}
              <ShatterLink
                href={`/projects/${project.slug}`}
                className="absolute inset-0 z-0"
                aria-label={`Open ${project.title}`}
                tabIndex={-1}
              />

              <div className="relative z-20 p-6 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Left */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-gold-600 font-medium">
                      {project.category}
                    </p>
                    <span className="text-cream-400" aria-hidden="true">·</span>
                    <p className="text-[10px] tracking-widest uppercase text-brown-600">
                      0{i + 1}
                    </p>
                  </div>

                  <h2 className="font-serif text-3xl md:text-4xl text-brown-900 mb-3 leading-tight group-hover:text-brown-800 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-brown-600 italic mb-4">{project.subtitle}</p>
                  <p className="text-sm text-brown-600 leading-relaxed max-w-xl mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Tag key={tag} label={tag} />
                    ))}
                  </div>
                </div>

                {/* Right — Actions */}
                <div className="flex flex-col gap-3 flex-shrink-0 lg:items-end">
                  <ShatterLink
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-2 text-[11px] tracking-widest uppercase font-semibold text-brown-900 hover:text-gold-600 transition-colors focus-ring"
                    aria-label={`View ${project.title} details`}
                  >
                    View Project
                    <motion.span
                      className="inline-block"
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <ArrowRight size={12} aria-hidden="true" />
                    </motion.span>
                  </ShatterLink>

                  {project.videoUrl && (
                    <a
                      href={project.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
                      aria-label={`Watch ${project.title} demo video`}
                    >
                      <Play size={11} aria-hidden="true" />
                      Watch Demo
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github size={11} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              </div>
            </motion.article>
          </AnimateIn>
        ))}
      </div>
    </div>
  );
}
