"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { DotGrid } from "@/components/dot-grid";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { ServerCrash, RefreshCw, Home, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isDev = process.env.NODE_ENV === "development";

  useEffect(() => {
    // Log runtime error silently for inspection
    console.error("SentinelRAG Runtime Error:", error);
  }, [error]);

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Header Bar */}
      <Header />

      {/* Decorative Dot Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <DotGrid />
      </div>

      {/* Main Centered Error Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-24">
        <div className="max-w-[440px] w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
          {/* ServerCrash Icon Box */}
          <div className="flex justify-center">
            <div className="size-12 rounded-xl border border-border bg-card/60 backdrop-blur-xs flex items-center justify-center shadow-2xs">
              <ServerCrash className="size-6 text-muted-foreground" />
            </div>
          </div>

          {/* Heading & Subtext */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Something went wrong
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              An unexpected error occurred. You can try again or head back home.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => reset()}
              className="w-full sm:w-auto h-9 text-xs font-medium px-5 rounded-xl bg-accent-primary text-white hover:bg-accent-primary/90 flex items-center justify-center"
            >
              <RefreshCw className="size-3.5 mr-1.5" />
              Try Again
            </Button>

            <Button
              render={<Link href="/" />}
              nativeButton={false}
              variant="outline"
              className="w-full sm:w-auto h-9 text-xs font-medium px-5 rounded-xl border-border hover:bg-muted/50 flex items-center justify-center"
            >
              <Home className="size-3.5 mr-1.5" />
              Back to Home
            </Button>
          </div>

          {/* Dev-only Collapsible Stacktrace Section */}
          {isDev && (
            <div className="pt-4 border-t border-border/40 text-left">
              <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-2">
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2.5 rounded-xl border border-border/60 bg-muted/20 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  <span>Show error details</span>
                  <ChevronDown className={cn("size-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
                </CollapsibleTrigger>
                <CollapsibleContent className="p-3 rounded-xl border border-border/70 bg-muted/40 font-mono text-[11px] text-foreground leading-relaxed overflow-x-auto max-h-40">
                  <p className="font-semibold text-accent-primary mb-1">
                    {error.name || "Error"}: {error.message || "Unknown runtime exception"}
                  </p>
                  {error.stack && (
                    <pre className="text-[10px] text-muted-foreground whitespace-pre-wrap font-mono">
                      {error.stack}
                    </pre>
                  )}
                </CollapsibleContent>
              </Collapsible>
            </div>
          )}
        </div>
      </main>

      {/* Footer Line */}
      <footer className="relative z-10 py-6 text-center text-xs text-muted-foreground border-t border-border/40 bg-background/50 backdrop-blur-xs">
        <Link href="/" className="hover:text-foreground font-semibold transition-colors">
          SentinelRAG
        </Link>
        <span className="mx-1.5">·</span>
        <span>Zero-Trust Enterprise RAG</span>
      </footer>
    </div>
  );
}
