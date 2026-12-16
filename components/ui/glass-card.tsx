"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useCallback, useRef } from "react";
import type { AccentTone } from "@/data/skills";
import { cn } from "@/lib/cn";

export interface GlassCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  tilt?: boolean;
  spotlight?: boolean;
  accent?: AccentTone;
  maxTilt?: number;
}

const accentGlowMap: Record<AccentTone, string> = {
  violet: "rgba(139, 92, 246, 0.22)",
  cyan: "rgba(34, 211, 238, 0.2)",
  magenta: "rgba(232, 121, 249, 0.22)",
};

const accentBorderHoverMap: Record<AccentTone, string> = {
  violet: "hover:border-aurora-violet/45",
  cyan: "hover:border-aurora-cyan/45",
  magenta: "hover:border-aurora-magenta/45",
};

export function GlassCard({
  children,
  className,
  contentClassName,
  tilt = true,
  spotlight = true,
  accent = "violet",
  maxTilt = 8,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const spotlightColor = accentGlowMap[accent];
  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (prefersReduced || (!tilt && !spotlight)) return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      mouseX.set(x);
      mouseY.set(y);

      if (tilt && rect.width > 0 && rect.height > 0) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        rotateXRaw.set(-py * maxTilt * 2);
        rotateYRaw.set(px * maxTilt * 2);
      }
    },
    [maxTilt, mouseX, mouseY, prefersReduced, rotateXRaw, rotateYRaw, spotlight, tilt]
  );

  const handleMouseLeave = useCallback(() => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }, [rotateXRaw, rotateYRaw]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReduced
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-glass-border bg-glass p-6 shadow-glass backdrop-blur-xl transition-colors duration-300",
        accentBorderHoverMap[accent],
        className
      )}
    >
      {spotlight && !prefersReduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}
      <div className={cn("relative z-10 min-h-0 flex-1 ",contentClassName)}>{children}</div>
    </motion.div>
  );
}
