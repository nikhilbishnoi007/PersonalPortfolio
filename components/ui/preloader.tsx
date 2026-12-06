"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReduced ? 120 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const letters = Array.from(site.name);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          aria-hidden
          initial={{ y: 0 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-aurora-glow opacity-75" />
          <div className="relative flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center overflow-hidden font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={prefersReduced ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : index * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "w-3" : undefined}
                >
                  {char}
                </motion.span>
              ))}
            </div>
            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.8, delay: 0.25 }}
              className="h-[2px] w-36 origin-left rounded-full bg-gradient-to-r from-aurora-violet via-aurora-cyan to-aurora-magenta"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
