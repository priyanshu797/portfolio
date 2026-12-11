"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface JourneyNode {
  id: string;
  label: string;
  href: string;
  angle: number; // degrees from top
  distance: number; // px from center
  description: string;
}

const nodes: JourneyNode[] = [
  {
    id: "about",
    label: "About Me",
    href: "/about",
    angle: -90, // top
    distance: 160,
    description: "Who I am & how I think",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    angle: -30, // top-right
    distance: 165,
    description: "Systems I've built",
  },
  {
    id: "lab",
    label: "AI Lab",
    href: "/lab",
    angle: 30, // right
    distance: 165,
    description: "Architecture deep-dives",
  },
  {
    id: "education",
    label: "Education",
    href: "/about#education",
    angle: 90, // bottom
    distance: 160,
    description: "Academic foundation",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    angle: -150, // top-left
    distance: 165,
    description: "Let's build together",
  },
];

function getPosition(angle: number, distance: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: Math.cos(rad) * distance,
    y: Math.sin(rad) * distance,
  };
}

function NodeButton({ node, onNavigate }: { node: JourneyNode; onNavigate: (href: string) => void }) {
  const [hovered, setHovered] = useState(false);
  const pos = getPosition(node.angle, node.distance);

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        x: pos.x - 40,
        y: pos.y - 40,
      }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 + nodes.indexOf(node) * 0.08, type: "spring", stiffness: 200, damping: 20 }}
    >
      <motion.button
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => onNavigate(node.href)}
        whileHover={{ y: -6, scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="relative w-20 h-20 rounded-full flex flex-col items-center justify-center cursor-pointer focus-ring group"
        style={{
          background: hovered
            ? "linear-gradient(145deg, #3A3629, #242119)"
            : "linear-gradient(145deg, #FFFDF8, #EDE4D3)",
          border: hovered ? "1px solid #A87528" : "1px solid #C9BCA8",
          boxShadow: hovered
            ? "0 16px 40px rgba(36,33,25,0.25), 0 4px 12px rgba(168,117,40,0.2)"
            : "0 4px 16px rgba(36,33,25,0.08), 0 1px 3px rgba(36,33,25,0.04)",
        }}
        aria-label={`Navigate to ${node.label}`}
      >
        {/* Dot */}
        <motion.div
          className="w-2.5 h-2.5 rounded-full mb-1.5"
          animate={{
            backgroundColor: hovered ? "#C9A84C" : "#A87528",
            scale: hovered ? 1.3 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
        <span
          className="text-[9px] font-semibold tracking-widest uppercase leading-tight text-center px-1"
          style={{ color: hovered ? "#FBF8F2" : "#716A5D" }}
        >
          {node.label}
        </span>
      </motion.button>

      {/* Tooltip */}
      <AnimatedTooltip show={hovered} text={node.description} />
    </motion.div>
  );
}

function AnimatedTooltip({ show, text }: { show: boolean; text: string; angle?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 4 }}
      transition={{ duration: 0.15 }}
      className="absolute top-full mt-2 pointer-events-none left-1/2 -translate-x-1/2"
      style={{ whiteSpace: "nowrap" }}
    >
      <span className="text-[10px] tracking-wide text-brown-600 bg-cream-200 border border-cream-400 px-2 py-1 block">
        {text}
      </span>
    </motion.div>
  );
}

export default function JourneyPortal() {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    if (href.includes("#")) {
      window.location.href = href;
      return;
    }
    router.push(href);
  };

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: 420, height: 420 }}
      role="navigation"
      aria-label="Portfolio journey navigation"
    >
      {/* Background rings */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer ring */}
        <circle cx="210" cy="210" r="185" stroke="#DED5C5" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.6" />
        {/* Middle ring */}
        <circle cx="210" cy="210" r="140" stroke="#C9BCA8" strokeWidth="0.5" opacity="0.4" />
        {/* Inner ring */}
        <circle cx="210" cy="210" r="90" stroke="#DED5C5" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.5" />

        {/* Connecting lines from center to nodes */}
        {nodes.map((node) => {
          const pos = getPosition(node.angle, node.distance);
          return (
            <motion.line
              key={node.id}
              x1="210"
              y1="210"
              x2={210 + pos.x}
              y2={210 + pos.y}
              stroke="#C9BCA8"
              strokeWidth="0.75"
              strokeDasharray="3 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          );
        })}
      </svg>

      {/* Center portal */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Portal circle */}
        <div
          className="w-28 h-28 rounded-full flex flex-col items-center justify-center"
          style={{
            background: "linear-gradient(145deg, #3A3629 0%, #242119 100%)",
            border: "1px solid #A87528",
            boxShadow: "0 0 0 8px rgba(168,117,40,0.06), 0 20px 60px rgba(36,33,25,0.3)",
          }}
        >
          {/* Decorative inner ring */}
          <div
            className="absolute w-24 h-24 rounded-full"
            style={{
              border: "1px solid rgba(200,168,76,0.3)",
              boxShadow: "inset 0 0 30px rgba(168,117,40,0.15)",
            }}
          />
          <span className="text-[9px] tracking-[0.2em] uppercase text-gold-400 font-medium block">
            Explore My
          </span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-cream-100 font-semibold">
            Journey
          </span>
        </div>
      </motion.div>

      {/* Journey nodes */}
      {nodes.map((node) => (
        <NodeButton key={node.id} node={node} onNavigate={handleNavigate} />
      ))}
    </div>
  );
}
