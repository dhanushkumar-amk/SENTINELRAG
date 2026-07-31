"use client";

import { useRef, useEffect, useCallback, type ReactNode } from "react";

/**
 * Wraps a button with a magnetic pull effect — button translates
 * slightly (max 5px) toward the cursor within ~40px proximity.
 * Springs back on leave. Uses pure CSS transforms for GPU acceleration.
 * Disabled when prefers-reduced-motion is set.
 */
export function MagneticButton({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: MouseEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const radius = 40;

    if (dist < radius) {
      const pull = (1 - dist / radius) * 5;
      const angle = Math.atan2(dy, dx);
      el.style.transform = `translate(${Math.cos(angle) * pull}px, ${Math.sin(angle) * pull}px)`;
    }
  }, []);

  const handleLeave = useCallback(() => {
    const el = wrapRef.current;
    if (el) el.style.transform = "translate(0, 0)";
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      document.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMove, handleLeave]);

  return (
    <div
      ref={wrapRef}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  );
}
