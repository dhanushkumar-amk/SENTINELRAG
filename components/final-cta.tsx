import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

export function FinalCta() {
  return (
    <section className="bg-muted/30 border-t border-border px-6 py-24">
      <FadeIn>
        <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to see it in action?
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Try the live demo — no signup, no credit card.
          </p>
          <Button
            size="lg"
            className="mt-8 h-10 rounded-md bg-accent-primary text-white transition-transform duration-150 hover:bg-accent-primary/90 hover:scale-[1.01]"
          >
            Try the Demo
          </Button>
        </div>
      </FadeIn>
    </section>
  );
}
