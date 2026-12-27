import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getRelatedProjects } from "@/data/projects";
import { DetailHero, DetailPageFallback } from "@/components/shared/DetailHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { CTASection } from "@/components/shared/CTASection";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.tagline,
    openGraph: {
      title: `${service.title} | Zenvasol`,
      description: service.tagline,
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback backHref="/services" backLabel="All Solutions" />
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(service.relatedProjectSlugs);

  return (
    <div className="flex flex-col">
      <DetailHero
        backHref="/services"
        backLabel="All Solutions"
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.heroDescription}
        badgeText={service.shortTitle}
        telemetrySpecs={[
          { label: "SOLUTION TRACK", value: service.shortTitle },
          { label: "TYPICAL TIMELINE", value: service.typicalTimeline },
          { label: "IDEAL FIT", value: service.engagementFit },
          { label: "DELIVERY MODEL", value: "Fixed Scope or Retainer" },
        ]}
        actions={
          <>
            <Button asChild variant="accent" size="lg">
              <Link href={`/contact?service=${service.category}`}>
                Scope a {service.shortTitle} Build
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/process">Review Engineering Playbook</Link>
            </Button>
          </>
        }
      />

      {/* Key Business & Engineering Outcomes */}
      <section className="py-16 sm:py-22 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="01 · Measurable Outcomes"
            title="Production benchmarks we engineer toward"
            description="Every engagement is anchored to concrete latency, reliability, and operational efficiency targets."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.keyOutcomes.map((metric) => (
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

      {/* Technical Architecture Breakdown */}
      <section className="py-16 sm:py-22 border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="02 · System Architecture"
            title="How we structure the stack"
            description="Clean separation across interface, domain contracts, and persistence ensures your system remains fast to extend years after launch."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {service.architectureLayers.map((layer) => (
              <SpotlightCard key={layer.code} className="p-6 sm:p-7 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="telemetry-label text-accent">
                    {layer.code}
                  </span>
                  <span className="icon-frame h-8.5 w-8.5 text-muted-foreground">
                    <Layers className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {layer.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground flex-1">
                  {layer.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-border">
                  <TechStackPills items={layer.technologies} />
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card/80 p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="telemetry-label text-muted-foreground">
                  STANDARDIZED TOOLING MATRIX
                </p>
                <p className="mt-1 text-sm text-foreground font-medium">
                  Core technologies deployed on {service.shortTitle} builds
                </p>
              </div>
              <TechStackPills items={service.techStack} />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="py-16 sm:py-22 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="03 · Engagement Deliverables"
            title="What ships with every build"
            description="Transparent artifacts, automated tests, and full intellectual property ownership—never black-box code."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.deliverables.map((item, idx) => (
              <SpotlightCard key={item.title} className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="icon-frame h-10 w-10 shrink-0 text-accent font-mono text-xs">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                      {item.title}
                      <CheckCircle2
                        className="h-4 w-4 text-accent"
                        strokeWidth={1.5}
                      />
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <SectionHeader
              eyebrow="04 · Related Case Studies"
              title="Proven in production"
              action={
                <Button asChild variant="outline">
                  <Link href="/work">
                    Browse All Case Studies
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
              }
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group block"
                >
                  <SpotlightCard className="h-full p-6 sm:p-8 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="telemetry">{project.categoryLabel}</Badge>
                      <Badge variant="accent">{project.headlineMetric}</Badge>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {project.client} • {project.timeline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <TechStackPills items={project.techStack} limit={3} />
                      <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-accent">
                        Read
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Start Your Build"
        headline={service.ctaHeadline}
        description={service.ctaDescription}
        preselectedService={service.category}
      />
    </div>
  );
}

