"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { site } from "@/data/site";
import { useLenis } from "@/hooks/use-lenis";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const shapeOneY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const shapeTwoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const shapeThreeY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(site.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setTypedText(site.roles[0]);
      return;
    }

    const currentRole = site.roles[roleIndex] ?? site.roles[0];
    let timeoutId: number;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % site.roles.length);
      return;
    } else {
      const nextLength = typedText.length + (isDeleting ? -1 : 1);
      const speed = isDeleting ? 38 : 72;
      timeoutId = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, nextLength));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [isDeleting, prefersReduced, roleIndex, typedText]);

  const handleViewWork = () => {
    const target = document.getElementById("projects");
    if (!target) return;
    if (lenis && !prefersReduced) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const nameLetters = Array.from(site.name);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero introduction"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center overflow-hidden px-6 pb-20 pt-28 sm:px-8"
    >
      {/* Floating parallax geometric accents */}
      <motion.div
        aria-hidden
        style={prefersReduced ? undefined : { y: shapeOneY }}
        animate={
          prefersReduced
            ? undefined
            : { rotate: [0, 8, -4, 0], y: [0, -10, 0] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[8%] top-28 hidden h-24 w-24 rounded-3xl border border-aurora-violet/30 bg-aurora-violet/10 backdrop-blur-md lg:block"
      />
      <motion.div
        aria-hidden
        style={prefersReduced ? undefined : { y: shapeTwoY }}
        animate={
          prefersReduced
            ? undefined
            : { rotate: [0, -12, 6, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-28 right-[16%] hidden h-16 w-16 rounded-full border border-aurora-cyan/35 bg-aurora-cyan/10 backdrop-blur-md md:block"
      />
      <motion.div
        aria-hidden
        style={prefersReduced ? undefined : { y: shapeThreeY }}
        className="pointer-events-none absolute left-[4%] top-40 hidden h-12 w-12 rotate-45 rounded-xl border border-aurora-magenta/30 bg-aurora-magenta/10 backdrop-blur-md xl:block"
      />

      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-1.5 font-mono text-xs text-aurora-cyan backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-aurora-cyan opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-cyan" />
          </span>
          Available for Backend, Full-Stack &amp; Flutter roles
        </motion.div>

        <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
          <span className="sr-only">{site.name}</span>
          <span aria-hidden className="inline-flex flex-wrap">
            {nameLetters.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                initial={
                  prefersReduced ? false : { opacity: 0, y: 36, rotateX: -45 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.55,
                  delay: prefersReduced ? 0 : 0.12 + index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  char === " "
                    ? "w-3 sm:w-5"
                    : index >= 7
                      ? "bg-gradient-to-r from-aurora-violet via-aurora-cyan to-aurora-magenta bg-clip-text text-transparent"
                      : undefined
                }
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h1>

        <div className="mt-5 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-lg text-foreground/90 sm:text-2xl">
          <Terminal className="size-5 shrink-0 text-aurora-magenta" aria-hidden />
          <span aria-live="polite">
            {typedText}
            {!prefersReduced && (
              <span
                aria-hidden
                className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-aurora-cyan motion-safe:animate-pulse"
              />
            )}
          </span>
        </div>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
        >
          Architecting reliable Node.js and TypeScript backends, clean relational &amp;
          document data layers, and responsive web &amp; Flutter applications crafted
          with dark-glass precision.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            variant="primary"
            onClick={handleViewWork}
            ariaLabel="View featured projects"
          >
            View Work
            <ArrowUpRight className="size-4" aria-hidden />
          </MagneticButton>

          <MagneticButton
            variant="ghost"
            href={site.resumeUrl}
            download="Nikhil-Sinwar-Resume.pdf"
            ariaLabel="Download Nikhil Sinwar resume PDF"
          >
            <Download className="size-4 text-aurora-cyan" aria-hidden />
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          const about = document.getElementById("about");
          if (!about) return;
          if (lenis && !prefersReduced) {
            lenis.scrollTo(about, { offset: -64 });
          } else {
            about.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
          }
        }}
        aria-label="Scroll down to About section"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-aurora-cyan"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-5 items-center justify-center rounded-full border border-glass-border bg-glass"
        >
          <ArrowDown className="size-3 text-aurora-cyan" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
