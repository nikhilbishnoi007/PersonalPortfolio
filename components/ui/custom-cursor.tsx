"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }

    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const syncPointerSupport = () => {
      setEnabled(pointerQuery.matches);
    };

    syncPointerSupport();
    pointerQuery.addEventListener("change", syncPointerSupport);
    return () => pointerQuery.removeEventListener("change", syncPointerSupport);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        setVisible(false);
        return;
      }
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="pointer-events-none fixed left-0 top-0 z-40 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18)_0%,rgba(34,211,238,0.08)_42%,transparent_72%)] blur-xl"
      />
      <motion.div
        aria-hidden
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="pointer-events-none fixed left-0 top-0 z-40 h-3 w-3 rounded-full border border-aurora-cyan/80 bg-aurora-cyan/30 shadow-[0_0_12px_rgba(34,211,238,0.85)]"
      />
    </>
  );
}
