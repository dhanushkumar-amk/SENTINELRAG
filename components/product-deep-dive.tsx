"use client";

import { BookOpen, Trash2, TrendingUp, Shield, Check, X } from "lucide-react";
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
import { FadeIn } from "@/components/fade-in";

/* ------------------------------------------------------------------ */
/* 1. Memory sidebar UI                                                */
/* ------------------------------------------------------------------ */

function MemorySidebar() {
  const memories = [
    { text: "User prefers concise answers", confidence: 0.94, decay: "14d" },
    { text: "Works on compliance team", confidence: 0.87, decay: "9d" },
    { text: "Reviewed v2.1 policy last week", confidence: 0.61, decay: "3d" },
    { text: "Uses dark mode", confidence: 0.42, decay: "1d" },
  ];

  return (
    <Card className="rounded-xl">
      <div className="border-b border-border px-5 py-3">
        <span className="text-xs font-medium">User Memory</span>
        <span className="ml-2 text-xs text-muted-foreground">
          4 active entries
        </span>
      </div>
      <CardContent className="pt-2">
        <ItemGroup>
          {memories.map((m) => (
            <Item key={m.text} variant="outline" size="xs" className="rounded-lg">
              <ItemMedia variant="icon">
                <BookOpen className="size-3.5 text-muted-foreground" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-xs">{m.text}</ItemTitle>
                <ItemDescription className="text-[11px]">
                  Confidence: {m.confidence} · Decays in {m.decay}
                </ItemDescription>
              </ItemContent>
              <Trash2 className="size-3 shrink-0 text-muted-foreground/40" />
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Eval score mini chart (pure CSS — no recharts dependency)        */
/* ------------------------------------------------------------------ */

function EvalChart() {
  const commits = [
    { label: "c1a2b", faith: 0.88, relev: 0.82 },
    { label: "d3e4f", faith: 0.91, relev: 0.85 },
    { label: "f5g6h", faith: 0.87, relev: 0.89 },
    { label: "h7i8j", faith: 0.93, relev: 0.9 },
    { label: "j9k0l", faith: 0.95, relev: 0.92 },
    { label: "l1m2n", faith: 0.94, relev: 0.91 },
  ];

  return (
    <Card className="rounded-xl">
      <div className="border-b border-border px-5 py-3">
        <span className="text-xs font-medium">Eval Scores</span>
        <span className="ml-2 text-xs text-muted-foreground">
          Last 6 commits
        </span>
      </div>
      <CardContent>
        {/* Mini bar chart */}
        <div className="flex items-end gap-2 pt-2" style={{ height: 120 }}>
          {commits.map((c) => (
            <div key={c.label} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex w-full gap-0.5">
                <div
                  className="flex-1 rounded-t-sm bg-accent-primary/70"
                  style={{ height: `${c.faith * 100}px` }}
                />
                <div
                  className="flex-1 rounded-t-sm bg-accent-primary/25"
                  style={{ height: `${c.relev * 100}px` }}
                />
              </div>
              <span className="text-[9px] text-muted-foreground font-mono">
                {c.label.slice(0, 3)}
              </span>
            </div>
          ))}
        </div>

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
            <span className="text-[10px] text-accent-success font-medium">
              All passing
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Guardrail block/pass example                                     */
/* ------------------------------------------------------------------ */

function GuardrailExample() {
  return (
    <Card className="rounded-xl">
      <div className="border-b border-border px-5 py-3">
        <span className="text-xs font-medium">Guardrail Results</span>
      </div>
      <CardContent className="space-y-2.5">
        {/* Pass states — accent-success */}
        <div className="flex items-center gap-2.5 rounded-lg border border-accent-success/20 bg-accent-success/5 px-3.5 py-2.5 text-xs">
          <Check className="size-3.5 text-accent-success" />
          <span className="font-medium">Input safety check</span>
          <Badge className="ml-auto bg-accent-success/15 text-accent-success text-[10px] border-0">
            passed
          </Badge>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-accent-success/20 bg-accent-success/5 px-3.5 py-2.5 text-xs">
          <Check className="size-3.5 text-accent-success" />
          <span className="font-medium">Output grounding</span>
          <Badge className="ml-auto bg-accent-success/15 text-accent-success text-[10px] border-0">
            grounded
          </Badge>
        </div>

        {/* Block state — neutral gray/black */}
        <div className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 text-xs">
          <X className="size-3.5 text-muted-foreground" />
          <span className="font-medium text-muted-foreground">
            PII detected in output
          </span>
          <Badge variant="secondary" className="ml-auto text-[10px]">
            blocked
          </Badge>
        </div>

        {/* Summary */}
        <div className="flex items-center gap-2 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
          <Shield className="size-3 text-muted-foreground" />
          2 of 3 checks passed · response was redacted before delivery
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Section data                                                        */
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

/* ------------------------------------------------------------------ */
/* Export                                                               */
/* ------------------------------------------------------------------ */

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
                  <h3
                    className="text-xl font-bold tracking-tight sm:text-2xl"
                  >
                    {section.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {section.description}
                  </p>
                </div>

                {/* Visual */}
                <div className="w-full flex-1 md:max-w-[520px]">
                  {section.visual}
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
