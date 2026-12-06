"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useLenis } from "@/hooks/use-lenis";
import { cn } from "@/lib/cn";
import Image from "next/image";

export function Navbar() {
  const sectionIds = useMemo(() => site.nav.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis && !prefersReduced) {
      lenis.scrollTo(target as HTMLElement, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-4 z-40 mx-auto max-w-5xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="relative flex items-center justify-between rounded-full border border-glass-border bg-[#0b0b16]/75 px-4 py-2.5 shadow-glass backdrop-blur-xl"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate("#hero");
          }}
          aria-label="Nikhil Sinwar home"
          className="inline-flex items-center gap-2.5 rounded-full px-2 py-1 font-heading text-sm font-semibold tracking-tight text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-aurora-violet via-aurora-cyan to-aurora-magenta font-mono text-xs font-bold text-white">
           <Image
           src={site.profile}
           alt={site.shortName}
           width={28}
           height={28}
           className="h-full w-full rounded-full object-cover"
           priority
           />
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative z-10 block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-aurora-cyan/35 bg-white/[0.08] shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("#contact");
            }}
            className="hidden rounded-full border border-aurora-violet/45 bg-aurora-violet/20 px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-aurora-cyan/60 hover:bg-aurora-violet/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan sm:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-glass-border bg-glass text-foreground transition-colors hover:border-aurora-cyan/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan md:hidden"
          >
            {mobileOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top right" }}
            className="mt-2 overflow-hidden rounded-2xl border border-glass-border bg-[#0b0b16]/90 p-3 shadow-glass backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {site.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.href);
                      }}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-aurora-cyan",
                        isActive
                          ? "bg-white/[0.08] text-aurora-cyan"
                          : "text-muted hover:bg-white/[0.05] hover:text-foreground"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
