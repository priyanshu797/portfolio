"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import AnimateIn from "@/components/ui/AnimateIn";
import { Brain, Code, Database, Layers, Server } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  layers: Layers,
  code: Code,
  database: Database,
  server: Server,
};

export default function AboutContent() {
  return (
    <div className="pt-28 pb-24">
      {/* Hero */}
      <section className="container-main mb-24" aria-labelledby="about-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">About Me</p>
        </AnimateIn>
        <AnimateIn delay={0.1} direction="up">
          <h1
            id="about-heading"
            className="font-serif text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.05] mb-10 max-w-3xl"
          >
            I build AI systems
            <br />
            that turn ideas into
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
              working products.
            </em>
          </h1>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Profile + avatar */}
          <AnimateIn delay={0.2} direction="up">
            <div className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-5 mb-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-cream-100 text-xl font-semibold border border-gold-600/40 flex-shrink-0"
                  style={{ background: "linear-gradient(145deg, #3A3629, #242119)" }}
                  aria-label="Priyanshu Shukla"
                >
                  PS
                </div>
                <div>
                  <p className="font-semibold text-brown-900">{profile.name}</p>
                  <p className="text-sm text-brown-600">{profile.role}</p>
                  <p className="text-xs text-brown-600 mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" aria-hidden="true" />
                    {profile.availability}
                  </p>
                </div>
              </div>

              {profile.bio.map((paragraph, i) => (
                <p key={i} className="text-base text-brown-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimateIn>

          {/* Quick stats */}
          <AnimateIn delay={0.3} direction="up">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Experience", value: profile.stats.experience },
                { label: "Projects Built", value: profile.stats.projects },
                { label: "Technologies", value: profile.stats.technologies },
                { label: "Location", value: profile.location },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 border border-cream-400 bg-cream-50"
                  style={{ background: "#FFFDF8" }}
                >
                  <p className="text-2xl font-serif font-semibold text-brown-900 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[11px] tracking-widest uppercase text-brown-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Divider */}
      <div className="container-main">
        <div className="border-t border-cream-400 mb-24" />
      </div>

      {/* Skills */}
      <section className="container-main mb-24" aria-labelledby="skills-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">Technical Skills</p>
          <h2
            id="skills-heading"
            className="font-serif text-4xl md:text-5xl text-brown-900 mb-14"
          >
            What I work with
          </h2>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon] ?? Brain;
            return (
              <AnimateIn key={category.title} delay={i * 0.07} direction="up">
                <div className="p-6 border border-cream-400 bg-cream-50 group hover:border-brown-900 transition-colors" style={{ background: "#FFFDF8" }}>
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-8 h-8 rounded-sm flex items-center justify-center"
                      style={{ background: "#F7F1E7" }}
                    >
                      <Icon size={15} className="text-gold-600" aria-hidden="true" />
                    </div>
                    <h3 className="text-[11px] font-semibold tracking-widest uppercase text-brown-900">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-[11px] font-medium bg-cream-200 border border-cream-400 text-brown-600 tracking-wide"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </section>

      {/* Divider */}
      <div className="container-main">
        <div className="border-t border-cream-400 mb-24" />
      </div>

      {/* Experience timeline */}
      <section className="container-main mb-24" aria-labelledby="experience-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">Experience</p>
          <h2
            id="experience-heading"
            className="font-serif text-4xl md:text-5xl text-brown-900 mb-14"
          >
            My journey so far
          </h2>
        </AnimateIn>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-4 top-3 bottom-3 w-px bg-cream-400 hidden sm:block"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <AnimateIn key={exp.id} delay={i * 0.1} direction="left">
                <div className="sm:pl-16 relative">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-2 top-1.5 w-5 h-5 rounded-full border-2 border-gold-600 bg-cream-200 hidden sm:flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-2 h-2 rounded-full bg-gold-600" />
                  </div>

                  {/* Content */}
                  <div className="p-7 border border-cream-400 bg-cream-50" style={{ background: "#FFFDF8" }}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-serif text-xl text-brown-900">{exp.title}</h3>
                        {exp.company && (
                          <p className="text-sm text-brown-600 mt-0.5">{exp.company}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium">
                          {exp.period}
                        </p>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-green-600 mt-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
                            Present
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-brown-600 leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 mb-5" aria-label={`Key highlights for ${exp.title}`}>
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-brown-600">
                          <span className="w-1 h-1 rounded-full bg-gold-600 mt-2 flex-shrink-0" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[10px] tracking-wide font-medium bg-cream-200 border border-cream-400 text-brown-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="container-main" id="education" aria-labelledby="education-heading">
        <AnimateIn direction="up">
          <p className="section-label mb-4">Education</p>
          <h2
            id="education-heading"
            className="font-serif text-4xl md:text-5xl text-brown-900 mb-14"
          >
            Academic foundation
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, i) => (
            <AnimateIn key={edu.id} delay={i * 0.1} direction="up">
              <div className="p-8 border border-cream-400" style={{ background: "#FFFDF8" }}>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-gold-600 font-medium mb-2">
                      {edu.field}
                    </p>
                    <h3 className="font-serif text-xl text-brown-900 leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-brown-600 mt-1">{edu.institution}</p>
                    <p className="text-[11px] text-brown-600">{edu.location}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[11px] tracking-widest uppercase text-gold-600 font-medium">
                      {edu.period}
                    </p>
                    {edu.current && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-green-600 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
                        Ongoing
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-brown-600 leading-relaxed mb-5">
                  {edu.description}
                </p>

                <div>
                  <p className="text-[10px] tracking-widest uppercase text-brown-600 font-medium mb-3">
                    Relevant Areas
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 text-[11px] font-medium bg-cream-200 border border-cream-400 text-brown-600"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
