import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

export function HomeBento() {
  return (
    <div className="space-y-6">
      {/* Clean, balanced 3-pillar architectural cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group block h-full"
          >
            <SpotlightCard className="h-full p-8 flex flex-col justify-between transition-all duration-300 group-hover:-translate-y-0.5">
              <div>
                {/* Top row: Icon + quiet arrow */}
                <div className="flex items-center justify-between">
                  <ServiceIcon name={service.iconName} size="md" />
                  <ArrowUpRight
                    className="h-4.5 w-4.5 text-muted-foreground/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title & clean summary */}
                <div className="mt-6 space-y-2.5">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {service.shortTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                </div>
              </div>

              {/* Clean typographic metrics + footer link (no nested boxes) */}
              <div className="mt-8 pt-6 border-t border-border space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {service.keyOutcomes.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <p className="font-display text-lg font-semibold text-foreground">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground capitalize">
                        {metric.label.toLowerCase()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-accent transition-colors">
                  <span>{service.typicalTimeline}</span>
                  <span className="inline-flex items-center gap-1">
                    Explore
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Link>
        ))}
      </div>

      {/* Serene full-width architectural guarantee strip */}
      <SpotlightCard className="p-6 sm:px-8 sm:py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-display text-base font-semibold text-foreground">
              One unified codebase across Web, Mobile, and ERP
            </h3>
            <p className="text-sm text-muted-foreground">
              Shared TypeScript contracts, single source of truth, and complete
              IP ownership from day one.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            {[
              "Zero seat licenses",
              "Automated QA gates",
              "Direct senior architects",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                <span className="text-foreground/90">{item}</span>
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
