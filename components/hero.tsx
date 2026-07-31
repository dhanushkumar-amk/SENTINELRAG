import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/fade-in";

export function Hero() {
  return (
    <section className="px-6 pb-16 pt-20">
      <div className="h-14" />

      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        <FadeIn>
          {/* Badge */}
          <div className="mb-6 flex justify-center">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
              Now evaluating 300+ test cases in CI
            </Badge>
          </div>

          {/* Headline — one word in accent */}
          <h1
            className="mx-auto max-w-[800px] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontWeight: 650, lineHeight: 1.05 }}
          >
            See what your AI actually{" "}
            <span className="text-accent-primary">knows</span>.
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-5 max-w-[520px] text-lg leading-[1.6] text-muted-foreground">
            Retrieval-augmented generation with live data, persistent memory, and
            a guardrail agent — evaluated before every deploy.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button
              size="lg"
              className="h-10 rounded-md bg-accent-primary text-white transition-transform duration-150 hover:bg-accent-primary/90 hover:scale-[1.01]"
            >
              Try the Demo
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-10 rounded-md border-foreground/20 transition-transform duration-150 hover:scale-[1.01]"
            >
              View Architecture
            </Button>
          </div>
        </FadeIn>

        {/* Chat UI mockup — recreation of /chat page */}
        <FadeIn delay={200} className="mt-14 w-full">
          <div className="mx-auto max-w-[720px] overflow-hidden rounded-xl border border-border bg-card text-left">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-accent-success" />
                <span className="text-xs font-medium">SentinelRAG Chat</span>
              </div>
              <span className="text-xs text-muted-foreground">v2.3 · 3 sources connected</span>
            </div>

            {/* Chat messages */}
            <div className="space-y-5 px-5 py-5">
              {/* User message */}
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-lg rounded-br-sm bg-muted px-4 py-2.5 text-sm">
                  What changed in the v2.3 compliance policy?
                </div>
              </div>

              {/* AI response */}
              <div className="flex justify-start">
                <div className="max-w-[85%] space-y-3">
                  <div className="rounded-lg rounded-bl-sm border border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                    The v2.3 compliance policy introduces three key changes:
                    mandatory encryption at rest for all PII fields, a 90-day
                    data retention ceiling for audit logs, and quarterly
                    third-party penetration testing.
                  </div>

                  {/* Metadata row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-md bg-accent-success/10 px-2 py-0.5 text-xs font-medium text-accent-success">
                      ✓ High confidence
                    </span>
                    <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                      compliance-policy-v2.3.pdf
                    </span>
                    <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                      internal-memo-2024-03.md
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input bar */}
            <div className="border-t border-border px-5 py-3">
              <div className="flex items-center rounded-lg border border-border px-3 py-2">
                <span className="flex-1 text-sm text-muted-foreground/50">Ask a follow-up…</span>
                <div className="size-6 rounded-md bg-accent-primary/10 flex items-center justify-center">
                  <svg className="size-3.5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="h-16" />
        </FadeIn>
      </div>
    </section>
  );
}
