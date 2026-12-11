"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import JourneyPortal from "./JourneyPortal";
import { profile } from "@/data/profile";
import { ShatterLink } from "@/components/layout/ShatterTransition";

export default function HeroSection() {
  const scrollToWork = () => {
    document.getElementById("featured-work")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col pt-20 sm:pt-24 pb-24 md:pb-16 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg className="absolute -top-32 -right-32 opacity-20 hidden sm:block" width="600" height="600" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="280" stroke="#C9BCA8" strokeWidth="1" />
          <circle cx="300" cy="300" r="220" stroke="#C9BCA8" strokeWidth="0.5" />
          <circle cx="300" cy="300" r="160" stroke="#C9BCA8" strokeWidth="0.5" />
        </svg>
        <svg className="absolute -bottom-16 -left-16 opacity-10 hidden sm:block" width="340" height="340" viewBox="0 0 340 340" fill="none">
          <circle cx="170" cy="170" r="150" stroke="#777A55" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="170" cy="170" r="90" stroke="#777A55" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container-main flex-1 flex flex-col">
        <div className="flex-1 grid lg:grid-cols-2 gap-10 xl:gap-20 items-center py-8 md:py-0">

          {/* Left — Text */}
          <div className="flex flex-col justify-center">
            <motion.p
              className="section-label mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.05] mb-5 sm:mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Building Intelligent
              <br />
              AI Systems that
              <br />
              <span
                className="italic"
                style={{
                  background: "linear-gradient(135deg, #A87528, #C9A84C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Create Real Impact.
              </span>
            </motion.h1>

            <motion.p
              className="text-sm sm:text-base md:text-lg text-brown-600 leading-relaxed mb-8 sm:mb-10 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              I build intelligent applications using LLMs, Agentic AI, RAG pipelines,
              and Python backend technologies to solve real-world problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button
                onClick={scrollToWork}
                className="btn-primary focus-ring"
                aria-label="Scroll to projects"
              >
                See My Work
                <ArrowRight size={14} aria-hidden="true" />
              </button>

              <ShatterLink
                href="/projects"
                className="btn-outline focus-ring"
                aria-label="View all projects"
              >
                View Projects
              </ShatterLink>
            </motion.div>

            {/* Profile row */}
            <motion.div
              className="flex flex-wrap items-center gap-x-4 gap-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <div
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-cream-100 text-sm font-semibold flex-shrink-0 border border-gold-600/40"
                style={{ background: "linear-gradient(145deg, #3A3629, #242119)" }}
                aria-label="Priyanshu Shukla avatar"
              >
                PS
              </div>
              <div>
                <p className="text-sm font-medium text-brown-900">{profile.name}</p>
                <p className="text-[11px] text-brown-600 tracking-wide">
                  Generative AI Developer · Problem Solver · Builder
                </p>
              </div>

              <div className="h-8 w-px bg-cream-400 ml-2 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-5">
                <div className="text-center">
                  <p className="text-sm font-semibold text-brown-900">{profile.stats.experience}</p>
                  <p className="text-[10px] text-brown-600 tracking-wide">Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-brown-900">{profile.stats.projects}</p>
                  <p className="text-[10px] text-brown-600 tracking-wide">Projects</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Journey Portal (desktop only) */}
          <motion.div
            className="hidden lg:flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <JourneyPortal />
            <motion.div
              className="absolute bottom-4 right-4 flex items-center gap-1.5 text-[10px] text-brown-600 tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <MapPin size={10} aria-hidden="true" />
              {profile.location}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <p className="text-[10px] tracking-[0.2em] uppercase text-brown-600">Scroll</p>
        <motion.div
          className="w-px h-8 bg-cream-400"
          animate={{ scaleY: [1, 0.3, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
