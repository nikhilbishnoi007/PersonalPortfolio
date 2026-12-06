"use client";

import { Award, Trophy } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { hackathons } from "@/data/hackathons";
import type { AccentTone } from "@/data/skills";
import { cn } from "@/lib/cn";

const badgeToneStyles: Record<AccentTone, string> = {
  violet: "border-aurora-violet/45 bg-aurora-violet/15 text-aurora-violet",
  cyan: "border-aurora-cyan/45 bg-aurora-cyan/15 text-aurora-cyan",
  magenta: "border-aurora-magenta/45 bg-aurora-magenta/15 text-aurora-magenta",
};

export function Hackathons() {
  return (
    <section
      id="hackathons"
      aria-label="Hackathon achievements"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading
        eyebrow="05 / Hackathons"
        title="Rapid prototyping under tight clocks."
        description="Building end-to-end MVPs, resilient APIs, and polished demos in weekend engineering sprints."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {hackathons.map((item, index) => (
          <Reveal
            key={item.id}
            delay={0.08 * index}
            className={cn(index % 2 === 1 && "md:translate-y-6")}
          >
            <GlassCard accent={item.accent} className="h-full">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium",
                    badgeToneStyles[item.accent]
                  )}
                >
                  <Trophy className="size-3.5" aria-hidden />
                  {item.result}
                </span>
                <span className="font-mono text-xs text-muted">{item.year}</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                {item.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-aurora-cyan">
                <Award className="size-3.5" aria-hidden />
                {item.project}
              </p>

              <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
