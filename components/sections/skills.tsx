"use client";

import { Database, Layers, Smartphone } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { marqueeSkills, skillGroups, type AccentTone } from "@/data/skills";
import { cn } from "@/lib/cn";

const groupIcons: Record<string, typeof Database> = {
  backend: Database,
  frontend: Layers,
  mobile: Smartphone,
};

const accentBadgeStyles: Record<AccentTone, string> = {
  violet: "border-aurora-violet/35 bg-aurora-violet/15 text-aurora-violet",
  cyan: "border-aurora-cyan/35 bg-aurora-cyan/15 text-aurora-cyan",
  magenta: "border-aurora-magenta/35 bg-aurora-magenta/15 text-aurora-magenta",
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and tech stack"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading
        eyebrow="02 / Tech Stack"
        title="Tools I use to ship production systems."
        description="Structured from database internals and typed APIs up to interactive web interfaces and native-feeling Flutter mobile builds."
      />

      <Reveal delay={0.1} className="mt-12">
        <Marquee speedSeconds={26} label="Core technologies marquee">
          {marqueeSkills.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-2 font-mono text-xs text-foreground backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
              {tech}
            </span>
          ))}
        </Marquee>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[group.id] ?? Database;
          return (
            <Reveal key={group.id} delay={0.1 * (index + 1)}>
              <GlassCard accent={group.accent} className="h-full">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "inline-flex rounded-xl border p-2.5",
                      accentBadgeStyles[group.accent]
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {group.skills.length} Core
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{group.subtitle}</p>

                <ul className="mt-6 space-y-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
