"use client";

/*
 * ShatterTransition.tsx
 *
 * The glass-shatter page transition effect is currently DISABLED.
 * All the geometry / animation code below is kept as reference but
 * is NOT executed. ShatterLink and ShatterProvider are thin pass-
 * throughs that just do plain Next.js navigation.
 *
 * To re-enable the effect later:
 *   1. Un-comment the EFFECT CODE block.
 *   2. Replace the stub ShatterProvider / ShatterLink implementations
 *      with the full ones from the EFFECT CODE block.
 */

import React, { useContext, createContext } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────
   Minimal context — always a no-op while
   the effect is disabled.
───────────────────────────────────────── */
const ShatterContext = createContext<null>(null);

export const useShatter = () => useContext(ShatterContext);

/* ─────────────────────────────────────────
   ShatterProvider — just renders children.
   Wrapping the layout with it means zero
   code change is needed to re-enable later.
───────────────────────────────────────── */
export function ShatterProvider({ children }: { children: React.ReactNode }) {
  return (
    <ShatterContext.Provider value={null}>
      {children}
    </ShatterContext.Provider>
  );
}

/* ─────────────────────────────────────────
   ShatterLink — plain Next.js Link.
   Accepts the same props as before so every
   call-site compiles unchanged.
───────────────────────────────────────── */
interface ShatterLinkProps {
  href: string;
  children?: React.ReactNode;
  className?: string;
  "aria-label"?: string;
  tabIndex?: number;
  id?: string;
}

export function ShatterLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
  tabIndex,
  id,
}: ShatterLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      id={id}
    >
      {children}
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════════
   EFFECT CODE — disabled. Everything below is commented out.
   ═══════════════════════════════════════════════════════════════

// import { useCallback, useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
//
// interface Shard {
//   id: number;
//   points: string;
//   cx: number; cy: number;
//   tx: number; ty: number;
//   rotate: number; delay: number;
//   fill: string; opacity: number;
// }
//
// interface ShatterCtx {
//   triggerShatter: (href: string, originX?: number, originY?: number) => void;
//   isShattering: boolean;
// }
//
// const FullShatterContext = createContext<ShatterCtx>({
//   triggerShatter: () => {},
//   isShattering: false,
// });
//
// function buildShards(w: number, h: number, ox: number, oy: number): Shard[] {
//   const COLS = 5, ROWS = 4;
//   const x0 = -w * 0.08, y0 = -h * 0.08;
//   const cellW = (w * 1.16) / COLS, cellH = (h * 1.16) / ROWS;
//   const pts: [number, number][][] = [];
//   for (let r = 0; r <= ROWS; r++) {
//     const row: [number, number][] = [];
//     for (let c = 0; c <= COLS; c++) {
//       row.push([x0 + c * cellW + (Math.random() - 0.5) * cellW * 0.55,
//                 y0 + r * cellH + (Math.random() - 0.5) * cellH * 0.55]);
//     }
//     pts.push(row);
//   }
//   const tints = ["rgba(251,248,242,0.92)","rgba(240,236,228,0.88)","rgba(255,253,248,0.95)"];
//   return Array.from({ length: ROWS * COLS }, (_, i) => {
//     const r = Math.floor(i / COLS), c = i % COLS;
//     const quad = [pts[r][c], pts[r][c+1], pts[r+1][c+1], pts[r+1][c]];
//     const cx = quad.reduce((a, p) => a + p[0], 0) / 4;
//     const cy = quad.reduce((a, p) => a + p[1], 0) / 4;
//     const angle = Math.atan2(cy - oy, cx - ox) + (Math.random() - 0.5) * 0.6;
//     const dist = 160 + Math.random() * 360;
//     return {
//       id: i, points: quad.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
//       cx, cy, tx: Math.cos(angle) * dist, ty: Math.sin(angle) * dist,
//       rotate: (Math.random() - 0.5) * 160, delay: Math.random() * 0.1,
//       fill: tints[i % tints.length], opacity: 0.82 + Math.random() * 0.18,
//     };
//   });
// }
//
// function ShardPiece({ shard }: { shard: Shard }) {
//   return (
//     <motion.polygon
//       points={shard.points} fill={shard.fill}
//       stroke="rgba(168,117,40,0.35)" strokeWidth="0.8"
//       style={{ originX: `${shard.cx}px`, originY: `${shard.cy}px` }}
//       initial={{ opacity: shard.opacity, x: 0, y: 0, rotate: 0, scale: 1 }}
//       animate={{ opacity: 0, x: shard.tx, y: shard.ty, rotate: shard.rotate, scale: 0.6 }}
//       transition={{ duration: 0.45, delay: shard.delay, ease: [0.2, 0, 0.8, 1] }}
//     />
//   );
// }
//
// export function FullShatterProvider({ children }: { children: React.ReactNode }) {
//   const router = useRouter();
//   const [shards, setShards] = useState<Shard[]>([]);
//   const [dims, setDims] = useState({ w: 1440, h: 900 });
//   const [isShattering, setIsShattering] = useState(false);
//
//   const triggerShatter = useCallback((href: string, ox?: number, oy?: number) => {
//     if (isShattering) { router.push(href); return; }
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { router.push(href); return; }
//     const w = window.innerWidth, h = window.innerHeight;
//     setDims({ w, h }); setShards(buildShards(w, h, ox ?? w/2, oy ?? h/2)); setIsShattering(true);
//     window.setTimeout(() => router.push(href), 90);
//     window.setTimeout(() => { setShards([]); setIsShattering(false); }, 500);
//   }, [isShattering, router]);
//
//   return (
//     <FullShatterContext.Provider value={{ triggerShatter, isShattering }}>
//       {children}
//       <AnimatePresence>
//         {shards.length > 0 && (
//           <motion.div className="fixed inset-0 z-[8888] pointer-events-none"
//             exit={{ opacity: 0 }} transition={{ duration: 0.15 }} aria-hidden="true">
//             <svg width={dims.w} height={dims.h} className="absolute inset-0" style={{ overflow: "visible" }}>
//               {shards.map(s => <ShardPiece key={s.id} shard={s} />)}
//             </svg>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </FullShatterContext.Provider>
//   );
// }

   ═══════════════════════════════════════════════════════════════ */
