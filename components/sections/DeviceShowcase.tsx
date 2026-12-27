"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Monitor,
  Smartphone,
  Activity,
} from "lucide-react";
import type { CaseStudyScreenshot } from "@/types/content";
import { SharedTabIndicator } from "@/components/motion/SharedTabIndicator";
import { cn } from "@/lib/utils";

interface DeviceShowcaseProps {
  projectTitle: string;
  views: CaseStudyScreenshot[];
}

export function DeviceShowcase({ projectTitle, views }: DeviceShowcaseProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = views[activeIndex] ?? views[0];

  if (!current) return null;

  const getIcon = (viewType: CaseStudyScreenshot["viewType"]) => {
    if (viewType === "mobile") return Smartphone;
    if (viewType === "architecture") return Cpu;
    return Monitor;
  };

  return (
    <div className="space-y-6">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-card/60 p-1.5 w-fit">
        {views.map((view, idx) => {
          const Icon = getIcon(view.viewType);
          const isActive = idx === activeIndex;
          return (
            <button
              key={view.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <SharedTabIndicator layoutId={`showcase-tab-${projectTitle}`} />
              )}
              <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              <span>
                {view.viewType === "desktop"
                  ? "Desktop Console"
                  : view.viewType === "mobile"
                    ? "Mobile / Field View"
                    : "System Topology"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Architectural Mockup Frame */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm dark:bg-[#0C1426]"
        >
          {/* Frame Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/45 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {projectTitle} · {current.viewType.toUpperCase()}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] text-accent">
              <Activity className="h-3 w-3" strokeWidth={1.5} />
              {current.accentMetric}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Architectural Visual Schematic Canvas */}
            <div className="relative overflow-hidden border-b border-border p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 arch-dot-bg">
              {current.viewType === "mobile" ? (
                <div className="mx-auto max-w-[270px] rounded-[28px] border-2 border-border bg-background p-4 shadow-xl">
                  <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-border" />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent-tint p-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        SYNC READY
                      </span>
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <div className="space-y-2 rounded-xl border border-border bg-card p-3.5">
                      <div className="h-2 w-20 rounded bg-muted-foreground/25" />
                      <div className="h-3.5 w-40 rounded bg-foreground/80" />
                      <div className="pt-2 grid grid-cols-2 gap-2">
                        <div className="rounded-lg border border-border bg-secondary/60 p-2.5">
                          <div className="h-1.5 w-10 rounded bg-muted-foreground/30" />
                          <div className="mt-2 h-3 w-12 rounded bg-accent/80" />
                        </div>
                        <div className="rounded-lg border border-border bg-secondary/60 p-2.5">
                          <div className="h-1.5 w-10 rounded bg-muted-foreground/30" />
                          <div className="mt-2 h-3 w-14 rounded bg-foreground/60" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 rounded-xl border border-border bg-card p-3">
                      {[0, 1, 2].map((row) => (
                        <div
                          key={row}
                          className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0 last:pb-0"
                        >
                          <div className="h-2 w-28 rounded bg-muted-foreground/30" />
                          <div className="h-2 w-10 rounded bg-accent/60" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : current.viewType === "architecture" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {["Edge UI / Clients", "Domain API & Zod", "ACID Ledger DB"].map(
                      (node, idx) => (
                        <div
                          key={node}
                          className="rounded-xl border border-border bg-card/90 p-4 text-center shadow-xs"
                        >
                          <p className="font-mono text-[10px] text-accent">
                            NODE 0{idx + 1}
                          </p>
                          <p className="mt-1.5 font-display text-xs font-semibold text-foreground">
                            {node}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    <span className="h-px flex-1 bg-accent/40" />
                    <span>IDEMPOTENT EVENT BUS & TELEMETRY</span>
                    <span className="h-px flex-1 bg-accent/40" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-accent/30 bg-accent-tint/70 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        QUEUE & WORKERS
                      </p>
                      <p className="mt-1 text-xs text-foreground">
                        Deterministic retries, audit logs & ERP webhooks
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-card/90 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        OBSERVABILITY
                      </p>
                      <p className="mt-1 text-xs text-foreground">
                        Sub-100ms p95 traces, alerting & zero-halt failover
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-border bg-background/95 p-4 shadow-lg space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-md bg-accent/20 border border-accent/40" />
                      <div className="h-2.5 w-28 rounded bg-foreground/75" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-5 w-16 rounded border border-border bg-card" />
                      <div className="h-5 w-20 rounded bg-accent/80" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((kpi) => (
                      <div
                        key={kpi}
                        className="rounded-lg border border-border bg-card p-3"
                      >
                        <div className="h-1.5 w-14 rounded bg-muted-foreground/30" />
                        <div className="mt-2.5 h-4 w-16 rounded bg-foreground/80" />
                        <div className="mt-2 h-1.5 w-full rounded bg-accent/30" />
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3 space-y-2.5">
                    {[0, 1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className="grid grid-cols-12 items-center gap-2 border-b border-border/60 pb-2 last:border-0 last:pb-0"
                      >
                        <div className="col-span-4 h-2 rounded bg-foreground/50" />
                        <div className="col-span-3 h-2 rounded bg-muted-foreground/30" />
                        <div className="col-span-3 h-2 rounded bg-muted-foreground/25" />
                        <div className="col-span-2 h-4 rounded-md bg-accent-tint border border-accent/30" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Description & Key Highlights */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <p className="telemetry-label text-accent">VIEW SPECIFICATION</p>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {current.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {current.caption}
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

