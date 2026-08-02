import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function LiveFeedLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-6 animate-in fade-in duration-300">
        {/* Page Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="space-y-2">
            <Skeleton className="h-8 w-40 rounded-lg" />
            <Skeleton className="h-4 w-80 rounded-md" />
          </div>
          <Skeleton className="h-8 w-36 rounded-xl" />
        </div>

        {/* Worker Status Card Skeleton */}
        <Card className="p-5 border border-border/80 bg-card rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-4 w-28 rounded-md" />
            </div>
            <div className="flex items-center gap-4">
              <Skeleton className="h-7 w-28 rounded-lg" />
              <Skeleton className="h-7 w-24 rounded-lg" />
              <Skeleton className="h-7 w-24 rounded-lg" />
            </div>
          </div>
        </Card>

        {/* Source Filter Tabs Skeleton */}
        <Skeleton className="h-9 w-80 rounded-xl" />

        {/* Ingested Items List Skeleton (8 Rows) */}
        <div className="space-y-3">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="p-4 border border-border/70 bg-card rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-20 rounded-md" />
                  {i % 3 === 0 && <Skeleton className="h-5 w-12 rounded-md" />}
                </div>
                <Skeleton className="h-4 w-16 rounded-md" />
              </div>
              <Skeleton className="h-5 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
