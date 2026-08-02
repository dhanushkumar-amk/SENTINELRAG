import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function ArchitectureLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8 animate-in fade-in duration-300">
        {/* Header Block Skeleton */}
        <div className="border-b border-border/60 pb-5 space-y-2">
          <Skeleton className="h-8 w-56 rounded-lg" />
          <Skeleton className="h-4 w-96 rounded-md" />
        </div>

        {/* 4 Architecture Layer Cards Skeleton */}
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6 border border-border/80 bg-card rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-48 rounded-md" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <Skeleton className="h-4 w-full rounded-md" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[...Array(4)].map((_, j) => (
                  <Skeleton key={j} className="h-10 w-full rounded-xl" />
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Interactive Flow Tabs Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-6">
          <Skeleton className="h-9 w-80 rounded-xl" />
          <div className="space-y-3 pt-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="size-6 rounded-full shrink-0" />
                <Skeleton className="h-4 w-full rounded-md" />
              </div>
            ))}
          </div>
        </Card>

        {/* Accordion Specification List Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-3">
          <Skeleton className="h-6 w-60 rounded-md" />
          <div className="space-y-2.5 pt-2">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
