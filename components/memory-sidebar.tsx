"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useMemoryStore } from "@/lib/store/use-memory-store";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Item,
  ItemHeader,
  ItemTitle,
  ItemContent,
  ItemDescription,
  ItemActions,
  ItemGroup,
} from "@/components/ui/item";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Brain, Search, X, Info, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};
function useIsHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Shared inner content for Memory Sidebar using standard shadcn UI components
 */
export function MemorySidebarContent() {
  const { memories, removeMemory, clearAllMemories } = useMemoryStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  // Client-side filtering by search string
  const filteredMemories = memories.filter((item) =>
    item.text.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setTimeout(() => {
      removeMemory(id);
      setDeletingId(null);
      toast("Memory removed");
    }, 200);
  };

  const handleClearAll = () => {
    clearAllMemories();
    setIsClearDialogOpen(false);
    toast("All memory cleared");
  };

  return (
    <div className="flex h-full w-full flex-col bg-card text-card-foreground">
      {/* 1. Header Row */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-border/80 bg-card">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg border border-accent-primary/30 bg-accent-primary/10 text-accent-primary">
            <Brain className="size-4" />
          </div>
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Memory
          </h3>
        </div>
        <Badge
          variant="outline"
          className="text-[11px] font-medium border-accent-primary/40 bg-accent-primary/10 text-accent-primary px-2.5 py-0.5"
        >
          {memories.length} active
        </Badge>
      </div>

      {/* 2. Small Search Input */}
      <div className="p-3 border-b border-border/60 bg-muted/20">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search memory..."
            className="pl-9 pr-7 h-8 text-xs rounded-lg bg-background border-border/80 focus-visible:ring-1 focus-visible:ring-accent-primary placeholder:text-muted-foreground/70"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="size-3" />
              <span className="sr-only">Clear search</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Scrollable List using ScrollArea & Item */}
      <ScrollArea className="flex-1 px-3 py-3">
        {filteredMemories.length > 0 ? (
          <ItemGroup className="gap-2.5">
            {filteredMemories.map((item) => {
              const isDeleting = deletingId === item.id;

              return (
                <Item
                  key={item.id}
                  variant="outline"
                  size="sm"
                  className={cn(
                    "group/item relative flex-col items-start gap-2 rounded-xl border border-border/70 bg-card p-3 shadow-2xs transition-all duration-200 hover:border-accent-primary/40 hover:bg-muted/30",
                    isDeleting && "opacity-0 translate-x-2 transition-all duration-200"
                  )}
                >
                  <ItemHeader className="w-full items-start justify-between gap-2">
                    <ItemTitle className="text-xs font-semibold text-foreground leading-snug line-clamp-2">
                      {item.text}
                    </ItemTitle>

                    <ItemActions className="gap-0.5 shrink-0">
                      {/* Tooltip for "why remembered" */}
                      <TooltipProvider delay={100}>
                        <Tooltip>
                          <TooltipTrigger className="text-muted-foreground hover:text-accent-primary transition-colors p-1 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer">
                            <Info className="size-3.5" />
                            <span className="sr-only">Why remembered</span>
                          </TooltipTrigger>
                          <TooltipContent
                            side="left"
                            className="max-w-[210px] text-[11px] p-2 bg-foreground text-background shadow-md"
                          >
                            {item.why}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      {/* Delete Icon Button (revealed on hover) */}
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => handleDelete(item.id)}
                        className="size-6 opacity-0 group-hover/item:opacity-100 transition-opacity duration-150 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="size-3.5" />
                        <span className="sr-only">Delete memory</span>
                      </Button>
                    </ItemActions>
                  </ItemHeader>

                  <ItemContent className="w-full gap-1.5 pt-0.5">
                    {/* Confidence Progress bar */}
                    <Progress
                      value={item.confidence * 100}
                      className="h-1.5 w-full rounded-full bg-muted overflow-hidden [&_[data-slot=progress-indicator]]:bg-accent-primary"
                    />
                    <ItemDescription className="text-[11px] text-muted-foreground font-normal">
                      Confidence: {item.confidence.toFixed(2)} · Decays in {item.decayDays}d
                    </ItemDescription>
                  </ItemContent>
                </Item>
              );
            })}
          </ItemGroup>
        ) : (
          /* 4. Empty State */
          <div className="flex h-48 w-full flex-col items-center justify-center p-4 text-center">
            {memories.length === 0 ? (
              <>
                <div className="mb-2.5 flex size-10 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                  <Brain className="size-4 text-accent-primary/80" />
                </div>
                <p className="text-xs font-semibold text-foreground">
                  No memories yet
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground leading-normal max-w-[200px]">
                  SentinelRAG will remember useful context as you chat.
                </p>
              </>
            ) : (
              <>
                <div className="mb-2.5 flex size-10 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                  <Search className="size-4 text-muted-foreground" />
                </div>
                <p className="text-xs font-semibold text-foreground">
                  No matching memories
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground leading-normal max-w-[200px]">
                  Try searching with a different term.
                </p>
              </>
            )}
          </div>
        )}
      </ScrollArea>

      <Separator className="bg-border/60" />

      {/* 5. Sidebar Footer with Outline Clear Button & AlertDialog */}
      <div className="p-3 bg-muted/10">
        <Button
          variant="outline"
          size="sm"
          disabled={memories.length === 0}
          onClick={() => setIsClearDialogOpen(true)}
          className="w-full h-8 text-xs font-medium text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-colors border-border/80"
        >
          <Trash2 className="size-3.5 mr-1.5" />
          Clear all memory
        </Button>
      </div>

      {/* Confirm Clear AlertDialog */}
      <AlertDialog open={isClearDialogOpen} onOpenChange={setIsClearDialogOpen}>
        <AlertDialogContent size="sm" className="max-w-sm rounded-2xl p-5">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base font-semibold">
              Clear all memory?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
              This will permanently delete all remembered context. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 gap-2">
            <AlertDialogCancel className="h-8 text-xs rounded-lg">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleClearAll}
              className="h-8 text-xs rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

/**
 * Desktop Memory Sidebar Column (Width 300px ↔ 0, opacity 0.25s ease)
 */
export function DesktopMemorySidebar() {
  const { isSidebarOpen } = useMemoryStore();
  const hydrated = useIsHydrated();

  if (!hydrated) return null;

  return (
    <Collapsible open={isSidebarOpen} className="hidden lg:block h-full">
      <CollapsibleContent
        className={cn(
          "h-full border-l border-border bg-card transition-[width,opacity] duration-250 ease-in-out overflow-hidden shrink-0",
          isSidebarOpen ? "w-[300px] opacity-100" : "w-0 opacity-0 border-l-0 pointer-events-none"
        )}
      >
        <div className="w-[300px] h-full">
          <MemorySidebarContent />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

/**
 * Mobile Memory Sheet Overlay (<1024px)
 */
export function MobileMemorySheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[300px] sm:w-[320px] p-0 border-l border-border bg-card focus:outline-none"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Memory Panel</SheetTitle>
          <SheetDescription>View and manage saved context memories</SheetDescription>
        </SheetHeader>
        <MemorySidebarContent />
      </SheetContent>
    </Sheet>
  );
}

/**
 * Memory Toggle Icon Button
 */
export function MemoryToggle({
  onMobileClick,
}: {
  onMobileClick?: () => void;
}) {
  const { isSidebarOpen, toggleSidebar, memories } = useMemoryStore();
  const hydrated = useIsHydrated();

  const handleClick = () => {
    if (window.innerWidth < 1024) {
      if (onMobileClick) onMobileClick();
    } else {
      toggleSidebar();
    }
  };

  return (
    <TooltipProvider delay={100}>
      <Tooltip>
        <TooltipTrigger
          onClick={handleClick}
          className={cn(
            "relative flex items-center justify-center size-8 rounded-lg border border-border/60 bg-card/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
            hydrated && isSidebarOpen && "border-accent-primary/40 bg-accent-primary/10 text-accent-primary"
          )}
        >
          <Brain className="size-4" />
          {hydrated && memories.length > 0 && (
            <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent-primary text-[10px] font-bold text-white shadow-xs">
              {memories.length}
            </span>
          )}
          <span className="sr-only">Toggle Memory Sidebar</span>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-xs">
          Toggle Memory ({hydrated ? memories.length : 0} active)
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
