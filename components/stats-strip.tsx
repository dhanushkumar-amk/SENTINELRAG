import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/fade-in";

const stats = [
  { value: "300+", label: "Eval test cases", accent: false },
  { value: "5", label: "Independent services", accent: false },
  { value: "<80ms", label: "Retrieval latency", accent: true },
  { value: "100%", label: "Guardrail coverage", accent: false },
];

export function StatsStrip() {
  return (
    <section className="px-6 py-14">
      <FadeIn>
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-y-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && (
                <Separator
                  orientation="vertical"
                  className="mx-8 hidden h-10 sm:block"
                />
              )}
              <div className="flex min-w-[120px] flex-col items-center px-4 text-center">
                <span
                  className={`text-3xl font-bold tracking-tight sm:text-4xl ${
                    stat.accent ? "text-accent-primary" : ""
                  }`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
