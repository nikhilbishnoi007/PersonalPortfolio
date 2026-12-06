"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/experience";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-label="Experience and education timeline"
      className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading
        eyebrow="04 / Experience & Education"
        title="Engineering journey so far."
        description="Industry internship experience paired with formal computer applications training."
      />

      <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
        {/* Static track */}
        <div
          aria-hidden
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-white/10 sm:left-4"
        />

        {/* Scroll-drawn aurora line */}
        <motion.div
          aria-hidden
          style={{ scaleY: prefersReduced ? 1 : lineScale }}
          className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-aurora-violet via-aurora-cyan to-aurora-magenta shadow-[0_0_14px_rgba(34,211,238,0.55)] sm:left-4"
        />

        <div className="space-y-8">
          {experiences.map((item, index) => {
            const isWork = item.kind === "work";
            return (
              <Reveal key={item.id} delay={0.08 * index} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden
                  className="absolute -left-[27px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-aurora-cyan/60 bg-background shadow-[0_0_16px_rgba(34,211,238,0.5)] sm:-left-[39px]"
                >
                  <span className="h-2 w-2 rounded-full bg-aurora-cyan" />
                </span>

                <GlassCard
                  accent={isWork ? "cyan" : "violet"}
                  tilt={false}
                  className="p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="rounded-xl border border-glass-border bg-white/[0.05] p-2.5 text-aurora-cyan">
                        {isWork ? (
                          <Briefcase className="size-5" aria-hidden />
                        ) : (
                          <GraduationCap className="size-5 text-aurora-violet" aria-hidden />
                        )}
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-aurora-cyan">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <div className="text-left font-mono text-xs text-muted sm:text-right">
                      <p className="rounded-full border border-glass-border bg-white/[0.04] px-3 py-1 text-foreground">
                        {item.period}
                      </p>
                      <p className="mt-1.5">{item.location}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-foreground/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-magenta" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
