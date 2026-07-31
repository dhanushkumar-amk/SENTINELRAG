"use client";

import React, { useState, useEffect, useRef } from "react";
import { Header } from "@/components/header";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Badge } from "@/components/ui/badge";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import {
  DesktopMemorySidebar,
  MobileMemorySheet,
  MemoryToggle,
} from "@/components/memory-sidebar";
import {
  ArrowUp,
  Bot,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  confidence?: "High confidence" | "Medium confidence";
  citations?: string[];
  isStreaming?: boolean;
  statusText?: string;
}

const FAKE_ANSWERS = [
  {
    answer:
      "In the v2.3 update, the compliance policy was updated to enforce automated audit logging for all RAG retrieval pipelines. Section 4.2 specifically mandates encrypted session memory storage and reduces maximum PII retention to 30 days. Additionally, real-time guardrail evaluations are now required prior to generating model responses.",
    citations: ["Compliance Policy v2.3 §4.2", "Data Retention Guide"],
  },
  {
    answer:
      "The ingested updates for this week include automated daily vector indexing, enhanced semantic re-ranking for query contexts, and a revised encryption protocol for all multi-tenant databases. All system logs now undergo strict automated PII scrubbing before storage.",
    citations: ["Ingestion Pipeline Audit v4.1", "Security Compliance Manual"],
  },
  {
    answer:
      "Yes, Section 4.2 directly shortens the data retention window for non-aggregated telemetry from 90 days down to 30 days. All stored vector embeddings and chat history references will automatically expire after the 30-day window unless flagged for legal hold.",
    citations: ["Section 4.2 Clause B", "Vector Store Retention Specs"],
  },
  {
    answer:
      "Your current confidence profile is rated as High across 94% of evaluated RAG response outputs. Strict guardrail filtering was active for all 12 recent sessions, resulting in zero hallucination flags or safety policy violations.",
    citations: ["RAG Evaluation Metric Report", "Guardrail Telemetry Log"],
  },
];

const EXAMPLE_PROMPTS = [
  {
    icon: Sparkles,
    text: "What changed in the v2.3 compliance policy?",
  },
  {
    icon: MessageSquare,
    text: "Summarize this week's ingested updates",
  },
  {
    icon: FileText,
    text: "Does this affect the retention window?",
  },
  {
    icon: ShieldCheck,
    text: "What's my current confidence profile?",
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [queriesRemaining, setQueriesRemaining] = useState(12);
  const [fakeIndex, setFakeIndex] = useState(0);
  const [mobileMemoryOpen, setMobileMemoryOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (overrideText?: string) => {
    const textToSend = (overrideText ?? inputVal).trim();
    if (!textToSend || isGenerating) return;

    setIsGenerating(true);
    if (queriesRemaining > 0) {
      setQueriesRemaining((prev) => prev - 1);
    }

    const userMsgId = Date.now().toString();
    const assistantMsgId = (Date.now() + 1).toString();

    // Push User message
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: textToSend,
    };

    // Push placeholder Assistant message
    const assistantMsg: ChatMessage = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      isStreaming: true,
      statusText: "Checking guardrails...",
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInputVal("");

    const fakeData = FAKE_ANSWERS[fakeIndex % FAKE_ANSWERS.length];
    setFakeIndex((prev) => prev + 1);

    // Sequence 1: Status updates
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? { ...msg, statusText: "Retrieving context..." }
            : msg
        )
      );
    }, 400);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? { ...msg, statusText: "Generating..." }
            : msg
        )
      );
    }, 800);

    // Sequence 2: Start word-by-word reveal after ~1200ms
    setTimeout(() => {
      // Clear statusText
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId ? { ...msg, statusText: undefined } : msg
        )
      );

      const words = fakeData.answer.split(" ");
      let currentWordIndex = 0;

      const interval = setInterval(() => {
        currentWordIndex++;
        const currentContent = words.slice(0, currentWordIndex).join(" ");

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? { ...msg, content: currentContent }
              : msg
          )
        );

        if (currentWordIndex >= words.length) {
          clearInterval(interval);
          const randomConfidence =
            Math.random() > 0.4 ? "High confidence" : "Medium confidence";

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? {
                    ...msg,
                    isStreaming: false,
                    confidence: randomConfidence,
                    citations: fakeData.citations,
                  }
                : msg
            )
          );
          setIsGenerating(false);
        }
      }, 60);
    }, 1200);
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground">
      {/* Top Global Header with Memory Toggle */}
      <Header
        fullWidth
        rightActions={
          <MemoryToggle onMobileClick={() => setMobileMemoryOpen(true)} />
        }
      />

      {/* Main Content Area - Below Header (pt-14) */}
      <main className="flex flex-1 min-h-0 pt-14 overflow-hidden">
        {/* Chat Content Column (Flex-1) */}
        <div className="flex flex-1 flex-col min-h-0 min-w-0 overflow-hidden transition-all duration-300">
          {/* Zone 1: Scrollable Message Area / Empty State */}
          <div className="flex-1 min-h-0 w-full overflow-hidden">
            {messages.length === 0 ? (
              /* EMPTY STATE */
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
                  <Sparkles className="size-3.5 text-accent-primary" />
                  <span>SentinelRAG AI Agent</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Ask SentinelRAG anything
                </h2>
                <p className="mt-2 max-w-md text-xs text-muted-foreground leading-relaxed sm:text-sm">
                  Answers are grounded in live data, checked by a guardrail agent,
                  and scored for confidence.
                </p>

                {/* 2x2 Example Prompt Cards */}
                <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXAMPLE_PROMPTS.map((prompt, idx) => {
                    const Icon = prompt.icon;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(prompt.text)}
                        className="group flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 text-left text-xs transition-all hover:border-accent-primary hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-accent-primary transition-colors group-hover:bg-accent-primary/10">
                          <Icon className="size-3.5" />
                        </div>
                        <span className="font-medium text-foreground group-hover:text-accent-primary transition-colors leading-snug">
                          {prompt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* MESSAGE LIST */
              <MessageScroller className="h-full w-full">
                <MessageScrollerViewport className="px-4 py-6 sm:px-6">
                  <MessageScrollerContent className="mx-auto max-w-3xl space-y-6">
                    {messages.map((msg) => (
                      <MessageScrollerItem key={msg.id}>
                        {msg.role === "user" ? (
                          /* User Message */
                          <Message align="end" className="gap-3">
                            <MessageContent>
                              <Bubble align="end" className="max-w-[90%] sm:max-w-[75%]">
                                <BubbleContent className="bg-accent-primary text-white font-normal shadow-xs">
                                  {msg.content}
                                </BubbleContent>
                              </Bubble>
                            </MessageContent>
                            <MessageAvatar className="size-8 shrink-0 rounded-full bg-accent-primary/20 text-accent-primary flex items-center justify-center font-medium">
                              <User className="size-4" />
                            </MessageAvatar>
                          </Message>
                        ) : (
                          /* Assistant Message */
                          <Message align="start" className="gap-3">
                            <MessageAvatar className="size-8 shrink-0 rounded-lg border border-border bg-card text-accent-primary flex items-center justify-center shadow-xs">
                              <Bot className="size-4" />
                            </MessageAvatar>
                            <MessageContent>
                              {/* Status row above bubble when sequence is starting */}
                              {msg.statusText && (
                                <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground px-1">
                                  <Spinner className="size-3 text-accent-primary" />
                                  <span>{msg.statusText}</span>
                                </div>
                              )}

                              <Bubble align="start" variant="outline" className="max-w-[90%] sm:max-w-[75%]">
                                <BubbleContent className="bg-card border border-border text-foreground leading-relaxed shadow-xs">
                                  {msg.isStreaming && !msg.content ? (
                                    /* Typing indicator dots */
                                    <div className="flex items-center gap-1 py-1 px-1">
                                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce" />
                                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:150ms]" />
                                      <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:300ms]" />
                                    </div>
                                  ) : (
                                    <>
                                      {msg.content}
                                      {msg.isStreaming && (
                                        <span className="inline-block animate-pulse text-accent-primary font-bold ml-0.5">
                                          ▍
                                        </span>
                                      )}
                                    </>
                                  )}
                                </BubbleContent>
                              </Bubble>

                              {/* Metadata Badges (Confidence + Citations) */}
                              {!msg.isStreaming && (msg.confidence || msg.citations) && (
                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 px-0.5 animate-in fade-in duration-300">
                                  {msg.confidence && (
                                    <Badge
                                      variant="outline"
                                      className={`text-[11px] font-medium px-2 py-0.5 ${
                                        msg.confidence === "High confidence"
                                          ? "border-accent-success/40 bg-accent-success/10 text-accent-success"
                                          : "border-muted-foreground/30 bg-muted/50 text-muted-foreground"
                                      }`}
                                    >
                                      {msg.confidence}
                                    </Badge>
                                  )}
                                  {msg.citations?.map((cite, cIdx) => (
                                    <Badge
                                      key={cIdx}
                                      variant="outline"
                                      className="cursor-pointer border-border bg-muted/40 text-muted-foreground text-[11px] px-2 py-0.5 transition-colors hover:border-accent-primary hover:text-accent-primary"
                                    >
                                      {cite}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </MessageContent>
                          </Message>
                        )}
                      </MessageScrollerItem>
                    ))}
                    <div ref={messagesEndRef} />
                  </MessageScrollerContent>
                </MessageScrollerViewport>
              </MessageScroller>
            )}
          </div>

          {/* Zone 2: Fixed Input Bar at Bottom */}
          <div className="border-t border-border bg-background/95 backdrop-blur-md p-4 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <InputGroup className="relative items-end rounded-2xl border border-border bg-input/20 p-1.5 focus-within:border-accent-primary focus-within:ring-1 focus-within:ring-accent-primary transition-all shadow-xs">
                <InputGroupTextarea
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask SentinelRAG anything..."
                  rows={1}
                  disabled={isGenerating}
                  className="min-h-[44px] max-h-[160px] py-2.5 px-3 text-sm placeholder:text-muted-foreground focus:outline-none resize-none border-0 bg-transparent shadow-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                <InputGroupAddon align="inline-end" className="pb-1.5 pr-1.5">
                  <InputGroupButton
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!inputVal.trim() || isGenerating}
                    className="size-8 rounded-lg bg-accent-primary text-white hover:bg-accent-primary/90 disabled:opacity-50 transition-colors p-0 flex items-center justify-center shrink-0"
                  >
                    <ArrowUp className="size-4" />
                    <span className="sr-only">Send message</span>
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>

              {/* Subtext info row */}
              <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-1 px-1 text-[11px] text-muted-foreground">
                <span>{queriesRemaining} queries remaining today</span>
                <span>SentinelRAG can make mistakes. Verify important information.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Persistent Desktop Memory Sidebar Column (300px fixed width on right) */}
        <DesktopMemorySidebar />

        {/* Mobile Overlay Sheet (<1024px) */}
        <MobileMemorySheet
          open={mobileMemoryOpen}
          onOpenChange={setMobileMemoryOpen}
        />
      </main>
    </div>
  );
}
