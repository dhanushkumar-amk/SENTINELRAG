"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b border-border transition-colors duration-200 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md"
          : "bg-background/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between px-6">
        {/* Wordmark */}
        <Link href="/" className="text-base font-bold tracking-tight">
          SentinelRAG
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {/* Nav links — hidden on mobile */}
          <nav className="mr-2 hidden items-center gap-1 sm:flex">
            <Link
              href="#"
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-accent-primary"
            >
              Docs
            </Link>
            <Link
              href="#"
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-accent-primary"
            >
              GitHub
            </Link>
          </nav>

          <ThemeToggle />

          <Button size="sm" className="ml-1 rounded-md bg-accent-primary text-white hover:bg-accent-primary/90">
            Try Demo
          </Button>
        </div>
      </div>
    </header>
  );
}
