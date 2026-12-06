"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <motion.div
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        className="h-full origin-left bg-gradient-to-r from-aurora-violet via-aurora-cyan to-aurora-magenta shadow-[0_0_12px_rgba(34,211,238,0.65)]"
      />
    </div>
  );
}
