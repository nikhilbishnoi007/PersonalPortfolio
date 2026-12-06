"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 bg-aurora-glow opacity-80" />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 60, -40, 0],
                y: [0, -45, 35, 0],
                scale: [1, 1.12, 0.96, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-aurora-violet/25 blur-[130px] will-change-transform"
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -55, 45, 0],
                y: [0, 50, -30, 0],
                scale: [1, 0.94, 1.1, 1],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-aurora-cyan/20 blur-[130px] will-change-transform"
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 45, -55, 0],
                y: [0, -40, 40, 0],
                scale: [1, 1.08, 0.92, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-aurora-magenta/20 blur-[130px] will-change-transform"
      />
    </div>
  );
}
