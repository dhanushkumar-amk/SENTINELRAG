"use client";

import { useRef, useEffect, useState, type ElementType } from "react";
import {
  Rss,
  BookOpen,
  Shield,
  GitPullRequest,
  Search,
  Gauge,
  ScrollText,
  Timer,
} from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useInView } from "@/hooks/use-in-view";

interface Feature {
  icon: ElementType;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Rss,
    title: "Live Ingestion",
    description: "Continuously syncs Confluence, Notion, SharePoint — never stale.",
  },
  {
    icon: BookOpen,
    title: "Persistent Memory",
    description: "Remembers user context across sessions with confidence-based decay.",
  },
  {
    icon: Shield,
    title: "Guardrail Agent",
    description: "Every input and output checked for PII, toxicity, and hallucination.",
  },
  {
    icon: GitPullRequest,
    title: "CI Evaluation",
    description: "300+ eval tests run on every commit. No green, no deploy.",
  },
  {
    icon: Search,
    title: "Hybrid Retrieval",
    description: "Combines vector search, keyword matching, and knowledge graph traversal.",
  },
  {
    icon: Gauge,
    title: "Confidence Scoring",
    description: "Every answer tagged with a grounded confidence score and source count.",
  },
  {
    icon: ScrollText,
    title: "Audit Logging",
    description: "Full trace of every query, retrieval, and generation for compliance.",
  },
  {
    icon: Timer,
    title: "Rate Limiting",
    description: "Per-user and per-org throttling with graceful degradation.",
  },
];

function FeatureCard({ feature, index, isGridVisible }: { feature: Feature; index: number; isGridVisible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--glow-x", `${x}px`);
      card.style.setProperty("--glow-y", `${y}px`);
    };

    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const Icon = feature.icon;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-lg border border-border bg-card p-5 transition-all duration-300 ease-out hover:border-accent-primary/50 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_6px_20px_-4px] motion-safe:hover:shadow-accent-primary/15"
      style={{
        opacity: isGridVisible ? 1 : 0,
        transform: isGridVisible
          ? isHovered
            ? "translateY(-2px)"
            : "translateY(0)"
          : "translateY(12px)",
        transition: `opacity 0.5s ease-out ${index * 60}ms, transform 0.3s ease-out ${index * 60}ms, border-color 0.3s ease, box-shadow 0.3s ease`,
        // Default glow coordinates at center
        ["--glow-x" as string]: "50%",
        ["--glow-y" as string]: "50%",
      }}
    >
      {/* Cursor-following radial glow background overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background: `radial-gradient(180px circle at var(--glow-x) var(--glow-y), oklch(from var(--accent-primary) l c h / 0.1), transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Icon in bordered square */}
      <div className="relative z-10 mb-3 flex size-9 items-center justify-center rounded-md border border-border bg-background transition-colors duration-250 group-hover:border-accent-primary/40">
        <Icon className="size-4 text-muted-foreground transition-colors duration-250 group-hover:text-accent-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="mb-1 text-sm font-semibold text-foreground">{feature.title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export function Features() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section className="px-6 py-20" ref={ref}>
      <div className="mx-auto max-w-[1100px]">
        <FadeIn>
          <h2 className="mb-4 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Everything you need in production
          </h2>
          <p className="mx-auto mb-12 max-w-[480px] text-center text-sm text-muted-foreground sm:text-base">
            Eight capabilities, each independently deployable, tested, and
            monitored.
          </p>
        </FadeIn>

        {/* Dense grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={i}
              isGridVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
