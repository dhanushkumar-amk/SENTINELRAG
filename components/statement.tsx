import { FadeIn } from "@/components/fade-in";

export function Statement() {
  return (
    <section className="bg-muted/30 px-6 py-28 sm:py-32">
      <FadeIn>
        <div className="mx-auto max-w-[800px] text-center">
          <p
            className="tracking-[-0.02em]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 650, lineHeight: 1.15 }}
          >
            It&apos;s not about better answers.
          </p>
          <p
            className="mt-3 text-accent-primary tracking-[-0.02em]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 650, lineHeight: 1.15 }}
          >
            It&apos;s about answers you can trust.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
