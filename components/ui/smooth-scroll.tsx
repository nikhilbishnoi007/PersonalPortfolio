"use client";

import { MotionConfig, useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {prefersReduced ? (
        <>{children}</>
      ) : (
        <ReactLenis root options={{ autoRaf: true, duration: 1.1 }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
