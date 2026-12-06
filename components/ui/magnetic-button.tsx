"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/cn";

type SharedProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  variant?: "primary" | "ghost";
  ariaLabel?: string;
};

type AnchorMagneticProps = SharedProps & {
  href: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type ButtonMagneticProps = SharedProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export type MagneticButtonProps = AnchorMagneticProps | ButtonMagneticProps;

const variantStyles: Record<"primary" | "ghost", string> = {
  primary:
    "border-aurora-violet/60 bg-gradient-to-r from-aurora-violet/90 via-aurora-violet/80 to-aurora-cyan/80 text-white shadow-[0_0_28px_rgba(139,92,246,0.35)] hover:shadow-[0_0_38px_rgba(34,211,238,0.45)]",
  ghost:
    "border-glass-border bg-glass text-foreground backdrop-blur-md hover:border-aurora-cyan/50 hover:bg-white/[0.08]",
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className,
    strength = 0.28,
    variant = "primary",
    ariaLabel,
  } = props;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, { stiffness: 280, damping: 18 });
  const y = useSpring(yRaw, { stiffness: 280, damping: 18 });

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (prefersReduced) return;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      xRaw.set(offsetX * strength);
      yRaw.set(offsetY * strength);
    },
    [prefersReduced, strength, xRaw, yRaw]
  );

  const handleMouseLeave = useCallback(() => {
    xRaw.set(0);
    yRaw.set(0);
  }, [xRaw, yRaw]);

  const baseClass = cn(
    "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium tracking-wide transition-[box-shadow,background-color,border-color,transform] duration-200 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-aurora-cyan disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    className
  );

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x, y }}
      className="inline-block"
    >
      {props.href !== undefined ? (
        <a
          href={props.href}
          download={props.download}
          target={props.target}
          rel={props.rel}
          onClick={props.onClick}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </a>
      ) : (
        <button
          type={props.type ?? "button"}
          disabled={props.disabled}
          onClick={props.onClick}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
