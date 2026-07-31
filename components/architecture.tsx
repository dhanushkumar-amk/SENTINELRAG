import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

export function Architecture() {
  return (
    <section className="border-t border-border px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <FadeIn>
          <div className="group cursor-pointer rounded-xl border border-border p-8 transition-all duration-200 hover:border-foreground/20 hover:scale-[1.005] sm:p-10">
            <h2 className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">
              Built as independent microservices
            </h2>
            <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              RAG core, Memory, Guardrail, Ingestion, and Eval services each run
              independently — so you can scale, deploy, and test them in
              isolation. Swap any service without touching the rest of the stack.
            </p>
            <Button
              variant="outline"
              className="rounded-md transition-transform duration-150 hover:scale-[1.01]"
            >
              View Architecture
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
