import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";

export default function GlobalLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Header */}
      <Header />

      {/* Main Skeleton Container */}
      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8 animate-in fade-in duration-300">
        {/* Header Skeleton */}
        <div className="space-y-2 border-b border-border/60 pb-5">
          <Skeleton className="h-8 w-48 rounded-lg" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>

        {/* Top Cards Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="p-5 border border-border/80 bg-card rounded-2xl space-y-3">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-8 w-32 rounded-lg" />
              <Skeleton className="h-3.5 w-28 rounded-md" />
            </div>
          ))}
        </div>

        {/* Content Block Skeleton */}
        <div className="p-6 border border-border/80 bg-card rounded-2xl space-y-4">
          <Skeleton className="h-6 w-56 rounded-md" />
          <div className="space-y-3 pt-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
