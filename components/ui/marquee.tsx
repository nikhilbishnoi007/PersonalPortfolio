"use client";

import { Pause, Play } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { cn } from "@/lib/cn";

export interface MarqueeProps {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  speedSeconds?: number;
  label?: string;
}

export function Marquee({
  children,
  className,
  reverse = false,
  speedSeconds = 28,
  label = "Technology marquee",
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={cn("relative", className)}
      role="region"
      aria-label={label}
    >
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play technology marquee" : "Pause technology marquee"}
          className="inline-flex items-center gap-1.5 rounded-full border border-glass-border bg-glass px-3 py-1 font-mono text-xs text-muted backdrop-blur-md transition-colors hover:border-aurora-cyan/50 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan"
        >
          {paused ? (
            <>
              <Play className="size-3" aria-hidden />
              Play
            </>
          ) : (
            <>
              <Pause className="size-3" aria-hidden />
              Pause
            </>
          )}
        </button>
      </div>

      <div
        className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            style={{
              animationDuration: `${speedSeconds}s`,
              animationDirection: reverse ? "reverse" : "normal",
              animationPlayState: paused ? "paused" : "running",
            }}
            className={cn(
              "marquee-track flex shrink-0 items-center gap-4 pr-4",
              !paused && "group-hover:[animation-play-state:paused]"
            )}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
