"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { CaseStudyItem, ProjectCategory } from "@/types/content";
import { SharedTabIndicator } from "@/components/motion/SharedTabIndicator";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectCategory;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Systems" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "erp", label: "ERP" },
];

interface ProjectFilterGridProps {
  projects: CaseStudyItem[];
}

export function ProjectFilterGrid({ projects }: ProjectFilterGridProps) {
  const [category, setCategory] = React.useState<FilterValue>("all");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        category === "all" || project.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        project.title.toLowerCase().includes(normalized) ||
        project.client.toLowerCase().includes(normalized) ||
        project.industry.toLowerCase().includes(normalized) ||
        project.summary.toLowerCase().includes(normalized) ||
        project.techStack.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [projects, category, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Instant Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter case studies by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card/70 p-1.5 w-fit"
        >
          {FILTER_TABS.map((tab) => {
            const active = category === tab.value;
            const count =
              tab.value === "all"
                ? projects.length
                : projects.filter((p) => p.category === tab.value).length;

            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.value)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <SharedTabIndicator layoutId="work-archive-filter" />
                )}
                <span>{tab.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instant Search Input */}
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            strokeWidth={1.5}
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack, client, or industry..."
            aria-label="Search case studies"
            className="pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Results Count Telemetry */}
      <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          SHOWING {filtered.length} OF {projects.length} DEPLOYED SYSTEMS
        </span>
        <span>CLICK ANY CASE STUDY FOR FULL ARCHITECTURE</span>
      </div>

      {/* Animated Grid Reflow */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-foreground">
            No matching case studies found
          </p>
          <p className="text-sm text-muted-foreground">
            Try clearing your search query or switching back to &ldquo;All
            Systems&rdquo;.
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="group block h-full"
                >
                  <SpotlightCard className="h-full p-7 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="telemetry">
                          {project.index} · {project.categoryLabel}
                        </Badge>
                        <Badge variant="accent">{project.headlineMetric}</Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-3">
                          <h2 className="font-display text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                            {project.title}
                          </h2>
                          <span className="font-mono text-xs text-muted-foreground">
                            {project.year}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          {project.client} • {project.industry}
                        </p>
                        <p className="pt-1 text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>

                      {/* Key Telemetry Strip */}
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        {project.impactMetrics.slice(0, 2).map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-border bg-secondary/40 p-3.5"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              {metric.label}
                            </p>
                            <p className="mt-1 font-display text-lg font-semibold text-foreground">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-border pt-5">
                      <TechStackPills items={project.techStack} limit={4} />
                      <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-accent shrink-0">
                        Inspect
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

