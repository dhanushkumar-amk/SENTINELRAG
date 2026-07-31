"use client";

import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // delay in ms
}

/**
 * Wrapper that fades + translates-up children when they scroll into view.
 * One-shot, no repeating.
 */
export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const { ref, isVisible } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-3 opacity-0",
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
