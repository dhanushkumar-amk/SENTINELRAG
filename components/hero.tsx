"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DotGrid } from "@/components/dot-grid";
import { MagneticButton } from "@/components/magnetic-button";
import { TypingDemo } from "@/components/typing-demo";

/* ------------------------------------------------------------------ */
/* Kinetic headline — words reveal with stagger                        */
/* ------------------------------------------------------------------ */

const headlineWords = ["See", "what", "your", "AI", "actually"];
const accentWord = "knows";

function KineticHeadline() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = prefersReduced ? 0 : 200;
    const t = setTimeout(() => setRevealed(true), delay);
    return () => clearTimeout(t);
  }, []);

  return (
    <h1
      className="mx-auto max-w-[800px] tracking-[-0.03em]"
      style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontWeight: 650, lineHeight: 1.05 }}
    >
      {headlineWords.map((word, i) => (
        <span
          key={i}
          className="inline-block transition-all duration-500 ease-out"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0)" : "translateY(12px)",
            transitionDelay: `${i * 40}ms`,
          }}
        >
          {word}&nbsp;
        </span>
      ))}
      <span
        className="inline-block text-accent-primary transition-all duration-500 ease-out"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0)" : "translateY(12px)",
          transitionDelay: `${headlineWords.length * 40}ms`,
        }}
      >
        {accentWord}
      </span>
      <span
        className="inline-block transition-all duration-500 ease-out"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0)" : "translateY(12px)",
          transitionDelay: `${(headlineWords.length + 1) * 40}ms`,
        }}
      >
        .
      </span>
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/* Cascading reveal controller                                         */
/* ------------------------------------------------------------------ */

function useCascade() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const t = setTimeout(() => setStep(5), 0);
      return () => clearTimeout(t);
    }
    const delays = [100, 200, 600, 800, 1000];
    const timers = delays.map((d, i) => setTimeout(() => setStep(i + 1), d));
    return () => timers.forEach(clearTimeout);
  }, []);

  return step;
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const step = useCascade();

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-6 pb-16 pt-20">
      {/* Layer 1: Ambient gradient blob */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/8 blur-[120px] motion-safe:animate-blob"
        aria-hidden="true"
      />

      {/* Layer 2: Dot grid */}
      <div className="pointer-events-none absolute inset-0 -z-5" aria-hidden="true">
        <DotGrid />
      </div>

      <div className="h-14" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        {/* Badge — step 1 */}
        <div
          className="mb-6 flex justify-center transition-all duration-500 ease-out"
          style={{
            opacity: step >= 1 ? 1 : 0,
            transform: step >= 1 ? "translateY(0)" : "translateY(8px)",
          }}
        >
          <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
            Now evaluating 300+ test cases in CI
          </Badge>
        </div>

        {/* Headline — step 2 */}
        <div style={{ opacity: step >= 2 ? 1 : 0 }}>
          <KineticHeadline />
        </div>

        {/* Subheadline — step 3 */}
        <p
          className="mx-auto mt-5 max-w-[520px] text-lg leading-[1.6] text-muted-foreground transition-all duration-500 ease-out"
          style={{
            opacity: step >= 3 ? 1 : 0,
            transform: step >= 3 ? "translateY(0)" : "translateY(8px)",
          }}
        >
          Retrieval-augmented generation with live data, persistent memory, and
          a guardrail agent — evaluated before every deploy.
        </p>

        {/* CTA buttons — step 4 */}
        <div
          className="mt-8 flex items-center justify-center gap-3 transition-all duration-500 ease-out"
          style={{
            opacity: step >= 4 ? 1 : 0,
            transform: step >= 4 ? "translateY(0)" : "translateY(8px)",
          }}
        >
          <MagneticButton>
            <Button
              size="lg"
              className="h-10 rounded-md bg-accent-primary text-white shadow-[0_0_20px_-4px] shadow-accent-primary/30 transition-all duration-300 hover:bg-accent-primary/90 hover:shadow-[0_0_30px_-2px] hover:shadow-accent-primary/50 hover:scale-[1.01]"
            >
              Try the Demo
            </Button>
          </MagneticButton>
          <Button
            variant="outline"
            size="lg"
            className="h-10 rounded-md border-foreground/20 transition-transform duration-150 hover:scale-[1.01]"
          >
            View Architecture
          </Button>
        </div>

        {/* Typing demo — step 5 */}
        <div
          className="mt-14 w-full transition-all duration-700 ease-out"
          style={{
            opacity: step >= 5 ? 1 : 0,
            transform: step >= 5 ? "translateY(0)" : "translateY(16px)",
          }}
        >
          <TypingDemo />
          <div className="h-16" />
        </div>
      </div>
    </section>
  );
}
