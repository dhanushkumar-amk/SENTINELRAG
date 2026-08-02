import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function EvalsLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-6 animate-in fade-in duration-300">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="space-y-2">
            <Skeleton className="h-8 w-52 rounded-lg" />
            <Skeleton className="h-4 w-96 rounded-md" />
          </div>
          <Skeleton className="h-8 w-36 rounded-xl" />
        </div>

        {/* Filter Row Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex gap-3">
            <Skeleton className="h-9 w-36 rounded-xl" />
            <Skeleton className="h-9 w-40 rounded-xl" />
          </div>
          <Skeleton className="h-4 w-36 rounded-md" />
        </div>

        {/* Eval Runs Table Skeleton with Checkbox Square */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <div className="space-y-3">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="size-4 rounded-md shrink-0" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            ))}
          </div>

          {/* Skeleton Pagination Bar */}
          <div className="pt-2 flex items-center justify-between">
            <Skeleton className="h-4 w-24 rounded-md" />
            <div className="flex gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="size-8 rounded-lg" />
              ))}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
