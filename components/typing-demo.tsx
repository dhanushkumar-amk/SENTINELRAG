"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const demos = [
  {
    query: "What changed in the v2.3 compliance policy?",
    answer:
      "The v2.3 compliance policy introduces three key changes: mandatory encryption at rest for all PII fields, a 90-day data retention ceiling for audit logs, and quarterly third-party penetration testing.",
    confidence: "High confidence",
    sources: ["compliance-policy-v2.3.pdf", "internal-memo-2024-03.md"],
  },
  {
    query: "What are our current rate limits for the embeddings API?",
    answer:
      "The embeddings API enforces 200 requests/minute per org and 50 requests/minute per user. Burst allowance is 3x for 10-second windows. Exceeding limits returns a 429 with a Retry-After header.",
    confidence: "High confidence",
    sources: ["api-rate-limits.md", "platform-config.yaml"],
  },
  {
    query: "How does the memory decay system decide what to forget?",
    answer:
      "Memory entries start with a confidence score based on interaction frequency and recency. Each day without reinforcement reduces the score by 0.03. Entries below 0.15 are soft-deleted and moved to the decayed archive.",
    confidence: "Medium confidence",
    sources: ["memory-architecture.md"],
  },
];

/**
 * Live typing demo — cycles through query/answer pairs with
 * character-by-character typing and word-by-word streaming.
 * Loops continuously. Respects prefers-reduced-motion (shows first demo static).
 */
export function TypingDemo() {
  const [demoIdx, setDemoIdx] = useState(0);
  const [queryText, setQueryText] = useState("");
  const [answerWords, setAnswerWords] = useState(0);
  const [showMeta, setShowMeta] = useState(false);
  const [phase, setPhase] = useState<"typing" | "pause" | "streaming" | "hold" | "fade">("typing");
  const [faded, setFaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useRef(false);

  const demo = demos[demoIdx];
  const answerWordList = demo.answer.split(" ");

  // Check reduced motion once on mount
  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion.current) {
      setQueryText(demos[0].query);
      setAnswerWords(demos[0].answer.split(" ").length);
      setShowMeta(true);
      setPhase("hold");
    }
  }, []);

  const reset = useCallback((nextIdx: number) => {
    setFaded(true);
    timerRef.current = setTimeout(() => {
      setDemoIdx(nextIdx);
      setQueryText("");
      setAnswerWords(0);
      setShowMeta(false);
      setFaded(false);
      setPhase("typing");
    }, 400);
  }, []);

  useEffect(() => {
    if (reducedMotion.current) return;

    if (phase === "typing") {
      if (queryText.length < demo.query.length) {
        timerRef.current = setTimeout(() => {
          setQueryText(demo.query.slice(0, queryText.length + 1));
        }, 30);
      } else {
        timerRef.current = setTimeout(() => {
          setPhase("pause");
        }, 30);
      }
    } else if (phase === "pause") {
      timerRef.current = setTimeout(() => {
        setShowMeta(true);
        setPhase("streaming");
      }, 400);
    } else if (phase === "streaming") {
      if (answerWords < answerWordList.length) {
        timerRef.current = setTimeout(() => {
          setAnswerWords((p) => p + 1);
        }, 60);
      } else {
        timerRef.current = setTimeout(() => {
          setPhase("hold");
        }, 60);
      }
    } else if (phase === "hold") {
      timerRef.current = setTimeout(() => {
        reset((demoIdx + 1) % demos.length);
      }, 3000);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [phase, queryText, answerWords, demo, answerWordList.length, demoIdx, reset]);

  const visibleAnswer = answerWordList.slice(0, answerWords).join(" ");

  return (
    <div
      className={`mx-auto max-w-[720px] overflow-hidden rounded-xl border border-border bg-card text-left transition-opacity duration-400 ${
        faded ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-accent-success" />
          <span className="text-xs font-medium">SentinelRAG Chat</span>
        </div>
        <span className="text-xs text-muted-foreground">v2.3 · 3 sources connected</span>
      </div>

      {/* Chat messages */}
      <div className="space-y-5 px-5 py-5" style={{ minHeight: 220 }}>
        {/* User message */}
        {queryText && (
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-lg rounded-br-sm bg-muted px-4 py-2.5 text-sm">
              {queryText}
              {phase === "typing" && (
                <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-foreground" />
              )}
            </div>
          </div>
        )}

        {/* AI response */}
        {answerWords > 0 && (
          <div className="flex justify-start">
            <div className="max-w-[85%] space-y-3">
              <div className="rounded-lg rounded-bl-sm border border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                {visibleAnswer}
                {phase === "streaming" && (
                  <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-accent-primary" />
                )}
              </div>

              {/* Metadata */}
              {showMeta && (
                <div
                  className={`flex flex-wrap items-center gap-2 transition-opacity duration-300 ${
                    answerWords > 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="inline-flex items-center rounded-md bg-accent-success/10 px-2 py-0.5 text-xs font-medium text-accent-success">
                    ✓ {demo.confidence}
                  </span>
                  {demo.sources.map((src) => (
                    <span
                      key={src}
                      className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="border-t border-border px-5 py-3">
        <div className="flex items-center rounded-lg border border-border px-3 py-2">
          <span className="flex-1 text-sm text-muted-foreground/50">Ask a follow-up…</span>
          <div className="flex size-6 items-center justify-center rounded-md bg-accent-primary/10">
            <svg
              className="size-3.5 text-accent-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
