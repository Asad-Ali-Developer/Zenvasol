import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Badge } from "@/components/ui/badge";

export function FeaturedWork() {
  const featured = getFeaturedProjects();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {featured.map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="group block h-full"
        >
          <SpotlightCard className="h-full p-8 flex flex-col justify-between transition-all duration-300 group-hover:-translate-y-0.5">
            <div>
              {/* Clean top metadata row */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-muted-foreground">
                  {project.categoryLabel}
                </span>
                <Badge variant="accent">{project.headlineMetric}</Badge>
              </div>

              {/* Crisp editorial title & summary */}
              <div className="mt-5 space-y-2">
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-muted-foreground/80">
                  {project.client}
                </p>
                <p className="pt-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {project.summary}
                </p>
              </div>
            </div>

            {/* Clean hairline metrics footer — zero nested boxes */}
            <div className="mt-8 pt-6 border-t border-border space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {project.impactMetrics.slice(0, 2).map((metric) => (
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
                <span>Read case study</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </SpotlightCard>
        </Link>
      ))}
    </div>
  );
}
