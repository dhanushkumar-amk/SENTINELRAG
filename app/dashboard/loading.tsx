import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8 animate-in fade-in duration-300">
        {/* Page Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="space-y-2">
            <Skeleton className="h-8 w-44 rounded-lg" />
            <Skeleton className="h-4 w-72 rounded-md" />
          </div>
          <Skeleton className="h-8 w-36 rounded-xl" />
        </div>

        {/* 1. Stat Cards Row (4 Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-5 space-y-3 border border-border/80 bg-card rounded-2xl">
              <Skeleton className="h-3.5 w-24 rounded-md" />
              <Skeleton className="h-8 w-28 rounded-lg" />
              <Skeleton className="h-3.5 w-32 rounded-md" />
            </Card>
          ))}
        </div>

        {/* 2. Main Eval Score Trend Chart Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton className="h-5 w-40 rounded-md" />
              <Skeleton className="h-3.5 w-60 rounded-md" />
            </div>
            <Skeleton className="h-8 w-48 rounded-xl" />
          </div>
          <Skeleton className="h-[280px] w-full rounded-xl" />
        </Card>

        {/* 3. Two Secondary Charts Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-3">
            <Skeleton className="h-5 w-40 rounded-md" />
            <Skeleton className="h-3.5 w-56 rounded-md" />
            <Skeleton className="h-[180px] w-full rounded-xl pt-2" />
          </Card>
          <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-3">
            <Skeleton className="h-5 w-40 rounded-md" />
            <Skeleton className="h-3.5 w-56 rounded-md" />
            <Skeleton className="h-[180px] w-full rounded-xl pt-2" />
          </Card>
        </div>

        {/* 4. System Health Row Skeleton (5 Cards) */}
        <div className="space-y-3">
          <Skeleton className="h-4 w-32 rounded-md" />
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="p-3.5 space-y-2 border border-border/80 bg-card rounded-xl">
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </Card>
            ))}
          </div>
        </div>

        {/* 5. Recent Evaluation Runs Table Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <Skeleton className="h-5 w-48 rounded-md" />
          <div className="space-y-3">
            {[...Array(7)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-lg" />
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
