"use client";

import { useState, useRef, useEffect, useCallback, type ElementType } from "react";
import Link from "next/link";
import {
  Monitor,
  Network,
  Shield,
  BookOpen,
  Cpu,
  Rss,
  GitPullRequest,
  Database,
  Layers,
  Zap,
  ArrowDown,
  ExternalLink,
  ChevronDown,
  Check,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FadeIn } from "@/components/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/* ------------------------------------------------------------------ */
/* Data Definitions                                                   */
/* ------------------------------------------------------------------ */

interface ServiceDetail {
  id: string;
  name: string;
  category: "Client" | "Edge" | "Service" | "Data Store";
  icon: ElementType;
  shortRole: string;
  fullRole: string;
  tech: string[];
  responsibilities: string[];
  talksTo: string[]; // IDs of services it talks to
}

const services: ServiceDetail[] = [
  {
    id: "frontend",
    name: "Frontend (Next.js)",
    category: "Client",
    icon: Monitor,
    shortRole: "User interface, client state & streaming response renderer.",
    fullRole: "Next.js 14 App Router application delivering real-time streaming RAG responses and dynamic UI interaction.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "shadcn/ui", "next-themes"],
    responsibilities: [
      "Renders real-time chat messages with token-by-token SSE streaming and confidence badges",
      "Manages client state for dark/light theme switching, memory tab filters, and keyboard shortcuts",
      "Connects to API Gateway over secure HTTPS / SSE streams",
      "Optimized for responsive mobile layouts and zero-reflow layout shifts",
    ],
    talksTo: ["gateway"],
  },
  {
    id: "gateway",
    name: "API Gateway",
    category: "Edge",
    icon: Network,
    shortRole: "Auth, rate limiting, request routing & OpenTelemetry tracing.",
    fullRole: "Central entry point handling request authentication, tenant rate-limiting, and microservice orchestration.",
    tech: ["Node.js", "Express", "Express-Rate-Limit", "OpenTelemetry", "JWT"],
    responsibilities: [
      "Validates bearer tokens and user credentials for all incoming API endpoints",
      "Executes token-bucket rate limiting using Redis counter keys per IP and organization",
      "Orchestrates calls across Guardrail, Memory, and RAG Core services",
      "Injects correlation IDs into downstream headers for end-to-end distributed tracing",
    ],
    talksTo: ["frontend", "guardrail", "memory", "rag-core"],
  },
  {
    id: "ingestion",
    name: "Ingestion Worker",
    category: "Service",
    icon: Rss,
    shortRole: "Continuous sync for Confluence, Notion & SharePoint APIs.",
    fullRole: "Background ingestion worker processing document deltas and updating vector indices asynchronously.",
    tech: ["Node.js", "BullMQ", "Unstructured.io", "LangChain", "Qdrant SDK"],
    responsibilities: [
      "Polls Confluence, Notion, and SharePoint APIs for document revisions every 5 minutes",
      "Extracts text, strips formatting, and splits documents into semantic chunk trees",
      "Generates dense vector embeddings via embedding models",
      "Upserts vectors to Qdrant and writes document metadata to PostgreSQL",
    ],
    talksTo: ["qdrant", "postgres"],
  },
  {
    id: "guardrail",
    name: "Guardrail Service",
    category: "Service",
    icon: Shield,
    shortRole: "Input/output security checks, PII scanning & toxicity filtering.",
    fullRole: "Real-time security pipeline checking queries and responses for PII, prompt injection, and hallucinations.",
    tech: ["Python 3.11", "FastAPI", "Microsoft Presidio", "Guardrails AI"],
    responsibilities: [
      "Scans user inputs for prompt injection attacks and toxic language patterns",
      "Filters outgoing model responses for PII patterns (SSN, credit cards, emails)",
      "Verifies answer citations against retrieved context passages to detect hallucinations",
      "Caches known block patterns in Redis for sub-5ms rejection of malicious queries",
    ],
    talksTo: ["gateway", "postgres", "redis"],
  },
  {
    id: "memory",
    name: "Memory Service",
    category: "Service",
    icon: BookOpen,
    shortRole: "User context persistence & confidence-based score decay.",
    fullRole: "Context management service maintaining user facts and session preferences across queries.",
    tech: ["Python 3.11", "Redis", "SQLAlchemy", "Pydantic", "PostgreSQL"],
    responsibilities: [
      "Stores user preferences, roles, and historical query context per session",
      "Applies exponential confidence decay: idle memory entries fade out over time",
      "Provides top-K relevant user memories to RAG Core Service during prompt assembly",
      "Exposes REST endpoints for inspecting and soft-deleting user memory profiles",
    ],
    talksTo: ["gateway", "postgres", "redis"],
  },
  {
    id: "rag-core",
    name: "RAG Core Service",
    category: "Service",
    icon: Cpu,
    shortRole: "Hybrid search retrieval, reranking & grounded answer synthesis.",
    fullRole: "Core RAG engine executing vector search, reranking context, and streaming grounded LLM answers.",
    tech: ["Python 3.11", "FastAPI", "Qdrant Client", "LlamaIndex", "bge-reranker-large"],
    responsibilities: [
      "Performs hybrid retrieval combining Qdrant vector similarity and Postgres keyword matching",
      "Reranks candidate chunks using a cross-encoder model to maximize relevance",
      "Assembles grounded prompts enriched with user memory and retrieved context passages",
      "Streams response tokens directly back to API Gateway while computing confidence scores",
    ],
    talksTo: ["gateway", "postgres", "qdrant", "redis"],
  },
  {
    id: "eval-ci",
    name: "Eval / CI Service",
    category: "Service",
    icon: GitPullRequest,
    shortRole: "Automated regression testing (300+ golden test queries) in CI.",
    fullRole: "Evaluation suite executing 300+ benchmark tests on every commit to block quality regressions.",
    tech: ["Python 3.11", "Ragas", "PyTest", "GitHub Actions", "PostgreSQL"],
    responsibilities: [
      "Runs 300+ golden test queries against RAG Core Service in an isolated CI test sandbox",
      "Measures faithfulness, answer relevance, and context recall scores using Ragas",
      "Persists evaluation history in PostgreSQL to track quality trends across commits",
      "Blocks GitHub PR merges if faithfulness drops below 0.85 or toxicity exceeds 0.05",
    ],
    talksTo: ["rag-core", "postgres"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    category: "Data Store",
    icon: Database,
    shortRole: "Relational store for user profiles, document metadata & audit logs.",
    fullRole: "Primary relational database maintaining system state, source metadata, and full audit logs.",
    tech: ["PostgreSQL 16", "pgvector", "Prisma ORM"],
    responsibilities: [
      "Stores user accounts, organization settings, and role-based permissions",
      "Maintains document sync status, chunk metadata, and source URLs",
      "Records full audit traces of every query, evaluation run, and guardrail event",
    ],
    talksTo: ["ingestion", "guardrail", "memory", "rag-core", "eval-ci"],
  },
  {
    id: "qdrant",
    name: "Qdrant Vector DB",
    category: "Data Store",
    icon: Layers,
    shortRole: "High-density vector collection store with HNSW index.",
    fullRole: "Vector database indexing document embeddings for sub-15ms semantic search queries.",
    tech: ["Qdrant Cloud", "HNSW Payload Indexing"],
    responsibilities: [
      "Stores 1536-dimensional embeddings with payload filters for tenant isolation",
      "Delivers sub-15ms nearest-neighbor vector search queries under heavy load",
      "Supports payload filtering by source type, organization ID, and access controls",
    ],
    talksTo: ["ingestion", "rag-core"],
  },
  {
    id: "redis",
    name: "Redis Cache",
    category: "Data Store",
    icon: Zap,
    shortRole: "Session cache, rate limit counters & task queue broker.",
    fullRole: "In-memory cache storing active sessions, rate-limit buckets, and BullMQ task queues.",
    tech: ["Redis Enterprise", "Pub/Sub", "BullMQ Broker"],
    responsibilities: [
      "Caches active user session tokens and recent query embeddings",
      "Stores atomic rate-limiting counters for API Gateway API throttling",
      "Acts as event broker for BullMQ background ingestion jobs",
    ],
    talksTo: ["gateway", "guardrail", "memory", "rag-core"],
  },
];

/* Connections definition */
interface ConnectionDef {
  source: string;
  target: string;
}

const architectureConnections: ConnectionDef[] = [
  { source: "frontend", target: "gateway" },
  { source: "gateway", target: "ingestion" },
  { source: "gateway", target: "guardrail" },
  { source: "gateway", target: "memory" },
  { source: "gateway", target: "rag-core" },
  { source: "gateway", target: "eval-ci" },
  { source: "rag-core", target: "postgres" },
  { source: "rag-core", target: "qdrant" },
  { source: "rag-core", target: "redis" },
  { source: "memory", target: "postgres" },
  { source: "memory", target: "redis" },
  { source: "guardrail", target: "postgres" },
  { source: "ingestion", target: "qdrant" },
  { source: "ingestion", target: "postgres" },
  { source: "eval-ci", target: "postgres" },
];

/* ------------------------------------------------------------------ */
/* Flow Steps & Design Decisions                                      */
/* ------------------------------------------------------------------ */

const requestFlows = [
  {
    id: "chat-query",
    title: "Chat Query",
    description: "End-to-end user query execution with guardrails, memory, and hybrid retrieval.",
    steps: [
      {
        num: 1,
        title: "User submits query in UI",
        serviceId: "frontend",
        desc: "User enters prompt. Frontend opens streaming SSE connection to API Gateway.",
      },
      {
        num: 2,
        title: "API Gateway rate limit & auth check",
        serviceId: "gateway",
        desc: "Gateway verifies JWT token and checks Redis rate-limiting bucket.",
      },
      {
        num: 3,
        title: "Input guardrail validation",
        serviceId: "guardrail",
        desc: "Guardrail service scans for prompt injection and toxic patterns before proceeding.",
      },
      {
        num: 4,
        title: "User context retrieval",
        serviceId: "memory",
        desc: "Memory service retrieves relevant user preferences and session history.",
      },
      {
        num: 5,
        title: "Hybrid retrieval & synthesis",
        serviceId: "rag-core",
        desc: "RAG Core queries Qdrant (vectors) and Postgres (metadata), reranks results, and streams answer.",
      },
      {
        num: 6,
        title: "Output guardrail & delivery",
        serviceId: "guardrail",
        desc: "Output is scanned for PII and grounding before final delivery to Frontend.",
      },
    ],
  },
  {
    id: "ingestion",
    title: "Live Data Ingestion",
    description: "Automatic background sync from external document sources into vector storage.",
    steps: [
      {
        num: 1,
        title: "Source sync trigger",
        serviceId: "ingestion",
        desc: "Worker polls Confluence / Notion APIs or receives webhook event for changed document.",
      },
      {
        num: 2,
        title: "Text extraction & chunking",
        serviceId: "ingestion",
        desc: "Document text is extracted, sanitized, and segmented into semantic chunk trees.",
      },
      {
        num: 3,
        title: "Embedding generation & vector store push",
        serviceId: "ingestion",
        desc: "Worker generates vector embeddings and upserts payload into Qdrant collection.",
      },
      {
        num: 4,
        title: "Metadata & audit log persistence",
        serviceId: "postgres",
        desc: "Sync timestamp, chunk hashes, and permissions are written to PostgreSQL.",
      },
    ],
  },
  {
    id: "ci-eval",
    title: "CI Evaluation Run",
    description: "Automated regression testing pipeline gating GitHub deployment pull requests.",
    steps: [
      {
        num: 1,
        title: "Git Push / PR trigger",
        serviceId: "eval-ci",
        desc: "GitHub Actions workflow launches Eval Service container in CI test environment.",
      },
      {
        num: 2,
        title: "Golden dataset execution",
        serviceId: "eval-ci",
        desc: "Eval Service sends 300+ golden benchmark queries to RAG Core Service.",
      },
      {
        num: 3,
        title: "Ragas metric computation",
        serviceId: "eval-ci",
        desc: "Faithfulness, relevance, and recall metrics are computed for each output.",
      },
      {
        num: 4,
        title: "Deploy gate decision",
        serviceId: "eval-ci",
        desc: "Scores saved to Postgres. If faithfulness >= 0.85, CI gate passes and PR can merge.",
      },
    ],
  },
];

const designDecisions = [
  {
    title: "Caching Strategy",
    content:
      "SentinelRAG utilizes a multi-layer Redis caching layer. Active user sessions, JWT claims, and high-frequency embeddings are cached in-memory. This reduces database queries by 68% and keeps API Gateway latency under 15ms for warm routes.",
  },
  {
    title: "Rate Limiting & Throttling",
    content:
      "A sliding-window token bucket algorithm is executed at the API Gateway using atomic Redis scripts. Requests are throttled per IP and organization tier (e.g. 200 req/min for Enterprise, 50 req/min for Free), returning HTTP 429 with standard Retry-After headers when exceeded.",
  },
  {
    title: "Async Processing & Queues",
    content:
      "Heavy background workloads — such as parsing 500-page PDF compliance documents — are offloaded to BullMQ worker queues backed by Redis. This isolates long-running CPU tasks from user-facing query APIs, preserving sub-80ms response times.",
  },
  {
    title: "Service Isolation & Microservices",
    content:
      "Each of SentinelRAG's 7 services runs as an independent container with strict resource limits and decoupled dependencies. A failure in external source ingestion cannot crash the RAG Core chat query service.",
  },
  {
    title: "Idempotency & Deduplication",
    content:
      "Document chunks undergo SHA-256 content hashing prior to vector embedding. If a source document is re-synced without content changes, the ingestion worker skips embedding generation and Qdrant upserts, saving API costs and avoiding duplicate vectors.",
  },
  {
    title: "Horizontal Scalability",
    content:
      "RAG Core and Guardrail services are designed to be completely stateless. Kubernetes Horizontal Pod Autoscalers dynamically scale replica counts from 2 to 20 instances based on CPU utilization and incoming HTTP request queue depth.",
  },
  {
    title: "Observability & Audit Tracing",
    content:
      "Every user query generates a unique W3C trace parent ID at the API Gateway. OpenTelemetry instrumentation propagates this ID across Guardrail, Memory, and RAG Core, producing a complete timeline of retrieval, reranking, and generation in PostgreSQL audit logs.",
  },
  {
    title: "Graceful Degradation",
    content:
      "If the Qdrant vector database experiences high latency or connectivity issues, SentinelRAG automatically degrades to PostgreSQL pgvector keyword search. Users receive slightly less precise answers with a degraded-state badge rather than a 500 error.",
  },
];

/* ------------------------------------------------------------------ */
/* Service Card Component                                             */
/* ------------------------------------------------------------------ */

function ServiceRackCard({
  service,
  onSelect,
  hoveredId,
  onHover,
  setCardRef,
}: {
  service: ServiceDetail;
  onSelect: (id: string) => void;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  setCardRef: (id: string, el: HTMLDivElement | null) => void;
}) {
  const Icon = service.icon;

  // Connected check
  const isHovered = hoveredId === service.id;
  const isConnected =
    hoveredId !== null &&
    architectureConnections.some(
      (c) =>
        (c.source === hoveredId && c.target === service.id) ||
        (c.target === hoveredId && c.source === service.id)
    );
  const isDimmed = hoveredId !== null && !isHovered && !isConnected;

  return (
    <Card
      ref={(el) => setCardRef(service.id, el)}
      onClick={() => onSelect(service.id)}
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
      className={`group relative z-10 cursor-pointer border p-4 transition-all duration-300 ${
        isHovered
          ? "border-accent-primary bg-accent-primary/10 shadow-[0_6px_20px_-4px] shadow-accent-primary/30 -translate-y-0.5"
          : isConnected
          ? "border-accent-primary/60 bg-card -translate-y-0.5"
          : "border-border bg-card hover:border-accent-primary/50 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_-4px] hover:shadow-accent-primary/15"
      }`}
      style={{
        opacity: isDimmed ? 0.35 : 1,
      }}
    >
      {/* Icon in small square */}
      <div className="mb-3 flex size-8 items-center justify-center rounded-md border border-border bg-background transition-colors duration-250 group-hover:border-accent-primary/40">
        <Icon className={`size-4 transition-colors duration-250 ${isHovered || isConnected ? "text-accent-primary" : "text-muted-foreground group-hover:text-accent-primary"}`} />
      </div>

      {/* Name */}
      <h3 className="mb-1 text-sm font-semibold text-foreground">{service.name}</h3>

      {/* Short Role */}
      <p className="mb-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">
        {service.shortRole}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-1">
        {service.tech.slice(0, 3).map((t) => (
          <Badge key={t} variant="secondary" className="px-1.5 py-0 text-[10px] font-mono">
            {t}
          </Badge>
        ))}
        {service.tech.length > 3 && (
          <Badge variant="outline" className="px-1 py-0 text-[9px] text-muted-foreground">
            +{service.tech.length - 3}
          </Badge>
        )}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Layer Separator with Down Arrow                                    */
/* ------------------------------------------------------------------ */

function LayerSeparator({ label }: { label: string }) {
  return (
    <div className="my-6 flex flex-col items-center justify-center gap-1.5 text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <Separator className="w-16 sm:w-24" />
        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
          <ArrowDown className="size-3.5 text-accent-primary" />
          {label}
        </span>
        <Separator className="w-16 sm:w-24" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page Component                                                     */
/* ------------------------------------------------------------------ */

interface RenderedPath {
  id: string;
  source: string;
  target: string;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export default function ArchitecturePage() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [renderedPaths, setRenderedPaths] = useState<RenderedPath[]>([]);

  const setCardRef = useCallback((id: string, el: HTMLDivElement | null) => {
    cardRefs.current[id] = el;
  }, []);

  // Measure card coordinates relative to container and generate SVG bezier curves
  const measureConnections = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    // Skip complex SVG overlay on narrow mobile screens if layout is stacked
    if (window.innerWidth < 768) {
      setRenderedPaths([]);
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const paths: RenderedPath[] = [];

    architectureConnections.forEach((conn) => {
      const srcEl = cardRefs.current[conn.source];
      const tgtEl = cardRefs.current[conn.target];
      if (!srcEl || !tgtEl) return;

      const srcRect = srcEl.getBoundingClientRect();
      const tgtRect = tgtEl.getBoundingClientRect();

      const startX = srcRect.left - containerRect.left + srcRect.width / 2;
      const startY = srcRect.bottom - containerRect.top;

      const endX = tgtRect.left - containerRect.left + tgtRect.width / 2;
      const endY = tgtRect.top - containerRect.top;

      const midY = (startY + endY) / 2;
      const d = `M ${startX},${startY} C ${startX},${midY} ${endX},${midY} ${endX},${endY}`;

      paths.push({
        id: `${conn.source}-${conn.target}`,
        source: conn.source,
        target: conn.target,
        d,
        startX,
        startY,
        endX,
        endY,
      });
    });

    setRenderedPaths(paths);
  }, []);

  useEffect(() => {
    measureConnections();

    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(measureConnections, 100);
    };

    window.addEventListener("resize", handleResize);

    const observer = new ResizeObserver(() => {
      measureConnections();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [measureConnections]);

  const activeService = services.find((s) => s.id === activeServiceId);

  // Group services by category for rack layers
  const clientLayer = services.filter((s) => s.category === "Client");
  const edgeLayer = services.filter((s) => s.category === "Edge");
  const serviceLayer = services.filter((s) => s.category === "Service");
  const dataLayer = services.filter((s) => s.category === "Data Store");

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background text-foreground">
        {/* ----------------------------------------------------------- */}
        {/* 1. Page Header                                              */}
        {/* ----------------------------------------------------------- */}
        <section className="border-b border-border px-6 pb-14 pt-24">
          <div className="mx-auto max-w-[1100px]">
            <FadeIn>
              {/* Breadcrumb */}
              <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Link href="/" className="transition-colors hover:text-foreground">
                  SentinelRAG
                </Link>
                <span>/</span>
                <span className="font-medium text-foreground">Architecture</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                How it&apos;s built
              </h1>

              {/* Subhead */}
              <p className="mt-4 max-w-[680px] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Seven independent services, connected through a shared data layer
                — each one deployable, scalable, and testable on its own.
              </p>

              {/* Stat row */}
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1">
                  <span className="size-2 rounded-full bg-accent-primary" />
                  7 services
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1">
                  <span className="size-2 rounded-full bg-foreground/60" />
                  3 data stores
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1">
                  <span className="size-2 rounded-full bg-accent-success" />
                  1 CI deploy gate
                </span>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ----------------------------------------------------------- */}
        {/* 2. Layered Architecture View (Rack Diagram + Measured Lines) */}
        {/* ----------------------------------------------------------- */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-[1100px]">
            <FadeIn>
              <div className="mb-8 text-center sm:text-left">
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Layered Architecture
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Click any service card to view complete specifications, dependencies, and responsibilities. Hover to highlight connections.
                </p>
              </div>

              {/* Stacked Rack Container with DOM measurement wrapper */}
              <div ref={containerRef} className="relative space-y-6">
                {/* SVG Connections Overlay measured from real card positions */}
                <svg className="pointer-events-none absolute inset-0 -z-0 size-full overflow-visible motion-reduce:hidden">
                  {renderedPaths.map((p) => {
                    const isConnected =
                      hoveredCardId !== null &&
                      (p.source === hoveredCardId || p.target === hoveredCardId);
                    const isDimmed = hoveredCardId !== null && !isConnected;

                    return (
                      <g key={p.id}>
                        <path
                          d={p.d}
                          fill="none"
                          stroke={isConnected ? "var(--accent-primary)" : "var(--border)"}
                          strokeWidth={isConnected ? 2.5 : 1.5}
                          strokeDasharray={isConnected ? "4 2" : "none"}
                          opacity={isDimmed ? 0.15 : isConnected ? 1 : 0.6}
                          className="transition-all duration-200"
                        />
                        {/* Endpoint dots */}
                        <circle
                          cx={p.startX}
                          cy={p.startY}
                          r={isConnected ? 3.5 : 2.5}
                          fill={isConnected ? "var(--accent-primary)" : "var(--border)"}
                          opacity={isDimmed ? 0.15 : isConnected ? 1 : 0.6}
                          className="transition-all duration-200"
                        />
                        <circle
                          cx={p.endX}
                          cy={p.endY}
                          r={isConnected ? 3.5 : 2.5}
                          fill={isConnected ? "var(--accent-primary)" : "var(--border)"}
                          opacity={isDimmed ? 0.15 : isConnected ? 1 : 0.6}
                          className="transition-all duration-200"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Layer 1: Client */}
                <Card className="relative z-10 border border-border bg-card/60 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Layer 1 — Client
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      User Facing
                    </Badge>
                  </div>
                  <div className="mx-auto max-w-[420px]">
                    {clientLayer.map((s) => (
                      <ServiceRackCard
                        key={s.id}
                        service={s}
                        onSelect={setActiveServiceId}
                        hoveredId={hoveredCardId}
                        onHover={setHoveredCardId}
                        setCardRef={setCardRef}
                      />
                    ))}
                  </div>
                </Card>

                <LayerSeparator label="requests flow down" />

                {/* Layer 2: Edge */}
                <Card className="relative z-10 border border-border bg-card/60 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Layer 2 — Edge Gateway
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      Routing & Auth
                    </Badge>
                  </div>
                  <div className="mx-auto max-w-[420px]">
                    {edgeLayer.map((s) => (
                      <ServiceRackCard
                        key={s.id}
                        service={s}
                        onSelect={setActiveServiceId}
                        hoveredId={hoveredCardId}
                        onHover={setHoveredCardId}
                        setCardRef={setCardRef}
                      />
                    ))}
                  </div>
                </Card>

                <LayerSeparator label="requests flow down" />

                {/* Layer 3: Services */}
                <Card className="relative z-10 border border-border bg-card/60 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Layer 3 — Microservices
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      Core Logic
                    </Badge>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {serviceLayer.map((s) => (
                      <ServiceRackCard
                        key={s.id}
                        service={s}
                        onSelect={setActiveServiceId}
                        hoveredId={hoveredCardId}
                        onHover={setHoveredCardId}
                        setCardRef={setCardRef}
                      />
                    ))}
                  </div>
                </Card>

                <LayerSeparator label="reads / writes data" />

                {/* Layer 4: Data Stores */}
                <Card className="relative z-10 border border-border bg-card/60 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Layer 4 — Data Stores
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      Persistence Layer
                    </Badge>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {dataLayer.map((s) => (
                      <ServiceRackCard
                        key={s.id}
                        service={s}
                        onSelect={setActiveServiceId}
                        hoveredId={hoveredCardId}
                        onHover={setHoveredCardId}
                        setCardRef={setCardRef}
                      />
                    ))}
                  </div>
                </Card>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ----------------------------------------------------------- */}
        {/* 3. Request Flow Section (Tabs)                              */}
        {/* ----------------------------------------------------------- */}
        <section className="border-t border-border bg-muted/20 px-6 py-20">
          <div className="mx-auto max-w-[1100px]">
            <FadeIn>
              <div className="mb-12 text-center">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Follow a request end to end
                </h2>
                <p className="mx-auto mt-2 max-w-[540px] text-sm text-muted-foreground">
                  Step-by-step sequence of events moving through SentinelRAG&apos;s architecture.
                </p>
              </div>

              <Tabs defaultValue="chat-query" className="w-full">
                <div className="mb-8 flex justify-center">
                  <TabsList variant="default" className="p-1">
                    {requestFlows.map((flow) => (
                      <TabsTrigger key={flow.id} value={flow.id} className="px-4 text-xs sm:text-sm">
                        {flow.title}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {requestFlows.map((flow) => (
                  <TabsContent key={flow.id} value={flow.id} className="focus-visible:outline-none">
                    <Card className="rounded-xl border border-border p-6 sm:p-8">
                      <p className="mb-8 text-center text-sm italic text-muted-foreground">
                        {flow.description}
                      </p>

                      <div className="mx-auto max-w-[800px] space-y-6">
                        {flow.steps.map((step) => {
                          const serviceObj = services.find((s) => s.id === step.serviceId);
                          return (
                            <div key={step.num} className="flex items-start gap-4">
                              {/* Step circle */}
                              <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-accent-primary/30 bg-accent-primary/10 font-mono text-xs font-bold text-accent-primary">
                                {step.num}
                              </div>

                              {/* Step content */}
                              <div className="flex-1 space-y-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <h4 className="text-sm font-semibold">{step.title}</h4>
                                  {serviceObj && (
                                    <Badge
                                      onClick={() => setActiveServiceId(serviceObj.id)}
                                      variant="outline"
                                      className="cursor-pointer font-mono text-[10px] transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                                    >
                                      {serviceObj.name}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </FadeIn>
          </div>
        </section>

        {/* ----------------------------------------------------------- */}
        {/* 4. Design Decisions Section (Accordion)                     */}
        {/* ----------------------------------------------------------- */}
        <section className="border-t border-border px-6 py-20">
          <div className="mx-auto max-w-[900px]">
            <FadeIn>
              <div className="mb-12 text-center">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Why it&apos;s built this way
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Key technical tradeoffs and architectural patterns driving SentinelRAG.
                </p>
              </div>

              <div className="space-y-3">
                {designDecisions.map((decision, i) => (
                  <Collapsible key={decision.title} className="rounded-lg border border-border bg-card">
                    <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between p-4 text-left text-sm font-semibold transition-colors hover:text-accent-primary">
                      <span>{i + 1}. {decision.title}</span>
                      <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 in-data-panel-open:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="px-4 pb-4 pt-1">
                      <p className="border-t border-border/40 pt-3 text-xs font-normal leading-relaxed text-muted-foreground">
                        {decision.content}
                      </p>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ----------------------------------------------------------- */}
        {/* 5. Footer CTA                                               */}
        {/* ----------------------------------------------------------- */}
        <section className="border-t border-border bg-muted/30 px-6 py-20 text-center">
          <FadeIn>
            <div className="mx-auto max-w-[600px] space-y-4">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Want to see the code?
              </h2>
              <p className="text-sm text-muted-foreground">
                Explore the complete open-source implementation, schemas, and deployment scripts on GitHub.
              </p>
              <div className="pt-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent-primary px-6 py-2.5 text-sm font-medium text-white shadow-md transition-transform hover:bg-accent-primary/90 hover:scale-[1.02]"
                >
                  View on GitHub
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      {/* ----------------------------------------------------------- */}
      {/* Service Detail Modal Dialog                                 */}
      {/* ----------------------------------------------------------- */}
      <Dialog open={activeServiceId !== null} onOpenChange={(open) => !open && setActiveServiceId(null)}>
        {activeService && (
          <DialogContent className="max-w-xl p-6 sm:p-8">
            <DialogHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-md border border-border bg-background">
                    <activeService.icon className="size-4 text-accent-primary" />
                  </div>
                  <div>
                    <DialogTitle className="text-lg font-bold">{activeService.name}</DialogTitle>
                    <span className="text-xs text-muted-foreground">{activeService.category}</span>
                  </div>
                </div>
                <Badge className="border-0 bg-accent-success/15 text-[10px] text-accent-success">
                  Healthy
                </Badge>
              </div>

              <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
                {activeService.fullRole}
              </DialogDescription>
            </DialogHeader>

            {/* Tech Stack */}
            <div className="my-2 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeService.tech.map((t) => (
                  <Badge key={t} variant="secondary" className="font-mono text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Responsibilities */}
            <div className="my-2 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Key Responsibilities
              </h4>
              <ul className="space-y-1.5">
                {activeService.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent-success" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Talks to / Dependencies */}
            {activeService.talksTo.length > 0 && (
              <div className="mt-4 border-t border-border pt-4 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Depends On / Connects To
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeService.talksTo.map((targetId) => {
                    const targetObj = services.find((s) => s.id === targetId);
                    if (!targetObj) return null;
                    return (
                      <Badge
                        key={targetId}
                        onClick={() => setActiveServiceId(targetId)}
                        variant="outline"
                        className="cursor-pointer font-mono text-xs transition-colors hover:border-accent-primary/50 hover:bg-accent-primary/10 hover:text-accent-primary"
                      >
                        {targetObj.name} →
                      </Badge>
                    );
                  })}
                </div>
              </div>
            )}
          </DialogContent>
        )}
      </Dialog>

      <Footer />
    </>
  );
}
