"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import Tag from "@/components/ui/Tag";
import AnimateIn from "@/components/ui/AnimateIn";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { ShatterLink } from "@/components/layout/ShatterTransition";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="pt-28 pb-24">
      {/* Back */}
      <div className="container-main mb-10">
        <ShatterLink
          href="/projects"
          className="inline-flex items-center gap-2 text-[11px] tracking-widest uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
          aria-label="Back to all projects"
        >
          <ArrowLeft size={12} aria-hidden="true" />
          All Projects
        </ShatterLink>
      </div>

      {/* Hero */}
      <div className="container-main mb-20">
        <AnimateIn direction="up">
          <p className="text-[10px] tracking-[0.2em] uppercase text-gold-600 font-medium mb-3">
            {project.category}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.05] mb-4 max-w-3xl">
            {project.title}
          </h1>
          <p className="text-lg text-brown-600 italic mb-8 max-w-xl">{project.subtitle}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary focus-ring"
                aria-label={`Live demo for ${project.title}`}
              >
                <ExternalLink size={13} aria-hidden="true" />
                Live Demo
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline focus-ring"
                aria-label={`Watch demo video for ${project.title}`}
              >
                <Play size={13} aria-hidden="true" />
                Watch Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline focus-ring"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <Github size={13} aria-hidden="true" />
                GitHub
              </a>
            )}
          </div>
        </AnimateIn>
      </div>

      {/* Divider */}
      <div className="container-main mb-20">
        <div className="border-t border-cream-400" />
      </div>

      {/* Case Study sections */}
      <div className="container-main space-y-20">

        {/* 01 — Problem */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">01</p>
              <h2 className="font-serif text-2xl text-brown-900">The Problem</h2>
            </div>
            <div>
              <p className="text-base text-brown-600 leading-relaxed max-w-2xl">
                {project.problem}
              </p>
            </div>
          </div>
        </AnimateIn>

        {/* 02 — Solution */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">02</p>
              <h2 className="font-serif text-2xl text-brown-900">The Solution</h2>
            </div>
            <div>
              <p className="text-base text-brown-600 leading-relaxed max-w-2xl">
                {project.solution}
              </p>
            </div>
          </div>
        </AnimateIn>

        {/* 03 — Architecture */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">03</p>
              <h2 className="font-serif text-2xl text-brown-900">Architecture</h2>
            </div>
            <div className="max-w-lg">
              <ArchitectureDiagram type={project.architectureType} />
            </div>
          </div>
        </AnimateIn>

        {/* 04 — Technologies */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">04</p>
              <h2 className="font-serif text-2xl text-brown-900">Technologies</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-sm font-medium border border-cream-400 text-brown-900 bg-cream-50"
                  style={{ background: "#FFFDF8" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* 05 — Key Features */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">05</p>
              <h2 className="font-serif text-2xl text-brown-900">Key Features</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 p-4 border border-cream-400"
                  style={{ background: "#FFFDF8" }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full bg-gold-600 mt-1.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-brown-600 leading-relaxed">{feature}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* 06 — Demo Video (if available) */}
        {project.videoUrl && (
          <AnimateIn direction="up">
            <div className="grid lg:grid-cols-[200px_1fr] gap-10">
              <div>
                <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">06</p>
                <h2 className="font-serif text-2xl text-brown-900">Demo</h2>
              </div>
              <div>
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary focus-ring inline-flex"
                  aria-label="Watch project demo video"
                >
                  <Play size={14} aria-hidden="true" />
                  Watch Demo Video
                </a>
              </div>
            </div>
          </AnimateIn>
        )}

        {/* 07 — Links */}
        <AnimateIn direction="up">
          <div className="grid lg:grid-cols-[200px_1fr] gap-10">
            <div>
              <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium mb-1">
                {project.videoUrl ? "07" : "06"}
              </p>
              <h2 className="font-serif text-2xl text-brown-900">Links</h2>
            </div>
            <div className="flex flex-wrap gap-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline focus-ring"
                  aria-label="View source code on GitHub"
                >
                  <Github size={13} aria-hidden="true" />
                  Source Code
                </a>
              ) : (
                <p className="text-sm text-brown-600 italic">
                  https://github.com/priyanshu797
                </p>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline focus-ring"
                  aria-label="View live application"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  Live Application
                </a>
              )}
            </div>
          </div>
        </AnimateIn>

      </div>

      {/* Next project navigation */}
      <div className="container-main mt-24 pt-10 border-t border-cream-400">
        <ShatterLink
          href="/projects"
          className="inline-flex items-center gap-2 text-[11px] tracking-widest uppercase font-medium text-brown-900 hover:text-gold-600 transition-colors focus-ring"
          aria-label="Back to all projects"
        >
          <ArrowLeft size={12} aria-hidden="true" />
          All Projects
        </ShatterLink>
      </div>
    </div>
  );
}
