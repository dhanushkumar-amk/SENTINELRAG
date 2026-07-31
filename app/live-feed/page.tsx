"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Rss,
  GitBranch,
  MessageCircle,
  MessageSquare,
  RefreshCw,
  AlertCircle,
  GitMerge,
  Clock,
  Sparkles,
  Database,
  Layers,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- TYPES ---

type SourceType = "RSS Feed" | "GitHub" | "Reddit";

interface LiveFeedItem {
  id: string;
  source: SourceType;
  title: string;
  preview: string;
  paragraphs: string[];
  time: string;
  timestamp: string;
  isNew?: boolean;
  conflictBadge?: "Merged duplicate" | "Flagged: conflicting info";
  conflictTooltip?: string;
  citedQuestions: string[];
  dimensions: number;
  collection: string;
}

// --- FAKE INGESTED ITEMS ---

const INGESTED_ITEMS: LiveFeedItem[] = [
  {
    id: "feed-1",
    source: "RSS Feed",
    title: "Compliance Policy v2.4 Security Patch Advisory",
    preview:
      "Mandatory update enforcing automated audit logging for all RAG retrieval pipelines and reducing PII retention limits.",
    paragraphs: [
      "The v2.4 compliance patch introduces mandatory real-time guardrail evaluations across all multi-tenant RAG retrieval pipelines. Data retention windows for non-aggregated session telemetry are strictly capped at 30 days.",
      "Additionally, all vector database connection endpoints must enforce TLS 1.3 encryption with automated certificate rotation every 90 days. System logs undergo scrubbing prior to disk persistence.",
    ],
    time: "2m ago",
    timestamp: "July 31, 2026 at 10:22 AM",
    isNew: true,
    conflictBadge: "Merged duplicate",
    conflictTooltip:
      "This item was merged with an earlier RSS feed entry from official policy documentation.",
    citedQuestions: [
      "What changed in the v2.3 and v2.4 compliance policy?",
      "Does Section 4.2 affect PII retention limits?",
    ],
    dimensions: 1536,
    collection: "live-docs",
  },
  {
    id: "feed-2",
    source: "GitHub",
    title: "PR #412: Automated PII Masking in Vector Ingestion Pipeline",
    preview:
      "Adds regex and NER-based PII scrubbing before generating dense embeddings for document chunks.",
    paragraphs: [
      "This pull request integrates a dual-pass PII masking module into the document ingestion worker. The first pass applies high-confidence regular expressions for SSNs, email addresses, and phone numbers.",
      "The second pass utilizes a lightweight Named Entity Recognition (NER) model to sanitize organization names and confidential internal codenames prior to vectorizing.",
    ],
    time: "4m ago",
    timestamp: "July 31, 2026 at 10:20 AM",
    isNew: true,
    citedQuestions: [
      "How are system logs scrubbed for PII before vector storage?",
    ],
    dimensions: 1536,
    collection: "github-repos",
  },
  {
    id: "feed-3",
    source: "Reddit",
    title: "Discussion: Data Retention SLAs for Encrypted Multi-Tenant RAG",
    preview:
      "Community feedback on balancing 30-day telemetry expiration with historical legal hold requirements.",
    paragraphs: [
      "Community members are reviewing multi-tenant architecture patterns for zero-trust RAG systems. The primary tradeoff discussed is maintaining 30-day telemetry auto-deletion while respecting enterprise legal hold policies.",
      "Participants highlighted that session memory encryption at rest prevents cross-tenant data leaks even during long-term audit archiving.",
    ],
    time: "12m ago",
    timestamp: "July 31, 2026 at 10:12 AM",
    conflictBadge: "Flagged: conflicting info",
    conflictTooltip:
      "This item was flagged as contradicting an earlier source and marked unconfirmed.",
    citedQuestions: [
      "What are the retention policies for vector embeddings?",
      "How does legal hold override automated 30-day telemetry deletion?",
    ],
    dimensions: 1536,
    collection: "community-feed",
  },
  {
    id: "feed-4",
    source: "RSS Feed",
    title: "Quarterly Audit Report: Financial Telemetry & Vector Store Storage",
    preview:
      "Official audit summary verifying 100% compliance across all 12 evaluated RAG retrieval clusters.",
    paragraphs: [
      "The quarterly security audit evaluated 12 production vector store clusters against SOC-2 Type II standards. Zero data leak vectors or unencrypted session payloads were identified.",
      "Guardrail response latency averaged 14ms across 1.2 million synthetic test queries, well within acceptable bounds.",
    ],
    time: "25m ago",
    timestamp: "July 31, 2026 at 09:59 AM",
    citedQuestions: [
      "What is the current confidence profile across evaluated RAG outputs?",
    ],
    dimensions: 1536,
    collection: "audit-reports",
  },
  {
    id: "feed-5",
    source: "GitHub",
    title: "Issue #189: Latency Spikes during Batch Embeddings Generation",
    preview:
      "Investigating transient 450ms processing latency during peak ingestion throughput.",
    paragraphs: [
      "During scheduled batch indexing runs at 08:00 UTC, embedding generation latency spiked from 180ms to 450ms. Preliminary profiling points to worker pool saturation.",
      "Proposed fix includes introducing adaptive backoff and scaling ingestion worker replicas dynamically.",
    ],
    time: "45m ago",
    timestamp: "July 31, 2026 at 09:39 AM",
    citedQuestions: [
      "What is the current average query latency for SentinelRAG?",
    ],
    dimensions: 1536,
    collection: "github-repos",
  },
  {
    id: "feed-6",
    source: "Reddit",
    title: "Best practices for real-time guardrail evaluation before response stream",
    preview:
      "A deep dive into lightweight classifier guardrails vs LLM-as-a-judge evaluators.",
    paragraphs: [
      "Developers shared benchmark results comparing small BERT-based guardrail classifiers against full LLM evaluation prompts. Small classifiers execute in ~12ms vs ~350ms for LLM evaluation.",
      "The recommended hybrid pattern uses fast classifiers for streaming safety checks and asynchronous LLMs for offline CI evaluations.",
    ],
    time: "1h ago",
    timestamp: "July 31, 2026 at 09:24 AM",
    citedQuestions: [
      "How are guardrail evaluations performed prior to generating model responses?",
    ],
    dimensions: 1536,
    collection: "community-feed",
  },
  {
    id: "feed-7",
    source: "RSS Feed",
    title: "SOC-2 Type II Compliance Certificate Renewal Confirmation",
    preview:
      "Independent auditor attestation confirming adherence to security, availability, and confidentiality trust criteria.",
    paragraphs: [
      "SentinelRAG has successfully renewed its SOC-2 Type II certification. The report covers automated audit trails, encrypted session memory, and zero-trust retrieval pipelines.",
      "Copies of the full audit attestation are available for enterprise customers upon request.",
    ],
    time: "2h ago",
    timestamp: "July 31, 2026 at 08:24 AM",
    citedQuestions: [
      "Is SentinelRAG compliant with SOC-2 security standards?",
    ],
    dimensions: 1536,
    collection: "live-docs",
  },
  {
    id: "feed-8",
    source: "GitHub",
    title: "Commit 9b4c2a: Add HNSW index parameters for Qdrant vector collection",
    preview:
      "Configures m=16, ef_construct=100 for optimal search recall vs latency tradeoff.",
    paragraphs: [
      "This commit tunes HNSW graph parameters for the primary document vector index. Increasing ef_construct improves search recall to 98.4% with negligible indexing overhead.",
    ],
    time: "3h ago",
    timestamp: "July 31, 2026 at 07:24 AM",
    citedQuestions: [
      "How is semantic search re-ranking configured in vector storage?",
    ],
    dimensions: 1536,
    collection: "github-repos",
  },
  {
    id: "feed-9",
    source: "Reddit",
    title: "How SentinelRAG handles session memory decay across 14-day retention",
    preview:
      "Explaining exponential decay scoring for user context memories.",
    paragraphs: [
      "User context memories decay exponentially based on age and usage frequency. High-confidence preferences decay over 14 days unless reinforced by subsequent queries.",
      "This mechanism prevents stale user context from biasing new chat retrieval sessions.",
    ],
    time: "4h ago",
    timestamp: "July 31, 2026 at 06:24 AM",
    citedQuestions: [
      "How does memory decay work in SentinelRAG?",
    ],
    dimensions: 1536,
    collection: "community-feed",
  },
  {
    id: "feed-10",
    source: "RSS Feed",
    title: "Security Advisory: TLS 1.3 Enforcement on Internal Microservices",
    preview:
      "All internal RPC endpoints updated to mandate mutual TLS authentication.",
    paragraphs: [
      "To prevent internal eavesdropping, all microservices operating within the RAG cluster now enforce mTLS with TLS 1.3 cipher suites.",
    ],
    time: "5h ago",
    timestamp: "July 31, 2026 at 05:24 AM",
    citedQuestions: [
      "What encryption protocols are enforced for ingested data?",
    ],
    dimensions: 1536,
    collection: "live-docs",
  },
];

export default function LiveFeedPage() {
  const [selectedSource, setSelectedSource] = useState<string>("All");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LiveFeedItem | null>(null);

  // Client-side filtering by source
  const filteredItems = INGESTED_ITEMS.filter((item) => {
    if (selectedSource === "All") return true;
    return item.source === selectedSource;
  });

  const getSourceIcon = (source: SourceType) => {
    switch (source) {
      case "RSS Feed":
        return <Rss className="size-3.5 text-muted-foreground" />;
      case "GitHub":
        return <GitBranch className="size-3.5 text-muted-foreground" />;
      case "Reddit":
        return <MessageCircle className="size-3.5 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Navigation Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-6">
        {/* PAGE HEADER ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Live Feed
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Continuously ingested from live sources, embedded and indexed as it arrives.
            </p>
          </div>

          {/* Controls: Simulate Loading Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLoading(!isLoading)}
              className="h-8 text-xs font-medium border-border/80 text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className={cn("size-3.5 mr-1.5", isLoading && "animate-spin")} />
              {isLoading ? "Showing Loading State" : "Simulate Loading"}
            </Button>
          </div>
        </div>

        {/* LOADING SKELETON VERSION */}
        {isLoading ? (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Worker Status Card Skeleton */}
            <Card className="p-5 space-y-3 border border-border/80 bg-card rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-3.5 w-24" />
                </div>
                <div className="flex gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            </Card>

            {/* Source Filter Tabs Skeleton */}
            <Skeleton className="h-9 w-64 rounded-xl" />

            {/* Ingested Items List Skeleton */}
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-4 space-y-2 border border-border/70 rounded-xl">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3.5 w-16" />
                  </div>
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))}
            </div>
          </div>
        ) : (
          /* ACTUAL LIVE FEED CONTENT */
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* 1. INGESTION WORKER STATUS CARD (Top, Full Width) */}
            <Card className="p-5 border border-border/80 bg-card rounded-2xl shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Left side: Status Badge + Last run text */}
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border-accent-success/40 bg-accent-success/10 text-accent-success"
                  >
                    <span className="size-2 rounded-full bg-accent-success animate-pulse" />
                    Healthy
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="size-3.5" />
                    Last run: 8s ago
                  </span>
                </div>

                {/* Right side: 3 small stats inline */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
                  <div className="flex items-center gap-1.5 bg-muted/30 px-2.5 py-1 rounded-lg border border-border/50">
                    <Database className="size-3.5 text-accent-primary" />
                    <span>
                      <strong className="text-foreground">142</strong> items today
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-muted/30 px-2.5 py-1 rounded-lg border border-border/50">
                    <Activity className="size-3.5 text-accent-primary" />
                    <span>
                      <strong className="text-foreground">~12</strong>/hour
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-muted/30 px-2.5 py-1 rounded-lg border border-border/50">
                    <Layers className="size-3.5 text-accent-primary" />
                    <span>
                      <strong className="text-foreground">3</strong> sources
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* 2. SOURCE FILTER TABS */}
            <Tabs
              value={selectedSource}
              onValueChange={(v) => setSelectedSource(v)}
              className="w-full"
            >
              <TabsList className="h-9 bg-muted/60 p-0.5 rounded-xl border border-border/50 inline-flex">
                <TabsTrigger
                  value="All"
                  className="text-xs px-3.5 py-1.5 rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  All ({INGESTED_ITEMS.length})
                </TabsTrigger>
                <TabsTrigger
                  value="RSS Feed"
                  className="text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  <Rss className="size-3.5 text-muted-foreground" />
                  RSS Feed (
                  {INGESTED_ITEMS.filter((i) => i.source === "RSS Feed").length})
                </TabsTrigger>
                <TabsTrigger
                  value="GitHub"
                  className="text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  <GitBranch className="size-3.5 text-muted-foreground" />
                  GitHub (
                  {INGESTED_ITEMS.filter((i) => i.source === "GitHub").length})
                </TabsTrigger>
                <TabsTrigger
                  value="Reddit"
                  className="text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  <MessageCircle className="size-3.5 text-muted-foreground" />
                  Reddit (
                  {INGESTED_ITEMS.filter((i) => i.source === "Reddit").length})
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* 3. INGESTED ITEMS LIST */}
            {filteredItems.length > 0 ? (
              <ScrollArea className="w-full">
                <div className="space-y-3">
                  <TooltipProvider delay={100}>
                    {filteredItems.map((item) => (
                      <Card
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className="group p-4 border border-border/70 bg-card rounded-xl shadow-2xs cursor-pointer transition-all duration-200 hover:bg-muted/40 hover:border-accent-primary/50"
                      >
                        <div className="flex flex-col gap-2">
                          {/* Top Row: Source Badge + New Badge + Conflict Badge + Timestamp */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Source Badge */}
                              <Badge
                                variant="outline"
                                className="flex items-center gap-1 text-[11px] font-normal border-border/80 bg-muted/40 text-muted-foreground px-2 py-0.5"
                              >
                                {getSourceIcon(item.source)}
                                <span>{item.source}</span>
                              </Badge>

                              {/* New Badge (<= 5m ago) */}
                              {item.isNew && (
                                <Badge
                                  variant="outline"
                                  className="text-[10px] font-semibold border-accent-primary/40 bg-accent-primary/10 text-accent-primary px-2 py-0.5 animate-pulse"
                                >
                                  New
                                </Badge>
                              )}

                              {/* Conflict / Dedup Badge */}
                              {item.conflictBadge && (
                                <Tooltip>
                                  <TooltipTrigger className="inline-flex items-center gap-1 cursor-pointer">
                                    <Badge
                                      variant="outline"
                                      className="text-[10px] font-medium border-border bg-muted/60 text-muted-foreground px-2 py-0.5 flex items-center gap-1 cursor-pointer"
                                    >
                                      {item.conflictBadge === "Merged duplicate" ? (
                                        <GitMerge className="size-3 text-muted-foreground" />
                                      ) : (
                                        <AlertCircle className="size-3 text-muted-foreground" />
                                      )}
                                      <span>{item.conflictBadge}</span>
                                    </Badge>
                                  </TooltipTrigger>
                                  <TooltipContent side="top" className="max-w-xs text-xs p-2">
                                    {item.conflictTooltip ||
                                      "This item was flagged as contradicting an earlier source and marked unconfirmed"}
                                  </TooltipContent>
                                </Tooltip>
                              )}
                            </div>

                            {/* Timestamp */}
                            <span className="text-xs text-muted-foreground shrink-0 font-medium">
                              {item.time}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-sm font-semibold text-foreground group-hover:text-accent-primary transition-colors leading-snug truncate">
                            {item.title}
                          </h3>

                          {/* One-line preview */}
                          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-1">
                            {item.preview}
                          </p>
                        </div>
                      </Card>
                    ))}
                  </TooltipProvider>
                </div>
              </ScrollArea>
            ) : (
              /* EMPTY STATE */
              <div className="flex h-48 w-full flex-col items-center justify-center p-6 text-center border border-border/60 bg-card rounded-2xl">
                <div className="mb-2 flex size-10 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                  <Rss className="size-4 text-muted-foreground" />
                </div>
                <p className="text-xs font-semibold text-foreground">
                  No items from this source yet
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  New updates will appear automatically as they are ingested.
                </p>
              </div>
            )}

            {/* 4. ITEM DETAIL DIALOG */}
            <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
              <DialogContent className="max-w-xl rounded-2xl p-6 border border-border bg-popover text-popover-foreground shadow-xl">
                {selectedItem && (
                  <>
                    {/* Header: Title + Source Badge + Timestamp */}
                    <DialogHeader className="space-y-2.5 pb-3 border-b border-border/60 pr-6">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant="outline"
                          className="flex items-center gap-1 text-[11px] font-normal border-border/80 bg-muted/40 text-muted-foreground px-2.5 py-0.5"
                        >
                          {getSourceIcon(selectedItem.source)}
                          <span>{selectedItem.source}</span>
                        </Badge>

                        {selectedItem.isNew && (
                          <Badge
                            variant="outline"
                            className="text-[10px] font-semibold border-accent-primary/40 bg-accent-primary/10 text-accent-primary px-2 py-0.5"
                          >
                            New
                          </Badge>
                        )}

                        <span className="text-xs text-muted-foreground ml-auto">
                          {selectedItem.timestamp}
                        </span>
                      </div>

                      <DialogTitle className="text-base font-bold text-foreground leading-snug">
                        {selectedItem.title}
                      </DialogTitle>
                    </DialogHeader>

                    {/* Content Preview */}
                    <div className="space-y-4 py-2 text-xs text-foreground/90 leading-relaxed">
                      {selectedItem.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}

                      <Separator className="bg-border/60 my-3" />

                      {/* Cited In These Answers Section */}
                      <div className="space-y-2">
                        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <Sparkles className="size-3.5 text-accent-primary" />
                          Cited in these answers
                        </h4>
                        <div className="space-y-1.5">
                          {selectedItem.citedQuestions.map((q, qIdx) => (
                            <div
                              key={qIdx}
                              className="flex items-center gap-2 text-xs text-foreground bg-muted/30 p-2.5 rounded-lg border border-border/50"
                            >
                              <MessageSquare className="size-3.5 text-accent-primary shrink-0" />
                              <span className="font-medium">{q}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Embedding Info Footer */}
                    <div className="pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span>
                        Embedded {selectedItem.time} · {selectedItem.dimensions} dims · Qdrant: {selectedItem.collection}
                      </span>
                    </div>

                    {/* Dialog Actions */}
                    <DialogFooter className="mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedItem(null)}
                        className="h-8 text-xs rounded-lg border-border"
                      >
                        Close
                      </Button>
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>
        )}
      </main>
    </div>
  );
}
