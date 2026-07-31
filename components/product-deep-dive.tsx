"use client";

import { useState, useEffect, useRef } from "react";
import { BookOpen, X as XIcon, TrendingUp, Shield, Check, ChevronDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemGroup,
} from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { FadeIn } from "@/components/fade-in";
import { useInView } from "@/hooks/use-in-view";
import { ParallaxCard } from "@/components/parallax-card";

/* ------------------------------------------------------------------ */
/* 1. Memory sidebar — interactive                                     */
/* ------------------------------------------------------------------ */

const activeMemories = [
  { text: "User prefers concise answers", confidence: 0.94, decay: "14d", urgent: false },
  { text: "Works on compliance team", confidence: 0.87, decay: "9d", urgent: false },
  { text: "Reviewed v2.1 policy last week", confidence: 0.61, decay: "3d", urgent: false },
  { text: "Uses dark mode", confidence: 0.42, decay: "1d", urgent: true },
];

const decayedMemories = [
  { text: "Asked about onboarding flow", confidence: 0.08, decay: "expired", urgent: false },
  { text: "Mentioned Q3 deadline", confidence: 0.04, decay: "expired", urgent: false },
];

function MemorySidebar() {
  const [tab, setTab] = useState<"active" | "decayed">("active");
  const { ref, isVisible } = useInView(0.2);
  const memories = tab === "active" ? activeMemories : decayedMemories;

  return (
    <Card className="rounded-xl" ref={ref}>
      <div className="border-b border-border px-5 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTab("active")}
            className={`text-xs font-medium transition-colors ${
              tab === "active" ? "text-accent-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setTab("decayed")}
            className={`text-xs font-medium transition-colors ${
              tab === "decayed" ? "text-accent-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Decayed
          </button>
          <span className="ml-auto text-[10px] text-muted-foreground">
            {memories.length} entries
          </span>
        </div>
      </div>
      <CardContent className="pt-2">
        <ItemGroup>
          {memories.map((m, i) => (
            <div key={m.text}>
              <Item
                variant="outline"
                size="xs"
                className="group/mem cursor-default rounded-lg transition-colors hover:bg-muted/50"
              >
                <ItemMedia variant="icon">
                  <BookOpen className="size-3.5 text-muted-foreground" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="text-xs">{m.text}</ItemTitle>
                  <ItemDescription
                    className={`text-[11px] ${
                      m.urgent ? "animate-pulse" : ""
                    }`}
                  >
                    Confidence: {m.confidence} · Decays in {m.decay}
                  </ItemDescription>
                </ItemContent>
                <XIcon className="size-3 shrink-0 text-muted-foreground/0 transition-all group-hover/mem:text-muted-foreground/60" />
              </Item>
              {/* Confidence bar — animates width on scroll */}
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent-primary/50 transition-all duration-600 ease-out"
                  style={{
                    width: isVisible ? `${m.confidence * 100}%` : "0%",
                    transitionDelay: `${i * 100}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Eval chart — interactive with hover highlights                   */
/* ------------------------------------------------------------------ */

const commits = [
  { label: "c1a2b", faith: 0.88, relev: 0.82 },
  { label: "d3e4f", faith: 0.91, relev: 0.85 },
  { label: "f5g6h", faith: 0.87, relev: 0.89 },
  { label: "h7i8j", faith: 0.93, relev: 0.90 },
  { label: "j9k0l", faith: 0.95, relev: 0.92 },
  { label: "l1m2n", faith: 0.94, relev: 0.91 },
];

function EvalChart() {
  const [hovered, setHovered] = useState<string | null>(null);
  const { ref, isVisible } = useInView(0.2);

  return (
    <Card className="rounded-xl" ref={ref}>
      <div className="border-b border-border px-5 py-3">
        <span className="text-xs font-medium">Eval Scores</span>
        <span className="ml-2 text-xs text-muted-foreground">
          Last 6 commits
        </span>
      </div>
      <CardContent>
        <TooltipProvider>
          {/* Bar chart */}
          <div className="flex items-end gap-2 pt-2" style={{ height: 120 }}>
            {commits.map((c) => {
              const isActive = hovered === c.label;
              const isDimmed = hovered !== null && !isActive;
              return (
                <Tooltip key={c.label}>
                  <TooltipTrigger
                    className="flex flex-1 cursor-default flex-col items-center gap-1"
                    onMouseEnter={() => setHovered(c.label)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <div className="flex w-full gap-0.5">
                      <div
                        className={`flex-1 rounded-t-sm transition-all duration-500 ease-out ${
                          isDimmed ? "bg-accent-primary/20" : "bg-accent-primary/70"
                        } ${isActive ? "ring-1 ring-accent-primary/40" : ""}`}
                        style={{
                          height: isVisible ? `${c.faith * 100}px` : "0px",
                          transitionDelay: isVisible ? "0ms" : "0ms",
                        }}
                      />
                      <div
                        className={`flex-1 rounded-t-sm transition-all duration-500 ease-out ${
                          isDimmed ? "bg-accent-primary/8" : "bg-accent-primary/25"
                        }`}
                        style={{
                          height: isVisible ? `${c.relev * 100}px` : "0px",
                        }}
                      />
                    </div>
                    <span
                      className={`font-mono text-[9px] transition-colors ${
                        isActive
                          ? "text-accent-primary font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      {c.label.slice(0, 3)}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span className="font-mono text-[11px]">
                      {c.label} — Faith: {c.faith} · Relev: {c.relev}
                    </span>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>

        {/* Legend */}
        <div className="mt-3 flex items-center gap-4 border-t border-border pt-3">
          <div className="flex items-center gap-1.5">
            <div className="size-2 rounded-sm bg-accent-primary/70" />
            <span className="text-[10px] text-muted-foreground">Faithfulness</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-2 rounded-sm bg-accent-primary/25" />
            <span className="text-[10px] text-muted-foreground">Relevance</span>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <TrendingUp className="size-3 text-accent-success" />
            <span
              className="text-[10px] font-medium text-accent-success"
              style={{ animation: "pulse-subtle 2s ease-in-out infinite" }}
            >
              All passing
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Guardrail example — sequential animate-in + expandable details   */
/* ------------------------------------------------------------------ */

const guardrailChecks = [
  { label: "Input safety check", status: "passed" as const, badge: "passed" },
  { label: "Output grounding", status: "passed" as const, badge: "grounded" },
  { label: "PII detected in output", status: "blocked" as const, badge: "blocked" },
];

function GuardrailExample() {
  const { ref, isVisible } = useInView(0.25);
  const [visibleCount, setVisibleCount] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    // Stagger each check 150ms apart
    guardrailChecks.forEach((_, i) => {
      timerRef.current = setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, i + 1));
        // Show summary after all 3 checks
        if (i === guardrailChecks.length - 1) {
          setTimeout(() => setShowSummary(true), 200);
        }
      }, i * 150);
    });
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isVisible]);

  return (
    <Card className="rounded-xl" ref={ref}>
      <div className="border-b border-border px-5 py-3">
        <span className="text-xs font-medium">Guardrail Results</span>
      </div>
      <CardContent className="space-y-2.5">
        {guardrailChecks.map((check, i) => {
          const isPassed = check.status === "passed";
          const isShown = i < visibleCount;

          return (
            <div key={check.label}>
              <div
                className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs transition-all duration-300 ${
                  isShown
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0"
                } ${
                  isPassed
                    ? "border border-accent-success/20 bg-accent-success/5"
                    : "border border-border bg-muted/50"
                }`}
              >
                {isPassed ? (
                  <Check className="size-3.5 text-accent-success" />
                ) : (
                  <XIcon className="size-3.5 text-muted-foreground" />
                )}
                <span
                  className={`font-medium ${
                    isPassed ? "" : "text-muted-foreground"
                  } ${!isPassed ? "font-semibold" : ""}`}
                >
                  {check.label}
                </span>
                {isPassed ? (
                  <Badge className="ml-auto border-0 bg-accent-success/15 text-[10px] text-accent-success">
                    {check.badge}
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="ml-auto text-[10px]">
                    {check.badge}
                  </Badge>
                )}
              </div>

              {/* Expandable details for blocked row */}
              {!isPassed && isShown && (
                <Collapsible className="mt-1">
                  <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-1 px-3.5 py-1 text-[11px] text-muted-foreground hover:text-foreground">
                    <ChevronDown className="size-3 transition-transform in-data-panel-open:rotate-180" />
                    Show details
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3.5 pb-2">
                    <p className="rounded-md bg-muted/50 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      Detected structured PII pattern matching SSN format
                      (XXX-XX-XXXX) in draft response paragraph 2. Response was
                      redacted and regenerated with PII exclusion constraint.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </div>
          );
        })}

        {/* Summary — fades in after all checks */}
        <div
          className={`flex items-center gap-2 border-t border-border pt-2.5 text-[11px] text-muted-foreground transition-all duration-500 ${
            showSummary ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
          }`}
        >
          <Shield className="size-3 text-muted-foreground" />
          2 of 3 checks passed · response was redacted before delivery
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Section data + Export                                                */
/* ------------------------------------------------------------------ */

const sections = [
  {
    title: "Never lose context",
    description:
      "Every user interaction builds a persistent memory profile with confidence scores that decay over time — important context stays, stale information fades.",
    visual: <MemorySidebar />,
  },
  {
    title: "Nothing ships broken",
    description:
      "Faithfulness, relevance, and safety metrics are evaluated on every commit. If scores regress past threshold, the deploy gate stays closed.",
    visual: <EvalChart />,
  },
  {
    title: "Every answer, checked",
    description:
      "A dedicated guardrail agent inspects every input and output for PII, hallucination, and toxicity before anything reaches the user.",
    visual: <GuardrailExample />,
  },
];

export function ProductDeepDive() {
  return (
    <section className="bg-muted/30 px-6 py-20">
      <div className="mx-auto max-w-[1100px] space-y-24 sm:space-y-32">
        {sections.map((section, i) => {
          const reversed = i % 2 === 1;
          return (
            <FadeIn key={section.title}>
              <div
                className={`flex flex-col items-center gap-10 sm:gap-14 md:flex-row md:items-start ${
                  reversed ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Text */}
                <div className="flex-1 space-y-4 md:max-w-[400px] md:pt-6">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {section.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {section.description}
                  </p>
                </div>

                {/* Visual */}
                <div className="w-full flex-1 md:max-w-[520px]">
                  <ParallaxCard>{section.visual}</ParallaxCard>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
