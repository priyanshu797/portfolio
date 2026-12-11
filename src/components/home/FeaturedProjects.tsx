"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Play } from "lucide-react";
import { getFeaturedProjects, type Project } from "@/data/projects";
import AnimateIn from "@/components/ui/AnimateIn";
import Tag from "@/components/ui/Tag";
import { ShatterLink } from "@/components/layout/ShatterTransition";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <AnimateIn delay={Math.min(index * 0.08, 0.24)} direction="up">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="group relative bg-cream-50 border border-cream-400 overflow-hidden cursor-pointer"
        style={{ background: "#FFFDF8" }}
      >
        {/* Clickable overlay */}
        <ShatterLink
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`Open ${project.title}`}
          tabIndex={-1}
        />

        {/* Card body */}
        <div className="relative z-20 p-6">
          {/* Category */}
          <p className="text-[10px] tracking-[0.18em] uppercase text-gold-600 font-medium mb-3">
            {project.category}
          </p>

          {/* Title */}
          <h3 className="font-serif text-2xl text-brown-900 mb-2 group-hover:text-brown-800 transition-colors leading-tight">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-brown-600 leading-relaxed mb-5 line-clamp-2">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.slice(0, 7).map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-cream-400">
            <ShatterLink
              href={`/projects/${project.slug}`}
              className="flex items-center gap-2 text-[11px] tracking-widest uppercase font-semibold text-brown-900 hover:text-gold-600 transition-colors focus-ring"
              aria-label={`View ${project.title} project details`}
            >
              View Project
              <ArrowRight size={12} aria-hidden="true" />
            </ShatterLink>

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
                aria-label={`Watch ${project.title} demo`}
              >
                <Play size={11} aria-hidden="true" />
                Demo
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors ml-auto focus-ring"
                aria-label={`${project.title} GitHub repository`}
              >
                <Github size={11} aria-hidden="true" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </AnimateIn>
  );
}

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section
      id="featured-work"
      className="py-20 md:py-28"
      aria-labelledby="featured-projects-heading"
    >
      <div className="container-main">
        {/* Header */}
        <AnimateIn direction="up">
          <p className="section-label mb-4">Selected Work</p>
          <h2
            id="featured-projects-heading"
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-brown-900 mb-4 max-w-xl"
          >
            Systems I&apos;ve built<br />
            <em className="italic">to solve real problems.</em>
          </h2>
          <p className="text-brown-600 max-w-lg text-base leading-relaxed mb-12 md:mb-16">
            Each project is a production-oriented application — designed with architecture in mind, built to demonstrate real AI engineering capabilities.
          </p>
        </AnimateIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* View all */}
        <AnimateIn delay={0.3} direction="up">
          <div className="mt-12 md:mt-14 flex justify-center">
            <ShatterLink
              href="/projects"
              className="btn-outline focus-ring"
              aria-label="View all projects"
            >
              View All Projects
              <ArrowRight size={14} aria-hidden="true" />
            </ShatterLink>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
