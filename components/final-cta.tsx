import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { MagneticButton } from "@/components/magnetic-button";

export function FinalCta() {
  return (
    <section className="border-t border-border bg-muted/30 px-6 py-24">
      <FadeIn>
        <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to see it in action?
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Try the live demo — no signup, no credit card.
          </p>
          <div className="mt-8">
            <MagneticButton>
              <Button
                size="lg"
                className="h-10 rounded-md bg-accent-primary text-white shadow-[0_0_20px_-4px] shadow-accent-primary/30 transition-all duration-300 hover:bg-accent-primary/90 hover:shadow-[0_0_30px_-2px] hover:shadow-accent-primary/50 hover:scale-[1.01]"
              >
                Try the Demo
              </Button>
            </MagneticButton>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
