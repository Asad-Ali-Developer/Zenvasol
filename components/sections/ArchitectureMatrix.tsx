"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SharedTabIndicator } from "@/components/motion/SharedTabIndicator";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ArchitectureMatrix() {
  const [selectedSlug, setSelectedSlug] = React.useState(SERVICES[0].slug);
  const activeService =
    SERVICES.find((s) => s.slug === selectedSlug) ?? SERVICES[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Inspect architecture stack by solution"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card/70 p-1.5"
        >
          {SERVICES.map((service) => {
            const active = service.slug === selectedSlug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSlug(service.slug)}
                className={cn(
                  "relative rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <SharedTabIndicator layoutId="services-stack-matrix" />
                )}
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        <Button asChild variant="outline" size="sm">
          <Link href={`/services/${activeService.slug}`}>
            Full {activeService.shortTitle} Specification
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {activeService.architectureLayers.map((layer) => (
          <SpotlightCard key={layer.code} className="p-6 sm:p-7 flex flex-col">
            <span className="telemetry-label text-accent">{layer.code}</span>
            <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
              {layer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground flex-1">
              {layer.summary}
            </p>
            <div className="mt-6 border-t border-border pt-4">
              <TechStackPills items={layer.technologies} />
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

