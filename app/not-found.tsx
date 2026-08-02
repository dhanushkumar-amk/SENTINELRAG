"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { DotGrid } from "@/components/dot-grid";
import { MagneticButton } from "@/components/magnetic-button";
import { Home, MessageSquare, Compass } from "lucide-react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Inline Animation Styles for Quiet Float */}
      <style jsx global>{`
        @keyframes quietFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-quiet-float {
          animation: quietFloat 3s ease-in-out infinite;
        }
      `}</style>

      {/* Top Header */}
      <Header />

      {/* Interactive Dot Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <DotGrid />
      </div>

      {/* Main Centered Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-24">
        <div className="max-w-[440px] w-full text-center space-y-6">
          {/* 1. Compass Icon Box Above 404 */}
          <div className="flex justify-center">
            <div
              className={`group size-12 rounded-xl border border-border bg-card/60 backdrop-blur-xs flex items-center justify-center cursor-pointer transition-all duration-300 shadow-2xs ${
                !prefersReducedMotion ? "animate-quiet-float" : ""
              }`}
            >
              <Compass className="size-6 text-muted-foreground group-hover:text-accent-primary transition-all duration-1000 ease-in-out group-hover:rotate-[360deg]" />
            </div>
          </div>

          {/* 2. Large "404" Text with Reveal on Mount */}
          <div
            className="transition-all duration-500 ease-out"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "scale(1)" : "scale(0.95)",
              transitionDelay: prefersReducedMotion ? "0ms" : "50ms",
            }}
          >
            <h1
              className="text-8xl sm:text-9xl font-extrabold tracking-tighter text-accent-primary select-none"
              style={{ lineHeight: 0.9 }}
            >
              404
            </h1>
          </div>

          {/* 3. Heading & Subtext with Staggered Cascading Reveal */}
          <div
            className="space-y-2 transition-all duration-500 ease-out"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(8px)",
              transitionDelay: prefersReducedMotion ? "0ms" : "150ms",
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              This page doesn&apos;t exist
            </h2>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              The page you&apos;re looking for might have been moved, renamed, or never existed.
            </p>
          </div>

          {/* 4. Action Buttons with Magnetic Primary CTA */}
          <div
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 transition-all duration-500 ease-out"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(8px)",
              transitionDelay: prefersReducedMotion ? "0ms" : "250ms",
            }}
          >
            {/* Primary CTA with Magnetic Effect */}
            <MagneticButton>
              <Button
                render={<Link href="/" />}
                nativeButton={false}
                className="w-full sm:w-auto h-9 text-xs font-medium px-5 rounded-xl bg-accent-primary text-white hover:bg-accent-primary/90 hover:shadow-md hover:shadow-accent-primary/20 transition-all flex items-center justify-center"
              >
                <Home className="size-3.5 mr-1.5" />
                Back to Home
              </Button>
            </MagneticButton>

            {/* Secondary CTA */}
            <Button
              render={<Link href="/chat" />}
              nativeButton={false}
              variant="outline"
              className="w-full sm:w-auto h-9 text-xs font-medium px-5 rounded-xl border-border hover:bg-muted/50 flex items-center justify-center"
            >
              <MessageSquare className="size-3.5 mr-1.5" />
              Go to Chat
            </Button>
          </div>
        </div>
      </main>

      {/* Small Footer Branding Line */}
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
