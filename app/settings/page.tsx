"use client";

import React, { useState } from "react";
import { useTheme } from "next-themes";
import { Header } from "@/components/header";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  Camera,
  AlertTriangle,
  Moon,
  Sun,
  Laptop,
  Check,
  Download,
  Trash2,
  Database,
  UserCheck,
  Shield,
} from "lucide-react";
import { toast } from "sonner";
import { useMemoryStore } from "@/lib/store/use-memory-store";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const clearAllMemories = useMemoryStore((state) => state.clearAllMemories);

  // --- LOCAL STATE ---
  const [activeTab, setActiveTab] = useState<string>("profile");

  // Profile State
  const [name, setName] = useState<string>("Alex Rivera");
  const [email, setEmail] = useState<string>("alex.rivera@sentinelrag.io");

  // Preferences State
  const [emailNotifications, setEmailNotifications] = useState<boolean>(true);
  const [compactMode, setCompactMode] = useState<boolean>(false);
  const [showCitations, setShowCitations] = useState<boolean>(true);

  // Inline "Saved" indicator state per toggle
  const [savedNotifications, setSavedNotifications] = useState<boolean>(false);
  const [savedCompact, setSavedCompact] = useState<boolean>(false);
  const [savedCitations, setSavedCitations] = useState<boolean>(false);

  // AlertDialog open states
  const [isClearMemoryDialogOpen, setIsClearMemoryDialogOpen] = useState<boolean>(false);
  const [isDeleteAccountDialogOpen, setIsDeleteAccountDialogOpen] = useState<boolean>(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Profile updated");
  };

  const triggerSavedFeedback = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter(true);
    setTimeout(() => setter(false), 1500);
  };

  const handleClearMemoryConfirm = () => {
    clearAllMemories();
    setIsClearMemoryDialogOpen(false);
    toast("All memory cleared");
  };

  const handleDeleteAccountConfirm = () => {
    setIsDeleteAccountDialogOpen(false);
    toast("Account deletion requested");
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col">
      {/* Top Navigation Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 pt-20 pb-16 space-y-8">
        {/* PAGE HEADER ROW */}
        <div className="border-b border-border/60 pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Settings
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Manage your account, preferences, and data.
          </p>
        </div>

        {/* TABS LAYOUT */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)} className="space-y-6">
          <TabsList className="h-10 bg-muted/60 p-0.5 rounded-xl border border-border/50 flex flex-wrap max-w-full sm:w-fit">
            <TabsTrigger
              value="profile"
              className="text-xs px-4 py-1.5 rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground font-medium"
            >
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="preferences"
              className="text-xs px-4 py-1.5 rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground font-medium"
            >
              Preferences
            </TabsTrigger>
            <TabsTrigger
              value="usage"
              className="text-xs px-4 py-1.5 rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground font-medium"
            >
              Usage
            </TabsTrigger>
            <TabsTrigger
              value="danger"
              className="text-xs px-4 py-1.5 rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground font-medium"
            >
              Danger Zone
            </TabsTrigger>
          </TabsList>

          {/* 1. PROFILE SECTION */}
          <TabsContent value="profile" className="space-y-6 outline-none">
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs space-y-6">
              <div>
                <CardTitle className="text-base font-semibold text-foreground">
                  User Profile
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Personal details and authentication method
                </CardDescription>
              </div>

              {/* Avatar Row */}
              <div className="flex items-center gap-5">
                <div className="relative group cursor-pointer">
                  <Avatar className="size-20 rounded-full border-2 border-border overflow-hidden">
                    <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80" alt="Alex Rivera" />
                    <AvatarFallback className="text-lg font-bold">AR</AvatarFallback>
                  </Avatar>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-white text-[10px] font-medium">
                    <Camera className="size-4 mb-0.5" />
                    <span>Change</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">{name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <UserCheck className="size-3.5 text-accent-primary" />
                    <span>Signed in with GitHub (alex-rivera-dev)</span>
                  </div>
                </div>
              </div>

              <Separator className="bg-border/60" />

              {/* Profile Form */}
              <form onSubmit={handleProfileSave} className="space-y-4 max-w-md">
                <Field className="space-y-1.5">
                  <FieldLabel className="text-xs font-medium text-foreground">
                    Full Name
                  </FieldLabel>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-9 text-xs rounded-xl border-border/80 bg-background"
                  />
                </Field>

                <Field className="space-y-1.5">
                  <FieldLabel className="text-xs font-medium text-foreground">
                    Email Address
                  </FieldLabel>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-9 text-xs rounded-xl border-border/80 bg-background"
                  />
                </Field>

                <Button
                  type="submit"
                  size="sm"
                  className="h-9 text-xs rounded-xl bg-accent-primary text-white hover:bg-accent-primary/90 font-medium px-4"
                >
                  Save Changes
                </Button>
              </form>
            </Card>
          </TabsContent>

          {/* 2. PREFERENCES SECTION */}
          <TabsContent value="preferences" className="space-y-6 outline-none">
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs space-y-6">
              <div>
                <CardTitle className="text-base font-semibold text-foreground">
                  System Preferences
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Customize theme, notifications, and visual display modes
                </CardDescription>
              </div>

              {/* Theme Toggle Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border/60 bg-muted/20">
                <div>
                  <h4 className="text-xs font-semibold text-foreground">Appearance Theme</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Select your preferred interface color mode
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/50">
                  <Button
                    variant={theme === "light" ? "outline" : "ghost"}
                    size="sm"
                    onClick={() => setTheme("light")}
                    className="h-7 text-xs px-2.5 rounded-lg flex items-center gap-1.5"
                  >
                    <Sun className="size-3.5" />
                    Light
                  </Button>
                  <Button
                    variant={theme === "dark" ? "outline" : "ghost"}
                    size="sm"
                    onClick={() => setTheme("dark")}
                    className="h-7 text-xs px-2.5 rounded-lg flex items-center gap-1.5"
                  >
                    <Moon className="size-3.5" />
                    Dark
                  </Button>
                  <Button
                    variant={theme === "system" ? "outline" : "ghost"}
                    size="sm"
                    onClick={() => setTheme("system")}
                    className="h-7 text-xs px-2.5 rounded-lg flex items-center gap-1.5"
                  >
                    <Laptop className="size-3.5" />
                    System
                  </Button>
                </div>
              </div>

              <Separator className="bg-border/60" />

              {/* Switch Toggles List */}
              <div className="space-y-5">
                {/* Toggle 1: Email Notifications */}
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Label className="text-xs font-semibold text-foreground cursor-pointer">
                        Email notifications
                      </Label>
                      {savedNotifications && (
                        <span className="text-[10px] font-medium text-accent-success flex items-center gap-0.5 animate-in fade-in duration-200">
                          <Check className="size-3" /> Saved
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Get notified about evaluation regressions and CI block events
                    </p>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={(checked) => {
                      setEmailNotifications(checked);
                      triggerSavedFeedback(setSavedNotifications);
                    }}
                  />
                </div>

                <Separator className="bg-border/40" />

                {/* Toggle 2: Compact Mode */}
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Label className="text-xs font-semibold text-foreground cursor-pointer">
                        Compact mode
                      </Label>
                      {savedCompact && (
                        <span className="text-[10px] font-medium text-accent-success flex items-center gap-0.5 animate-in fade-in duration-200">
                          <Check className="size-3" /> Saved
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Reduce padding and spacing across chat messages and data tables
                    </p>
                  </div>
                  <Switch
                    checked={compactMode}
                    onCheckedChange={(checked) => {
                      setCompactMode(checked);
                      triggerSavedFeedback(setSavedCompact);
                    }}
                  />
                </div>

                <Separator className="bg-border/40" />

                {/* Toggle 3: Show Citations */}
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Label className="text-xs font-semibold text-foreground cursor-pointer">
                        Show citations by default
                      </Label>
                      {savedCitations && (
                        <span className="text-[10px] font-medium text-accent-success flex items-center gap-0.5 animate-in fade-in duration-200">
                          <Check className="size-3" /> Saved
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Automatically expand reference chips underneath RAG responses
                    </p>
                  </div>
                  <Switch
                    checked={showCitations}
                    onCheckedChange={(checked) => {
                      setShowCitations(checked);
                      triggerSavedFeedback(setSavedCitations);
                    }}
                  />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* 3. USAGE SECTION */}
          <TabsContent value="usage" className="space-y-6 outline-none">
            <Card className="p-6 border border-border/80 bg-card rounded-2xl shadow-2xs space-y-6">
              <div>
                <CardTitle className="text-base font-semibold text-foreground">
                  Monthly Resource Usage
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Current query quota and consumption metrics
                </CardDescription>
              </div>

              {/* Main Usage Metric */}
              <div className="p-5 rounded-xl border border-border/70 bg-muted/20 space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block">
                      Queries this month
                    </span>
                    <span className="text-3xl font-bold text-foreground font-sans mt-1 block">
                      1,684 <span className="text-sm font-normal text-muted-foreground">/ 2,000</span>
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">84.2%</span>
                </div>

                {/* Progress Bar with --accent-primary */}
                <Progress
                  value={84.2}
                  className="h-2 w-full rounded-full overflow-hidden [&_[data-slot=progress-indicator]]:bg-accent-primary"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground pt-1">
                  <span>312 today · avg 28/day</span>
                  <span>Limit resets in 12 days</span>
                </div>
              </div>

              {/* High Usage Note (Neutral Bold Text, No Red/Yellow) */}
              <div className="p-4 rounded-xl border border-border bg-muted/40 flex items-center gap-3">
                <Shield className="size-4 text-foreground shrink-0" />
                <div className="text-xs">
                  <span className="font-semibold text-foreground block">
                    Approaching monthly query limit
                  </span>
                  <span className="text-muted-foreground">
                    Your account has consumed over 80% of its monthly allocated RAG query quota.
                  </span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* 4. DANGER ZONE SECTION (Visually Serious, No Red) */}
          <TabsContent value="danger" className="space-y-6 outline-none">
            <Card className="p-6 border-2 border-border/90 bg-card rounded-2xl shadow-2xs space-y-6">
              {/* Heading with AlertTriangle Icon */}
              <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
                <AlertTriangle className="size-5 text-foreground shrink-0" />
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Danger Zone
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Irreversible account operations and session data cleanup
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {/* Action 1: Clear Memory */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border/60 bg-muted/20">
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">Clear all session memory</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Permanently wipe stored facts, preferences, and context history
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsClearMemoryDialogOpen(true)}
                    className="h-8 text-xs rounded-lg border-border text-foreground shrink-0"
                  >
                    <Database className="size-3.5 mr-1.5" />
                    Clear all memory
                  </Button>
                </div>

                {/* Action 2: Export Data */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border/60 bg-muted/20">
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">Export user data</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Download a JSON archive of your evaluation history and session logs
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast("Preparing export... check your email")}
                    className="h-8 text-xs rounded-lg border-border text-foreground shrink-0"
                  >
                    <Download className="size-3.5 mr-1.5" />
                    Export my data
                  </Button>
                </div>

                {/* Action 3: Delete Account */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-foreground/30 bg-muted/30">
                  <div>
                    <h4 className="text-xs font-bold text-foreground">Delete account</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Permanently close your SentinelRAG account and remove all data
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsDeleteAccountDialogOpen(true)}
                    className="h-8 text-xs rounded-lg border-foreground/40 font-semibold text-foreground hover:bg-foreground/10 shrink-0"
                  >
                    <Trash2 className="size-3.5 mr-1.5" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* ALERT DIALOG 1: CLEAR MEMORY CONFIRMATION */}
        <AlertDialog open={isClearMemoryDialogOpen} onOpenChange={setIsClearMemoryDialogOpen}>
          <AlertDialogContent className="rounded-2xl border border-border bg-popover max-w-md p-6">
            <AlertDialogHeader className="space-y-2">
              <AlertDialogTitle className="text-base font-bold text-foreground">
                Clear all session memory?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs text-muted-foreground leading-relaxed">
                This action will permanently delete all remembered facts, preferences, and multi-turn context items stored in your local memory sidebar. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 gap-2">
              <AlertDialogCancel
                onClick={() => setIsClearMemoryDialogOpen(false)}
                className="h-8 text-xs rounded-lg border-border"
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleClearMemoryConfirm}
                className="h-8 text-xs rounded-lg bg-accent-primary text-white hover:bg-accent-primary/90"
              >
                Clear Memory
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* ALERT DIALOG 2: DELETE ACCOUNT CONFIRMATION */}
        <AlertDialog open={isDeleteAccountDialogOpen} onOpenChange={setIsDeleteAccountDialogOpen}>
          <AlertDialogContent className="rounded-2xl border-2 border-border/90 bg-popover max-w-md p-6">
            <AlertDialogHeader className="space-y-2">
              <AlertDialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <AlertTriangle className="size-4 text-foreground" />
                Delete SentinelRAG account?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs text-muted-foreground leading-relaxed">
                This will permanently delete your account, session logs, vector store namespaces, and all associated configuration data. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 gap-2">
              <AlertDialogCancel
                onClick={() => setIsDeleteAccountDialogOpen(false)}
                className="h-8 text-xs rounded-lg border-border"
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteAccountConfirm}
                className="h-8 text-xs rounded-lg bg-foreground text-background font-semibold hover:bg-foreground/90"
              >
                Delete Account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}
