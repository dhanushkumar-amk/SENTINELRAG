"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Lightweight scroll-linked parallax wrapper for product cards.
 * Translates the card subtly (max 20-30px) as it scrolls through the viewport.
 * Disabled for prefers-reduced-motion.
 */
export function ParallaxCard({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = containerRef.current;
    if (!el) return;

    let rafId: number;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress of element through viewport (-1 to 1)
      const centerY = rect.top + rect.height / 2;
      const viewCenterY = windowHeight / 2;
      const offset = (centerY - viewCenterY) / windowHeight;

      // Subtle parallax offset: max 25px
      const translateY = offset * 25;

      el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      if (el) el.style.transform = "none";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="will-change-transform transition-transform duration-75 ease-out"
    >
      {children}
    </div>
  );
}
