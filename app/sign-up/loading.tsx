import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function SignUpLoading() {
  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border border-border/80 bg-card rounded-2xl space-y-6 shadow-2xs animate-in fade-in duration-300">
        <div className="space-y-2 text-center">
          <Skeleton className="h-7 w-40 mx-auto rounded-md" />
          <Skeleton className="h-4 w-64 mx-auto rounded-md" />
        </div>

        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-20 rounded-md" />
            <Skeleton className="h-9 w-full rounded-xl" />
          </div>

          <div className="space-y-1.5">
            <Skeleton className="h-4 w-16 rounded-md" />
            <Skeleton className="h-9 w-full rounded-xl" />
          </div>

          <div className="space-y-1.5">
            <Skeleton className="h-4 w-20 rounded-md" />
            <Skeleton className="h-9 w-full rounded-xl" />
          </div>

          <Skeleton className="h-9 w-full rounded-xl pt-1" />
        </div>

        <div className="text-center pt-2">
          <Skeleton className="h-3.5 w-48 mx-auto rounded-md" />
        </div>
      </Card>
    </div>
  );
}
