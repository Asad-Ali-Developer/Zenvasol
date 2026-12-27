"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, ShieldCheck } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { cn } from "@/lib/utils";

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const progressPct = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Aesthetic Sticky Delivery Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-28 overflow-hidden rounded-2xl border border-border bg-card/85 shadow-sm backdrop-blur-xl dark:bg-[#0D1528]/80">
          {/* Header + Progress Bar */}
          <div className="border-b border-border/80 px-5 pt-5 pb-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-muted-foreground">
                Delivery Sequence
              </p>
              <span className="text-xs font-medium text-accent">
                Phase {activeIndex + 1} of {PROCESS_STEPS.length}
              </span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Interactive Phase Rail */}
          <div className="relative p-3 space-y-1">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={step.index}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    document
                      .getElementById(`process-step-${step.index}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "group relative flex w-full items-start gap-3.5 rounded-xl px-3.5 py-3 text-left transition-all cursor-pointer",
                    isActive
                      ? "bg-accent-tint text-foreground"
                      : "text-muted-foreground hover:bg-secondary/55 hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="process-sidebar-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-accent"
                    />
                  )}

                  {/* Step Circle */}
                  <span
                    className={cn(
                      "mt-0.5 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                      isActive
                        ? "border-accent bg-accent text-accent-foreground"
                        : isCompleted
                          ? "border-accent/40 bg-accent-tint text-accent"
                          : "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    ) : (
                      idx + 1
                    )}
                  </span>

                  {/* Clean Two-Line Label */}
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block font-display text-sm font-semibold leading-snug transition-colors",
                        isActive ? "text-foreground" : "text-foreground/85"
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {step.duration}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle Bottom CTA inside Sidebar */}
          <div className="border-t border-border/80 bg-secondary/25 px-5 py-4 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Ready to begin Phase 1?
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
            >
              Scope build
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </aside>

      {/* Vertical Interactive Timeline */}
      <div className="relative lg:col-span-8 space-y-6">
        {/* Continuous vertical structural line */}
        <div
          aria-hidden="true"
          className="absolute left-5 top-6 bottom-6 hidden w-px bg-border sm:block"
        />

        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.index}
            id={`process-step-${step.index}`}
            onViewportEnter={() => setActiveIndex(idx)}
            viewport={{ amount: 0.55 }}
            className="relative sm:pl-14"
          >
            {/* Timeline Node Marker */}
            <div
              className={cn(
                "absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border transition-colors sm:flex",
                idx === activeIndex
                  ? "border-accent bg-accent text-accent-foreground shadow-[0_0_0_4px_var(--accent-tint)]"
                  : "border-border bg-card text-muted-foreground"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
            </div>

            <SpotlightCard
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "p-6 sm:p-8 cursor-pointer",
                idx === activeIndex && "border-accent/40"
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="telemetry-label text-accent">{step.code}</span>
                <span className="rounded-full border border-border bg-secondary/60 px-3 py-0.5 text-xs font-medium text-muted-foreground">
                  {step.duration}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {step.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {step.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-xl border border-border/80 bg-secondary/35 p-3 text-xs text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.6}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-accent/25 bg-accent-tint/70 px-4 py-2.5 text-xs text-foreground">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-semibold text-accent shrink-0">
                  Exit gate:
                </span>
                <span className="font-medium">{step.qualityGate}</span>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
