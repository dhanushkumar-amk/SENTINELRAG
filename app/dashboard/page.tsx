"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/header";
import {
  Card,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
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
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  Info,
  Clock,
  AlertTriangle,
  FileCode,
  Loader2,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  LabelList,
} from "recharts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// --- TYPES ---

interface EvalRun {
  id: string;
  commit: string;
  score: string;
  status: "Passed" | "Blocked";
  time: string;
  timestamp: string;
  faithfulness: number;
  relevance: number;
  safety: number;
  summary: string;
  blockedReason?: string;
  changedFiles: string[];
}

// --- FAKE DATASETS ---

const TREND_DATA_7D = [
  { label: "Jul 25", faithfulness: 88, relevance: 84 },
  { label: "Jul 26", faithfulness: 90, relevance: 86 },
  { label: "Jul 27", faithfulness: 89, relevance: 87 },
  { label: "Jul 28", faithfulness: 92, relevance: 89 },
  { label: "Jul 29", faithfulness: 91, relevance: 90 },
  { label: "Jul 30", faithfulness: 95, relevance: 92 },
  { label: "Jul 31", faithfulness: 94.2, relevance: 93 },
];

const TREND_DATA_30D = [
  { label: "Jul 01", faithfulness: 82, relevance: 80 },
  { label: "Jul 05", faithfulness: 85, relevance: 82 },
  { label: "Jul 10", faithfulness: 84, relevance: 85 },
  { label: "Jul 15", faithfulness: 88, relevance: 86 },
  { label: "Jul 20", faithfulness: 90, relevance: 88 },
  { label: "Jul 25", faithfulness: 92, relevance: 91 },
  { label: "Jul 31", faithfulness: 94.2, relevance: 93 },
];

const TREND_DATA_90D = [
  { label: "May 01", faithfulness: 76, relevance: 74 },
  { label: "May 20", faithfulness: 80, relevance: 78 },
  { label: "Jun 10", faithfulness: 83, relevance: 81 },
  { label: "Jun 30", faithfulness: 87, relevance: 85 },
  { label: "Jul 15", faithfulness: 91, relevance: 89 },
  { label: "Jul 31", faithfulness: 94.2, relevance: 93 },
];

const LATENCY_DATA = [
  { metric: "p50", value: 180, fill: "var(--accent-primary)" },
  { metric: "p95", value: 340, fill: "#64748B" },
  { metric: "p99", value: 520, fill: "#334155" },
];

const GUARDRAIL_PIE_DATA = [
  { name: "Passed", value: 94.8, color: "#22C55E" },
  { name: "Flagged", value: 3.1, color: "#64748B" },
  { name: "Blocked", value: 2.1, color: "#1E293B" },
];

const HEALTH_SERVICES = [
  { name: "Ingestion Worker", status: "Healthy", lastCheck: "12s ago" },
  { name: "RAG Core", status: "Healthy", lastCheck: "5s ago" },
  { name: "Memory Service", status: "Healthy", lastCheck: "8s ago" },
  { name: "Guardrail Service", status: "Healthy", lastCheck: "14s ago" },
  { name: "Eval Service", status: "Healthy", lastCheck: "6s ago" },
];

const RECENT_RUNS: EvalRun[] = [
  {
    id: "run-1",
    commit: "a8f12c9",
    score: "94.2%",
    status: "Passed",
    time: "12 mins ago",
    timestamp: "July 31, 2026 at 10:12 AM",
    faithfulness: 96.4,
    relevance: 94.1,
    safety: 99.8,
    summary:
      "All golden test cases passed faithfulness and relevance thresholds. No regressions detected against the previous baseline.",
    changedFiles: ["prompts/rag-core.md", "config/retrieval.yaml"],
  },
  {
    id: "run-2",
    commit: "f49b3e1",
    score: "93.8%",
    status: "Passed",
    time: "1 hour ago",
    timestamp: "July 31, 2026 at 09:25 AM",
    faithfulness: 95.1,
    relevance: 93.4,
    safety: 99.5,
    summary:
      "Vector index re-ranking optimization completed cleanly. Semantic search accuracy improved by 2.1%.",
    changedFiles: ["lib/indexing/reranker.ts", "config/vector-store.json"],
  },
  {
    id: "run-3",
    commit: "c21d80a",
    score: "91.5%",
    status: "Blocked",
    time: "3 hours ago",
    timestamp: "July 31, 2026 at 07:40 AM",
    faithfulness: 88.2,
    relevance: 85.8,
    safety: 99.2,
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
    id: "run-4",
    commit: "e78a4f2",
    score: "94.0%",
    status: "Passed",
    time: "5 hours ago",
    timestamp: "July 31, 2026 at 05:15 AM",
    faithfulness: 95.8,
    relevance: 93.9,
    safety: 100.0,
    summary:
      "Updated session memory decay algorithms. Context retrieval precision remained above 95%.",
    changedFiles: ["lib/store/use-memory-store.ts", "components/memory-sidebar.tsx"],
  },
  {
    id: "run-5",
    commit: "b34190c",
    score: "92.4%",
    status: "Passed",
    time: "1 day ago",
    timestamp: "July 30, 2026 at 11:00 AM",
    faithfulness: 94.0,
    relevance: 91.8,
    safety: 99.1,
    summary:
      "Ingestion pipeline rate limiting added. All synthetic evaluation queries executed without timeout.",
    changedFiles: ["lib/ingestion/worker.ts", "config/rate-limits.yaml"],
  },
  {
    id: "run-6",
    commit: "91e48ba",
    score: "89.2%",
    status: "Blocked",
    time: "2 days ago",
    timestamp: "July 29, 2026 at 04:30 PM",
    faithfulness: 84.5,
    relevance: 87.1,
    safety: 98.6,
    summary:
      "Guardrail policy check failed due to PII redaction latency exceeding SLA limits.",
    blockedReason:
      "PII scrubbing latency (480ms) exceeded max allowed threshold (350ms).",
    changedFiles: ["lib/guardrails/pii-scrub.ts", "tests/eval-suite.ts"],
  },
  {
    id: "run-7",
    commit: "d4097f1",
    score: "93.5%",
    status: "Passed",
    time: "3 days ago",
    timestamp: "July 28, 2026 at 02:15 PM",
    faithfulness: 95.0,
    relevance: 92.8,
    safety: 99.7,
    summary:
      "CI regression suite executed across 500 multi-turn conversation logs. Zero policy violations.",
    changedFiles: ["prompts/system-main.md", "lib/rag/pipeline.ts"],
  },
];

// --- ANIMATED NUMBER COUNTER ---
function AnimatedCounter({
  value,
  duration = 1000,
  formatter,
}: {
  value: number;
  duration?: number;
  formatter?: (val: number) => string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(easeProgress * value);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return <>{formatter ? formatter(count) : Math.round(count)}</>;
}

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("7d");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRun, setSelectedRun] = useState<EvalRun | null>(null);

  // Get active dataset based on tab range
  const activeTrendData =
    timeRange === "7d"
      ? TREND_DATA_7D
      : timeRange === "30d"
      ? TREND_DATA_30D
      : TREND_DATA_90D;

  const handleRowClick = (run: EvalRun) => {
    // Show Sonner loading toast immediately
    toast("Loading eval run details...", {
      duration: 1500,
      icon: <Loader2 className="size-4 animate-spin text-accent-primary" />,
    });

    // Short ~300ms delay to feel intentional before opening Dialog
    setTimeout(() => {
      setSelectedRun(run);
    }, 300);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Navigation Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8">
        {/* PAGE HEADER ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Dashboard
              </h1>
              {/* Live Badge with pulsing green dot */}
              <Badge
                variant="outline"
                className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border-accent-success/40 bg-accent-success/10 text-accent-success"
              >
                <span className="size-2 rounded-full bg-accent-success animate-pulse" />
                Live
              </Badge>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              System health and quality metrics, updated in real time.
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
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* 1. Stat Cards Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="p-5 space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-32" />
                  <Skeleton className="h-4 w-28" />
                </Card>
              ))}
            </div>

            {/* 2. Main Eval Trend Chart Skeleton */}
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-8 w-48" />
              </div>
              <Skeleton className="h-[280px] w-full rounded-xl" />
            </Card>

            {/* 3. Secondary Charts Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6 space-y-4">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-[200px] w-full rounded-xl" />
              </Card>
              <Card className="p-6 space-y-4">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-[200px] w-full rounded-xl" />
              </Card>
            </div>

            {/* 4. System Health Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="p-3.5 space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-3 w-20" />
                </Card>
              ))}
            </div>

            {/* 5. Table Skeleton */}
            <Card className="p-6 space-y-4">
              <Skeleton className="h-6 w-44" />
              <div className="space-y-3">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full rounded-lg" />
                ))}
              </div>
            </Card>
          </div>
        ) : (
          /* ACTUAL DASHBOARD CONTENT */
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* 1. STAT CARDS ROW (4 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <TooltipProvider delay={100}>
                {/* Stat 1: Eval Score */}
                <Card className="p-5 border border-border/80 bg-card rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Eval Score
                    </span>
                    <Tooltip>
                      <TooltipTrigger className="text-muted-foreground hover:text-foreground cursor-pointer">
                        <Info className="size-3.5" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        Weighted evaluation score across faithfulness & relevance benchmarks
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-foreground font-sans">
                    <AnimatedCounter value={94.2} formatter={(v) => v.toFixed(1) + "%"} />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-accent-success">
                    <TrendingUp className="size-3.5 shrink-0" />
                    <span>+1.3% vs last week</span>
                  </div>
                </Card>

                {/* Stat 2: Avg Latency */}
                <Card className="p-5 border border-border/80 bg-card rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Avg Latency
                    </span>
                    <Tooltip>
                      <TooltipTrigger className="text-muted-foreground hover:text-foreground cursor-pointer">
                        <Info className="size-3.5" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        Average round-trip latency for RAG retrieval and generation
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-foreground font-sans">
                    <AnimatedCounter value={340} formatter={(v) => Math.round(v) + "ms"} />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-accent-success">
                    <TrendingDown className="size-3.5 shrink-0" />
                    <span>-12ms vs last week</span>
                  </div>
                </Card>

                {/* Stat 3: Guardrail Block Rate */}
                <Card className="p-5 border border-border/80 bg-card rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Guardrail Block Rate
                    </span>
                    <Tooltip>
                      <TooltipTrigger className="text-muted-foreground hover:text-foreground cursor-pointer">
                        <Info className="size-3.5" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        Percentage of queries intercepted by security guardrails
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-foreground font-sans">
                    <AnimatedCounter value={2.1} formatter={(v) => v.toFixed(1) + "%"} />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Minus className="size-3.5 shrink-0" />
                    <span>steady</span>
                  </div>
                </Card>

                {/* Stat 4: Queries Today */}
                <Card className="p-5 border border-border/80 bg-card rounded-2xl shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Queries Today
                    </span>
                    <Tooltip>
                      <TooltipTrigger className="text-muted-foreground hover:text-foreground cursor-pointer">
                        <Info className="size-3.5" />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        Total user queries processed during the last 24 hours
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-foreground font-sans">
                    <AnimatedCounter value={1247} formatter={(v) => Math.round(v).toLocaleString()} />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-accent-success">
                    <TrendingUp className="size-3.5 shrink-0" />
                    <span>+18% vs yesterday</span>
                  </div>
                </Card>
              </TooltipProvider>
            </div>

            {/* 2. EVAL SCORE TREND CHART (Full Width Card) */}
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    Eval Score Trend
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Model evaluation performance over time
                  </CardDescription>
                </div>

                {/* Range Tabs */}
                <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as "7d" | "30d" | "90d")}>
                  <TabsList className="h-8 bg-muted/60 p-0.5 rounded-lg border border-border/50">
                    <TabsTrigger
                      value="7d"
                      className="text-xs px-3 py-1 rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      7 days
                    </TabsTrigger>
                    <TabsTrigger
                      value="30d"
                      className="text-xs px-3 py-1 rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      30 days
                    </TabsTrigger>
                    <TabsTrigger
                      value="90d"
                      className="text-xs px-3 py-1 rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      90 days
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Recharts Line Chart */}
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={activeTrendData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.4} />
                    <XAxis
                      dataKey="label"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    />
                    <YAxis
                      domain={[60, 100]}
                      tickFormatter={(v: number) => `${v}%`}
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    />
                    <RechartsTooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-xl border border-border bg-popover p-3 text-xs shadow-md space-y-1.5">
                              <p className="font-semibold text-foreground">{label}</p>
                              <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-accent-primary" />
                                <span className="text-muted-foreground">Faithfulness:</span>
                                <span className="font-semibold text-foreground">
                                  {payload[0].value}%
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-slate-500" />
                                <span className="text-muted-foreground">Relevance:</span>
                                <span className="font-semibold text-foreground">
                                  {payload[1].value}%
                                </span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="faithfulness"
                      name="Faithfulness"
                      stroke="var(--accent-primary)"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "var(--accent-primary)" }}
                      activeDot={{ r: 5 }}
                      isAnimationActive={true}
                    />
                    <Line
                      type="monotone"
                      dataKey="relevance"
                      name="Relevance"
                      stroke="#64748B"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={{ r: 3, fill: "#64748B" }}
                      activeDot={{ r: 5 }}
                      isAnimationActive={true}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Chart Legend */}
              <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-4 bg-accent-primary rounded-full" />
                  <span className="font-medium text-foreground">Faithfulness</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-4 bg-slate-500 border-dashed rounded-full" />
                  <span className="font-medium text-foreground">Relevance</span>
                </div>
              </div>
            </Card>

            {/* 3. TWO SECONDARY CHARTS SIDE BY SIDE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Chart 3a: Latency Distribution */}
              <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs">
                <CardTitle className="text-base font-semibold text-foreground">
                  Latency Distribution
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground mb-4">
                  p50, p95, and p99 query latency benchmarks
                </CardDescription>

                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={LATENCY_DATA}
                      margin={{ top: 25, right: 20, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.4} />
                      <XAxis
                        dataKey="metric"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v: number) => `${v}ms`}
                        tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      />
                      <RechartsTooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="rounded-lg border border-border bg-popover p-2 px-3 text-xs shadow-md">
                                <span className="font-semibold text-foreground">
                                  {String(payload[0].payload.metric).toUpperCase()}: {payload[0].value}ms
                                </span>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive={true}>
                        {LATENCY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="top"
                          formatter={(v: unknown) => `${v}ms`}
                          className="fill-foreground text-[11px] font-medium"
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Chart 3b: Guardrail Activity */}
              <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs flex flex-col justify-between">
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    Guardrail Activity
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mb-2">
                    Evaluation breakdown across query sessions
                  </CardDescription>
                </div>

                <div className="h-[180px] w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={GUARDRAIL_PIE_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                        isAnimationActive={true}
                      >
                        {GUARDRAIL_PIE_DATA.map((entry, index) => (
                          <Cell key={`pie-cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="rounded-lg border border-border bg-popover p-2 px-3 text-xs shadow-md">
                                <span className="font-semibold text-foreground">
                                  {payload[0].name}: {payload[0].value}%
                                </span>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie Chart Legend */}
                <div className="pt-2 border-t border-border/50 flex items-center justify-around text-xs text-muted-foreground">
                  {GUARDRAIL_PIE_DATA.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span
                        className="size-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium text-foreground">
                        {item.name}: {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* 4. SYSTEM HEALTH ROW (5 Small Cards) */}
            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                System Health
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {HEALTH_SERVICES.map((service, idx) => (
                  <Card
                    key={idx}
                    className="p-3.5 border border-border/80 bg-card rounded-xl shadow-2xs transition-colors duration-200 hover:border-accent-primary/60"
                  >
                    <p className="text-xs font-semibold text-foreground truncate">
                      {service.name}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className="text-[10px] font-medium border-accent-success/40 bg-accent-success/10 text-accent-success px-2 py-0.5 flex items-center gap-1"
                      >
                        <span className="size-1.5 rounded-full bg-accent-success" />
                        {service.status}
                      </Badge>
                    </div>
                    <p className="mt-2 text-[10px] text-muted-foreground">
                      Last check: {service.lastCheck}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* 5. RECENT DEPLOYS TABLE (Full Width Card) */}
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs space-y-4">
              <div>
                <CardTitle className="text-base font-semibold text-foreground">
                  Recent Evaluation Runs
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Automated CI test results and guardrail evaluations (click any row for full details)
                </CardDescription>
              </div>

              {/* Horizontal Scrollable Table Wrapper */}
              <div className="w-full overflow-x-auto rounded-xl border border-border/60">
                <Table>
                  <TableHeader className="bg-muted/40">
                    <TableRow>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Commit
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Score
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground">
                        Status
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground text-right">
                        Time
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {RECENT_RUNS.map((run) => (
                      <TableRow
                        key={run.id}
                        onClick={() => handleRowClick(run)}
                        className="cursor-pointer hover:bg-muted/50 transition-colors"
                      >
                        <TableCell className="font-mono text-xs font-medium text-accent-primary">
                          {run.commit}
                        </TableCell>
                        <TableCell className="text-xs font-semibold text-foreground">
                          {run.score}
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
                        <TableCell className="text-xs text-muted-foreground text-right">
                          {run.time}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            {/* EVAL RUN DETAILS DIALOG */}
            <Dialog open={!!selectedRun} onOpenChange={(open) => !open && setSelectedRun(null)}>
              <DialogContent className="max-w-lg rounded-2xl p-6 border border-border bg-popover text-popover-foreground shadow-xl">
                {selectedRun && (
                  <>
                    {/* Dialog Header: Commit + Status Badge */}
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

                    {/* Dialog Body */}
                    <div className="space-y-5 pt-1">
                      {/* Timestamp Row */}
                      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Clock className="size-3.5 text-muted-foreground/80 shrink-0" />
                        <span>{selectedRun.timestamp} ({selectedRun.time})</span>
                      </div>

                      {/* 3-Column Stat Row (Faithfulness, Relevance, Safety) */}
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

                      {/* Summary Section */}
                      <div className="space-y-1">
                        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Summary
                        </h4>
                        <p className="text-xs text-foreground leading-relaxed">
                          {selectedRun.summary}
                        </p>
                      </div>

                      {/* Highlighted Callout Box if Blocked */}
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

                      {/* Changed Files List */}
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

                    {/* Dialog Footer */}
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
          </div>
        )}
      </main>
    </div>
  );
}
