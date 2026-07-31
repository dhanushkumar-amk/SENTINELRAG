import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        {/* Left */}
        <div>
          <p className="text-sm font-semibold">SentinelRAG</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Agentic RAG with live data, memory, and guardrails.
          </p>
        </div>

        {/* Right — links */}
        <nav className="flex items-center gap-5">
          <Link
            href="#"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            GitHub
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Architecture Docs
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Portfolio
          </Link>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-[1100px] px-6 py-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SentinelRAG. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
