"use client";

import { useRef, useEffect } from "react";

/**
 * Reactive dot-grid background with cursor-following glow.
 * Dots brighten toward --accent-primary within ~150px of cursor.
 * Disabled on touch/mobile devices.
 */
export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const isTouchRef = useRef(false);

  useEffect(() => {
    // Detect touch device
    isTouchRef.current = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);
      }

      ctx.clearRect(0, 0, w, h);

      const gap = 28;
      const baseRadius = 1;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const proximity = 150;

      const style = getComputedStyle(canvas);
      const isDark = document.documentElement.classList.contains("dark");
      const baseDot = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
      const accentRaw = style.getPropertyValue("--accent-primary").trim() || "#6366F1";

      for (let x = gap; x < w; x += gap) {
        for (let y = gap; y < h; y += gap) {
          const dist = Math.hypot(x - mx, y - my);
          const t = Math.max(0, 1 - dist / proximity);

          ctx.beginPath();
          ctx.arc(x, y, baseRadius + t * 0.8, 0, Math.PI * 2);

          if (t > 0) {
            ctx.fillStyle = accentRaw;
            ctx.globalAlpha = 0.08 + t * 0.18;
          } else {
            ctx.fillStyle = baseDot;
            ctx.globalAlpha = 1;
          }

          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
    };

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      mouseRef.current = { x: -1000, y: -1000 };
      draw();
      cancelAnimationFrame(rafRef.current);
      return;
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouse);
    canvas.addEventListener("mouseleave", handleLeave);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouse);
      canvas.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 size-full"
      style={{ zIndex: 0 }}
    />
  );
}
