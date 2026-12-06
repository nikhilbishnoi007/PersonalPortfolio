"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { useLenis } from "@/hooks/use-lenis";

export function Footer() {
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis && !prefersReduced) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#07070d]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Crafted with Next.js &amp;
          Aurora Glass Dark.
        </p>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={prefersReduced ? undefined : { y: -3 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          aria-label="Back to top"
          className="group inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-2 font-mono text-xs text-foreground backdrop-blur-md transition-colors hover:border-aurora-cyan/50 hover:text-aurora-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan"
        >
          <span>Back to Top</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowUp className="size-3.5" aria-hidden />
          </motion.span>
        </motion.button>
      </div>
    </footer>
  );
}
