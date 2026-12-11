"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ShatterLink } from "@/components/layout/ShatterTransition";

const steps = [
  { label: "About Me", href: "/about", description: "Who I am & how I think" },
  { label: "Projects", href: "/projects", description: "Systems I've built" },
  { label: "AI Lab", href: "/lab", description: "Architecture deep-dives" },
  { label: "Education", href: "/about#education", description: "Academic foundation" },
  { label: "Contact", href: "/contact", description: "Let's build together" },
];

export default function MobileJourney() {
  return (
    <div className="flex flex-col items-center gap-0 py-8" role="navigation" aria-label="Portfolio journey navigation">
      {steps.map((step, i) => (
        <motion.div
          key={step.href}
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.08 }}
        >
          <ShatterLink
            href={step.href}
            className="group flex items-center gap-4 px-6 py-4 w-72 border border-cream-400 bg-card-base hover:border-brown-900 hover:bg-cream-200 transition-all duration-200 focus-ring"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border"
              style={{
                background: "linear-gradient(145deg, #3A3629, #242119)",
                borderColor: "#A87528",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            </div>
            <div className="flex-1">
              <p className="text-[12px] font-semibold tracking-widest uppercase text-brown-900 group-hover:text-brown-900">
                {step.label}
              </p>
              <p className="text-[11px] text-brown-600 mt-0.5">{step.description}</p>
            </div>
            <ArrowRight size={14} className="text-brown-600 group-hover:text-brown-900 group-hover:translate-x-1 transition-all" aria-hidden="true" />
          </ShatterLink>

          {/* Connector */}
          {i < steps.length - 1 && (
            <div className="flex flex-col items-center py-1">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="w-px h-1.5 bg-cream-400 my-0.5" />
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
