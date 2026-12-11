"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Plays a short intro overlay once per browser session, then fades out
 * quickly so it never feels like the app is slow to appear.
 */
function SiteIntroDismisser() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem("ps-intro-done")) {
        setShow(true);
        sessionStorage.setItem("ps-intro-done", "1");
        hideTimer = setTimeout(() => setShow(false), 750);
      }
    } catch {
      // sessionStorage unavailable — skip the intro entirely
    }
    return () => clearTimeout(hideTimer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-none"
          style={{ background: "#F7F1E7" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          aria-hidden="true"
        >
          {/* Expanding rings */}
          <motion.div
            className="absolute rounded-full border"
            style={{ borderColor: "rgba(168,117,40,0.25)" }}
            initial={{ width: 20, height: 20, opacity: 0.9 }}
            animate={{ width: 500, height: 500, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.05 }}
          />
          <motion.div
            className="absolute rounded-full border"
            style={{ borderColor: "#DED5C5" }}
            initial={{ width: 20, height: 20, opacity: 0.6 }}
            animate={{ width: 340, height: 340, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          />

          {/* Badge + name + progress bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center border"
              style={{
                background: "linear-gradient(145deg, #3A3629, #242119)",
                borderColor: "#A87528",
                boxShadow: "0 0 0 7px rgba(168,117,40,0.07)",
              }}
            >
              <span
                className="text-lg font-semibold tracking-widest"
                style={{ color: "#C9A84C", fontFamily: "var(--font-serif-next, Georgia), serif" }}
              >
                PS
              </span>
            </div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12 }}
            >
              <p className="text-[13px] font-semibold tracking-[0.22em] uppercase text-brown-900">
                Priyanshu Shukla
              </p>
              <p className="text-[10px] tracking-[0.18em] uppercase mt-1 text-brown-600">
                Generative AI Developer
              </p>
            </motion.div>

            <motion.div
              className="h-px w-28 overflow-hidden"
              style={{ background: "#DED5C5" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              <motion.div
                className="h-full"
                style={{ background: "linear-gradient(90deg, #A87528, #C9A84C)" }}
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SiteIntroController() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return <SiteIntroDismisser />;
}
