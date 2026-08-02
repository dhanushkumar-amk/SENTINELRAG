import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function SettingsLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8 animate-in fade-in duration-300">
        {/* Header Skeleton */}
        <div className="border-b border-border/60 pb-5 space-y-2">
          <Skeleton className="h-8 w-36 rounded-lg" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>

        {/* Tabs Bar Skeleton */}
        <Skeleton className="h-10 w-96 rounded-xl" />

        {/* Profile Card Skeleton */}
        <Card className="p-6 border border-border/80 bg-card rounded-2xl space-y-6">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-32 rounded-md" />
            <Skeleton className="h-3.5 w-60 rounded-md" />
          </div>

          <div className="flex items-center gap-5">
            <Skeleton className="size-20 rounded-full shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-36 rounded-md" />
              <Skeleton className="h-3.5 w-48 rounded-md" />
            </div>
          </div>

          <div className="space-y-4 max-w-md pt-2">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-9 w-full rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-9 w-full rounded-xl" />
            </div>
            <Skeleton className="h-9 w-28 rounded-xl" />
          </div>
        </Card>
      </main>
    </div>
  );
}
