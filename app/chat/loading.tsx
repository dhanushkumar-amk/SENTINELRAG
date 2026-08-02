import { Header } from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";

export default function ChatLoading() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Navigation Header */}
      <Header />

      {/* Main Chat Layout Container */}
      <div className="flex-1 w-full flex pt-14">
        {/* Chat Message Area Skeleton */}
        <main className="flex-1 flex flex-col justify-between p-4 sm:p-6 max-w-4xl mx-auto space-y-6 w-full">
          {/* Chat Messages Skeleton Stack */}
          <div className="space-y-6 pt-4 flex-1">
            {/* Message 1: User (Right Aligned) */}
            <div className="flex justify-end">
              <div className="max-w-[75%] space-y-2">
                <Skeleton className="h-14 w-64 sm:w-80 rounded-2xl rounded-tr-sm bg-accent-primary/10" />
                <Skeleton className="h-3 w-16 ml-auto rounded-md" />
              </div>
            </div>

            {/* Message 2: Assistant (Left Aligned) */}
            <div className="flex justify-start items-start gap-3">
              <Skeleton className="size-8 rounded-full shrink-0" />
              <div className="max-w-[80%] space-y-2">
                <Skeleton className="h-24 w-72 sm:w-96 rounded-2xl rounded-tl-sm" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
            </div>

            {/* Message 3: User (Right Aligned) */}
            <div className="flex justify-end">
              <div className="max-w-[75%] space-y-2">
                <Skeleton className="h-10 w-48 sm:w-60 rounded-2xl rounded-tr-sm bg-accent-primary/10" />
                <Skeleton className="h-3 w-16 ml-auto rounded-md" />
              </div>
            </div>

            {/* Message 4: Assistant (Left Aligned) */}
            <div className="flex justify-start items-start gap-3">
              <Skeleton className="size-8 rounded-full shrink-0" />
              <div className="max-w-[80%] space-y-2">
                <Skeleton className="h-32 w-80 sm:w-[440px] rounded-2xl rounded-tl-sm" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
            </div>
          </div>

          {/* Bottom Chat Input Bar Skeleton */}
          <div className="pt-2">
            <div className="p-3 border border-border/80 bg-card rounded-2xl space-y-3 shadow-2xs">
              <Skeleton className="h-10 w-full rounded-xl" />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-md" />
                  <Skeleton className="h-6 w-20 rounded-md" />
                </div>
                <Skeleton className="h-8 w-20 rounded-lg" />
              </div>
            </div>
          </div>
        </main>

        {/* Persistent Memory Sidebar Skeleton (Desktop only, 300px) */}
        <aside className="hidden lg:block w-[300px] border-l border-border/80 p-4 space-y-4 bg-muted/20">
          <div className="flex items-center justify-between pb-3 border-b border-border/60">
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-6 w-12 rounded-full" />
          </div>

          <Skeleton className="h-8 w-full rounded-xl" />

          <div className="space-y-3 pt-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-3 border border-border/60 rounded-xl space-y-2 bg-card">
                <Skeleton className="h-4 w-3/4 rounded-md" />
                <Skeleton className="h-3 w-full rounded-md" />
                <Skeleton className="h-2 w-1/2 rounded-full" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
