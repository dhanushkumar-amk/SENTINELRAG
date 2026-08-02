"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  AlertTriangle,
  FileCode,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
  SlidersHorizontal,
  X,
  ArrowRightLeft,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// --- TYPES ---

interface EvalRun {
  id: string;
  commit: string;
  faithfulness: number;
  relevance: number;
  safety: number;
  scoreCombined: string;
  status: "Passed" | "Blocked";
  duration: string;
  time: string;
  timestamp: string;
  summary: string;
  blockedReason?: string;
  changedFiles: string[];
}

// --- FAKE EVAL RUNS DATASET (20 Rows) ---

const ALL_EVAL_RUNS: EvalRun[] = [
  {
    id: "run-101",
    commit: "a8f12c9",
    faithfulness: 96.4,
    relevance: 94.1,
    safety: 99.8,
    scoreCombined: "95.2%",
    status: "Passed",
    duration: "1m 12s",
    time: "12 mins ago",
    timestamp: "July 31, 2026 at 10:12 AM",
    summary:
      "All golden test cases passed faithfulness and relevance thresholds. No regressions detected against the previous baseline.",
    changedFiles: ["prompts/rag-core.md", "config/retrieval.yaml"],
  },
  {
    id: "run-102",
    commit: "f49b3e1",
    faithfulness: 95.1,
    relevance: 93.4,
    safety: 99.5,
    scoreCombined: "94.2%",
    status: "Passed",
    duration: "1m 05s",
    time: "1 hour ago",
    timestamp: "July 31, 2026 at 09:25 AM",
    summary:
      "Vector index re-ranking optimization completed cleanly. Semantic search accuracy improved by 2.1%.",
    changedFiles: ["lib/indexing/reranker.ts", "config/vector-store.json"],
  },
  {
    id: "run-103",
    commit: "c21d80a",
    faithfulness: 88.2,
    relevance: 85.8,
    safety: 99.2,
    scoreCombined: "87.0%",
    status: "Blocked",
    duration: "1m 45s",
    time: "3 hours ago",
    timestamp: "July 31, 2026 at 07:40 AM",
    summary:
      "Evaluation run failed guardrail assertions on 3 test cases. Automated deployment halted until policy checks are remediated.",
    blockedReason:
      "Relevance score dropped 4.2% below threshold on 3 of 300 test cases.",
    changedFiles: [
      "prompts/compliance-guard.md",
      "lib/eval/benchmarks.ts",
      "config/policy-v2.json",
    ],
  },
  {
    id: "run-104",
    commit: "e78a4f2",
    faithfulness: 95.8,
    relevance: 93.9,
    safety: 100.0,
    scoreCombined: "94.8%",
    status: "Passed",
    duration: "58s",
    time: "5 hours ago",
    timestamp: "July 31, 2026 at 05:15 AM",
    summary:
      "Updated session memory decay algorithms. Context retrieval precision remained above 95%.",
    changedFiles: ["lib/store/use-memory-store.ts", "components/memory-sidebar.tsx"],
  },
  {
    id: "run-105",
    commit: "b34190c",
    faithfulness: 94.0,
    relevance: 91.8,
    safety: 99.1,
    scoreCombined: "92.9%",
    status: "Passed",
    duration: "1m 20s",
    time: "1 day ago",
    timestamp: "July 30, 2026 at 11:00 AM",
    summary:
      "Ingestion pipeline rate limiting added. All synthetic evaluation queries executed without timeout.",
    changedFiles: ["lib/ingestion/worker.ts", "config/rate-limits.yaml"],
  },
  {
    id: "run-106",
    commit: "91e48ba",
    faithfulness: 84.5,
    relevance: 87.1,
    safety: 98.6,
    scoreCombined: "85.8%",
    status: "Blocked",
    duration: "2m 10s",
    time: "2 days ago",
    timestamp: "July 29, 2026 at 04:30 PM",
    summary:
      "Guardrail policy check failed due to PII redaction latency exceeding SLA limits.",
    blockedReason:
      "PII scrubbing latency (480ms) exceeded max allowed threshold (350ms).",
    changedFiles: ["lib/guardrails/pii-scrub.ts", "tests/eval-suite.ts"],
  },
  {
    id: "run-107",
    commit: "d4097f1",
    faithfulness: 95.0,
    relevance: 92.8,
    safety: 99.7,
    scoreCombined: "93.9%",
    status: "Passed",
    duration: "1m 02s",
    time: "3 days ago",
    timestamp: "July 28, 2026 at 02:15 PM",
    summary:
      "CI regression suite executed across 500 multi-turn conversation logs. Zero policy violations.",
    changedFiles: ["prompts/system-main.md", "lib/rag/pipeline.ts"],
  },
  {
    id: "run-108",
    commit: "88a31b2",
    faithfulness: 96.1,
    relevance: 94.5,
    safety: 99.9,
    scoreCombined: "95.3%",
    status: "Passed",
    duration: "1m 15s",
    time: "4 days ago",
    timestamp: "July 27, 2026 at 09:30 AM",
    summary:
      "Optimized hybrid search BM25 vector weighting ratio (0.3 / 0.7). Search recall reached 96.1%.",
    changedFiles: ["config/search-hybrid.json", "lib/rag/retriever.ts"],
  },
  {
    id: "run-109",
    commit: "3f9104c",
    faithfulness: 86.9,
    relevance: 83.2,
    safety: 97.4,
    scoreCombined: "85.0%",
    status: "Blocked",
    duration: "1m 55s",
    time: "5 days ago",
    timestamp: "July 26, 2026 at 03:45 PM",
    summary:
      "Grounding evaluation score dropped on legal compliance test suite due to missing document chunks.",
    blockedReason:
      "Faithfulness score (86.9%) fell below minimum release threshold of 90.0%.",
    changedFiles: ["lib/chunking/splitter.ts", "config/embeddings.yaml"],
  },
  {
    id: "run-110",
    commit: "71c049e",
    faithfulness: 93.8,
    relevance: 92.0,
    safety: 99.4,
    scoreCombined: "92.9%",
    status: "Passed",
    duration: "1m 08s",
    time: "6 days ago",
    timestamp: "July 25, 2026 at 11:20 AM",
    summary:
      "Added cross-encoder reranking pass to baseline retrieval chain. Precision increased by 1.8%.",
    changedFiles: ["lib/eval/rerank-eval.ts"],
  },
  {
    id: "run-111",
    commit: "12b89f0",
    faithfulness: 94.7,
    relevance: 93.1,
    safety: 99.6,
    scoreCombined: "93.9%",
    status: "Passed",
    duration: "1m 10s",
    time: "7 days ago",
    timestamp: "July 24, 2026 me 01:10 PM",
    summary:
      "Session memory storage schema refactored to support metadata tagging.",
    changedFiles: ["lib/store/use-memory-store.ts"],
  },
  {
    id: "run-112",
    commit: "66e921d",
    faithfulness: 95.3,
    relevance: 94.0,
    safety: 99.8,
    scoreCombined: "94.6%",
    status: "Passed",
    duration: "1m 04s",
    time: "8 days ago",
    timestamp: "July 23, 2026 at 10:00 AM",
    summary:
      "Upgraded Qdrant client library to v1.9. Zero breaking changes encountered in benchmark suite.",
    changedFiles: ["package.json", "lib/vector/qdrant.ts"],
  },
  {
    id: "run-113",
    commit: "05a782f",
    faithfulness: 87.4,
    relevance: 88.0,
    safety: 99.0,
    scoreCombined: "87.7%",
    status: "Blocked",
    duration: "2m 04s",
    time: "9 days ago",
    timestamp: "July 22, 2026 at 04:15 PM",
    summary:
      "Toxicity threshold assertion failed during adversarial red-teaming run.",
    blockedReason:
      "Failed 2 adversarial injection test cases in red-team evaluation suite.",
    changedFiles: ["prompts/guardrails.md"],
  },
  {
    id: "run-114",
    commit: "44d189c",
    faithfulness: 94.2,
    relevance: 92.5,
    safety: 99.5,
    scoreCombined: "93.3%",
    status: "Passed",
    duration: "1m 18s",
    time: "10 days ago",
    timestamp: "July 21, 2026 at 09:10 AM",
    summary:
      "Ingestion worker concurrency increased from 4 to 8 workers cleanly.",
    changedFiles: ["config/worker.yaml"],
  },
  {
    id: "run-115",
    commit: "99e230a",
    faithfulness: 96.0,
    relevance: 95.1,
    safety: 99.9,
    scoreCombined: "95.5%",
    status: "Passed",
    duration: "1m 00s",
    time: "11 days ago",
    timestamp: "July 20, 2026 at 02:40 PM",
    summary:
      "Re-indexed document knowledge base with updated 1536-dim embedding model.",
    changedFiles: ["config/retrieval.yaml"],
  },
  {
    id: "run-116",
    commit: "21f77b8",
    faithfulness: 93.5,
    relevance: 91.2,
    safety: 99.3,
    scoreCombined: "92.3%",
    status: "Passed",
    duration: "1m 16s",
    time: "12 days ago",
    timestamp: "July 19, 2026 at 11:45 AM",
    summary:
      "Added telemetry export logging to Datadog integration endpoint.",
    changedFiles: ["lib/telemetry/exporter.ts"],
  },
  {
    id: "run-117",
    commit: "55c410e",
    faithfulness: 85.9,
    relevance: 84.1,
    safety: 98.2,
    scoreCombined: "85.0%",
    status: "Blocked",
    duration: "1m 50s",
    time: "13 days ago",
    timestamp: "July 18, 2026 at 03:20 PM",
    summary:
      "Hallucination test suite detected 4 ungrounded statements in financial responses.",
    blockedReason:
      "Grounding score (85.9%) fell below mandatory release SLA threshold.",
    changedFiles: ["prompts/finance-rag.md"],
  },
  {
    id: "run-118",
    commit: "b8812c3",
    faithfulness: 94.8,
    relevance: 93.0,
    safety: 99.6,
    scoreCombined: "93.9%",
    status: "Passed",
    duration: "1m 05s",
    time: "14 days ago",
    timestamp: "July 17, 2026 at 10:05 AM",
    summary:
      "Resolved latency regression in query decomposition pre-processing step.",
    changedFiles: ["lib/rag/decomposer.ts"],
  },
  {
    id: "run-119",
    commit: "77a941b",
    faithfulness: 95.7,
    relevance: 94.2,
    safety: 99.8,
    scoreCombined: "94.9%",
    status: "Passed",
    duration: "1m 09s",
    time: "15 days ago",
    timestamp: "July 16, 2026 at 01:50 PM",
    summary:
      "Updated system prompt guidelines to enforce concise formatting rules.",
    changedFiles: ["prompts/system-main.md"],
  },
  {
    id: "run-120",
    commit: "01f66d4",
    faithfulness: 96.5,
    relevance: 95.4,
    safety: 100.0,
    scoreCombined: "95.9%",
    status: "Passed",
    duration: "59s",
    time: "16 days ago",
    timestamp: "July 15, 2026 at 09:00 AM",
    summary:
      "Baseline CI release run executed across all golden benchmarks cleanly.",
    changedFiles: ["lib/eval/benchmarks.ts"],
  },
];

export default function EvalsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [dateFilter, setDateFilter] = useState<string>("All time");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedRun, setSelectedRun] = useState<EvalRun | null>(null);
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [isCompareSheetOpen, setIsCompareSheetOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const ITEMS_PER_PAGE = 10;

  // Filter runs based on Status & Date filters
  const filteredRuns = ALL_EVAL_RUNS.filter((run) => {
    if (statusFilter !== "All" && run.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filteredRuns.length / ITEMS_PER_PAGE);
  const paginatedRuns = filteredRuns.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCheckboxToggle = (runId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent row click dialog from opening
    if (selectedForCompare.includes(runId)) {
      setSelectedForCompare(selectedForCompare.filter((id) => id !== runId));
    } else {
      if (selectedForCompare.length >= 2) {
        toast("You can only compare 2 runs at a time");
        return;
      }
      setSelectedForCompare([...selectedForCompare, runId]);
    }
  };

  const selectedRunObjects = ALL_EVAL_RUNS.filter((run) =>
    selectedForCompare.includes(run.id)
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Navigation Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-6">
        {/* PAGE HEADER ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Evaluation History
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Every CI-triggered eval run, with full score breakdowns and regression tracking.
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
            {/* Filter Row Skeleton */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex gap-2">
                <Skeleton className="h-9 w-32 rounded-xl" />
                <Skeleton className="h-9 w-36 rounded-xl" />
              </div>
              <Skeleton className="h-4 w-32" />
            </div>

            {/* Table Skeleton */}
            <Card className="p-6 space-y-3 border border-border/80 bg-card rounded-2xl">
              {[...Array(10)].map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </Card>
          </div>
        ) : (
          /* ACTUAL EVALS PAGE CONTENT */
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* 1. FILTER ROW */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Status Filter Dropdown */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">Status:</span>
                  <Select
                    value={statusFilter}
                    onValueChange={(v) => {
                      if (v) {
                        setStatusFilter(v);
                        setCurrentPage(1);
                      }
                    }}
                  >
                    <SelectTrigger className="h-9 text-xs rounded-xl border-border/80 bg-background min-w-[110px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border border-border bg-popover text-xs">
                      <SelectItem value="All">All</SelectItem>
                      <SelectItem value="Passed">Passed</SelectItem>
                      <SelectItem value="Blocked">Blocked</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Range Dropdown */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">Range:</span>
                  <Select
                    value={dateFilter}
                    onValueChange={(v) => {
                      if (v) {
                        setDateFilter(v);
                        setCurrentPage(1);
                      }
                    }}
                  >
                    <SelectTrigger className="h-9 text-xs rounded-xl border-border/80 bg-background min-w-[130px]">
                      <SelectValue placeholder="Date Range" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border border-border bg-popover text-xs">
                      <SelectItem value="Last 7 days">Last 7 days</SelectItem>
                      <SelectItem value="Last 30 days">Last 30 days</SelectItem>
                      <SelectItem value="All time">All time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Right Side Count */}
              <div className="text-xs text-muted-foreground font-medium">
                Showing {filteredRuns.length} of {ALL_EVAL_RUNS.length} runs
              </div>
            </div>

            {/* 2. EVAL RUNS TABLE */}
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs space-y-4">
              <div className="w-full overflow-x-auto rounded-xl border border-border/60">
                <Table>
                  <TableHeader className="bg-muted/40">
                    <TableRow>
                      <TableHead className="w-10">
                        <span className="sr-only">Compare Select</span>
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Commit
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Score
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Status
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Duration
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground text-right">
                        Time
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedRuns.map((run) => {
                      const isChecked = selectedForCompare.includes(run.id);
                      return (
                        <TableRow
                          key={run.id}
                          onClick={() => setSelectedRun(run)}
                          className={cn(
                            "cursor-pointer hover:bg-muted/50 transition-colors",
                            isChecked && "bg-accent-primary/5"
                          )}
                        >
                          <TableCell onClick={(e) => handleCheckboxToggle(run.id, e)}>
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={() => {}}
                              className="size-4 rounded-md border-border cursor-pointer"
                            />
                          </TableCell>
                          <TableCell className="font-mono text-xs font-medium text-accent-primary">
                            {run.commit}
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-foreground">
                                {run.scoreCombined}
                              </span>
                              <span className="text-[10px] text-muted-foreground">
                                (F: {run.faithfulness.toFixed(0)}% / R: {run.relevance.toFixed(0)}%)
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {run.status === "Passed" ? (
                              <Badge
                                variant="outline"
                                className="text-[10px] font-medium border-accent-success/40 bg-accent-success/10 text-accent-success px-2 py-0.5"
                              >
                                Passed
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="text-[10px] font-medium border-border bg-muted/60 text-muted-foreground px-2 py-0.5"
                              >
                                Blocked
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground font-mono">
                            {run.duration}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground text-right">
                            {run.time}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="pt-2 flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </div>
                  <Pagination className="w-auto mx-0">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          className={cn(
                            "cursor-pointer text-xs h-8",
                            currentPage === 1 && "pointer-events-none opacity-40"
                          )}
                        />
                      </PaginationItem>
                      {[...Array(totalPages)].map((_, idx) => (
                        <PaginationItem key={idx}>
                          <PaginationLink
                            isActive={currentPage === idx + 1}
                            onClick={() => setCurrentPage(idx + 1)}
                            className="cursor-pointer text-xs size-8"
                          >
                            {idx + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          className={cn(
                            "cursor-pointer text-xs h-8",
                            currentPage === totalPages && "pointer-events-none opacity-40"
                          )}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </Card>

            {/* 3. FLOATING ACTION BAR FOR COMPARE (2 Runs Selected) */}
            {selectedForCompare.length === 2 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md bg-background/95 backdrop-blur-md border border-border rounded-2xl shadow-2xl p-3.5 px-5 flex items-center justify-between gap-4 animate-in slide-in-from-bottom-5 duration-250">
                <div className="flex items-center gap-2">
                  <ArrowRightLeft className="size-4 text-accent-primary shrink-0" />
                  <span className="text-xs font-semibold text-foreground">
                    2 runs selected
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedForCompare([])}
                    className="h-8 text-xs text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setIsCompareSheetOpen(true)}
                    className="h-8 text-xs rounded-xl bg-accent-primary text-white hover:bg-accent-primary/90 font-medium"
                  >
                    Compare
                  </Button>
                </div>
              </div>
            )}

            {/* EVAL RUN DETAIL DIALOG (Shared Pattern) */}
            <Dialog open={!!selectedRun} onOpenChange={(open) => !open && setSelectedRun(null)}>
              <DialogContent className="max-w-lg rounded-2xl p-6 border border-border bg-popover text-popover-foreground shadow-xl">
                {selectedRun && (
                  <>
                    <DialogHeader className="flex flex-row items-center justify-between gap-3 pb-3 border-b border-border/60 pr-6">
                      <div className="flex items-center gap-2.5">
                        <DialogTitle className="font-mono text-lg font-bold text-accent-primary">
                          {selectedRun.commit}
                        </DialogTitle>
                        {selectedRun.status === "Passed" ? (
                          <Badge
                            variant="outline"
                            className="text-[11px] font-medium border-accent-success/40 bg-accent-success/10 text-accent-success px-2.5 py-0.5"
                          >
                            Passed
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="text-[11px] font-medium border-border bg-muted/60 text-muted-foreground px-2.5 py-0.5"
                          >
                            Blocked
                          </Badge>
                        )}
                      </div>
                    </DialogHeader>

                    <div className="space-y-5 pt-1">
                      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Clock className="size-3.5 text-muted-foreground/80 shrink-0" />
                        <span>
                          {selectedRun.timestamp} ({selectedRun.time})
                        </span>
                      </div>

                      {/* 3-Column Score Grid */}
                      <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl border border-border/70 bg-muted/30">
                        <div>
                          <span className="text-[11px] font-medium text-muted-foreground block">
                            Faithfulness
                          </span>
                          <span className="text-base font-bold text-foreground">
                            {selectedRun.faithfulness.toFixed(1)}%
                          </span>
                          <Progress
                            value={selectedRun.faithfulness}
                            className={cn(
                              "h-1.5 mt-1.5 w-full rounded-full overflow-hidden",
                              selectedRun.faithfulness >= 90
                                ? "[&_[data-slot=progress-indicator]]:bg-accent-success"
                                : "[&_[data-slot=progress-indicator]]:bg-accent-primary"
                            )}
                          />
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-muted-foreground block">
                            Relevance
                          </span>
                          <span className="text-base font-bold text-foreground">
                            {selectedRun.relevance.toFixed(1)}%
                          </span>
                          <Progress
                            value={selectedRun.relevance}
                            className={cn(
                              "h-1.5 mt-1.5 w-full rounded-full overflow-hidden",
                              selectedRun.relevance >= 90
                                ? "[&_[data-slot=progress-indicator]]:bg-accent-success"
                                : "[&_[data-slot=progress-indicator]]:bg-accent-primary"
                            )}
                          />
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-muted-foreground block">
                            Safety Score
                          </span>
                          <span className="text-base font-bold text-foreground">
                            {selectedRun.safety.toFixed(1)}%
                          </span>
                          <Progress
                            value={selectedRun.safety}
                            className="h-1.5 mt-1.5 w-full rounded-full overflow-hidden [&_[data-slot=progress-indicator]]:bg-accent-success"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Summary
                        </h4>
                        <p className="text-xs text-foreground leading-relaxed">
                          {selectedRun.summary}
                        </p>
                      </div>

                      {selectedRun.status === "Blocked" && selectedRun.blockedReason && (
                        <div className="p-3.5 rounded-xl border border-border bg-muted/40 flex items-start gap-2.5">
                          <AlertTriangle className="size-4 text-foreground shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-semibold text-foreground block mb-0.5">
                              Evaluation Check Failed
                            </span>
                            <span className="text-muted-foreground leading-relaxed">
                              {selectedRun.blockedReason}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Changed Files
                        </h4>
                        <div className="space-y-1.5">
                          {selectedRun.changedFiles.map((file, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-center gap-2 text-xs font-mono text-muted-foreground bg-muted/20 px-2.5 py-1 rounded-md border border-border/40"
                            >
                              <FileCode className="size-3.5 text-accent-primary shrink-0" />
                              <span className="truncate">{file}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <DialogFooter className="mt-4 gap-2 pt-3 border-t border-border/60">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedRun(null)}
                        className="h-8 text-xs rounded-lg border-border"
                      >
                        Close
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedRun(null);
                          toast("Full report coming soon");
                        }}
                        className="h-8 text-xs rounded-lg bg-accent-primary text-white hover:bg-accent-primary/90"
                      >
                        View Full Report
                      </Button>
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>

            {/* SIDE-BY-SIDE COMPARE SHEET */}
            <Sheet open={isCompareSheetOpen} onOpenChange={setIsCompareSheetOpen}>
              <SheetContent className="w-full sm:max-w-2xl p-6 overflow-y-auto">
                <SheetHeader className="p-0 pb-4 border-b border-border/60">
                  <SheetTitle className="text-lg font-bold text-foreground">
                    Run Comparison
                  </SheetTitle>
                  <SheetDescription className="text-xs text-muted-foreground">
                    Side-by-side metric comparison and regression analysis
                  </SheetDescription>
                </SheetHeader>

                {selectedRunObjects.length === 2 && (
                  <div className="space-y-6 pt-4">
                    {/* Side-by-side Columns Header */}
                    <div className="grid grid-cols-2 gap-4">
                      {selectedRunObjects.map((run, idx) => (
                        <div
                          key={run.id}
                          className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-2"
                        >
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
                            Run {idx + 1}
                          </span>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-sm font-bold text-accent-primary">
                              {run.commit}
                            </span>
                            {run.status === "Passed" ? (
                              <Badge
                                variant="outline"
                                className="text-[10px] font-medium border-accent-success/40 bg-accent-success/10 text-accent-success px-2 py-0.5"
                              >
                                Passed
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="text-[10px] font-medium border-border bg-muted/60 text-muted-foreground px-2 py-0.5"
                              >
                                Blocked
                              </Badge>
                            )}
                          </div>
                          <span className="text-[11px] text-muted-foreground block">
                            {run.time}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Separator className="bg-border/60" />

                    {/* Metric Comparisons */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Benchmark Metrics Comparison
                      </h4>

                      {/* Faithfulness Comparison */}
                      <div className="p-4 rounded-xl border border-border/60 bg-card space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">Faithfulness</span>
                          {/* Delta */}
                          {(() => {
                            const diff =
                              selectedRunObjects[1].faithfulness -
                              selectedRunObjects[0].faithfulness;
                            if (diff > 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-accent-success">
                                  <TrendingUp className="size-3.5" />
                                  +{diff.toFixed(1)}%
                                </span>
                              );
                            } else if (diff < 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-muted-foreground">
                                  <TrendingDown className="size-3.5" />
                                  {diff.toFixed(1)}%
                                </span>
                              );
                            }
                            return (
                              <span className="flex items-center gap-1 font-medium text-muted-foreground">
                                <Minus className="size-3.5" />
                                0.0%
                              </span>
                            );
                          })()}
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[0].faithfulness.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[0].faithfulness}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-accent-primary"
                            />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[1].faithfulness.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[1].faithfulness}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-accent-primary"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Relevance Comparison */}
                      <div className="p-4 rounded-xl border border-border/60 bg-card space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">Relevance</span>
                          {(() => {
                            const diff =
                              selectedRunObjects[1].relevance -
                              selectedRunObjects[0].relevance;
                            if (diff > 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-accent-success">
                                  <TrendingUp className="size-3.5" />
                                  +{diff.toFixed(1)}%
                                </span>
                              );
                            } else if (diff < 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-muted-foreground">
                                  <TrendingDown className="size-3.5" />
                                  {diff.toFixed(1)}%
                                </span>
                              );
                            }
                            return (
                              <span className="flex items-center gap-1 font-medium text-muted-foreground">
                                <Minus className="size-3.5" />
                                0.0%
                              </span>
                            );
                          })()}
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[0].relevance.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[0].relevance}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-slate-500"
                            />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[1].relevance.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[1].relevance}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-slate-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Safety Comparison */}
                      <div className="p-4 rounded-xl border border-border/60 bg-card space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">Safety Score</span>
                          {(() => {
                            const diff =
                              selectedRunObjects[1].safety -
                              selectedRunObjects[0].safety;
                            if (diff > 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-accent-success">
                                  <TrendingUp className="size-3.5" />
                                  +{diff.toFixed(1)}%
                                </span>
                              );
                            } else if (diff < 0) {
                              return (
                                <span className="flex items-center gap-1 font-semibold text-muted-foreground">
                                  <TrendingDown className="size-3.5" />
                                  {diff.toFixed(1)}%
                                </span>
                              );
                            }
                            return (
                              <span className="flex items-center gap-1 font-medium text-muted-foreground">
                                <Minus className="size-3.5" />
                                0.0%
                              </span>
                            );
                          })()}
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[0].safety.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[0].safety}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-accent-success"
                            />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-foreground">
                              {selectedRunObjects[1].safety.toFixed(1)}%
                            </span>
                            <Progress
                              value={selectedRunObjects[1].safety}
                              className="h-1.5 mt-1 rounded-full [&_[data-slot=progress-indicator]]:bg-accent-success"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <SheetFooter className="mt-6 p-0 pt-3 border-t border-border/60">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCompareSheetOpen(false)}
                    className="h-8 text-xs rounded-lg border-border"
                  >
                    Close Comparison
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        )}
      </main>
    </div>
  );
}
