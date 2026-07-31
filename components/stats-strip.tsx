"use client";

import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/fade-in";
import { useInView } from "@/hooks/use-in-view";

interface StatItem {
  targetNum: number;
  prefix?: string;
  suffix?: string;
  label: string;
  accent?: boolean;
}

const stats: StatItem[] = [
  { targetNum: 300, suffix: "+", label: "Eval test cases", accent: false },
  { targetNum: 5, label: "Independent services", accent: false },
  { targetNum: 80, prefix: "<", suffix: "ms", label: "Retrieval latency", accent: true },
  { targetNum: 100, suffix: "%", label: "Guardrail coverage", accent: false },
];

function StatCounter({ item, isVisible }: { item: StatItem; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(item.targetNum);
      return;
    }

    let start: number | null = null;
    const duration = 1200; // 1.2s
    let rafId: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // easeOutCubic: 1 - Math.pow(1 - progress, 3)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * item.targetNum));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(item.targetNum);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, item.targetNum]);

  return (
    <span
      className={`text-3xl font-bold tracking-tight sm:text-4xl ${
        item.accent ? "text-accent-primary" : ""
      }`}
    >
      {item.prefix || ""}
      {count}
      {item.suffix || ""}
    </span>
  );
}

export function StatsStrip() {
  const { ref, isVisible } = useInView(0.2);

  return (
    <section className="px-6 py-14" ref={ref}>
      <FadeIn>
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-y-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && (
                <Separator
                  orientation="vertical"
                  className="mx-8 hidden h-10 sm:block"
                />
              )}
              <div className="flex min-w-[120px] flex-col items-center px-4 text-center">
                <StatCounter item={stat} isVisible={isVisible} />
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
