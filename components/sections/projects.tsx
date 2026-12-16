"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon } from "@/components/ui/social-icons";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/cn";

type FilterOption = "All" | ProjectCategory;

const filterOptions: readonly FilterOption[] = ["All", "Flutter", "Web"];

function ProjectCard({ project,pinned }: { project: Project,pinned: boolean; }) {
  return (
    <GlassCard
      accent={project.accent}
      className="flex  w-full flex-col  p-4 sm:p-5"
      contentClassName="flex flex-col justify-between gap-3"
    >
      <div>
        <div className={cn("relative  w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b16]",pinned? "h-[clamp(150px,24svh,230px)]" : "aspect-[16/8]")}>
          <Image
            src={project.image}
            alt={`${project.title} preview artwork`}
            fill
            sizes="(max-width: 768px) 88vw, 420px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-[#07070d]/80 px-3 py-1 font-mono text-[11px] text-aurora-cyan backdrop-blur-md">
              {project.category}
            </span>
          </div>
          <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#07070d]/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur-md">
            {project.year}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-semibold text-foreground sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-sm font-medium text-aurora-cyan/90">
          {project.tagline}
        </p>
        <p className="mt-2 line-clamp-3 text-sm leading-5 text-muted">
          {project.description}
        </p>
      </div>

      <div className="mt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-foreground/85"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="inline-flex items-center gap-1.5 rounded-full border border-glass-border bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-aurora-violet/60 hover:bg-aurora-violet/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aurora-cyan"
          >
            <GitHubIcon className="size-3.5" aria-hidden />
            Code
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="inline-flex items-center gap-1.5 rounded-full border border-aurora-cyan/35 bg-aurora-cyan/10 px-3.5 py-1.5 font-mono text-xs text-aurora-cyan transition-colors hover:border-aurora-cyan/70 hover:bg-aurora-cyan/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aurora-cyan"
          >
            {project.liveLabel}
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </GlassCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [isDesktop, setIsDesktop] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);

  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const updateDistance = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setScrollDistance(Math.max(0, overflow));
    };

    updateDistance();
    window.addEventListener("resize", updateDistance);
    return () => window.removeEventListener("resize", updateDistance);
  }, [filteredProjects.length, isDesktop]);

  const usePinnedHorizontal =
    isDesktop && !prefersReduced && filteredProjects.length > 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  const handleFilterChange = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    if (usePinnedHorizontal && containerRef.current) {
      const top =
        containerRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="projects"
      aria-label="Featured projects"
      className="relative py-24 sm:py-32"
    >
      <div
        ref={containerRef}
        style={
          usePinnedHorizontal
            ? {
                height: `calc(100vh + ${Math.max(scrollDistance, 420)}px)`,
              }
            : undefined
        }
        className="relative"
      >
        <div
          className={cn(
            usePinnedHorizontal
              ? "sticky top-0 flex h-[100svh] flex-col  overflow-hidden pt-20 pb-6"
              : "mx-auto max-w-6xl px-6 sm:px-8"
          )}
        >
          <div
            className={cn(
              "flex flex-col justify-between gap-4 md:flex-row md:items-end",
              usePinnedHorizontal && "mx-auto w-full max-w-6xl shrink-0 px-6 sm:px-8"
            )}
          >
            <SectionHeading
              eyebrow="03 / Projects"
              title="Selected builds across Web & Flutter."
              description="Filter by platform or scroll through the pinned gallery to inspect each architecture."
              className={
                usePinnedHorizontal
                  ? "[&_h2]:mt-2 [&_h2]:lg:text-4xl [&_p:last-child]:mt-2 [&_p:last-child]:text-sm [&_p:last-child]:leading-5"
                  : undefined
              }
            />

            <Reveal delay={0.1}>
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex rounded-full border border-glass-border bg-glass p-1 backdrop-blur-xl"
              >
                {filterOptions.map((option) => {
                  const active = filter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFilterChange(option)}
                      className={cn(
                        "relative rounded-full px-4 py-1.5 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan",
                        active
                          ? "text-foreground"
                          : "text-muted hover:text-foreground"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="project-filter-pill"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 360, damping: 30 }
                          }
                          className="absolute inset-0 -z-10 rounded-full border border-aurora-cyan/40 bg-aurora-cyan/15"
                        />
                      )}
                      {option}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {usePinnedHorizontal ? (
            <div
              ref={viewportRef}
              className="mt-5 min-h-0 w-full flex-1 overflow-hidden px-6 sm:px-8 xl:mt-7"
            >
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="mx-auto flex h-full w-max max-w-none items-stretch gap-6 pl-[max(0px,calc((100vw-72rem)/2))] pr-16 will-change-transform"
              >
                {filteredProjects.map((project) => (
                  <div key={project.id} className="flex h-full w-[410px] shrink-0 ">
                    <ProjectCard project={project} pinned  />
                  </div>
                ))}
              </motion.div>
            </div>
          ) : (
            <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex w-[86vw] max-w-[390px] shrink-0 snap-start lg:w-auto lg:max-w-none"
                >
                  <ProjectCard project={project} pinned={false}/>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
