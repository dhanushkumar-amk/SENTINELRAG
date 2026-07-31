"use client";

import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { FadeIn } from "@/components/fade-in";

const steps = [
  {
    number: 1,
    label: "Guardrail check on input",
    detail: "PII stripping, prompt injection detection, toxicity filtering",
  },
  {
    number: 2,
    label: "Retrieve from live data + memory",
    detail: "Hybrid search across vector store, knowledge graph, and user memory",
  },
  {
    number: 3,
    label: "Generate with citations",
    detail: "LLM generates answer with inline source references and confidence",
  },
  {
    number: 4,
    label: "Guardrail check on output",
    detail: "Hallucination detection, groundedness scoring, safety re-check",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <FadeIn>
          <h2 className="mb-14 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            How a query flows through the system
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <TooltipProvider>
            <div className="relative flex flex-col items-start gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-0">
              {/* Connecting separator line — desktop only */}
              <div className="pointer-events-none absolute left-0 right-0 top-5 hidden sm:block">
                <Separator orientation="horizontal" />
              </div>

              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative flex items-start gap-4 sm:flex-col sm:items-center sm:gap-3"
                  style={{ flex: "1 1 0%" }}
                >
                  {/* Number circle with tooltip */}
                  <Tooltip>
                    <TooltipTrigger
                      className="flex size-10 shrink-0 cursor-default items-center justify-center rounded-full border border-border bg-background text-sm font-semibold transition-colors duration-150 hover:border-foreground/30"
                    >
                      {step.number}
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      {step.detail}
                    </TooltipContent>
                  </Tooltip>

                  {/* Label */}
                  <p className="max-w-[180px] text-sm leading-snug text-muted-foreground sm:text-center">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </TooltipProvider>
        </FadeIn>
      </div>
    </section>
  );
}
