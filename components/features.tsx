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

const features = [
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

export function Features() {
  return (
    <section className="px-6 py-20">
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
            <FadeIn key={feature.title} delay={i * 50}>
              <div className="group rounded-lg border border-border p-5 transition-all duration-200 hover:border-accent-primary/40 hover:shadow-[0_0_20px_-4px] hover:shadow-accent-primary/10">
                <div className="mb-3 flex size-9 items-center justify-center rounded-md border border-border transition-colors duration-200 group-hover:border-accent-primary/30">
                  <feature.icon className="size-4 text-muted-foreground transition-colors duration-200 group-hover:text-accent-primary" />
                </div>
                <h3 className="mb-1 text-sm font-semibold">{feature.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
