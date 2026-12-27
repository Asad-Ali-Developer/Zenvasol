import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { DetailHero, DetailPageFallback } from "@/components/shared/DetailHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { CTASection } from "@/components/shared/CTASection";
import { DeviceShowcase } from "@/components/sections/DeviceShowcase";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — ${project.categoryLabel} Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Zenvasol Case Study`,
      description: project.summary,
    },
  };
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback
          backHref="/work"
          backLabel="Case Studies Archive"
        />
      }
    >
      <CaseStudyDetailContent params={params} />
    </Suspense>
  );
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="flex flex-col">
      <DetailHero
        backHref="/work"
        backLabel="Case Studies Archive"
        eyebrow={`Case Study ${project.index} · ${project.industry}`}
        title={project.title}
        description={project.summary}
        badgeText={project.headlineMetric}
        telemetrySpecs={[
          { label: "CLIENT", value: project.client },
          { label: "ROLE", value: project.role },
          { label: "TIMELINE", value: `${project.timeline} (${project.year})` },
          { label: "CATEGORY", value: project.categoryLabel },
        ]}
        actions={
          <>
            <Button asChild variant="accent" size="lg">
              <Link href={`/contact?service=${project.category}`}>
                Build Something Similar
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={`/services/${project.serviceSlug}`}>
                Explore {project.categoryLabel} Capability
              </Link>
            </Button>
          </>
        }
      />

      {/* Executive Impact Bento */}
      <section className="py-16 sm:py-22 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="01 · Executive Impact"
            title="Verified post-launch telemetry"
            description="Operational and performance improvements measured directly in production."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.impactMetrics.map((metric) => (
              <SpotlightCard key={metric.label} className="p-6">
                <p className="telemetry-label text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-3 font-display text-3xl font-semibold text-accent">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {metric.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Problem vs. System Architecture */}
      <section className="py-16 sm:py-22 border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="02 · Challenge & Architecture"
            title="From operational bottleneck to resilient core"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SpotlightCard className="p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="icon-frame h-10 w-10 text-muted-foreground">
                  <AlertTriangle className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="telemetry-label text-muted-foreground">
                    OPERATIONAL CHALLENGE
                  </p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    What was breaking before Zenvasol
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {project.challenge}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-7 sm:p-8 border-accent/30">
              <div className="flex items-center gap-3">
                <span className="icon-frame h-10 w-10 text-accent">
                  <Cpu className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="telemetry-label text-accent">
                    SYSTEM ARCHITECTURE
                  </p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    How we architected the solution
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {project.architectureSummary}
              </p>
            </SpotlightCard>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.architecturePillars.map((pillar, idx) => (
              <SpotlightCard key={pillar.title} className="p-6">
                <p className="telemetry-label text-accent">
                  PILLAR 0{idx + 1}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Device & Architecture Showcase */}
      <section className="py-16 sm:py-22 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="03 · Interface & Topology Showcase"
            title="Inspect the engineered surfaces"
            description="Toggle between desktop consoles, mobile operator views, and backend system architecture."
          />

          <DeviceShowcase
            projectTitle={project.title}
            views={project.showcaseViews}
          />
        </div>
      </section>

      {/* Engineering Highlights & Tech Stack */}
      <section className="py-16 sm:py-22 border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="telemetry-label text-accent">
                04 · Engineering Highlights
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Key technical decisions under the hood
              </h2>
              <ul className="space-y-3.5">
                {project.engineeringHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card/80 p-4 text-sm leading-relaxed text-foreground/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent"
                      strokeWidth={1.5}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="p-7 space-y-6">
                <div>
                  <p className="telemetry-label text-muted-foreground">
                    PRODUCTION STACK
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    Technologies deployed
                  </h3>
                </div>
                <TechStackPills items={project.techStack} />
                <div className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                  Every module shipped with strict TypeScript contracts,
                  automated CI/CD pipelines, and comprehensive runbooks for the
                  client&apos;s internal team.
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Next Case Study Footer Navigation */}
      {nextProject && (
        <section className="py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group block"
            >
              <SpotlightCard className="p-7 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="telemetry-label text-accent">
                      Next Case Study · {nextProject.index}
                    </span>
                    <Badge variant="telemetry">{nextProject.categoryLabel}</Badge>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xl">
                    {nextProject.summary}
                  </p>
                </div>

                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/60 text-foreground transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </SpotlightCard>
            </Link>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="SIMILAR ARCHITECTURE"
        headline={`Planning a ${project.categoryLabel.toLowerCase()} initiative?`}
        description="Let's review your current architecture, data constraints, and rollout timeline."
        preselectedService={project.category}
      />
    </div>
  );
}

