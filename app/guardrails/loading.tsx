import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function GuardrailsLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8 animate-in fade-in duration-300">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="space-y-2">
            <Skeleton className="h-8 w-44 rounded-lg" />
            <Skeleton className="h-4 w-72 rounded-md" />
          </div>
          <Skeleton className="h-8 w-36 rounded-xl" />
        </div>

        {/* 3 Summary Stat Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="p-5 space-y-3 border border-border/80 bg-card rounded-2xl">
              <Skeleton className="h-3.5 w-28 rounded-md" />
              <Skeleton className="h-8 w-32 rounded-lg" />
              <Skeleton className="h-3.5 w-36 rounded-md" />
            </Card>
          ))}
        </div>

        {/* Filter Row Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Skeleton className="h-9 w-72 rounded-xl" />
          <Skeleton className="h-9 w-36 rounded-xl" />
        </div>

        {/* Guardrail Log Table Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <Skeleton className="h-5 w-48 rounded-md" />
          <div className="space-y-3">
            {[...Array(10)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-lg" />
            ))}
          </div>
        </Card>

        {/* Red Team Test Suite Card Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-3.5 w-80 rounded-md" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-xl" />
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
