"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { Code2, GraduationCap, Server } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/data/site";

interface AnimatedCounterProps {
  value: number;
  suffix: string;
}

function AnimatedCounter({ value, suffix }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReduced ? value : 0
  );

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-label="About Nikhil Sinwar"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="01 / About Me"
            title="Backend precision meets fluid cross-platform craft."
            description="I am Nikhil Sinwar, a backend-focused Full-Stack Developer and Flutter Developer. I enjoy designing fault-tolerant APIs, clean database schemas, and crisp user interfaces across web and mobile."
          />

          <Reveal delay={0.12} className="mt-6 space-y-4 text-base leading-7 text-muted">
            <p>
              My engineering approach starts from data integrity and latency budgets—building
              Node.js and TypeScript services backed by PostgreSQL and MongoDB—and extends all
              the way to Next.js web experiences and 60fps Flutter mobile apps.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.18}>
              <GlassCard accent="violet" tilt={false} className="h-full p-5">
                <div className="flex items-start gap-3.5">
                  <div className="rounded-xl border border-aurora-violet/40 bg-aurora-violet/15 p-2.5 text-aurora-violet">
                    <GraduationCap className="size-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-aurora-violet">
                      Completed
                    </p>
                    <h3 className="mt-1 font-heading text-base font-semibold text-foreground">
                      BCA Graduate
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Bachelor of Computer Applications — systems, DBMS &amp; software engineering.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.24}>
              <GlassCard accent="cyan" tilt={false} className="h-full p-5">
                <div className="flex items-start gap-3.5">
                  <div className="rounded-xl border border-aurora-cyan/40 bg-aurora-cyan/15 p-2.5 text-aurora-cyan">
                    <Server className="size-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-aurora-cyan">
                      Currently Pursuing
                    </p>
                    <h3 className="mt-1 font-heading text-base font-semibold text-foreground">
                      MCA Candidate
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Master of Computer Applications — deepening distributed backends &amp; architecture.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {site.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={0.08 * (index + 1)}>
              <GlassCard
                accent={index % 2 === 0 ? "violet" : "cyan"}
                className="flex h-full flex-col justify-between p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                  <Code2 className="size-4 text-aurora-magenta/80" aria-hidden />
                </div>
                <div className="mt-6">
                  <p className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted">
                    {stat.label}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
